import { Category } from '../../models/category.model';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
      {categories.map((category) => {
        const isSelected = category.id === selectedCategory;
        return (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className={`
              shrink-0 h-8 flex items-center justify-center rounded-[8px] text-sm font-medium
              font-['Roboto',sans-serif] tracking-[0.1px] transition-colors cursor-pointer
              ${isSelected
                ? 'bg-[#c05621] text-white pl-2 pr-4 gap-2'
                : 'bg-white border border-[#cac4d0] text-[#49454f] px-4'
              }
            `}
          >
            {isSelected && (
              <svg className="size-[18px] shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
            )}
            <span>{category.label}</span>
          </button>
        );
      })}
    </div>
  );
}
