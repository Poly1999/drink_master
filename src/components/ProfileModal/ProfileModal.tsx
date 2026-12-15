'use client';

import { useUser } from '@/components/UserProvider/UserProvider';
import './ProfileModal.css';
import { ChangeEvent, useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface ProfileModalProps {
  onClose: () => void;
}

function ProfileModal({ onClose }: ProfileModalProps) {
  const { user, setUser } = useUser();

  const [view, setView] = useState<'profile' | 'logout'>('profile');
  const [name, setName] = useState(user ? user.name : '');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!user) {
    return null;
  }

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append('name', name);

      if (avatarFile) {
        formData.append('avatar', avatarFile);
      }

      const response = await fetch('/api/profile', {
        method: 'PATCH',
        body: formData,
      });

      if (response.ok === false) {
        return;
      }

      const updatedUser = await response.json();

      setUser(updatedUser);
      onClose();
    } catch (error) {
      console.error(error);
    }
  };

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
                  avatarPreview
                    ? avatarPreview
                    : user.avatar_url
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
                onClick={() => fileInputRef.current?.click()}
              >
                <Image src='/icons/plus.svg' alt='' width={16} height={16} />
              </button>
              <input
                type='file'
                className='profile-modal__file'
                accept='image/*'
                hidden
                ref={fileInputRef}
                onChange={handleAvatarChange}
              />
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
              onClick={handleSave}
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
