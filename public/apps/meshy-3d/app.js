/** Meshy Image-to-3D フロントエンド */

const imageInput = document.getElementById("imageInput");
const uploadLabel = document.getElementById("uploadLabel");
const preview = document.getElementById("preview");
const generateBtn = document.getElementById("generateBtn");
const progressCard = document.getElementById("progressCard");
const progressMessage = document.getElementById("progressMessage");
const progressBar = document.getElementById("progressBar");
const resultCard = document.getElementById("resultCard");
const downloadLink = document.getElementById("downloadLink");
const thumb = document.getElementById("thumb");
const errorText = document.getElementById("errorText");
const texturePrompt = document.getElementById("texturePrompt");
const printWithColor = document.getElementById("printWithColor");
const runPrintPipeline = document.getElementById("runPrintPipeline");
const smartTopology = document.getElementById("smartTopology");
const targetPolycount = document.getElementById("targetPolycount");

let selectedFile = null;

function currentMode() {
  const checked = document.querySelector('input[name="mode"]:checked');
  return checked?.value ?? "lowpoly";
}

function syncModeUi() {
  const mode = currentMode();
  document.querySelectorAll(".meshy-print-only").forEach((el) => {
    el.hidden = mode !== "print";
  });
  document.querySelectorAll(".meshy-lowpoly-only").forEach((el) => {
    el.hidden = mode !== "lowpoly";
  });
  const showPrompt = mode === "print";
  document.querySelector(".meshy-texture-prompt").hidden = !showPrompt;
  texturePrompt.disabled = !showPrompt || !printWithColor.checked;
}

document.querySelectorAll('input[name="mode"]').forEach((el) => {
  el.addEventListener("change", syncModeUi);
});
printWithColor.addEventListener("change", syncModeUi);
syncModeUi();

function setFile(file) {
  if (!file || !file.type.startsWith("image/")) return;
  selectedFile = file;
  generateBtn.disabled = false;
  const url = URL.createObjectURL(file);
  preview.src = url;
  preview.hidden = false;
  uploadLabel.textContent = file.name;
}

imageInput.addEventListener("change", () => {
  const file = imageInput.files?.[0];
  if (file) setFile(file);
});

const uploadArea = document.querySelector(".meshy-upload");
uploadArea.addEventListener("dragover", (e) => {
  e.preventDefault();
});
uploadArea.addEventListener("drop", (e) => {
  e.preventDefault();
  const file = e.dataTransfer.files?.[0];
  if (file) setFile(file);
});
uploadArea.addEventListener("click", () => imageInput.click());

async function pollJob(jobId) {
  for (;;) {
    const res = await fetch(`/api/meshy/jobs/${jobId}`, { credentials: "include" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || data.message || `HTTP ${res.status}`);
    }
    progressMessage.textContent = data.message ?? data.status ?? "処理中…";
    progressBar.value = data.progress ?? 0;

    if (data.status === "succeeded") {
      return data;
    }
    if (data.status === "failed") {
      throw new Error(data.error || "生成に失敗しました");
    }
    await new Promise((r) => setTimeout(r, 4000));
  }
}

generateBtn.addEventListener("click", async () => {
  if (!selectedFile) return;

  generateBtn.disabled = true;
  progressCard.hidden = false;
  resultCard.hidden = false;
  downloadLink.hidden = true;
  thumb.hidden = true;
  errorText.hidden = true;
  progressBar.value = 0;
  progressMessage.textContent = "アップロード中…";

  const form = new FormData();
  form.append("image", selectedFile);
  form.append("mode", currentMode());
  if (currentMode() === "print") {
    if (printWithColor.checked) form.append("printWithColor", "true");
    if (runPrintPipeline.checked) form.append("runPrintPipeline", "true");
    const prompt = texturePrompt.value.trim();
    if (prompt) form.append("texturePrompt", prompt);
  }
  if (currentMode() === "lowpoly") {
    form.append("smartTopology", smartTopology.value);
    form.append("targetPolycount", String(targetPolycount.value || 4000));
  }
  if (currentMode() === "ugc") {
    form.append("targetPolycount", "4000");
  }

  try {
    const res = await fetch("/api/meshy/generate", {
      method: "POST",
      body: form,
      credentials: "include",
    });
    const start = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(start.error || start.message || `HTTP ${res.status}`);
    }
    const result = await pollJob(start.jobId);
    if (result.glbUrl) {
      downloadLink.href = result.glbUrl;
      downloadLink.hidden = false;
    }
    if (result.thumbnailUrl) {
      thumb.src = result.thumbnailUrl;
      thumb.hidden = false;
    }
    progressMessage.textContent = "完了";
    progressBar.value = 100;
  } catch (err) {
    errorText.textContent = err instanceof Error ? err.message : String(err);
    errorText.hidden = false;
    progressMessage.textContent = "エラー";
  } finally {
    generateBtn.disabled = !selectedFile;
  }
});