import ProductCarousel from './ProductCarousel';
import { bestSellersProducts } from '../data/productData';

const BestSellers = () => {
  return (
    <section className="py-0">
      <div className="container">
        <div className="row h-100">
          <div className="col-lg-7 mx-auto text-center mt-7 mb-5">
            <h5 className="fw-bold fs-3 fs-lg-5 lh-sm">Best Sellers</h5>
          </div>
          <div className="col-12">
            <ProductCarousel id="carouselBestSellers" products={bestSellersProducts} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
