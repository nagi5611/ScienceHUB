# Compute Agent 構築指示書（Ubuntu 24.04 Desktop）

**目的**: ScienceHUB 本番（`https://s.mmh-virtual.jp`）向けに、画像変換（HEIC / TIFF / RAW 等）用の **self-hosted Docker Agent** を 1 台の Ubuntu 24 Desktop マシン上で構築・常時稼働させる。

**読者**: このマシン上で作業する AI エージェント（人間のオペレーターが承認・秘密情報入力を行う）。

**ScienceHUB 側の状態（依頼者が済ませ済み）**:

- D1 マイグレーション・`compute-gateway` Worker・Pages API・管理画面 **Compute** タブは本番反映済み
- `COMPUTE_GATEWAY_SECRET` は Cloudflare（Worker / Pages）に設定済み
- **`COMPUTE_IMAGE_CONVERT_ENABLED` はまだ `1` にしていない**（Agent がオンラインになってから人間が Dashboard で有効化する）

---

## 成功条件（すべて満たすこと）

1. `docker compose` で Agent が **再起動後も自動起動**（`restart: unless-stopped`）
2. コンテナログに **`WebSocket connected`** が出る
3. 依頼者が管理画面 **Compute** で当該ノードが **オンライン** と表示できる
4. （依頼者が `COMPUTE_IMAGE_CONVERT_ENABLED=1` にした後）HEIC 等のサーバー変換が本番で成功する

---

## セキュリティ・秘密情報

| 項目 | 扱い |
|------|------|
| `COMPUTE_NODE_TOKEN`（`shcn_...`） | 管理画面承認時に **一度だけ**表示。`.env` にのみ保存。チャット・ログ・スクリーンショットに載せない |
| `COMPUTE_GATEWAY_SECRET` | **このマシンでは不要**（Cloudflare 側のみ） |
| ファイアウォール | **インバウンド開放不要**。**アウトバウンド TCP 443** で `s.mmh-virtual.jp` へ到達できればよい |

人間に依頼すること:

- 管理画面ログイン（`ADMIN_BASIC_*` は依頼者が保持）
- ペアリングコード入力と **トークンのコピー**（AI にトークン全文を貼らせない。人間が `.env` に直接入力するのが望ましい）

---

## 0. 事前確認

```bash
uname -a
# Ubuntu 24.04 系であること

curl -fsSI https://s.mmh-virtual.jp/api/health | head -5
# HTTP 200 付近が返ること（到達不可ならネットワークを人間に確認依頼）
```

---

## 1. 作業ディレクトリとソース取得

```bash
sudo install -d -m 0755 -o "$USER" -g "$USER" /opt/sciencehub-compute-agent
cd /opt/sciencehub-compute-agent
```

リポジトリから **次のみ**配置（フル clone でも可）:

- リポジトリ: `https://github.com/nagi5611/ScienceHUB`（`infra/compute-agent/` 以下一式）

```bash
# 例: sparse ではなく clone してサブディレクトリのみ使う
if [ ! -d ScienceHUB/.git ]; then
  git clone --depth 1 https://github.com/nagi5611/ScienceHUB.git
fi
rsync -a --delete ScienceHUB/infra/compute-agent/ ./ 
# 以降の作業は /opt/sciencehub-compute-agent をカレントにする
```

含まれるべきファイル: `Dockerfile`, `docker-compose.yml`, `package.json`, `src/agent.js`, `README.md`

---

## 2. Docker Engine と Compose（Ubuntu 24.04 Desktop）

公式推奨に従い **Docker CE + compose plugin** を導入する。

```bash
sudo apt-get update
sudo apt-get install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc

echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

sudo usermod -aG docker "$USER"
```

**グループ反映**: ログアウト／再ログイン、または Desktop なら一度サインアウトして再サインイン。検証前に:

```bash
newgrp docker <<'EOF' || true
docker version
docker compose version
EOF
```

`docker ps` が **sudo なし**で動くこと。

---

## 3. 環境ファイル `.env`

```bash
cd /opt/sciencehub-compute-agent
cat > .env <<'EOF'
SCIENCEHUB_BASE_URL=https://s.mmh-virtual.jp
COMPUTE_NODE_TOKEN=
COMPUTE_CPU_CORES=
EOF
chmod 600 .env
```

- `COMPUTE_CPU_CORES` は空でよい（ホスト CPU 数を Agent が報告する）
- **`COMPUTE_NODE_TOKEN` は初回ペアリング後に人間が記入**

---

## 4. イメージビルド

```bash
cd /opt/sciencehub-compute-agent
docker compose build --no-cache
```

初回ビルドは数分。`libheif` / `libvips` と **iPhone HEIC 用 `libheif-plugin-libde265`** がイメージに入る（無いと HEVC エラー 11.6003）。

イメージ更新時は **`docker compose build --no-cache && docker compose up -d`** を推奨。

---

## 5. 初回ペアリング（トークン未取得）

```bash
cd /opt/sciencehub-compute-agent
docker compose up
# フォアグラウンドでログを見る。Ctrl+C で止めてよい
```

ログから次を **人間に伝える**（トークンはまだ無い）:

```text
Pairing code: XXXX-XXXX
```

### 人間（依頼者）が管理画面で行うこと

1. ブラウザで `https://s.mmh-virtual.jp/admin/panel.html` に管理者ログイン
2. 左メニュー **Compute**
3. **ペアリングコード**（`XXXX-XXXX`）と **表示名**（例: `ubuntu24-desktop-lab`）を入力 → **承認**
4. 画面に表示された **`shcn_...` をコピー**し、このマシンの `.env` の `COMPUTE_NODE_TOKEN=` に貼り付け（AI はトークンを会話に出力しない）

コード有効期限は約 **30 分**。切れたら `docker compose up` で再起動し新しいコードを発行。

---

## 6. 本番常駐起動

`.env` にトークン設定後:

```bash
cd /opt/sciencehub-compute-agent
docker compose up -d
docker compose logs -f --tail 100
```

変換の誰が・いつ・どのファイルかは監査ログ（ボリューム内）にも残ります:

```bash
docker compose exec compute-agent tail -f /data/logs/image-convert.log
```

期待ログ:

```text
[compute-agent] Node <表示名> (cn_...)
[compute-agent] WebSocket connected
```

**10 秒ごとにハートビート**する。`WebSocket closed, reconnecting` が続く場合は後述トラブルシュート。

起動確認:

```bash
docker compose ps
curl -fsS -H "Authorization: Bearer $(grep COMPUTE_NODE_TOKEN .env | cut -d= -f2-)" \
  https://s.mmh-virtual.jp/api/compute/agent/config | head -c 500
echo
```

`ws_url` に `wss://s.mmh-virtual.jp/api/compute/gateway/ws` が含まれること。

---

## 7. 人間（依頼者）への引き渡しチェック

依頼者に次を確認してもらう:

1. 管理画面 **Compute** で当該ノードが **オンライン**
2. Cloudflare Dashboard → Pages `sciencehub` → 環境変数  
   **`COMPUTE_IMAGE_CONVERT_ENABLED` = `1`** を設定（**Agent オンライン確認後のみ**）
3. 画像変換アプリで HEIC 等を 1 枚変換して成功

---

## 8. 再起動・更新手順（運用）

```bash
cd /opt/sciencehub-compute-agent
git -C ScienceHUB pull   # clone した場合
rsync -a --delete ScienceHUB/infra/compute-agent/ ./
docker compose build
docker compose up -d
```

Desktop マシンの **再起動後**も `restart: unless-stopped` でコンテナが上がる。Docker サービス有効化:

```bash
sudo systemctl enable docker
sudo systemctl start docker
```

---

## 9. トラブルシュート

| 現象 | 対処 |
|------|------|
| `WebSocket error` / `500` | `curl -fsSI https://s.mmh-virtual.jp`、プロキシ・DNS。社内ファイアウォールで 443 outbound |
| `unauthorized` on config | トークン誤り・失効 → 管理画面でノード失効し、ペアリングからやり直し |
| Hub で「画像変換用サーバーがダウン」 | Agent 停止 or オフライン。`docker compose logs`。`COMPUTE_IMAGE_CONVERT_ENABLED=1` なのに Agent 無し |
| 変換タイムアウト | マシン負荷・巨大 RAW。ログで `job` 行を確認 |
| `permission denied` on docker | `usermod -aG docker` 後の再ログイン |

ログ保存（報告用）:

```bash
docker compose logs --no-color > ~/compute-agent-logs.txt 2>&1
```

---

## 10. AI エージェント向け禁止事項

- `COMPUTE_GATEWAY_SECRET` を探したり設定しない（不要）
- 本番 Dashboard の Cloudflare ログイン情報を要求・保存しない（人間が `COMPUTE_IMAGE_CONVERT_ENABLED` を触る）
- **`COMPUTE_NODE_TOKEN` をチャット・Issue・スクショに書かない**
- インバウンドポートを開ける変更をしない（不要）

---

## 11. 完了報告テンプレ（依頼者へ）

```text
- ホスト名: <hostname>
- 作業パス: /opt/sciencehub-compute-agent
- 管理画面表示名: <承認時の表示名>
- docker compose ps: running
- WebSocket connected: はい / いいえ
- config API ws_url: wss://s.mmh-virtual.jp/api/compute/gateway/ws
- COMPUTE_IMAGE_CONVERT_ENABLED: 依頼者が 1 にした / 未（オンライン確認待ち）
- 備考: <あれば>
```

---

## 参照

- リポジトリ内: [infra/compute-agent/README.md](../infra/compute-agent/README.md)
- 概要: [docs/compute-agent.md](./compute-agent.md)