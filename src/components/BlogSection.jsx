import { Eye, Heart, CornerUpRight } from 'feather-icons-react';
import { ArrowIcon } from './ProductCarousel';
import { blogPosts } from '../data/productData';

const BlogCard = ({ post }) => (
  <div className="col-sm-9 col-md-4 mb-3 mb-md-0 h-100">
    <div className="card card-span text-white h-100">
      <img className="img-card h-100" src={post.image} alt={post.title} />
      <div className="card-body px-xl-5 px-md-3 pt-0 pb-7">
        <div className="d-flex justify-content-between align-items-center bg-100 mt-n5 me-auto">
          <img src={post.authorImage} width="60" alt={post.author} />
          <div className="d-flex flex-1 justify-content-around">
            <span className="text-900 text-center">
              <Eye size={16} /><span className="text-900 ms-2">{post.views}</span>
            </span>
            <span className="text-900 text-center">
              <Heart size={16} /><span className="text-900 ms-2">{post.likes}</span>
            </span>
            <span className="text-900 text-center">
              <CornerUpRight size={16} /><span className="text-900 ms-2">{post.shares}</span>
            </span>
          </div>
        </div>
        <h6 className="text-900 mt-3">
          {post.author} . <span className="fw-normal">{post.role}</span>
        </h6>
        <h3 className="fw-bold text-1000 mt-5 text-truncate">{post.title}</h3>
        <p className="text-900 mt-3">{post.excerpt}</p>
        <a className="btn btn-lg text-900 fs-1 px-0 hvr-icon-forward" href="#!" role="button">
          Read more <ArrowIcon />
        </a>
      </div>
    </div>
  </div>
);

const BlogSection = () => {
  return (
    <section className="py-0 pb-8">
      <div className="container-fluid container-lg">
        <div className="row h-100 g-2 justify-content-center">
          {blogPosts.map((post, idx) => (
            <BlogCard key={idx} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
