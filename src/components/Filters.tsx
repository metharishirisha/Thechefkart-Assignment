import React from 'react';
import { Search, Leaf } from 'lucide-react';

type MealType = 'STARTER' | 'MAIN COURSE' | 'DESSERT' | 'SIDES';

interface FiltersProps {
  activeCategory: MealType;
  onCategoryChange: (category: MealType) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  vegOnly: boolean;
  onVegOnlyChange: (vegOnly: boolean) => void;
}

const categories: MealType[] = ['STARTER', 'MAIN COURSE', 'DESSERT', 'SIDES'];

const Filters: React.FC<FiltersProps> = ({
  activeCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  vegOnly,
  onVegOnlyChange
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`
              px-6 py-3 rounded-full text-sm font-medium transition-all duration-200
              ${activeCategory === category
                ? 'bg-orange-500 text-white shadow-lg scale-105'
                : 'bg-gray-100 text-gray-700 hover:bg-orange-100 hover:text-orange-600'
              }
            `}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Search and Veg Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search Bar */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search dishes..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
            aria-label="Search dishes by name"
          />
        </div>

        {/* Veg Only Toggle */}
        <div className="flex items-center gap-3 bg-green-50 px-4 py-3 rounded-lg border border-green-100">
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={vegOnly}
              onChange={(e) => onVegOnlyChange(e.target.checked)}
              className="sr-only"
            />
            <div className={`
              relative w-12 h-6 rounded-full transition-colors duration-200
              ${vegOnly ? 'bg-green-500' : 'bg-gray-300'}
            `}>
              <div className={`
                absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200
                ${vegOnly ? 'transform translate-x-6' : ''}
              `} />
            </div>
            <span className="ml-3 text-sm font-medium text-green-700 flex items-center gap-1">
              <Leaf className="w-4 h-4" />
              Veg Only
            </span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Filters;