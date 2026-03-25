export interface Offer {
  id: string;
  title: string;
  description: string;
  category: string;
  originalPrice: number;
  discountPercent: number;
  affiliateUrl: string;
  imageUrl?: string;
}

export function getFinalPrice(offer: Offer): number {
  return offer.originalPrice * (1 - offer.discountPercent / 100);
}
