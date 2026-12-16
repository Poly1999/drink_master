'use client';

import DrinkCard from '@/components/DrinkCard/DrinkCard';
import './DrinksList.css';
import { useEffect, useState } from 'react';
import { Drink, DrinksResponse } from '@/types/drink';
import { useSearchParams } from 'next/navigation';
import Pagination from '@/components/Pagination/Pagination';
import { useRouter } from 'next/navigation';

function DrinksList() {
  const searchParams = useSearchParams();

  const page = Number(searchParams.get('page')) || 1;

  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const getDrinks = async () => {
      const response = await fetch(`/api/drinks?page=${page}`);
      const data: DrinksResponse = await response.json();
      setDrinks(data.drinks);
      setTotal(data.total);
    };
    getDrinks();
  }, [page]);

  const totalPages = Math.ceil(total / 9);

  const router = useRouter();

  const handlePageChange = (newPage: number) => {
    router.push(`/drinks?page=${newPage}`);
  };

  return (
    <>
      <ul className='drinks-list'>
        {drinks.map(drink => (
          <li key={drink.id}>
            <DrinkCard drink={drink} />
          </li>
        ))}
      </ul>
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </>
  );
}

export default DrinksList;
