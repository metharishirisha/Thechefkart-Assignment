import React from 'react';
import { X, Leaf, IndianRupee } from 'lucide-react';
import { Dish } from '../data/mockDishes';

interface IngredientModalProps {
  dish: Dish | null;
  onClose: () => void;
}

const IngredientModal: React.FC<IngredientModalProps> = ({ dish, onClose }) => {
  if (!dish) return null;

  // Handle escape key to close modal
  React.useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-48 object-cover rounded-t-2xl"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white bg-opacity-90 backdrop-blur-sm rounded-full p-2 hover:bg-opacity-100 transition-all duration-200"
            aria-label="Close ingredient details"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
          
          {/* Veg/Non-veg Indicator */}
          <div className="absolute top-4 left-4">
            <div className={`
              w-8 h-8 border-2 flex items-center justify-center rounded
              ${dish.type === 'VEG' 
                ? 'border-green-500 bg-green-50' 
                : 'border-red-500 bg-red-50'
              }
            `}>
              {dish.type === 'VEG' ? (
                <div className="w-4 h-4 bg-green-500 rounded-full" />
              ) : (
                <div className="w-4 h-4 bg-red-500 rounded-full" />
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Title and Price */}
          <div className="flex items-start justify-between mb-2">
            <h2 id="modal-title" className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              {dish.name}
              {dish.type === 'VEG' && <Leaf className="w-6 h-6 text-green-500" />}
            </h2>
          </div>
          
          <div className="flex items-center gap-1 mb-4">
            <IndianRupee className="w-5 h-5 text-gray-600" />
            <span className="text-xl font-semibold text-gray-800">{dish.price}</span>
          </div>

          {/* Category Badge */}
          <div className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium mb-4">
            {dish.mealType}
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-6 leading-relaxed">
            {dish.description}
          </p>

          {/* Ingredients */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Ingredients</h3>
            <div className="space-y-3">
              {dish.ingredients.map((ingredient, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                >
                  <span className="text-gray-700 font-medium">{ingredient.name}</span>
                  <span className="text-gray-600 text-sm bg-white px-2 py-1 rounded">
                    {ingredient.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Close Button */}
          <div className="mt-6 pt-4 border-t border-gray-100">
            <button
              onClick={onClose}
              className="w-full bg-orange-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-orange-600 transition-colors duration-200"
              aria-label="Close ingredient details modal"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IngredientModal;