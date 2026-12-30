// Dựng sẵn lúc build làm phần chờ, nên không được dùng API của trình duyệt.

export function ListSkeleton() {
  return (
    <div className="loading">
      <p className="sr-only" role="status">
        Đang tải…
      </p>
      <div className="chips" aria-hidden="true">
        <span className="bone" />
        <span className="bone" />
        <span className="bone" />
      </div>
      <div className="search bone" aria-hidden="true" />
      <div className="grid" aria-hidden="true">
        {Array.from({ length: 4 }, (_, index) => (
          <div className="card" key={index}>
            <div className="card-photo bone" />
            <div className="line bone" />
            <div className="line short bone" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="loading">
      <p className="sr-only" role="status">
        Đang tải…
      </p>
      <div className="product" aria-hidden="true">
        <div className="frame bone" />
        <div>
          <div className="line title bone" />
          <div className="line short bone" />
          <div className="line bone" />
          <div className="line bone" />
        </div>
      </div>
    </div>
  );
}
