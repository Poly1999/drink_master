'use client';

import Image from 'next/image';
import './IngredientDrinkForm.css';
import { useEffect, useState } from 'react';
import Dropdown from '@/components/Dropdown/Dropdown';

export interface IngredientDrinkFormProps {
  ingredient: string;
  count: string;
  uniqueCount: number;
}

interface IngredientDrinkProps {
  ingredientList: IngredientDrinkFormProps[];
  onChange: (value: IngredientDrinkFormProps[]) => void;
}

function IngredientDrinkForm({
  ingredientList,
  onChange,
}: IngredientDrinkProps) {
  const [ingredientOptions, setIngredientOptions] = useState<string[]>([]);

  useEffect(() => {
    const getIngredients = async () => {
      const response = await fetch('/api/ingredients');
      const data: string[] = await response.json();
      setIngredientOptions(data);
    };
    getIngredients();
  }, []);

  const handleIngredientChange = (uniqueCount: number, value: string) => {
    const newList = ingredientList.map(list =>
      list.uniqueCount === uniqueCount ? { ...list, ingredient: value } : list,
    );
    onChange(newList);
  };

  const handleCountChange = (uniqueCount: number, value: string) => {
    const newCount = ingredientList.map(list =>
      list.uniqueCount === uniqueCount ? { ...list, count: value } : list,
    );
    onChange(newCount);
  };

  const handleAddRow = () => {
    const newRow = { ingredient: '', count: '', uniqueCount: Date.now() };
    onChange([...ingredientList, newRow]);
  };

  const handleRemoveLastRow = () => {
    onChange(ingredientList.slice(0, -1));
  };

  const handleRemoveRow = (uniqueCount: number) => {
    onChange(ingredientList.filter(row => row.uniqueCount !== uniqueCount));
  };

  return (
    <div className='ingredient-drink-form'>
      <div className='ingredient-drink-form__header'>
        <h2 className='ingredient-drink-form__title'>Ingredients</h2>
        <div className='ingredient-drink-form__counter'>
          <button
            type='button'
            className='ingredient-drink-form__counter-btn'
            onClick={handleRemoveLastRow}
          >
            <Image src='/icons/minusIngr.svg' alt='' width={16} height={16} />
          </button>
          <p className='ingredient-drink-form__counter-value'>
            {ingredientList.length}
          </p>
          <button
            type='button'
            className='ingredient-drink-form__counter-btn'
            onClick={handleAddRow}
          >
            <Image src='/icons/plusIngr.svg' alt='' width={16} height={16} />
          </button>
        </div>
      </div>
      <ul className='ingredient-drink-form__list'>
        {ingredientList.map(item => (
          <li key={item.uniqueCount} className='ingredient-drink-form__item'>
            <Dropdown
              options={ingredientOptions}
              selected={item.ingredient}
              label='Ingredient'
              onChange={value =>
                handleIngredientChange(item.uniqueCount, value)
              }
            />
            <input
              placeholder='1 cl'
              className='ingredient-drink-form__input'
              value={item.count}
              onChange={e =>
                handleCountChange(item.uniqueCount, e.target.value)
              }
            />
            <button
              type='button'
              className='ingredient-drink-form__remove'
              onClick={() => handleRemoveRow(item.uniqueCount)}
            >
              <Image src='/icons/close.svg' alt='' width={24} height={24} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default IngredientDrinkForm;
