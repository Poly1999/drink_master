'use client';

import GuestMessage from '@/components/GuestMessage/GuestMessage';
import './page.css';
import { useUser } from '@/components/UserProvider/UserProvider';
import AddDrinkForm from '@/components/AddDrinkForm/AddDrinkForm';

function AddDrink() {
  const { user, isLoading } = useUser();

  if (isLoading) {
    return null;
  }

  const text =
    'Only registered users can add cocktails. Sign up or sign in to share your recipes.';

  return (
    <main className='add'>
      {user ? <AddDrinkForm /> : <GuestMessage text={text} />}
    </main>
  );
}

export default AddDrink;
