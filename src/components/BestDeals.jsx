import ProductCarousel from './ProductCarousel';
import { bestDealsProducts } from '../data/productData';

const BestDeals = () => {
  return (
    <section className="py-0">
      <div className="container">
        <div className="row h-100">
          <div className="col-lg-7 mx-auto text-center mt-7 mb-5">
            <h5 className="fw-bold fs-3 fs-lg-5 lh-sm">Best Deals</h5>
          </div>
          <div className="col-12">
            <ProductCarousel id="carouselBestDeals" products={bestDealsProducts} />
          </div>
          <div className="col-12 d-flex justify-content-center mt-5">
            <a className="btn btn-lg btn-dark" href="#!">View All</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestDeals;
