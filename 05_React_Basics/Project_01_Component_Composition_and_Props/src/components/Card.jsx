export default function Card({ h2, h3, tag, isFavorite, onToggleFavorite }) {
  return (
    <article className="promo-card">
      <div className="card-top">
        <span className="tag">{tag}</span>
        <button
          type="button"
          className={`fav-btn ${isFavorite ? 'active' : ''}`}
          onClick={onToggleFavorite}
          aria-pressed={isFavorite}
        >
          {isFavorite ? '★ Saved' : '☆ Save'}
        </button>
      </div>
      <h2>{h2}</h2>
      <h3>{h3}</h3>
    </article>
  );
}
