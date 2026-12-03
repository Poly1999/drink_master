import BurgerMenu from '@/components/BurgerMenu/BurgerMenu';
import './Header.css';
import Logo from '@/components/Logo/Logo';
import Navigation from '@/components/Navigation/Navigation';
import ThemeToggler from '@/components/ThemeToggler/ThemeToggler';
import { Suspense } from 'react';
import HeaderAuth from '@/components/HeaderAuth/HeaderAuth';

function Header() {
  return (
    <header className='header'>
      <Logo />
      <Suspense fallback={null}>
        <Navigation />
      </Suspense>

      <div className='header__actions'>
        <ThemeToggler />
        <HeaderAuth />
        <BurgerMenu />
      </div>
    </header>
  );
}

export default Header;
