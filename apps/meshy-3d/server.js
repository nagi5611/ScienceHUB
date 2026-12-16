/** Minimal server: image upload → Meshy Image-to-3D → optional print analyze/repair → GLB URL. */
import express from 'express';
import multer from 'multer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildImageTo3dBody,
  meshyCreate,
  meshyPollTask,
  toDataUri,
} from './lib/meshy.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3920;
const HOST = process.env.HOST || '127.0.0.1';

const ALLOWED_IMAGE_MIMES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 20 * 1024 * 1024,
    files: 1,
    fields: 32,
    parts: 40,
  },
  fileFilter(_req, file, cb) {
    const mime = (file.mimetype || '').toLowerCase();
    if (ALLOWED_IMAGE_MIMES.has(mime)) {
      cb(null, true);
      return;
    }
    cb(new Error(`unsupported image type: ${mime || 'unknown'}`));
  },
});

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function requireApiKey() {
  const key = process.env.MESHY_API_KEY;
  if (!key) {
    throw new Error('MESHY_API_KEY is not set');
  }
  return key;
}

/** @param {unknown} err */
function uploadErrorMessage(err) {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return 'image file too large (max 20MB)';
    }
    if (err.code === 'LIMIT_FILE_COUNT' || err.code === 'LIMIT_UNEXPECTED_FILE') {
      return 'only one image file field is allowed';
    }
    if (err.code === 'LIMIT_FIELD_COUNT' || err.code === 'LIMIT_PART_COUNT') {
      return 'too many form fields';
    }
    return err.message;
  }
  if (err instanceof Error) {
    return err.message;
  }
  return 'upload failed';
}

/** SSE-style progress via JSON chunks on a single long poll response is heavy; use status endpoint instead. */
const jobs = new Map();

app.post('/api/generate', (req, res) => {
  upload.single('image')(req, res, async (uploadErr) => {
    if (uploadErr) {
      res.status(400).json({ error: uploadErrorMessage(uploadErr) });
      return;
    }

    try {
      const apiKey = requireApiKey();
      const file = req.file;
      if (!file) {
        res.status(400).json({ error: 'image file required' });
        return;
      }

      const mode = req.body.mode ?? 'ugc';
      if (!['print', 'lowpoly', 'ugc'].includes(mode)) {
        res.status(400).json({ error: 'invalid mode' });
        return;
      }

      const texturePrompt = (req.body.texturePrompt ?? '').trim();
      const printWithColor = req.body.printWithColor === 'true' || req.body.printWithColor === true;
      const runPrintPipeline =
        req.body.runPrintPipeline === 'true' || req.body.runPrintPipeline === true;
      const smartTopology =
        req.body.smartTopology === 'meshy-t2' ? 'meshy-t2' : 'meshy-t2.5';
      const targetPolycount = Number(req.body.targetPolycount) || 4000;

      if (mode === 'print' && texturePrompt && !printWithColor) {
        res.status(400).json({
          error: 'texture_prompt requires color print (meshy-7)',
        });
        return;
      }

      const mime = file.mimetype || 'image/png';
      const imageDataUri = toDataUri(mime, file.buffer);

      const jobId = crypto.randomUUID();
      jobs.set(jobId, { status: 'starting', progress: 0 });
      res.json({ jobId });

      runJob(jobId, {
        apiKey,
        mode,
        imageDataUri,
        texturePrompt,
        printWithColor,
        runPrintPipeline,
        smartTopology,
        targetPolycount,
      }).catch((err) => {
        jobs.set(jobId, {
          status: 'failed',
          error: err.message,
        });
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'request failed';
      res.status(500).json({ error: message });
    }
  });
});

app.get('/api/jobs/:id', (req, res) => {
  const job = jobs.get(req.params.id);
  if (!job) {
    res.status(404).json({ error: 'unknown job' });
    return;
  }
  res.json(job);
});

/**
 * @param {string} jobId
 * @param {object} opts
 */
async function runJob(jobId, opts) {
  const set = (patch) => jobs.set(jobId, { ...jobs.get(jobId), ...patch });

  set({ status: 'image-to-3d', message: 'Generating 3D mesh…' });

  const body = buildImageTo3dBody({
    mode: opts.mode,
    imageDataUri: opts.imageDataUri,
    texturePrompt: opts.texturePrompt,
    printWithColor: opts.printWithColor,
    smartTopology: opts.smartTopology,
    targetPolycount: opts.targetPolycount,
  });

  const { task: created } = await meshyCreate(
    opts.apiKey,
    '/openapi/v2/image-to-3d',
    body,
  );

  const imageTask = await meshyPollTask(opts.apiKey, created.id, (t) => {
    set({ progress: t.progress ?? 0, message: `Image-to-3D: ${t.status}` });
  });

  let finalTask = imageTask;
  let analyzeTask = null;

  if (opts.mode === 'print' && opts.runPrintPipeline) {
    set({ status: 'print-analyze', message: 'Analyzing printability…' });
    const { task: analyzeCreated } = await meshyCreate(
      opts.apiKey,
      '/openapi/v2/print/analyze',
      { input_task_id: imageTask.id },
    );
    analyzeTask = await meshyPollTask(opts.apiKey, analyzeCreated.id, (t) => {
      set({ progress: t.progress ?? 0, message: `Analyze: ${t.status}` });
    });

    set({ status: 'print-repair', message: 'Repairing for 3D print…' });
    const repairInputId = analyzeTask.id;
    const { task: repairCreated } = await meshyCreate(
      opts.apiKey,
      '/openapi/v2/print/repair',
      { input_task_id: repairInputId },
    );
    finalTask = await meshyPollTask(opts.apiKey, repairCreated.id, (t) => {
      set({ progress: t.progress ?? 0, message: `Repair: ${t.status}` });
    });
  }

  const glbUrl =
    finalTask.output?.model_urls?.glb ??
    finalTask.output?.model_urls?.glb?.url;

  const glb =
    typeof glbUrl === 'string'
      ? glbUrl
      : finalTask.output?.model_urls?.glb;

  set({
    status: 'succeeded',
    progress: 100,
    message: 'Done',
    glbUrl: typeof glb === 'string' ? glb : glbUrl,
    taskIds: {
      imageTo3d: imageTask.id,
      analyze: analyzeTask?.id ?? null,
      final: finalTask.id,
    },
    analyze: analyzeTask?.output ?? null,
    thumbnailUrl: finalTask.output?.thumbnail_url ?? imageTask.output?.thumbnail_url,
  });
}

app.listen(PORT, HOST, () => {
  console.log(`RUNA-3D standalone listening on http://${HOST}:${PORT}`);
});