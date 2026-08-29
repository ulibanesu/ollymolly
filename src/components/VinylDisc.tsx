type VinylDiscProps = {
  cover: string;
  title: string;
  className?: string;
};

export function VinylDisc({ cover, title, className = "" }: VinylDiscProps) {
  return (
    <div className={`vinyl ${className}`}>
      <div className="vinyl-disc" aria-hidden>
        <div
          className="vinyl-platter"
          style={{ backgroundImage: `url(${cover})` }}
        >
          <span className="vinyl-grooves" />
          <span className="vinyl-ring" />
          <span
            className="vinyl-label"
            style={{ backgroundImage: `url(${cover})` }}
          />
          <span className="vinyl-hole" />
        </div>
      </div>
      <img src={cover} alt={title} className="vinyl-sleeve" />
    </div>
  );
}
