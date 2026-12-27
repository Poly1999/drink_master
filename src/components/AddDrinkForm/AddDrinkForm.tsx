'use client';

import { SubmitEvent, useEffect, useState } from 'react';
import './AddDrinkForm.css';
import Dropdown from '@/components/Dropdown/Dropdown';
import ImageDrinkForm from '@/components/ImageDrinkForm/ImageDrinkForm';
import IngredientDrinkForm, {
  IngredientDrinkFormProps,
} from '@/components/IngredientDrinkForm/IngredientDrinkForm';
import { useRouter } from 'next/navigation';
import SocialLinks from '@/components/SocialLinks/SocialLinks';
import PopularDrinks from '@/components/PopularDrinks/PopularDrinks';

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
  const [recipe, setRecipe] = useState<string>('');
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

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

  const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    setError(null);

    const filledIngredients = ingredients.filter(item => item.ingredient);

    if (!title.trim() || !recipe.trim() || filledIngredients.length === 0) {
      setError('Fill in the title, the recipe and at least one ingredient');
      return;
    }

    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('about', about);
      formData.append('category', category);
      formData.append('glass', glass);
      formData.append('isAlcoholic', String(isAlcoholic));
      formData.append('ingredients', JSON.stringify(filledIngredients));
      formData.append('recipe', recipe);
      if (image) {
        formData.append('image', image);
      }

      const response = await fetch('/api/drinks', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message);
        return;
      }
      router.push('/my');
    } catch {
      setError('Something went wrong. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='add-drink-form'>
      <h1 className='add-drink-form__title'>Add drink</h1>
      <form className='add-drink-form__form' onSubmit={handleSubmit}>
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
          <div className='add-drink-form__aside'>
            <h2 className='add-drink-form__aside-title'>Follow Us</h2>
            <SocialLinks />
            <PopularDrinks />
          </div>
        </div>
        <IngredientDrinkForm
          ingredientList={ingredients}
          onChange={setIngredients}
        />
        <div className='add-drink-form__recipe'>
          <h2 className='add-drink-form__recipe-title'>Recipe Preparation</h2>
          <textarea
            className='add-drink-form__textarea'
            placeholder='Enter the recipe'
            value={recipe}
            onChange={e => setRecipe(e.target.value)}
          />
          {error && <p className='add-drink-form__error'>{error}</p>}
          <button
            type='submit'
            className='add-drink-form__submit'
            disabled={isLoading}
          >
            {isLoading ? 'Adding...' : 'Add'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddDrinkForm;
