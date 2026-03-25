import { useMemo } from 'react';
import { Offer } from '../models/offer.model';
import { Category, ALL_CATEGORIES_ID } from '../models/category.model';

const categoryLabels: Record<string, string> = {
  Tech: 'Tecnologia',
  Fashion: 'Moda',
  Home: 'Casa',
  Beauty: 'Beleza',
};

export function useCategories(offers: Offer[]): Category[] {
  return useMemo(() => {
    const uniqueIds = Array.from(new Set(offers.map((o) => o.category)));
    const items: Category[] = uniqueIds.map((id) => ({
      id,
      label: categoryLabels[id] ?? id,
    }));
    return [{ id: ALL_CATEGORIES_ID, label: 'Todos' }, ...items];
  }, [offers]);
}
