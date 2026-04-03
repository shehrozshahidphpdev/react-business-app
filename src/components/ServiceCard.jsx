
function ServiceCard({ id, icon, title, description }) {
  return (
    <article className="card" key={id}>
      <div className="card__icon">
        {console.log(icon)}
        <img src={icon} alt="service-icon" height={86} width={86} />
      </div>
      <h3 className="card__title">
        {title}
      </h3>
      <p className="card__description">
        {description}
      </p>
      <div className="card__footer">
        <a href="#" className="card__link read-more-btn">read more
          <span className="read-more-icon">
            <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.19056 0.937715L6.91198 0.226013C7.21744 -0.0753378 7.71139 -0.0753378 8.01361 0.226013L14.3309 6.455C14.6364 6.75635 14.6364 7.24365 14.3309 7.54179L8.01361 13.774C7.70814 14.0753 7.2142 14.0753 6.91198 13.774L6.19056 13.0623C5.88184 12.7577 5.88834 12.2608 6.20356 11.9627L10.1194 8.28234H0.779913C0.347711 8.28234 0 7.93932 0 7.51294V6.48706C0 6.06068 0.347711 5.71766 0.779913 5.71766H10.1194L6.20356 2.03733C5.88509 1.73918 5.87859 1.24227 6.19056 0.937715Z" fill="#004972" />
            </svg>
          </span>
        </a>

      </div>

    </article>
  );
}

export default ServiceCard;
