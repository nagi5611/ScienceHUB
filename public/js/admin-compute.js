/**
 * 管理画面 — Compute Agent
 */

let nodes = [];

/** @param {{ api: typeof fetch, escapeHtml: (s: string) => string }} ctx */
export function bindComputeEvents(ctx) {
  const { api, escapeHtml } = ctx;

  document.getElementById("compute-approve-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const alertEl = document.getElementById("compute-approve-alert");
    const tokenEl = document.getElementById("compute-token-reveal");
    if (alertEl) alertEl.innerHTML = "";
    if (tokenEl) tokenEl.hidden = true;

    const pairingCode = document.getElementById("compute-pairing-code")?.value ?? "";
    const displayName = document.getElementById("compute-display-name")?.value ?? "";

    try {
      const data = await api("/api/admin/compute/nodes/approve", {
        method: "POST",
        body: JSON.stringify({
          pairing_code: pairingCode,
          display_name: displayName,
        }),
      });
      if (tokenEl && data.token) {
        tokenEl.hidden = false;
        tokenEl.innerHTML = `<p class="alert alert-success">承認しました。<code>${escapeHtml(data.token)}</code> を Agent の <code>COMPUTE_NODE_TOKEN</code> に設定して再起動してください。</p>`;
      }
      document.getElementById("compute-pairing-code").value = "";
      await loadComputeNodes(api);
      renderComputeNodes(escapeHtml);
    } catch (err) {
      if (alertEl) {
        alertEl.innerHTML = `<p class="alert alert-error">${escapeHtml(err.message)}</p>`;
      }
    }
  });

  document.getElementById("compute-nodes-tbody")?.addEventListener("click", async (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const id = target.dataset.revokeCompute;
    if (!id) return;
    if (!confirm("このノードを失効しますか？接続は切断されます。")) return;
    try {
      await api(`/api/admin/compute/nodes?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      await loadComputeNodes(api);
      renderComputeNodes(escapeHtml);
    } catch (err) {
      alert(err.message);
    }
  });
}

/** @param {typeof fetch} api */
export async function loadComputeNodes(api) {
  const data = await api("/api/admin/compute/nodes");
  nodes = data.nodes ?? [];
}

/** @param {(s: string) => string} escapeHtml */
export function renderComputeNodes(escapeHtml) {
  const tbody = document.getElementById("compute-nodes-tbody");
  if (!tbody) return;

  if (!nodes.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="cf-empty">登録されたノードはありません</td></tr>';
    return;
  }

  tbody.innerHTML = nodes
    .map((node) => {
      const status = node.online
        ? '<span class="cf-badge">オンライン</span>'
        : node.status === "pending_pairing"
          ? '<span class="cf-badge">承認待ち</span>'
          : '<span class="cf-badge">オフライン</span>';
      const lastSeen = node.last_seen_at
        ? new Date(node.last_seen_at).toLocaleString("ja-JP")
        : "—";
      const revoke =
        node.status !== "revoked"
          ? `<button type="button" class="cf-btn cf-btn-ghost cf-btn-sm" data-revoke-compute="${escapeHtml(node.id)}">失効</button>`
          : "";
      return `<tr>
        <td>${escapeHtml(node.display_name || "—")}</td>
        <td><code>${escapeHtml(node.hostname || "—")}</code></td>
        <td>${node.cpu_cores}</td>
        <td>${status}</td>
        <td>${escapeHtml(lastSeen)}</td>
        <td>${revoke}</td>
      </tr>`;
    })
    .join("");
}

/** @param {typeof fetch} api */
export async function initComputeAdmin(api, escapeHtml) {
  await loadComputeNodes(api);
  renderComputeNodes(escapeHtml);
}