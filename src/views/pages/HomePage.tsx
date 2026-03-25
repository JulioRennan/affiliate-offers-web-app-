import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { CategoryFilter } from '../components/CategoryFilter';
import { OfferList } from '../components/OfferList';
import { useOffers } from '../../controllers/useOffers';
import { useCategories } from '../../controllers/useCategories';

export function HomePage() {
  const {
    offers,
    filteredOffers,
    loading,
    searchQuery,
    selectedCategory,
    setSearchQuery,
    setSelectedCategory,
  } = useOffers();

  const categories = useCategories(offers);

  return (
    <div className="min-h-screen bg-[#c05621]">
      <Header />

      {/* Content panel — rounded top corners overlapping header */}
      <main className="bg-[#f7f7f7] rounded-tl-[8px] rounded-tr-[12px] -mt-10 flex flex-col gap-6 pt-6 pb-10 min-h-screen">
        {/* Search bar */}
        <div className="px-4">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        {/* Categories */}
        <div className="flex flex-col gap-1">
          <p className="px-4 font-['Roboto',sans-serif] font-medium text-sm text-black tracking-[0.1px]">
            Categorias
          </p>
          <div className="px-4 overflow-x-auto">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          </div>
        </div>

        {/* Offer grid */}
        <OfferList offers={filteredOffers} loading={loading} />
      </main>
    </div>
  );
}
