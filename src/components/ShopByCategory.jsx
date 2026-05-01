import { useState } from 'react';
import ProductCarousel from './ProductCarousel';
import { womenCategories, menCategories } from '../data/productData';

const ShopByCategory = () => {
  const [activeGender, setActiveGender] = useState('women');
  const [activeWomenCategory, setActiveWomenCategory] = useState('T-Shirt');
  const [activeMenCategory, setActiveMenCategory] = useState('T-Shirt');

  const categories = activeGender === 'women' ? womenCategories : menCategories;
  const activeCategory = activeGender === 'women' ? activeWomenCategory : activeMenCategory;
  const setActiveCategory = activeGender === 'women' ? setActiveWomenCategory : setActiveMenCategory;
  const categoryNames = Object.keys(categories);

  return (
    <section id="categoryWomen">
      <div className="container">
        <div className="row h-100">
          <div className="col-lg-7 mx-auto text-center mb-6">
            <h5 className="fw-bold fs-3 fs-lg-5 lh-sm mb-3">Shop By Category</h5>
          </div>
          <div className="col-12">
            <nav>
              {/* Gender tabs */}
              <div className="nav nav-tabs majestic-tabs mb-4 justify-content-center" role="tablist">
                <button
                  className={`nav-link ${activeGender === 'women' ? 'active' : ''}`}
                  type="button"
                  role="tab"
                  onClick={() => setActiveGender('women')}
                >
                  For Women
                </button>
                <button
                  className={`nav-link ${activeGender === 'men' ? 'active' : ''}`}
                  type="button"
                  role="tab"
                  onClick={() => setActiveGender('men')}
                >
                  For Men
                </button>
              </div>

              {/* Category pills */}
              <div className="tab-content">
                <div className="tab-pane fade show active" role="tabpanel">
                  <ul className="nav nav-pills justify-content-center mb-5" role="tablist">
                    {categoryNames.map((cat) => (
                      <li key={cat} className="nav-item" role="presentation">
                        <button
                          className={`nav-link ${activeCategory === cat ? 'active' : ''}`}
                          type="button"
                          role="tab"
                          onClick={() => setActiveCategory(cat)}
                        >
                          {cat}
                        </button>
                      </li>
                    ))}
                  </ul>

                  {/* Product carousel for active category */}
                  <div className="tab-content">
                    <div className="tab-pane fade show active" role="tabpanel">
                      <ProductCarousel
                        id={`carousel-${activeGender}-${activeCategory.replace(/\s/g, '')}`}
                        products={categories[activeCategory]}
                        key={`${activeGender}-${activeCategory}`}
                      />
                      <div className="col-12 d-flex justify-content-center mt-5">
                        <a className="btn btn-lg btn-dark" href="#!">View All</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopByCategory;
