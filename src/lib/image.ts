const MAX_SIDE = 1600;

/** Thu nhỏ để cạnh dài không quá `max`, giữ tỉ lệ, không phóng to. */
export function fitSize(width: number, height: number, max = MAX_SIDE) {
  const scale = Math.min(1, max / Math.max(width, height));
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

/** Vẽ lại ảnh thành JPEG mới. File mới không mang theo EXIF của file gốc. */
export async function toJpeg(file: File): Promise<Blob> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    throw new Error(
      `Không đọc được "${file.name}". Trình duyệt có thể không hỗ trợ định dạng này (ví dụ HEIC), hãy đổi sang JPG hoặc PNG.`,
    );
  }

  const { width, height } = fitSize(bitmap.width, bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (context) {
    context.imageSmoothingQuality = 'high';
    // JPEG không có nền trong suốt, không tô trước thì thành nền đen.
    context.fillStyle = '#fff';
    context.fillRect(0, 0, width, height);
    context.drawImage(bitmap, 0, 0, width, height);
  }
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/jpeg', 0.85),
  );
  if (!context || !blob) throw new Error(`Không xử lý được "${file.name}".`);
  return blob;
}
