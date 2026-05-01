import 'bootstrap/dist/css/bootstrap.min.css';
import './theme.css';
import './App.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HeroBanner from './components/HeroBanner';
import BestDeals from './components/BestDeals';
import ExclusiveCollection from './components/ExclusiveCollection';
import NewArrivals from './components/NewArrivals';
import ShopByCategory from './components/ShopByCategory';
import BestSellers from './components/BestSellers';
import Outlet from './components/Outlet';
import FormalLooks from './components/FormalLooks';
import BlogSection from './components/BlogSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';

function App() {
  return (
    <main className="main" id="top">
      <Navbar />
      <Hero />
      <HeroBanner />
      <BestDeals />
      <ExclusiveCollection />
      <NewArrivals />
      <ShopByCategory />
      <BestSellers />
      <Outlet />
      <FormalLooks />
      <BlogSection />
      <CtaSection />
      <Footer />
    </main>
  );
}

export default App;
