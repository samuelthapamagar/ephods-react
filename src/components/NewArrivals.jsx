import ProductCarousel from './ProductCarousel';
import { newArrivalsProducts } from '../data/productData';

const NewArrivals = () => {
  return (
    <section className="py-0">
      <div className="container">
        <div className="row h-100">
          <div className="col-lg-7 mx-auto text-center mb-6">
            <h5 className="fs-3 fs-lg-5 lh-sm mb-3">Checkout New Arrivals</h5>
          </div>
          <div className="col-12">
            <ProductCarousel
              id="carouselNewArrivals"
              products={newArrivalsProducts}
              variant="overlay"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
