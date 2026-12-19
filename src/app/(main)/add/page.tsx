'use client';

import GuestMessage from '@/components/GuestMessage/GuestMessage';
import './page.css';
import { useUser } from '@/components/UserProvider/UserProvider';

function AddDrink() {
  const { user, isLoading } = useUser();

  if (isLoading) {
    return null;
  }

  const text =
    'Only registered users can add cocktails. Sign up or sign in to share your recipes.';

  return (
    <main className='add'>
      {user ? (
        <h1 className='add__title'>Add drink</h1>
      ) : (
        <GuestMessage text={text} />
      )}
    </main>
  );
}

export default AddDrink;
