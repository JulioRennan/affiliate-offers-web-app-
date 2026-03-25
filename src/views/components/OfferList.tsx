import { Offer } from '../../models/offer.model';
import { OfferCard } from './OfferCard';

interface OfferListProps {
  offers: Offer[];
  loading: boolean;
}

function SkeletonCard() {
  return (
    <div className="bg-white border border-[#e7e0ec] rounded-[4px] overflow-hidden animate-pulse">
      <div className="h-[100px] bg-gray-200" />
      <div className="p-2 flex flex-col gap-2">
        <div className="h-3 bg-gray-200 rounded w-full" />
        <div className="h-3 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-16" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
      </div>
    </div>
  );
}

export function OfferList({ offers, loading }: OfferListProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-[repeat(auto-fill,minmax(140px,170px))] gap-3 px-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (offers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center px-4">
        <span className="text-4xl mb-3">🔍</span>
        <p className="text-[#1a1a1a] font-semibold text-sm font-['Roboto',sans-serif]">
          Nenhuma oferta encontrada
        </p>
        <p className="text-[#49454f] text-xs mt-1 font-['Roboto',sans-serif]">
          Tente ajustar os filtros ou a busca.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(140px,170px))] gap-3 px-4">
      {offers.map((offer) => (
        <OfferCard key={offer.id} offer={offer} />
      ))}
    </div>
  );
}
