# Party Menu Selection App

A modern, responsive React application for browsing and selecting dishes for party planning. Built with TypeScript, Tailwind CSS, and React hooks.

## Features

- **Category-based browsing**: Browse dishes by STARTER, MAIN COURSE, SIDES, and DESSERT
- **Advanced search**: Real-time search by dish name with case-insensitive matching
- **Dietary filtering**: Toggle to show only vegetarian dishes
- **Interactive selection**: Add/remove dishes with visual feedback
- **Ingredient details**: View detailed ingredient lists in a modal
- **Selection summary**: Track selected dishes with count and dietary breakdown
- **Responsive design**: Optimized for desktop, tablet, and mobile devices
- **Accessibility**: Proper ARIA labels, keyboard navigation, and semantic HTML

## Technical Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **State Management**: React hooks (useState, useMemo)

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd party-menu-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application.

## Project Structure

```
src/
├── components/
│   ├── DishCard.tsx          # Individual dish display component
│   ├── DishList.tsx          # Grid layout for dishes
│   ├── Filters.tsx           # Category tabs, search, and filters
│   ├── IngredientModal.tsx   # Modal for ingredient details
│   └── SelectedDishesBar.tsx # Bottom summary bar
├── data/
│   └── mockDishes.ts         # Static dish data
├── App.tsx                   # Main application component
├── main.tsx                  # Application entry point
└── index.css                 # Global styles
```

## Component Architecture

- **App.tsx**: Main container managing global state and orchestrating child components
- **Filters.tsx**: Handles category selection, search input, and vegetarian filter
- **DishList.tsx**: Renders grid of dish cards with responsive layout
- **DishCard.tsx**: Individual dish presentation with add/remove functionality
- **IngredientModal.tsx**: Overlay modal showing detailed ingredient information
- **SelectedDishesBar.tsx**: Sticky bottom bar showing selection summary

## Data Model

Each dish follows this structure:

```typescript
interface Dish {
  id: number;
  name: string;
  description: string;
  image: string;
  mealType: 'STARTER' | 'MAIN COURSE' | 'DESSERT' | 'SIDES';
  type: 'VEG' | 'NON-VEG';
  ingredients: Ingredient[];
  price: number;
}

interface Ingredient {
  name: string;
  quantity: string;
}
```

## Performance Features

- **Optimized filtering**: Uses `useMemo` for efficient dish filtering
- **Lazy loading**: Images load only when needed
- **Smooth animations**: CSS transitions for enhanced user experience
- **Responsive images**: Proper image sizing for different screen sizes

## Accessibility Features

- Semantic HTML structure with proper roles
- ARIA labels for interactive elements
- Keyboard navigation support
- Screen reader friendly content
- High contrast color scheme
- Focus management for modal interactions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.