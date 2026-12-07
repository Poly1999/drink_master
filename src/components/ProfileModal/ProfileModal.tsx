'use client';

import { useUser } from '@/components/UserProvider/UserProvider';
import './ProfileModal.css';
import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface ProfileModalProps {
  onClose: () => void;
}

function ProfileModal({ onClose }: ProfileModalProps) {
  const { user, setUser } = useUser();

  const [view, setView] = useState<'profile' | 'logout'>('profile');
  const [name, setName] = useState(user ? user.name : '');

  const router = useRouter();

  if (!user) {
    return null;
  }

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
      });

      if (response.ok === false) {
        return;
      }

      setUser(null);
      onClose();
      router.push('/');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className='profile-modal__overlay' onClick={onClose}>
      <div className='profile-modal' onClick={e => e.stopPropagation()}>
        <button
          type='button'
          className='profile-modal__close'
          aria-label='Close'
          onClick={onClose}
        >
          <Image src='/icons/close.svg' alt='' width={32} height={32} />
        </button>
        {view === 'profile' ? (
          <>
            <div className='profile-modal__avatar'>
              <Image
                src={
                  user.avatar_url
                    ? user.avatar_url
                    : '/icons/avatar-placeholder.svg'
                }
                alt=''
                className='profile-modal__img'
                width={120}
                height={120}
              />
              <button
                type='button'
                className='profile-modal__avatar-btn'
                aria-label='Change avatar'
              >
                <Image src='/icons/plus.svg' alt='' width={16} height={16} />
              </button>
            </div>
            <div className='profile-modal__field'>
              <input
                type='text'
                className='profile-modal__input'
                value={name}
                onChange={e => setName(e.target.value)}
              />
              <Image
                src='/icons/pencil.svg'
                alt=''
                className='profile-modal__pencil'
                width={20}
                height={20}
              />
            </div>
            <button
              type='button'
              className='profile-modal__btn profile-modal__btn--light'
            >
              Save changes
            </button>
            <button
              type='button'
              className='profile-modal__btn profile-modal__btn--dark'
              onClick={() => setView('logout')}
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <p className='profile-modal__text'>
              Are you sure you want to log out?
            </p>
            <div className='profile-modal__actions'>
              <button
                type='button'
                className='profile-modal__btn profile-modal__btn--light'
                onClick={handleLogout}
              >
                Log out
              </button>
              <button
                type='button'
                className='profile-modal__btn profile-modal__btn--dark'
                onClick={() => setView('profile')}
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ProfileModal;
