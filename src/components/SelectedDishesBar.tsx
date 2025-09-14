import React from 'react';
import { ShoppingBag, IndianRupee, Leaf, Drumstick } from 'lucide-react';
import { Dish } from '../data/mockDishes';

interface SelectedDishesBarProps {
  selectedDishes: Dish[];
  onToggleDetails: () => void;
  isDetailsOpen: boolean;
}

const SelectedDishesBar: React.FC<SelectedDishesBarProps> = ({
  selectedDishes,
  onToggleDetails,
  isDetailsOpen
}) => {
  if (selectedDishes.length === 0) return null;

  const totalPrice = selectedDishes.reduce((sum, dish) => sum + dish.price, 0);
  const vegCount = selectedDishes.filter(dish => dish.type === 'VEG').length;
  const nonVegCount = selectedDishes.filter(dish => dish.type === 'NON-VEG').length;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
      <div className="max-w-7xl mx-auto px-4">
        <button
          onClick={onToggleDetails}
          className="w-full py-4 flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
        >
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 p-2 rounded-full">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <div className="font-semibold text-gray-800">
                {selectedDishes.length} {selectedDishes.length === 1 ? 'dish' : 'dishes'} selected
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <IndianRupee className="w-3 h-3" />
                  <span>{totalPrice}</span>
                </div>
                {vegCount > 0 && (
                  <div className="flex items-center gap-1 text-green-600">
                    <Leaf className="w-3 h-3" />
                    <span>{vegCount} Veg</span>
                  </div>
                )}
                {nonVegCount > 0 && (
                  <div className="flex items-center gap-1 text-red-600">
                    <Drumstick className="w-3 h-3" />
                    <span>{nonVegCount} Non-Veg</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">
              {isDetailsOpen ? 'Hide' : 'View'} Details
            </span>
            <div className={`transform transition-transform duration-200 ${isDetailsOpen ? 'rotate-180' : ''}`}>
              ▲
            </div>
          </div>
        </button>

        {/* Details Panel */}
        {isDetailsOpen && (
          <div className="border-t border-gray-100 py-4 max-h-64 overflow-y-auto">
            <div className="space-y-3">
              {selectedDishes.map(dish => (
                <div key={dish.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div>
                      <div className="font-medium text-gray-800">{dish.name}</div>
                      <div className="text-sm text-gray-500">{dish.mealType}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 font-semibold text-gray-800">
                    <IndianRupee className="w-4 h-4" />
                    <span>{dish.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SelectedDishesBar;