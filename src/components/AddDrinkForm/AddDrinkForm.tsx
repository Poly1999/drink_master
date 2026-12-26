'use client';

import { useEffect, useState } from 'react';
import './AddDrinkForm.css';
import Dropdown from '@/components/Dropdown/Dropdown';
import ImageDrinkForm from '@/components/ImageDrinkForm/ImageDrinkForm';
import IngredientDrinkForm, {
  IngredientDrinkFormProps,
} from '@/components/IngredientDrinkForm/IngredientDrinkForm';

function AddDrinkForm() {
  const [title, setTitle] = useState('');
  const [about, setAbout] = useState('');
  const [categories, setCategories] = useState<string[]>([]);
  const [glasses, setGlasses] = useState<string[]>([]);
  const [category, setCategory] = useState('');
  const [glass, setGlass] = useState('');
  const [isAlcoholic, setIsAlcoholic] = useState(true);
  const [image, setImage] = useState<File | null>(null);
  const [ingredients, setIngredients] = useState<IngredientDrinkFormProps[]>([
    { ingredient: '', count: '', uniqueCount: 1 },
    { ingredient: '', count: '', uniqueCount: 2 },
    { ingredient: '', count: '', uniqueCount: 3 },
  ]);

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
        <div className='add-drink-form__top'>
          <ImageDrinkForm image={image} onChange={setImage} />
          <div className='add-drink-form__fields'>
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
            <div className='add-drink-form__radios'>
              <label className='add-drink-form__radio'>
                <input
                  type='radio'
                  className='add-drink-form__radio-input'
                  name='alcoholic'
                  checked={isAlcoholic}
                  onChange={() => setIsAlcoholic(true)}
                />
                <span className='add-drink-form__radio-text'>Alcoholic</span>
              </label>
              <label className='add-drink-form__radio'>
                <input
                  type='radio'
                  className='add-drink-form__radio-input'
                  name='alcoholic'
                  checked={!isAlcoholic}
                  onChange={() => setIsAlcoholic(false)}
                />
                <span className='add-drink-form__radio-text'>
                  Non-alcoholic
                </span>
              </label>
            </div>
          </div>
        </div>
        <IngredientDrinkForm
          ingredientList={ingredients}
          onChange={setIngredients}
        />
      </form>
    </div>
  );
}

export default AddDrinkForm;
