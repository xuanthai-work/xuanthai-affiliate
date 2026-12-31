// Dựng sẵn lúc build làm phần chờ, nên không được dùng API của trình duyệt.

export function RowsSkeleton() {
  return (
    <div className="loading">
      <p className="sr-only" role="status">
        Đang tải…
      </p>
      <div className="product-box" aria-hidden="true">
        <ul className="products">
          {Array.from({ length: 6 }, (_, index) => (
            <li key={index}>
              <div className="row-bone">
                <span className="bone photo" />
                <span className="bone text" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="loading">
      <span className="bone pill-bone" aria-hidden="true" />
      <main className="wide">
        <div className="bone title-bone" aria-hidden="true" />
        <div className="counters" aria-hidden="true">
          {Array.from({ length: 4 }, (_, index) => (
            <span className="bone counter-bone" key={index} />
          ))}
        </div>
        <RowsSkeleton />
      </main>
    </div>
  );
}
