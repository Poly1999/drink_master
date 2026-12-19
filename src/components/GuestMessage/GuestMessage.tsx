import Link from 'next/link';
import './GuestMessage.css';
import Image from 'next/image';

interface GuestMessageProps {
  text: string;
}

function GuestMessage({ text }: GuestMessageProps) {
  return (
    <div className='guest-message'>
      <div className='guest-message__content'>
        <h2 className='guest-message__title'>Sign in to continue.</h2>
        <p className='guest-message__text'>{text}</p>
        <div className='guest-message__actions'>
          <Link
            href='/signin'
            className='guest-message__btn guest-message__btn--outline'
          >
            Sign in
          </Link>
          <Link
            href='/signup'
            className='guest-message__btn guest-message__btn--filled'
          >
            Sign up
          </Link>
        </div>
      </div>
      <Image
        src='/hero.png'
        alt=''
        width={480}
        height={640}
        className='guest-message__image'
      />
    </div>
  );
}

export default GuestMessage;
