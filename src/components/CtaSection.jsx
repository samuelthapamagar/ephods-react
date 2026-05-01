import { useState, useEffect } from 'react';
import { ArrowIcon } from './ProductCarousel';
import { ctaCities } from '../data/productData';

const CtaSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ctaCities.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => setActiveIndex((prev) => (prev === 0 ? ctaCities.length - 1 : prev - 1));
  const handleNext = () => setActiveIndex((prev) => (prev === ctaCities.length - 1 ? 0 : prev + 1));

  return (
    <section className="py-11">
      <div
        className="bg-holder overlay overlay-0"
        style={{
          backgroundImage: 'url(/img/gallery/cta.png)',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      ></div>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="carousel slide carousel-fade" id="carouseCta">
              <div className="carousel-inner">
                {ctaCities.map((city, idx) => (
                  <div key={idx} className={`carousel-item ${idx === activeIndex ? 'active' : ''}`}>
                    <div className="row h-100 align-items-center g-2">
                      <div className="col-12">
                        <div className="text-light text-center py-2">
                          <h5 className="display-4 fw-normal text-400 mb-4">visit our Outlets in</h5>
                          <h1 className="display-1 text-white fw-normal mb-8">{city}</h1>
                          <a className="btn btn-lg text-light fs-1" href="#!" role="button">
                            See Addresses <ArrowIcon />
                          </a>
                        </div>
                      </div>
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
