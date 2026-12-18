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
  const [ingredients, setIngredients] = useState<string[]>([]);

  const searchParams = useSearchParams();

  const page = Number(searchParams.get('page')) || 1;

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const ingredient = searchParams.get('ingredient') || '';

  const totalPages = Math.ceil(total / 9);

  const router = useRouter();

  useEffect(() => {
    const getDrinks = async () => {
      const response = await fetch(
        `/api/drinks?page=${page}&search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}&ingredient=${encodeURIComponent(ingredient)}`,
      );
      const data: DrinksResponse = await response.json();
      setDrinks(data.drinks);
      setTotal(data.total);
    };
    getDrinks();
  }, [page, search, category, ingredient]);

  useEffect(() => {
    const getCategories = async () => {
      const response = await fetch('/api/categories');
      const data: string[] = await response.json();
      setCategories(data);
    };
    getCategories();
  }, []);

  useEffect(() => {
    const getIngredients = async () => {
      const response = await fetch('/api/ingredients');
      const data: string[] = await response.json();
      setIngredients(data);
    };
    getIngredients();
  }, []);

  const handlePageChange = (newPage: number) => {
    router.push(
      `/drinks?page=${newPage}&search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}&ingredient=${encodeURIComponent(ingredient)}`,
    );
  };

  const handleSearch = (value: string) => {
    router.push(
      `/drinks?search=${encodeURIComponent(value)}&category=${encodeURIComponent(category)}&ingredient=${encodeURIComponent(ingredient)}`,
    );
  };

  const handleCategory = (value: string) => {
    router.push(
      `/drinks?category=${encodeURIComponent(value)}&search=${encodeURIComponent(search)}&ingredient=${encodeURIComponent(ingredient)}`,
    );
  };

  const handleIngredient = (value: string) => {
    router.push(
      `/drinks?ingredient=${encodeURIComponent(value)}&search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}`,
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
          selected={category}
        />
        <Dropdown
          options={ingredients}
          onChange={handleIngredient}
          label='Ingredients'
          selected={ingredient}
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
