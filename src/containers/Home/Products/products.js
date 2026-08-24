import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import '../../../../src/App.css';
import ProductBanner from '../../../components/ProductBanner';
import FeaturedProducts from '../../../components/FeaturedProducts';

const Products = () => {
  const location = useLocation();
  const hasScrolled = useRef(false);
  const featuredRef = useRef(null);

  const scrollToFeatured = () => {
    if (featuredRef.current) {
      featuredRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  useEffect(() => {
    if (location.state?.scrollToProducts && !hasScrolled.current) {
      hasScrolled.current = true;
      const timer = setTimeout(() => {
        scrollToFeatured();
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [location]);

  return (
    <div className="App">
      <ProductBanner onShopNow={scrollToFeatured} />
      <div ref={featuredRef}>
        <FeaturedProducts />
      </div>
    </div>
  );
}

export default Products;