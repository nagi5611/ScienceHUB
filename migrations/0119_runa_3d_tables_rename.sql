-- RUNA-3D: meshy_* テーブル名を runa_3d_* に変更（クライアント非公開の内部名）

ALTER TABLE meshy_jobs RENAME TO runa_3d_jobs;
ALTER TABLE meshy_job_chat_logs RENAME TO runa_3d_job_chat_logs;

ALTER TABLE runa_3d_jobs ADD COLUMN thumbnail_r2_key TEXT;