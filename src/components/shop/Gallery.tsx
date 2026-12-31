import { useRef, useState } from 'react';
import FadeImage from '../FadeImage';

interface Props {
  title: string;
  urls: string[];
}

/** Vuốt ngang bằng cuộn của trình duyệt, dừng khớp từng ảnh. */
export default function Gallery({ title, urls }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  if (urls.length === 1) {
    return (
      <div className="frame">
        <FadeImage src={urls[0]} alt={title} />
      </div>
    );
  }

  return (
    <div>
      <div
        ref={track}
        className="track"
        role="region"
        aria-label="Ảnh sản phẩm, cuộn ngang để xem"
        tabIndex={0}
        onScroll={({ currentTarget: { scrollLeft, clientWidth } }) =>
          setCurrent(Math.round(scrollLeft / clientWidth))
        }
      >
        {urls.map((url, index) => (
          <div className="frame" key={url}>
            <FadeImage
              src={url}
              alt={`${title}, ảnh ${index + 1}`}
              loading={index === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
      </div>
      <div className="dots">
        {urls.map((url, index) => (
          <button
            key={url}
            type="button"
            aria-label={`Ảnh ${index + 1}`}
            aria-current={index === current ? 'true' : undefined}
            onClick={() => track.current?.scrollTo({ left: index * track.current.clientWidth })}
          />
        ))}
      </div>
    </div>
  );
}
