import { Offer, getFinalPrice } from '../../models/offer.model';

interface OfferCardProps {
  offer: Offer;
}

function formatPrice(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

const categoryPlaceholder: Record<string, string> = {
  Tech: 'bg-slate-100',
  Fashion: 'bg-pink-50',
  Home: 'bg-green-50',
  Beauty: 'bg-rose-50',
};

const categoryEmoji: Record<string, string> = {
  Tech: '💻',
  Fashion: '👗',
  Home: '🏠',
  Beauty: '💄',
};

export function OfferCard({ offer }: OfferCardProps) {
  const finalPrice = getFinalPrice(offer);
  const placeholderBg = categoryPlaceholder[offer.category] ?? 'bg-gray-50';
  const emoji = categoryEmoji[offer.category] ?? '🏷️';

  return (
    <a
      href={offer.affiliateUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-white border border-[#e7e0ec] rounded-[4px] flex flex-col overflow-hidden active:opacity-80 transition-opacity max-w-[170px] w-full"
    >
      {/* Image area */}
      <div className={`h-[100px] rounded-tl-[4px] rounded-tr-[4px] shrink-0 relative ${placeholderBg} flex items-center justify-center`}>
        {offer.imageUrl ? (
          <img
            src={offer.imageUrl}
            alt={offer.title}
            className="absolute inset-0 size-full object-contain rounded-tl-[4px] rounded-tr-[4px]"
          />
        ) : (
          <span className="text-4xl opacity-60">{emoji}</span>
        )}
      </div>

      {/* Content area */}
      <div className="flex flex-col gap-1 p-2 flex-1">
        {/* Title */}
        <p className="font-['Poppins',sans-serif] font-semibold text-[10px] text-[#1a1a1a] leading-normal flex-1 line-clamp-3">
          {offer.title}
        </p>

        {/* Discount badge */}
        <div className="w-fit bg-[#b3261e] rounded-[2px] px-3 flex items-center justify-center py-1">
          <span className="font-['Poppins',sans-serif] font-medium text-[10px] text-white whitespace-nowrap leading-none">
            -{offer.discountPercent}% off
          </span>
        </div>

        {/* Price row */}
        <div className="flex items-center gap-1 overflow-hidden">
          <span className="font-['Poppins',sans-serif] font-semibold text-[12px] text-[#1a1a1a] whitespace-nowrap shrink-0">
            {formatPrice(finalPrice)}
          </span>
          <span className="font-['Poppins',sans-serif] font-semibold text-[10px] text-[#c7c7cc] line-through whitespace-nowrap shrink-0">
            {formatPrice(offer.originalPrice)}
          </span>
        </div>
      </div>
    </a>
  );
}
