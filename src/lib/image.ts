const MAX_SIDE = 1600;
const THUMB_SIDE = 600;

/** Thu nhỏ để cạnh dài không quá `max`, giữ tỉ lệ, không phóng to. */
export function fitSize(width: number, height: number, max = MAX_SIDE) {
  const scale = Math.min(1, max / Math.max(width, height));
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

/** Đường dẫn bản nhỏ của một ảnh: `<uuid>.jpg` thành `<uuid>-thumb.jpg`. */
export function thumbPath(path: string): string {
  return path.replace(/\.jpg$/, '-thumb.jpg');
}

/** Vẽ lại ảnh thành hai JPEG mới. File mới không mang theo EXIF của file gốc. */
export async function toJpegs(file: File): Promise<{ full: Blob; thumb: Blob }> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    throw new Error(
      `Không đọc được "${file.name}". Trình duyệt có thể không hỗ trợ định dạng này (ví dụ HEIC), hãy đổi sang JPG hoặc PNG.`,
    );
  }

  try {
    const full = await draw(bitmap, MAX_SIDE);
    const thumb = await draw(bitmap, THUMB_SIDE);
    if (!full || !thumb) throw new Error(`Không xử lý được "${file.name}".`);
    return { full, thumb };
  } finally {
    bitmap.close();
  }
}

async function draw(bitmap: ImageBitmap, max: number): Promise<Blob | null> {
  const { width, height } = fitSize(bitmap.width, bitmap.height, max);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) return null;
  context.imageSmoothingQuality = 'high';
  // JPEG không có nền trong suốt, không tô trước thì thành nền đen.
  context.fillStyle = '#fff';
  context.fillRect(0, 0, width, height);
  context.drawImage(bitmap, 0, 0, width, height);
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
}
