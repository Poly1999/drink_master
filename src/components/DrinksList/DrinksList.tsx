'use client';

import DrinkCard from '@/components/DrinkCard/DrinkCard';
import './DrinksList.css';
import { useEffect, useState } from 'react';
import { Drink, DrinksResponse } from '@/types/drink';

function DrinksList() {
  const [drinks, setDrinks] = useState<Drink[]>([]);

  useEffect(() => {
    const getDrinks = async () => {
      const response = await fetch('/api/drinks');
      const data: DrinksResponse = await response.json();
      setDrinks(data.drinks);
    };
    getDrinks();
  }, []);

  return (
    <ul className='drinks-list'>
      {drinks.map(drink => (
        <li key={drink.id}>
          <DrinkCard drink={drink} />
        </li>
      ))}
    </ul>
  );
}

export default DrinksList;
