/** Meshy API v2 client: create tasks and poll until finished. */

const MESHY_BASE = 'https://api.meshy.ai';

/**
 * @param {string} apiKey
 * @param {string} path e.g. `/openapi/v2/image-to-3d`
 * @param {Record<string, unknown>} body
 */
export async function meshyCreate(apiKey, path, body) {
  const response = await fetch(`${MESHY_BASE}${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message =
      typeof data.message === 'string'
        ? data.message
        : JSON.stringify(data);
    throw new Error(`Meshy ${response.status}: ${message}`);
  }
  const retryAfter = Number(response.headers.get('Retry-After')) || 5;
  return { task: data, retryAfter };
}

/**
 * Poll GET /openapi/v2/tasks/:id until terminal status.
 * @param {string} apiKey
 * @param {string} taskId
 * @param {(task: object) => void} [onProgress]
 */
export async function meshyPollTask(apiKey, taskId, onProgress) {
  let waitSec = 5;
  for (;;) {
    const response = await fetch(`${MESHY_BASE}/openapi/v2/tasks/${taskId}`, {
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    const task = await response.json();
    if (!response.ok) {
      throw new Error(`Meshy poll ${response.status}: ${task.message ?? ''}`);
    }
    onProgress?.(task);
    const status = task.status;
    if (status === 'SUCCEEDED' || status === 'FAILED' || status === 'CANCELED') {
      if (status !== 'SUCCEEDED') {
        const err = task.task_error?.message ?? status;
        throw new Error(`Task ${taskId} ${status}: ${err}`);
      }
      return task;
    }
    waitSec = Number(response.headers.get('Retry-After')) || waitSec;
    await sleep(waitSec * 1000);
  }
}

/**
 * @param {string} mime
 * @param {Buffer} buffer
 */
export function toDataUri(mime, buffer) {
  const base64 = buffer.toString('base64');
  return `data:${mime};base64,${base64}`;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Build Image-to-3D body from app mode.
 * @param {{
 *   mode: 'print' | 'lowpoly' | 'ugc',
 *   imageDataUri: string,
 *   texturePrompt?: string,
 *   printWithColor?: boolean,
 *   smartTopology?: 'meshy-t2' | 'meshy-t2.5',
 *   targetPolycount?: number,
 * }} opts
 */
export function buildImageTo3dBody(opts) {
  const base = {
    image_url: opts.imageDataUri,
    target_formats: ['glb'],
    should_remesh: false,
  };

  if (opts.mode === 'print') {
    Object.assign(base, {
      ai_model: 'meshy-7.1',
      should_texture: Boolean(opts.printWithColor),
    });
    if (opts.printWithColor) {
      Object.assign(base, {
        texture_model: 'meshy-7',
        ...(opts.texturePrompt ? { texture_prompt: opts.texturePrompt } : {}),
      });
    }
    return base;
  }

  if (opts.mode === 'lowpoly') {
    const aiModel = opts.smartTopology ?? 'meshy-t2.5';
    return {
      ...base,
      ai_model: aiModel,
      target_polycount: opts.targetPolycount ?? 4000,
      should_texture: true,
      texture_model: 'meshy-n1',
      texture_image_url: opts.imageDataUri,
    };
  }

  // ugc — mass props: meshy-t2 + meshy-n1, default ~4000 faces
  return {
    ...base,
    ai_model: 'meshy-t2',
    target_polycount: opts.targetPolycount ?? 4000,
    should_texture: true,
    texture_model: 'meshy-n1',
    texture_image_url: opts.imageDataUri,
  };
}