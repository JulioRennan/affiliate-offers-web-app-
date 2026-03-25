import { useState, useEffect, useMemo } from 'react';
import { Offer } from '../models/offer.model';
import { ALL_CATEGORIES_ID } from '../models/category.model';
import { getOffers } from '../services/offer.service';

interface UseOffersReturn {
  offers: Offer[];
  filteredOffers: Offer[];
  loading: boolean;
  searchQuery: string;
  selectedCategory: string;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
}

export function useOffers(): UseOffersReturn {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES_ID);

  useEffect(() => {
    setLoading(true);
    getOffers().then((data) => {
      setOffers(data);
      setLoading(false);
    });
  }, []);

  const filteredOffers = useMemo(() => {
    return offers.filter((offer) => {
      const matchesCategory =
        selectedCategory === ALL_CATEGORIES_ID || offer.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        offer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        offer.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [offers, searchQuery, selectedCategory]);

  return {
    offers,
    filteredOffers,
    loading,
    searchQuery,
    selectedCategory,
    setSearchQuery,
    setSelectedCategory,
  };
}
