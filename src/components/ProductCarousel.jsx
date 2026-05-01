import { useState } from 'react';

const ArrowIcon = () => (
  <svg className="bi bi-arrow-right-short" xmlns="http://www.w3.org/2000/svg" width="23" height="23" fill="currentColor" viewBox="0 0 16 16">
    <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
  </svg>
);

// Standard product card with image on top, name/price below
const StandardCard = ({ product }) => (
  <div className="col-sm-6 col-md-3 mb-3 mb-md-0 h-100">
    <div className="card card-span h-100 text-white">
      <img className="img-fluid h-100" src={product.image} alt={product.name} />
      <div className="card-img-overlay ps-0"></div>
      <div className="card-body ps-0 bg-200">
        <h5 className="fw-bold text-1000 text-truncate">{product.name}</h5>
        <div className="fw-bold">
          <span className="text-600 me-2 text-decoration-line-through">{product.oldPrice}</span>
          <span className={product.priceClass || 'text-primary'}>{product.newPrice}</span>
        </div>
      </div>
      <a className="stretched-link" href="#"></a>
    </div>
  </div>
);

// Overlay card with name/price overlaid on image
const OverlayCard = ({ product }) => (
  <div className="col-sm-6 col-md-3 mb-3 mb-md-0 h-100">
    <div className="card card-span h-100 text-white">
      <img className="card-img h-100" src={product.image} alt={product.name} />
      <div className="card-img-overlay bg-dark-gradient d-flex flex-column-reverse">
        <h6 className="text-primary">{product.price}</h6>
        <p className="text-400 fs-1">{product.subtitle}</p>
        <h4 className="text-light">{product.name}</h4>
      </div>
      <a className="stretched-link" href="#"></a>
    </div>
  </div>
);

const ProductCarousel = ({ id, products, variant = 'standard', colClass = '' }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  // Repeat products to create multiple carousel slides (matching original)
  const slides = [0, 1, 2, 3];

  const handlePrev = () => setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const handleNext = () => setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  const CardComponent = variant === 'overlay' ? OverlayCard : StandardCard;

  return (
    <div className="carousel slide" id={id} data-bs-touch="false" data-bs-interval="false">
      <div className="carousel-inner">
        {slides.map((_, slideIdx) => (
          <div key={slideIdx} className={`carousel-item ${slideIdx === activeIndex ? 'active' : ''}`}>
            <div className="row h-100 align-items-center g-2">
              {products.map((product, idx) => (
                <CardComponent key={idx} product={product} colClass={colClass} />
              ))}
            </div>
          </div>
        ))}
        <div className="row">
          <button className="carousel-control-prev" type="button" onClick={handlePrev}>
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" onClick={handleNext}>
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export { ArrowIcon };
export default ProductCarousel;
