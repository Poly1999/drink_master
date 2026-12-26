'use client';

import { ChangeEvent } from 'react';
import Image from 'next/image';
import './ImageDrinkForm.css';

interface ImageDrinkFormProps {
  image: File | null;
  onChange: (value: File | null) => void;
}

function ImageDrinkForm({ image, onChange }: ImageDrinkFormProps) {
  const link = image ? URL.createObjectURL(image) : null;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    onChange(file);
  };

  return (
    <label className='image-drink-form'>
      <input
        type='file'
        accept='image/*'
        onChange={handleChange}
        className='image-drink-form__input'
      />
      {link ? (
        <Image
          src={link}
          alt='Drink preview'
          width={300}
          height={300}
          className='image-drink-form__preview'
        />
      ) : (
        <div className='image-drink-form__placeholder'>
          <Image
            src='/icons/plus.svg'
            alt=''
            width={24}
            height={24}
            className='image-drink-form__icon'
          />
          <span className='image-drink-form__text'>Add image</span>
        </div>
      )}
    </label>
  );
}

export default ImageDrinkForm;
