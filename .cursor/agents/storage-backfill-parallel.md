# Storage backfill parallel orchestration

Cloud Storage の **動画サムネ** と **ディレクトリ CSV マニフェスト** バックフィルを並列で進めるときのサブエージェント設定です。

## Sub-agent model

**必ず `composer-2.5` を指定してください。**

例（CreateAgent）:

```json
{
  "model": "composer-2.5",
  "name": "Video thumb backfill kick",
  "prompt": "Run npx tsx scripts/start-video-thumb-backfill-remote.ts and report enqueued counts."
}
```

```json
{
  "model": "composer-2.5",
  "name": "Dir manifest backfill kick",
  "prompt": "Run npx tsx scripts/start-dir-manifest-backfill-remote.ts and report enqueued counts."
}
```

## Queue consumers (production)

| Worker | Queue | max_concurrency | max_batch_size |
|--------|-------|-----------------|----------------|
| `video-thumb-backfill-consumer` | `sciencehub-video-thumb-backfill` | 4 | 4 |
| `dir-manifest-backfill-consumer` | `sciencehub-dir-manifest-backfill` | 8 | 10 |

両キューは別キューです。メッセージ種別の分岐は不要です。

## Deploy workers before enqueue

```bash
npm run video-thumb-backfill:deploy
npm run dir-manifest-backfill:deploy
```

初回のみキュー作成:

```bash
npx wrangler queues create sciencehub-video-thumb-backfill
npx wrangler queues create sciencehub-video-thumb-backfill-dlq
npx wrangler queues create sciencehub-dir-manifest-backfill
npx wrangler queues create sciencehub-dir-manifest-backfill-dlq
```