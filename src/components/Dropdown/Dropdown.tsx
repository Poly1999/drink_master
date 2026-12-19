'use client';

import { useEffect, useRef, useState } from 'react';
import './Dropdown.css';
import Image from 'next/image';

interface DropdownProps {
  options: string[];
  onChange: (value: string) => void;
  label?: string;
  selected: string;
}

function Dropdown({ options, onChange, label, selected }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleCloseAndSave = (value: string) => {
    setIsOpen(false);
    onChange(value);
  };

  const handleClear = () => {
    setIsOpen(false);
    onChange('');
  };

  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className='dropdown' ref={boxRef}>
      <button
        type='button'
        onClick={() => setIsOpen(!isOpen)}
        className='dropdown__btn'
      >
        {selected ? selected : label}
        <Image
          src='/icons/chevron.svg'
          alt=''
          width={20}
          height={20}
          className={
            isOpen ? 'dropdown__icon dropdown__icon--open' : 'dropdown__icon'
          }
        />
      </button>
      {isOpen ? (
        <ul className='dropdown__list'>
          <li onClick={handleClear} className='dropdown__item'>
            {label}
          </li>
          {options.map(option => (
            <li
              key={option}
              onClick={() => handleCloseAndSave(option)}
              className='dropdown__item'
            >
              {option}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export default Dropdown;
