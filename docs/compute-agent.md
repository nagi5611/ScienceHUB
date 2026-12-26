# Compute Agent（self-hosted バックエンド）

Docker で任意のマシンに展開し、ScienceHUB の重い処理（MVP: 画像変換 HEIC/TIFF/RAW）を担う Agent の設計と運用です。

## 構成

| コンポーネント | 場所 |
|----------------|------|
| D1 `compute_nodes` | ペアリング・トークン・capabilities |
| `workers/compute-gateway` | Durable Object + Agent WebSocket + 同期 dispatch |
| Pages API | `/api/compute/*`, `/api/image-converter/convert`（compute 分岐） |
| `infra/compute-agent` | Docker イメージ（Ubuntu 24.04 + sharp / libheif + libde265 HEVC プラグイン） |

## Hub 側の環境変数

| 変数 | 説明 |
|------|------|
| `COMPUTE_IMAGE_CONVERT_ENABLED` | `1` / `true` でサーバー変換を Compute のみに |
| `COMPUTE_GATEWAY_SECRET` | Pages と gateway Worker で共有 |
| `COMPUTE_GATEWAY_PUBLIC_WS_URL` | 省略時は `{origin}/api/compute/gateway/ws` |
| R2 presign | `R2_ACCESS_KEY_ID` 等（既存ストレージと同じ） |

Service binding: `wrangler.jsonc` の `COMPUTE_GATEWAY` → `compute-gateway` Worker。

## デプロイ順

1. `npm run db:migrate:remote`（`0121_compute_nodes.sql`）
2. `npm run compute-gateway:deploy`
3. Pages に `COMPUTE_GATEWAY_SECRET` と `COMPUTE_IMAGE_CONVERT_ENABLED=1`
4. Agent をペアリング（[infra/compute-agent/README.md](../infra/compute-agent/README.md)）

## 手動スモーク（ローカル）

```bash
npm run db:migrate:local
cp .dev.vars.example .dev.vars   # COMPUTE_* と ADMIN_BASIC_* を設定
# ターミナル 1
npm run dev -- --ip 127.0.0.1 --port 8788 \
  --d1 sciencehub_db=sciencehub-db --r2 sciencehub_files=sciencehub-files
# ターミナル 2（ゲートウェイ + DO）
npm run dev:compute-gateway
```

ゲートウェイ Worker は Pages の service binding と別プロセスのため、ローカルでは `COMPUTE_GATEWAY_PUBLIC_URL` / `COMPUTE_GATEWAY_PUBLIC_WS_URL` で 8792 を指します。R2 presign が無い環境では Hub の Agent 向けリレー API（`/api/compute/agent/jobs/:id/input|output`）が使われます。

自動検証:

```bash
node scripts/verify-compute-agent-e2e.mjs
```

Docker:

```bash
cd infra/compute-agent && sudo docker build -t sciencehub-compute-agent:e2e .
# ペアリング後
sudo docker run --rm --network host \
  -e SCIENCEHUB_BASE_URL=http://127.0.0.1:8788 \
  -e COMPUTE_NODE_TOKEN=shcn_... sciencehub-compute-agent:e2e
```

管理画面でペアリング承認 → トークン設定 → 画像変換アプリで `sample.heic` を変換。

## 障害時の挙動

`COMPUTE_IMAGE_CONVERT_ENABLED` 有効時、オンライン Agent がいないと API は **503** とメッセージ **画像変換用サーバーがダウン** を返します（Cloudflare Images への自動フォールバックなし）。

## 複数枚のサーバー変換

- 一括変換時、クライアントは **`convert-batch`** で全ファイルを R2 に受信 → **`convert-batch-start`** で Hub が **最大 16 並列**ですべての変換ジョブを Gateway／Agent に投入 → **`convert-batch-item`** は完了した枚だけ軽量ポーリングで取得します（従来の「1 枚ごとに同期変換 HTTP」は廃止）。
- Hub の各 item は `SERVER_IMAGE_CONVERT_PARALLEL`（16）までゲートウェイ dispatch 可能です。
- `compute-gateway` は **FIFO キュー** で、Agent の **CPU コア数（`cpu_cores`）** まで同時ジョブを割り当て、溢れは待ち行列に入ります。
- Agent は `COMPUTE_MAX_PARALLEL` / `COMPUTE_CPU_CORES`（既定 16）までローカルでもキュー実行します。
- エラーに `IMAGES_TRANSFORM_ERROR` が含まれる場合は **Cloudflare Images 経路** です。Compute を使うには Agent をオンラインにしたうえで `COMPUTE_IMAGE_CONVERT_ENABLED=1` にしてください。

## Agent 側の監査ログ

`infra/compute-agent` の Docker Compose は `/data/logs/image-convert.log` に、時刻・利用者表示名（ユーザー名）・元ファイル名・「変換を試行 / 完了 / 失敗」を追記します。詳細は [infra/compute-agent/README.md](../infra/compute-agent/README.md)。