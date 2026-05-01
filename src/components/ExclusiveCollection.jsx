import { ArrowIcon } from './ProductCarousel';
import { collectionItems } from '../data/productData';

const ExclusiveCollection = () => {
  return (
    <section id="collection">
      <div className="container">
        <div className="row h-100 g-0">
          <div className="col-md-6">
            <div className="bg-300 p-4 h-100 d-flex flex-column justify-content-center">
              <h4 className="text-800">Exclusive collection 2021</h4>
              <h1 className="fw-semi-bold lh-sm fs-4 fs-lg-5 fs-xl-6">Be exclusive</h1>
              <p className="mb-5 fs-1">
                The best everyday option in a Super Saver range within a reasonable price.
                It is our responsibility to keep you 100 percent stylish. Be smart &amp; trendy with us.
              </p>
              <div className="d-grid gap-2 d-md-block">
                <a className="btn btn-lg btn-dark" href="#" role="button">Explore</a>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card card-span h-100 text-white">
              <img className="card-img h-100" src="/img/gallery/outfit.png" alt="Outfit" />
              <div className="card-img-overlay bg-dark-gradient">
                <div className="d-flex align-items-end justify-content-center h-100">
                  <a className="btn btn-lg text-light fs-1" href="#!" role="button">
                    Outfit <ArrowIcon />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row h-100 g-2 py-1">
          {collectionItems.map((item, idx) => (
            <div key={idx} className="col-md-4">
              <div className="card card-span h-100 text-white">
                <img className="card-img h-100" src={item.image} alt={item.name} />
                <div className="card-img-overlay bg-dark-gradient">
                  <div className="d-flex align-items-end justify-content-center h-100">
                    <a className="btn btn-lg text-light fs-1" href="#!" role="button">
                      {item.name} <ArrowIcon />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExclusiveCollection;
