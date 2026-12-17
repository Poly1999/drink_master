'use client';

import { SubmitEvent, useEffect, useState } from 'react';
import './SearchInput.css';
import Image from 'next/image';

interface SearchInputProps {
  initialValue: string;
  onSearch: (value: string) => void;
}

function SearchInput({ initialValue, onSearch }: SearchInputProps) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    if (value.trim() === initialValue) {
      return;
    }

    const timer = setTimeout(() => onSearch(value.trim()), 200);

    return () => clearTimeout(timer);
  }, [value, initialValue, onSearch]);

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    onSearch(value.trim());
  };

  return (
    <form className='search-input' onSubmit={handleSubmit}>
      <input
        type='text'
        className='search-input__field'
        placeholder='Enter the text'
        value={value}
        onChange={e => setValue(e.target.value)}
      />
      <button type='submit' className='search-input__btn' aria-label='Search'>
        <Image src='/icons/search.svg' alt='' width={20} height={20} />
      </button>
    </form>
  );
}

export default SearchInput;
