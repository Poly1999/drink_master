'use client';

import DrinkCard from '@/components/DrinkCard/DrinkCard';
import './DrinksList.css';
import { useEffect, useState } from 'react';
import { Drink, DrinksResponse } from '@/types/drink';
import { useSearchParams } from 'next/navigation';
import Pagination from '@/components/Pagination/Pagination';
import { useRouter } from 'next/navigation';
import SearchInput from '@/components/SearchInput/SearchInput';
import Dropdown from '@/components/Dropdown/Dropdown';

function DrinksList() {
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [total, setTotal] = useState(0);
  const [categories, setCategories] = useState<string[]>([]);

  const searchParams = useSearchParams();

  const page = Number(searchParams.get('page')) || 1;

  const search = searchParams.get('search') || '';

  const totalPages = Math.ceil(total / 9);

  const router = useRouter();

  const category = searchParams.get('category') || '';

  useEffect(() => {
    const getDrinks = async () => {
      const response = await fetch(
        `/api/drinks?page=${page}&search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}`,
      );
      const data: DrinksResponse = await response.json();
      setDrinks(data.drinks);
      setTotal(data.total);
    };
    getDrinks();
  }, [page, search, category]);

  useEffect(() => {
    const getCategories = async () => {
      const response = await fetch('/api/categories');
      const data: string[] = await response.json();
      setCategories(data);
    };
    getCategories();
  }, []);

  const handlePageChange = (newPage: number) => {
    router.push(
      `/drinks?page=${newPage}&search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}`,
    );
  };

  const handleSearch = (value: string) => {
    router.push(
      `/drinks?search=${encodeURIComponent(value)}&category=${encodeURIComponent(category)}`,
    );
  };

  const handleCategory = (value: string) => {
    router.push(
      `/drinks?category=${encodeURIComponent(value)}&search=${encodeURIComponent(search)}`,
    );
  };

  return (
    <>
      <div className='drinks-filters'>
        <SearchInput initialValue={search} onSearch={handleSearch} />
        <Dropdown
          options={categories}
          onChange={handleCategory}
          label='All categories'
        />
      </div>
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
