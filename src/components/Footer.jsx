import { Phone, Mail, Facebook, Instagram, Youtube, Twitter } from 'feather-icons-react';
import { ArrowIcon } from './ProductCarousel';
import { footerLinks } from '../data/productData';

const Footer = () => {
  return (
    <section className="py-0 pt-7">
      <div className="container">
        <div className="row">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="col-6 col-lg-2 mb-3">
              <h5 className="lh-lg fw-bold text-1000">{title}</h5>
              <ul className="list-unstyled mb-md-4 mb-lg-0">
                {links.map((link) => (
                  <li key={link} className="lh-lg">
                    <a className="text-800 text-decoration-none" href="#!">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-sm-6 col-lg-auto ms-auto">
            <h5 className="lh-lg fw-bold text-1000">Signup For The Latest News</h5>
            <div className="row input-group-icon mb-5">
              <div className="col-12">
                <input className="form-control input-box" type="email" placeholder="Enter Email" aria-label="email" />
                <ArrowIcon />
              </div>
            </div>
            <p className="text-800">
              <Phone size={16} className="me-3" />
              <span className="text-800">+9779703900714</span>
            </p>
            <p className="text-800">
              <Mail size={16} className="me-3" />
              <span className="text-800">ephodsclothing@gmail.com</span>
            </p>
          </div>
        </div>
        <div className="border-bottom border-3"></div>
        <div className="row flex-center my-3">
          <div className="col-md-6 order-1 order-md-0">
            <p className="my-2 text-1000 text-center text-md-start">
              &copy; {new Date().getFullYear()} Ephods
            </p>
          </div>
          <div className="col-md-6">
            <div className="text-center text-md-end">
              <a href="#!"><Facebook size={16} className="me-4" /></a>
              <a href="#!"><Instagram size={16} className="me-4" /></a>
              <a href="#!"><Youtube size={16} className="me-4" /></a>
              <a href="#!"><Twitter size={16} className="me-4" /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
