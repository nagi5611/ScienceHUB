#!/usr/bin/env bash
# 動画サムネ / マニフェスト両キューの backlog が 0 になるまで監視し、Worker ログを集計
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ACCOUNT="${CLOUDFLARE_ACCOUNT_ID:-0171a50db3900458bd04599412573058}"
TOKEN="${CLOUDFLARE_API_TOKEN:?}"
VID_Q=e00a621fb7514605803181643755312e
MAN_Q=d7790093854d46d3a60364f8dd0a1059
LOG_DIR=/opt/cursor/artifacts/backfill-monitor
mkdir -p "$LOG_DIR"
VIDEO_LOG="$LOG_DIR/video-thumb-tail.jsonl"
MANIFEST_LOG="$LOG_DIR/dir-manifest-tail.jsonl"
SUMMARY="$LOG_DIR/final-report.json"

metrics() {
  local qid=$1
  curl -sS -H "Authorization: Bearer $TOKEN" \
    "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT/queues/$qid/metrics"
}

START_TS=$(date +%s)
START_ISO=$(date -u +"%Y-%m-%dT%H:%M:%SZ")

: >"$VIDEO_LOG"
: >"$MANIFEST_LOG"

(
  cd "$ROOT/workers/video-thumb-backfill-consumer"
  npx wrangler tail video-thumb-backfill-consumer --format json 2>>"$LOG_DIR/video-tail-stderr.log" >>"$VIDEO_LOG"
) &
VPID=$!

(
  cd "$ROOT/workers/dir-manifest-backfill-consumer"
  npx wrangler tail dir-manifest-backfill-consumer --format json 2>>"$LOG_DIR/manifest-tail-stderr.log" >>"$MANIFEST_LOG"
) &
MPID=$!

cleanup() {
  kill "$VPID" "$MPID" 2>/dev/null || true
}
trap cleanup EXIT

POLL_LOG="$LOG_DIR/backlog-poll.log"
: >"$POLL_LOG"
echo "start=$START_ISO" >>"$POLL_LOG"

while true; do
  VID_M=$(metrics "$VID_Q")
  MAN_M=$(metrics "$MAN_Q")
  VID_BACK=$(echo "$VID_M" | jq -r '.result.backlog_count // -1')
  MAN_BACK=$(echo "$MAN_M" | jq -r '.result.backlog_count // -1')
  NOW=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
  echo "[$NOW] video_backlog=$VID_BACK manifest_backlog=$MAN_BACK" | tee -a "$POLL_LOG"
  if [[ "$VID_BACK" == "0" && "$MAN_BACK" == "0" ]]; then
    break
  fi
  sleep 30
done

# backlog 0 のあと少し待って遅延ログを拾う
sleep 20
cleanup
trap - EXIT

END_TS=$(date +%s)
ELAPSED=$((END_TS - START_TS))

count_video_ok() {
  rg -o 'outcome=(cached|created|unsupported)' "$VIDEO_LOG" 2>/dev/null | wc -l | tr -d ' '
}
count_video_fail() {
  rg '\[video-thumb-backfill\] fail' "$VIDEO_LOG" 2>/dev/null | wc -l | tr -d ' '
}
count_manifest_ok() {
  rg 'outcome=(created|skipped)' "$MANIFEST_LOG" 2>/dev/null | wc -l | tr -d ' '
}
count_manifest_fail() {
  rg '\[dir-manifest-backfill\] fail' "$MANIFEST_LOG" 2>/dev/null | wc -l | tr -d ' '
}

VIDEO_OK=$(count_video_ok)
VIDEO_FAIL=$(count_video_fail)
MAN_OK=$(count_manifest_ok)
MAN_FAIL=$(count_manifest_fail)

# リトライ多発の代表エラー
VIDEO_ERRORS=$(rg -o 'fail [^"]+ retryable=[^ ]+[^\"]*' "$VIDEO_LOG" 2>/dev/null | head -5 | jq -Rs 'split("\n") | map(select(length>0))' || echo '[]')
QUOTA_COUNT=$(rg -c 'QuotaReachedError' "$VIDEO_LOG" 2>/dev/null || echo 0)

jq -n \
  --arg start "$START_ISO" \
  --argjson elapsed "$ELAPSED" \
  --argjson video_ok "$VIDEO_OK" \
  --argjson video_fail "$VIDEO_FAIL" \
  --argjson manifest_ok "$MAN_OK" \
  --argjson manifest_fail "$MAN_FAIL" \
  --argjson quota_errors "$QUOTA_COUNT" \
  --arg video_errors_sample "$(echo "$VIDEO_ERRORS")" \
  '{
    monitor_started_utc: $start,
    elapsed_seconds: $elapsed,
    video_thumb: { success_log_lines: $video_ok, fail_log_lines: $video_fail, quota_reached_log_hits: $quota_errors },
    dir_manifest: { success_log_lines: $manifest_ok, fail_log_lines: $manifest_fail },
    note: "success counts from wrangler tail log lines during monitor window; may undercount if processing started before monitor"
  }' >"$SUMMARY"

cat "$SUMMARY"
echo "report=$SUMMARY poll_log=$POLL_LOG"