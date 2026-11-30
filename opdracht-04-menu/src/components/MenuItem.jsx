function MenuItem({ title, price, img, desc }) {
  return (
    <article className="menu-item">
      <img src={img} alt={title} />
      <div className="menu-item__details">
        <div className="menu-item__heading">
          <h2>{title}</h2>
          <h3>€{price}</h3>
        </div>
        <p>{desc}</p>
      </div>
    </article>
  );
}

export default MenuItem;
