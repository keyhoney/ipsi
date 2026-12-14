/**
 * 로컬 파일을 Cloudflare R2 버킷에 업로드하는 스크립트
 *
 * 사용법:
 *   node --env-file=.env.local scripts/upload-to-r2.mjs <파일경로> [키]
 *
 * 환경변수 (.env.local):
 *   R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME
 *   VITE_R2_PUBLIC_URL (출력 URL 표시용, 선택)
 */
import { readFile } from 'node:fs/promises';
import { basename, extname } from 'node:path';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const CONTENT_TYPES = {
  '.pdf': 'application/pdf',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.xls': 'application/vnd.ms-excel',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.csv': 'text/csv',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.zip': 'application/zip',
  '.txt': 'text/plain',
};

async function main() {
  const filePath = process.argv[2];
  if (!filePath) {
    console.error('사용법: node --env-file=.env.local scripts/upload-to-r2.mjs <파일경로> [키]');
    process.exit(1);
  }

  const {
    R2_ACCOUNT_ID: accountId,
    R2_ACCESS_KEY_ID: accessKeyId,
    R2_SECRET_ACCESS_KEY: secretAccessKey,
    R2_BUCKET_NAME: bucketName = 'admission-materials',
    VITE_R2_PUBLIC_URL: publicUrl,
  } = process.env;

  if (!accountId || !accessKeyId || !secretAccessKey) {
    console.error('R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY 환경변수가 필요합니다. (.env.local 참고)');
    process.exit(1);
  }

  const key = process.argv[3] ?? `${Date.now()}-${basename(filePath)}`;
  const body = await readFile(filePath);
  const contentType = CONTENT_TYPES[extname(filePath).toLowerCase()] ?? 'application/octet-stream';

  const client = new S3Client({
    region: 'auto',
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId, secretAccessKey },
  });

  await client.send(
    new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      Body: body,
      ContentType: contentType,
    }),
  );

  const base = (publicUrl ?? '').replace(/\/$/, '');
  const url = base ? `${base}/${key.split('/').map(encodeURIComponent).join('/')}` : null;
  console.log(`업로드 완료: ${bucketName}/${key}`);
  if (url) console.log(`공개 URL: ${url}`);
  console.log('\n이제 입시 데이터의 admissionFiles.url 에 위 URL을 입력하세요.');
}

main().catch((error) => {
  console.error('업로드 실패:', error);
  process.exit(1);
});
