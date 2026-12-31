import { useState, type ImgHTMLAttributes } from 'react';

/** Ảnh sản phẩm: có vệt chờ trong lúc tải, tải xong thì hiện dần. */
export default function FadeImage({
  className,
  onLoad,
  onError,
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  // Nhớ theo src để đổi ảnh là chờ lại.
  const [loaded, setLoaded] = useState<typeof props.src>();
  return (
    <img
      {...props}
      className={className ? `fade ${className}` : 'fade'}
      data-loading={loaded === props.src ? undefined : true}
      ref={(img) => {
        if (img?.complete && img.naturalWidth) setLoaded(props.src);
      }}
      onLoad={(event) => {
        setLoaded(props.src);
        onLoad?.(event);
      }}
      onError={(event) => {
        setLoaded(props.src);
        onError?.(event);
      }}
    />
  );
}
