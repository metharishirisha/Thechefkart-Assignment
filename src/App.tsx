import React, { useState, useMemo } from 'react';
import { ChefHat, Utensils } from 'lucide-react';
import Filters from './components/Filters';
import DishList from './components/DishList';
import IngredientModal from './components/IngredientModal';
import SelectedDishesBar from './components/SelectedDishesBar';
import { dishes, Dish } from './data/mockDishes';

type MealType = 'STARTER' | 'MAIN COURSE' | 'DESSERT' | 'SIDES';

function App() {
  const [selectedCategory, setSelectedCategory] = useState<MealType>('STARTER');
  const [searchTerm, setSearchTerm] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishIds, setSelectedDishIds] = useState<number[]>([]);
  const [modalDish, setModalDish] = useState<Dish | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  // Filter dishes based on current filters
  const filteredDishes = useMemo(() => {
    return dishes.filter(dish => {
      const matchesCategory = dish.mealType === selectedCategory;
      const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           dish.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesVeg = !vegOnly || dish.type === 'VEG';
      
      return matchesCategory && matchesSearch && matchesVeg;
    });
  }, [selectedCategory, searchTerm, vegOnly]);

  // Get selected dishes for the summary bar
  const selectedDishes = useMemo(() => {
    return dishes.filter(dish => selectedDishIds.includes(dish.id));
  }, [selectedDishIds]);

  const handleAddDish = (dishId: number) => {
    setSelectedDishIds(prev => [...prev, dishId]);
  };

  const handleRemoveDish = (dishId: number) => {
    setSelectedDishIds(prev => prev.filter(id => id !== dishId));
  };

  const handleViewIngredients = (dish: Dish) => {
    setModalDish(dish);
  };

  const handleCloseModal = () => {
    setModalDish(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100" role="banner">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-orange-500 p-3 rounded-xl">
                <ChefHat className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Party Menu Selection</h1>
                <p className="text-gray-600">Choose delicious dishes for your celebration</p>
              </div>
            </div>
            
            {selectedDishes.length > 0 && (
              <div className="hidden sm:flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-full">
                <Utensils className="w-5 h-5 text-orange-600" />
                <span className="font-medium text-orange-800">
                  {selectedDishes.length} selected
                </span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 pb-24" role="main">
        <Filters
          activeCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          vegOnly={vegOnly}
          onVegOnlyChange={setVegOnly}
        />

        <DishList
          dishes={filteredDishes}
          onAddDish={handleAddDish}
          onRemoveDish={handleRemoveDish}
          selectedDishes={selectedDishIds}
          onViewIngredients={handleViewIngredients}
        />
      </main>

      {/* Selected Dishes Summary Bar */}
      <SelectedDishesBar
        selectedDishes={selectedDishes}
        onToggleDetails={() => setIsDetailsOpen(!isDetailsOpen)}
        isDetailsOpen={isDetailsOpen}
      />

      {/* Ingredient Modal */}
      <IngredientModal
        dish={modalDish}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;