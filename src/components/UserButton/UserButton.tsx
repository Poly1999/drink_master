'use client';

import './UserButton.css';

import { User } from '@/types/user';
import Image from 'next/image';

interface UserButtonProps {
  user: User;
  onClick: () => void;
}

function UserButton({ user, onClick }: UserButtonProps) {
  return (
    <button
      type='button'
      className='user-button'
      onClick={onClick}
      aria-label='Open profile'
    >
      <div className='user-button__avatar'>
        <Image
          src={
            user.avatar_url ? user.avatar_url : '/icons/avatar-placeholder.svg'
          }
          className='user-button__img'
          width={40}
          height={40}
          alt=''
        />
      </div>
      <span className='user-button__name'>{user.name}</span>
    </button>
  );
}

export default UserButton;
