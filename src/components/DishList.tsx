import React from 'react';
import DishCard from './DishCard';
import { Dish } from '../data/mockDishes';
import { ChefHat } from 'lucide-react';

interface DishListProps {
  dishes: Dish[];
  onAddDish: (id: number) => void;
  onRemoveDish: (id: number) => void;
  selectedDishes: number[];
  onViewIngredients: (dish: Dish) => void;
}

const DishList: React.FC<DishListProps> = ({
  dishes,
  onAddDish,
  onRemoveDish,
  selectedDishes,
  onViewIngredients
}) => {
  if (dishes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <ChefHat className="w-16 h-16 text-gray-300 mb-4" />
        <h3 className="text-xl font-semibold text-gray-600 mb-2">No dishes found</h3>
        <p className="text-gray-500 max-w-md">
          Try adjusting your filters or search terms to find the perfect dishes for your party.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {dishes.map(dish => (
        <DishCard
          key={dish.id}
          dish={dish}
          onAddDish={onAddDish}
          onRemoveDish={onRemoveDish}
          isSelected={selectedDishes.includes(dish.id)}
          onViewIngredients={onViewIngredients}
        />
      ))}
    </div>
  );
};

export default DishList;