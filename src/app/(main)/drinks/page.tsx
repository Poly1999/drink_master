import DrinksList from '@/components/DrinksList/DrinksList';
import './page.css';
import { Suspense } from 'react';

function Drinks() {
  return (
    <main className='drinks'>
      <h1 className='drinks__title'>Drinks</h1>
      <Suspense>
        <DrinksList />
      </Suspense>
    </main>
  );
}

export default Drinks;
