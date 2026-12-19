'use client';

import { useEffect, useState } from 'react';
import './AddDrinkForm.css';
import Dropdown from '@/components/Dropdown/Dropdown';

function AddDrinkForm() {
  const [title, setTitle] = useState('');
  const [about, setAbout] = useState('');
  const [categories, setCategories] = useState<string[]>([]);
  const [glasses, setGlasses] = useState<string[]>([]);
  const [category, setCategory] = useState('');
  const [glass, setGlass] = useState('');

  useEffect(() => {
    const getCategories = async () => {
      const response = await fetch('/api/categories');
      const data: string[] = await response.json();
      setCategories(data);
      setCategory(data[0]);
    };
    getCategories();
  }, []);

  useEffect(() => {
    const getGlasses = async () => {
      const response = await fetch('/api/glasses');
      const data: string[] = await response.json();
      setGlasses(data);
      setGlass(data[0]);
    };
    getGlasses();
  }, []);

  const handleCategory = (value: string) => {
    setCategory(value);
  };
  const handleGlasses = (value: string) => {
    setGlass(value);
  };

  return (
    <div className='add-drink-form'>
      <h1 className='add-drink-form__title'>Add drink</h1>
      <form className='add-drink-form__form'>
        <input
          value={title}
          placeholder='Enter item title'
          onChange={e => setTitle(e.target.value)}
          className='add-drink-form__input'
        />
        <input
          value={about}
          placeholder='Enter about recipe'
          onChange={e => setAbout(e.target.value)}
          className='add-drink-form__input'
        />
        <div className='add-drink-form__row'>
          <p className='add-drink-form__row-label'>Category</p>
          <Dropdown
            options={categories}
            onChange={handleCategory}
            selected={category}
          />
        </div>
        <div className='add-drink-form__row'>
          <p className='add-drink-form__row-label'>Glass</p>
          <Dropdown
            options={glasses}
            onChange={handleGlasses}
            selected={glass}
          />
        </div>
      </form>
    </div>
  );
}

export default AddDrinkForm;
