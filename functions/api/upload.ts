/**
 * Cloudflare Pages Function: POST /api/upload
 *
 * 입시 자료 파일을 R2 버킷에 업로드합니다.
 * - multipart/form-data: file (필수), key (선택, 없으면 "{timestamp}-{파일명}")
 * - 헤더: x-upload-token = 환경변수 UPLOAD_TOKEN 과 일치해야 함
 * 환경변수: R2_BUCKET(바인딩), UPLOAD_TOKEN, R2_PUBLIC_URL(선택)
 */

interface R2BucketLike {
  put(
    key: string,
    value: ArrayBuffer,
    options?: { httpMetadata?: { contentType?: string } },
  ): Promise<unknown>;
}

interface Env {
  R2_BUCKET: R2BucketLike;
  UPLOAD_TOKEN?: string;
  R2_PUBLIC_URL?: string;
}

export async function onRequestPost(context: {
  request: Request;
  env: Env;
}): Promise<Response> {
  const { request, env } = context;

  const token = request.headers.get('x-upload-token');
  if (!env.UPLOAD_TOKEN || token !== env.UPLOAD_TOKEN) {
    return Response.json({ error: 'unauthorized' }, { status: 401 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: 'multipart/form-data 본문이 필요합니다.' }, { status: 400 });
  }

  const file = form.get('file');
  if (!(file instanceof File)) {
    return Response.json({ error: 'file 필드가 필요합니다.' }, { status: 400 });
  }

  const keyField = form.get('key');
  const key =
    typeof keyField === 'string' && keyField.trim()
      ? keyField.trim()
      : `${Date.now()}-${file.name}`;

  await env.R2_BUCKET.put(key, await file.arrayBuffer(), {
    httpMetadata: { contentType: file.type || 'application/octet-stream' },
  });

  const base = (env.R2_PUBLIC_URL ?? '').replace(/\/$/, '');
  const encodedKey = key.split('/').map(encodeURIComponent).join('/');
  const url = base ? `${base}/${encodedKey}` : null;

  return Response.json({ key, url });
}
