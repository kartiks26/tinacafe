'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  addons?: { name: string; price: number }[];
}

interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
}

const menuCategories: MenuCategory[] = [
  {
    id: 'coffee',
    name: 'Coffee',
    items: [
      {
        id: 'espresso',
        name: 'Espresso',
        price: 2.99,
        description: 'Rich and bold single shot espresso',
        addons: [
          { name: 'Extra Shot', price: 0.75 },
          { name: 'Vanilla Syrup', price: 0.50 },
        ],
      },
      {
        id: 'americano',
        name: 'Americano',
        price: 3.49,
        description: 'Espresso diluted with hot water',
        addons: [
          { name: 'Hazelnut Syrup', price: 0.50 },
          { name: 'Oat Milk', price: 0.75 },
        ],
      },
      {
        id: 'cappuccino',
        name: 'Cappuccino',
        price: 4.49,
        description: 'Espresso with steamed milk and foam',
        addons: [
          { name: 'Caramel Drizzle', price: 0.50 },
          { name: 'Almond Milk', price: 0.75 },
          { name: 'Cinnamon', price: 0.25 },
        ],
      },
      {
        id: 'latte',
        name: 'Latte',
        price: 4.49,
        description: 'Smooth espresso with lots of steamed milk',
        addons: [
          { name: 'Vanilla Syrup', price: 0.50 },
          { name: 'Extra Shot', price: 0.75 },
        ],
      },
      {
        id: 'mocha',
        name: 'Mocha',
        price: 4.99,
        description: 'Espresso with steamed milk and chocolate',
        addons: [
          { name: 'Whipped Cream', price: 0.50 },
          { name: 'Extra Chocolate', price: 0.50 },
        ],
      },
    ],
  },
  {
    id: 'food',
    name: 'Food',
    items: [
      {
        id: 'croissant',
        name: 'Butter Croissant',
        price: 3.99,
        description: 'Flaky and buttery French pastry',
        addons: [
          { name: 'Chocolate Filling', price: 0.75 },
          { name: 'Almond Filling', price: 0.75 },
        ],
      },
      {
        id: 'panini',
        name: 'Grilled Panini',
        price: 8.99,
        description: 'Toasted sandwich with mozzarella and tomato',
        addons: [
          { name: 'Add Ham', price: 1.50 },
          { name: 'Add Bacon', price: 1.50 },
          { name: 'Extra Cheese', price: 0.75 },
        ],
      },
      {
        id: 'salad',
        name: 'Fresh Garden Salad',
        price: 7.99,
        description: 'Crisp greens with seasonal vegetables',
        addons: [
          { name: 'Grilled Chicken', price: 2.50 },
          { name: 'Goat Cheese', price: 1.50 },
          { name: 'Balsamic Vinaigrette', price: 0.50 },
        ],
      },
      {
        id: 'wrap',
        name: 'Veggie Wrap',
        price: 7.49,
        description: 'Whole wheat wrap with fresh vegetables',
        addons: [
          { name: 'Grilled Tofu', price: 1.50 },
          { name: 'Feta Cheese', price: 0.75 },
          { name: 'Hummus', price: 0.50 },
        ],
      },
      {
        id: 'cake',
        name: 'Chocolate Cake Slice',
        price: 4.99,
        description: 'Rich and moist homemade chocolate cake',
        addons: [
          { name: 'Vanilla Ice Cream', price: 1.50 },
          { name: 'Whipped Cream', price: 0.50 },
        ],
      },
    ],
  },
  {
    id: 'beverages',
    name: 'Other Beverages',
    items: [
      {
        id: 'smoothie',
        name: 'Berry Smoothie',
        price: 5.99,
        description: 'Blended berries with yogurt',
        addons: [
          { name: 'Protein Powder', price: 1.00 },
          { name: 'Honey', price: 0.50 },
        ],
      },
      {
        id: 'tea',
        name: 'Freshly Brewed Tea',
        price: 3.99,
        description: 'Premium loose-leaf tea selection',
        addons: [
          { name: 'Honey', price: 0.25 },
          { name: 'Lemon', price: 0.25 },
        ],
      },
    ],
  },
];

export default function Menu() {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleAddonExpand = (itemId: string) => {
    setExpandedItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  return (
    <section id="menu" className="section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="heading-lg text-amber-950 mb-4">Our Menu</h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Carefully curated selection of premium coffee and delicious food
          </p>
        </div>

        <div className="space-y-8 sm:space-y-12">
          {menuCategories.map((category) => (
            <div key={category.id}>
              <h3 className="heading-md text-amber-900 mb-4 sm:mb-6 flex items-center gap-3">
                <span className="h-1 w-8 bg-amber-700"></span>
                {category.name}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {category.items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="heading-md text-gray-900 text-lg">
                        {item.name}
                      </h4>
                      <span className="text-amber-700 font-bold text-lg sm:text-xl whitespace-nowrap ml-2">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm sm:text-base mb-4">
                      {item.description}
                    </p>

                    {item.addons && item.addons.length > 0 && (
                      <div className="pt-4 border-t border-gray-200">
                        <button
                          onClick={() => toggleAddonExpand(item.id)}
                          className="flex items-center gap-2 text-amber-700 font-semibold text-sm hover:text-amber-800 transition-colors"
                        >
                          <span>Add-ons</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              expandedItems.includes(item.id) ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        {expandedItems.includes(item.id) && (
                          <ul className="mt-3 space-y-2">
                            {item.addons.map((addon, idx) => (
                              <li key={idx} className="flex justify-between text-gray-700 text-sm">
                                <span>{addon.name}</span>
                                <span className="text-gray-600">+${addon.price.toFixed(2)}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
