import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import UserProvider from '@/components/UserProvider/UserProvider';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

export const metadata: Metadata = {
  title: 'Drink Master',
  description: 'Cocktails App',
};

function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='en' className={manrope.variable}>
      <body>
        <UserProvider>
          {children}

          <Toaster
            position='top-center'
            toastOptions={{
              style: {
                background: '#161F37',
                color: '#F3F3F3',
                fontFamily: 'var(--font-manrope)',
              },
            }}
          />
        </UserProvider>
      </body>
    </html>
  );
}

export default RootLayout;
