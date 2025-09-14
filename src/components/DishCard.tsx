import React from 'react';
import { Plus, Minus, Eye, Leaf, IndianRupee } from 'lucide-react';
import { Dish } from '../data/mockDishes';

interface DishCardProps {
  dish: Dish;
  onAddDish: (id: number) => void;
  onRemoveDish: (id: number) => void;
  isSelected: boolean;
  onViewIngredients: (dish: Dish) => void;
}

const DishCard: React.FC<DishCardProps> = ({
  dish,
  onAddDish,
  onRemoveDish,
  isSelected,
  onViewIngredients
}) => {
  return (
    <article className={`
      bg-white rounded-xl shadow-sm border transition-all duration-300 hover:shadow-xl hover:-translate-y-1
      ${isSelected ? 'border-orange-300 ring-2 ring-orange-100' : 'border-gray-200'}
    `} role="article" aria-labelledby={`dish-${dish.id}-title`}>
      {/* Image */}
      <div className="relative overflow-hidden rounded-t-xl">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
        
        {/* Veg/Non-veg Indicator */}
        <div className="absolute top-3 left-3">
          <div className={`
            w-6 h-6 border-2 flex items-center justify-center
            ${dish.type === 'VEG' 
              ? 'border-green-500 bg-green-50' 
              : 'border-red-500 bg-red-50'
            }
          `}>
            {dish.type === 'VEG' ? (
              <div className="w-3 h-3 bg-green-500 rounded-full" />
            ) : (
              <div className="w-3 h-3 bg-red-500 rounded-full" />
            )}
          </div>
        </div>

        {/* Price Badge */}
        <div className="absolute top-3 right-3 bg-white bg-opacity-90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
          <IndianRupee className="w-3 h-3 text-gray-600" />
          <span className="text-sm font-semibold text-gray-800">{dish.price}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 id={`dish-${dish.id}-title`} className="font-bold text-lg text-gray-800 line-clamp-1">{dish.name}</h3>
          {dish.type === 'VEG' && (
            <Leaf className="w-5 h-5 text-green-500 flex-shrink-0 ml-2" />
          )}
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {dish.description}
        </p>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onViewIngredients(dish)}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200"
            aria-label={`View ingredients for ${dish.name}`}
          >
            <Eye className="w-4 h-4" />
            <span className="text-sm font-medium">View</span>
          </button>
          
          {isSelected ? (
            <button
              onClick={() => onRemoveDish(dish.id)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200"
              aria-label={`Remove ${dish.name} from selection`}
            >
              <Minus className="w-4 h-4" />
              <span className="text-sm font-medium">Remove</span>
            </button>
          ) : (
            <button
              onClick={() => onAddDish(dish.id)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors duration-200"
              aria-label={`Add ${dish.name} to selection`}
            >
              <Plus className="w-4 h-4" />
              <span className="text-sm font-medium">Add</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default DishCard;