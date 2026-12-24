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
| `COMPUTE_CPU_CORES` | 報告用 vCPU 数（省略時はホスト CPU 数） |

## トラブルシュート

- 画像変換アプリで「画像変換用サーバーがダウン」→ Agent がオフライン。ログと管理画面のオンライン表示を確認
- WebSocket 失敗 → ファイアウォールで 443 アウトバウンドを許可