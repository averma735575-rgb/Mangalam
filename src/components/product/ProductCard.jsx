import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye } from 'lucide-react';
import { calculateDiscount } from '../../utils/calculateDiscount';
import { formatPrice } from '../../utils/formatCurrency';
import { useWishlist } from '../../hooks/useWishlist';
import { SafeImage } from '../common/SafeImage';

export const ProductCard = ({ product, onQuickView }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);
  const discount = calculateDiscount(product.originalPrice, product.sellingPrice);

  const toggleWishlist = (e) => {
    e.preventDefault();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <Link to={`/product/${product.slug}`}>
      <div
        className="product-card card h-full flex flex-col overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
          <div className="product-card-image relative overflow-hidden bg-bg-secondary group">
          <SafeImage
            src={product.images[0]}
            alt={product.name}
            className="product-image transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          {isHovered && product.images[1] && (
            <SafeImage
              src={product.images[1]}
              alt={`${product.name} detail`}
              className="absolute inset-0 product-image"
            />
          )}

          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-col gap-2 md:left-4 md:top-4">
            {product.isNewArrival && (
              <span className="badge badge-new text-[10px] uppercase tracking-wide">New arrival</span>
            )}
            {discount > 0 && (
              <span className="badge badge-sale text-[10px] tracking-wide">{discount}% OFF</span>
            )}
          </div>

          {/* Wishlist Button - Always Visible */}
          <button
            onClick={toggleWishlist}
            className={`absolute right-3 top-3 rounded-full p-2.5 shadow-sm transition-all duration-300 md:right-4 md:top-4 ${
              inWishlist
                ? 'bg-discount text-white'
                : 'bg-white/90 text-text-primary hover:bg-discount hover:text-white'
            }`}
            title={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
            aria-label="Wishlist"
          >
            <Heart size={18} fill={inWishlist ? 'currentColor' : 'none'} />
          </button>

          {/* Hover Actions */}
          <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <button
              onClick={(e) => {
                e.preventDefault();
                onQuickView?.(product);
              }}
              className="btn btn-primary btn-sm flex-center gap-2 rounded-full shadow-lg"
              title="Quick View"
            >
              <Eye size={16} />
              <span className="text-xs">Quick View</span>
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-1 flex-col p-3.5 md:p-4">
          {/* Brand */}
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-text-secondary">
            {product.brand}
          </p>

          {/* Title */}
          <h3 className="mb-2 flex-grow font-body text-sm font-medium leading-5 text-text-primary line-clamp-2">
            {product.name}
          </h3>

          {/* Price Section */}
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-primary md:text-lg">
              {formatPrice(product.sellingPrice)}
            </span>
            {product.originalPrice > product.sellingPrice && (
              <span className="text-xs text-text-secondary line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

        </div>
      </div>
    </Link>
  );
};
