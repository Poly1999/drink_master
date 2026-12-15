import DrinksList from '@/components/DrinksList/DrinksList';
import './page.css';

function Drinks() {
  return (
    <main className='drinks'>
      <h1 className='drinks__title'>Drinks</h1>
      <DrinksList />
    </main>
  );
}

export default Drinks;
