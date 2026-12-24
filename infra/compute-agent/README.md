# ScienceHUB Compute Agent

self-hosted の重い処理（まずは画像変換 HEIC/TIFF/RAW）を ScienceHUB に提供する Docker Agent です。

## 前提

- ScienceHUB 本番（またはローカル `wrangler pages dev`）で `compute-gateway` Worker がデプロイ済み
- Hub 側: `COMPUTE_IMAGE_CONVERT_ENABLED=1`, `COMPUTE_GATEWAY` binding, `COMPUTE_GATEWAY_SECRET`, R2 presign 用キー
- このマシンから Hub へ **HTTPS アウトバウンド（443）** が可能

## クイックスタート

```bash
export SCIENCEHUB_BASE_URL=https://your-hub.example
docker compose up --build
```

初回（`COMPUTE_NODE_TOKEN` 未設定）:

1. ログに `Pairing code: XXXX-XXXX` が表示される
2. 管理画面 → **Compute** でコードを承認
3. 表示されたトークンを `COMPUTE_NODE_TOKEN` に設定して再起動

```bash
export COMPUTE_NODE_TOKEN=shcn_...
docker compose up -d
```

## 環境変数

| 変数 | 説明 |
|------|------|
| `SCIENCEHUB_BASE_URL` | Hub のオリジン（必須） |
| `COMPUTE_NODE_TOKEN` | 承認後に発行されるノードトークン |
| `COMPUTE_CPU_CORES` | 報告用 vCPU 数（省略時は 16 / ホスト CPU 数） |
| `COMPUTE_MAX_PARALLEL` | 同時変換数（省略時は `COMPUTE_CPU_CORES`） |
| `TZ` | 監査ログの時刻（既定 `Asia/Tokyo`） |
| `COMPUTE_AUDIT_LOG_PATH` | 変換監査ログ（既定 `/data/logs/image-convert.log`） |

## 変換監査ログ

各ジョブごとに **誰が・いつ・どのファイル名** で変換を試行したかを、ボリューム `compute-agent-data` 内のファイルに追記します。

```bash
docker compose exec compute-agent tail -f /data/logs/image-convert.log
```

例（タブ区切り）:

```text
2026-12-25 12:48:30	田中太郎 (tanaka)	IMG_7937.HEIC	変換を試行 hub受付=2026-12-25T03:48:30.123Z job=cmp_...
2026-12-25 12:48:35	田中太郎 (tanaka)	IMG_7937.HEIC	変換完了 hub受付=... job=cmp_...
```

Hub（Pages）と `compute-gateway` を新しい版に更新しないと、ユーザー名・ファイル名が空で `（ユーザー不明）` になることがあります。Agent イメージは `docker compose up --build -d` で再ビルドしてください。

## トラブルシュート

- HEIC で `HEVC ... libde265` → イメージが古い。**`docker compose build --no-cache && docker compose up -d`**（Dockerfile に `libheif-plugin-libde265` を含む）
- 画像変換アプリで「画像変換用サーバーがダウン」→ Agent がオフライン。ログと管理画面のオンライン表示を確認
- WebSocket 失敗 → ファイアウォールで 443 アウトバウンドを許可