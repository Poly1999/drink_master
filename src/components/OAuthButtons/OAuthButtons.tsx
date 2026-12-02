import Image from 'next/image';
import './OAuthButtons.css';

function OAuthButtons() {
  return (
    <div className='oauth'>
      <div className='oauth__divider'>
        <span>or</span>
      </div>
      <div className='oauth__buttons'>
        <a href='/api/auth/google' className='oauth__btn'>
          <Image src='/icons/google.svg' alt='' width={20} height={20} />
          <span>Continue with Google</span>
        </a>

        <a href='/api/auth/github' className='oauth__btn'>
          <Image src='/icons/github.svg' alt='' width={20} height={20} />
          <span>Continue with GitHub</span>
        </a>
      </div>
    </div>
  );
}

export default OAuthButtons;
