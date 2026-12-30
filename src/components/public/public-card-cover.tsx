export function PublicCardCover({ src, alt }: { src: string | null | undefined; alt: string }) {
  return (
    <div className="public-card-cover">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      ) : (
        <div className="public-card-cover-placeholder" aria-hidden="true">
          <span>Cover image not available</span>
        </div>
      )}
    </div>
  );
}
