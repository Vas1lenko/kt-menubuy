export default function ProductItem({ name, price, count, onInc, onDec }) {
  const maxed = count >= 25;
  const minned = count <= 0;

  return (
    <article className="card">
      <h3 className="card__title">{name}</h3>
      <p className="card__price">Price: {price}</p>

      <div className="card__controls">
        <button className="btn" onClick={onDec} disabled={minned}>-</button>
        <span className="card__count">{count}</span>
        <button className="btn" onClick={onInc} disabled={maxed}>+</button>
      </div>

      {maxed && <p className="card__hint">Макс: 25</p>}
    </article>
  );
}
