'use client';

import UserButton from '@/components/UserButton/UserButton';
import { useUser } from '@/components/UserProvider/UserProvider';
import Link from 'next/link';
import { useState } from 'react';

function HeaderAuth() {
  const { user, isLoading } = useUser();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  if (isLoading) {
    return null;
  }

  return user ? (
    <UserButton user={user} onClick={() => setIsProfileOpen(true)} />
  ) : (
    <Link href='/welcome' className='header__btn'>
      Sign in
    </Link>
  );
}

export default HeaderAuth;
