'use client';

import { useEffect, useState } from 'react';
import './PopularDrinks.css';
import Link from 'next/link';
import Image from 'next/image';

interface PopularDrinkDesc {
  id: number;
  name: string;
  short_description: string | null;
  image_url: string | null;
}

function PopularDrinks() {
  const [drinks, setDrinks] = useState<PopularDrinkDesc[]>([]);

  useEffect(() => {
    const getDrinks = async () => {
      const response = await fetch('/api/drinks/popular');
      const data: PopularDrinkDesc[] = await response.json();
      setDrinks(data);
    };
    getDrinks();
  }, []);

  return (
    <div className='popular-drinks'>
      <h2 className='popular-drinks__title'>Popular drinks</h2>
      <ul className='popular-drinks__list'>
        {drinks.map(drink => (
          <li key={drink.id} className='popular-drinks__item'>
            <Link href={`/drink/${drink.id}`} className='popular-drinks__link'>
              <Image
                src={
                  drink.image_url ? drink.image_url : '/drink-placeholder.png'
                }
                alt={drink.name}
                className='popular-drinks__image'
                width={90}
                height={90}
              />
              <div className='popular-drinks__info'>
                <p className='popular-drinks__name'>{drink.name}</p>
                {drink.short_description && (
                  <p className='popular-drinks__text'>
                    {drink.short_description}
                  </p>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PopularDrinks;
