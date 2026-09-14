import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Listing } from '../types/listing';
import { getImageUrl } from '../api/listings';
import { useAuth } from '../hooks/useAuth';
import { WishlistButton } from './WishlistButton';
import { SignInOverlay } from './SignInOverlay';
import { ContactMethodLink } from './ContactMethodLink';
import { CategoryIcon } from '../utils/categoryIcons';

interface ListingCardProps {
  listing: Listing;
}

export const ListingCard = ({ listing }: ListingCardProps) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showSignIn, setShowSignIn] = useState(false);

  const mainImage = listing.image_urls.length > 0
    ? getImageUrl(listing.image_urls[0])
    : null;

  const typeColor = {
    sell: 'bg-accent-300 text-accent-900',
    free: 'bg-white text-primary-900',
  }[listing.listing_type];

  const handleViewContact = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowSignIn(true);
  };

  return (
    <>
      <div
        onClick={() => navigate(`/listings/${listing.id}`)}
        className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl cursor-pointer"
      >
        <div className="relative aspect-square w-full overflow-hidden bg-gray-50">
          {mainImage ? (
            <img
              src={mainImage}
              alt={listing.title}
              className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-gray-300">
              <CategoryIcon slug={listing.category?.slug} className="h-16 w-16" />
            </div>
          )}
          <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${typeColor}`}>
            {listing.listing_type}
          </span>

          <div
            className="absolute right-3 top-3 z-10"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <WishlistButton listing_id={listing.id} size="sm" />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <h3 className="line-clamp-2 text-sm font-bold text-gray-900 group-hover:text-primary-600 mb-1">
            {listing.title}
          </h3>
          <span className="text-lg font-extrabold text-gray-900">
            {listing.listing_type === 'free'
              ? 'FREE'
              : listing.price === null
                ? 'Price on request'
                : `₹${listing.price.toLocaleString('en-IN')}`
            }
          </span>

          <div className="mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-6 w-6 rounded-full bg-primary-100 flex items-center justify-center text-xs font-bold text-primary-700">
                {listing.seller?.name.charAt(0)}
              </div>
              <span className="text-xs font-medium text-gray-500 truncate">
                {listing.seller?.name}
              </span>
            </div>

            {user ? (
              listing.seller?.contact_method ? (
                <ContactMethodLink contactMethod={listing.seller.contact_method} compact />
              ) : (
                <div className="w-full rounded-lg bg-gray-50 py-1.5 text-center text-xs font-medium text-gray-500">
                  Open listing for details
                </div>
              )
            ) : (
              <button
                type="button"
                onClick={handleViewContact}
                className="w-full rounded-lg bg-primary-50 py-1.5 text-xs font-bold text-primary-700 hover:bg-primary-100 transition"
              >
                View contact
              </button>
            )}
          </div>
        </div>
      </div>

      <SignInOverlay isOpen={showSignIn} onClose={() => setShowSignIn(false)} />
    </>
  );
};
