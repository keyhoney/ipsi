/**
 * Cloudflare R2 파일 액세스 유틸리티
 *
 * - 공개 URL은 VITE_R2_PUBLIC_URL 환경변수로 설정합니다. (예: https://pub-xxx.r2.dev)
 * - 업로드용 S3 클라이언트는 서버 측(Cloudflare Pages Functions)에서만 사용해야 합니다.
 *   클라이언트 코드에 secret key를 절대 포함하지 마세요.
 */

export function getR2PublicUrl(fileKey: string): string {
  const baseUrl = import.meta.env.VITE_R2_PUBLIC_URL ?? 'https://pub-xxx.r2.dev';
  // 앞뒤 슬래시 정리
  const cleanBase = baseUrl.replace(/\/$/, '');
  const cleanKey = fileKey.replace(/^\//, '');
  return `${cleanBase}/${cleanKey}`;
}

/**
 * 파일 확장자로 아이콘/라벨 매핑
 */
export function getFileTypeLabel(fileName: string): string {
  const ext = fileName.split('.').pop()?.toLowerCase() ?? '';
  if (ext === 'pdf') return 'PDF';
  if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext)) return '이미지';
  if (['xls', 'xlsx', 'csv'].includes(ext)) return '엑셀';
  if (['doc', 'docx'].includes(ext)) return '문서';
  if (ext === 'zip') return '압축파일';
  return ext.toUpperCase() || '파일';
}
