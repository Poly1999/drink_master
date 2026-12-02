import { NextResponse } from 'next/server';

export const GET = () => {
  const state = crypto.randomUUID();

  const url = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${process.env.GOOGLE_CLIENT_ID}&redirect_uri=${process.env.GOOGLE_REDIRECT_URI}&response_type=code&scope=openid%20email%20profile&state=${state}`;

  const response = NextResponse.redirect(url);
  response.cookies.set('oauth_state', state, {
    httpOnly: true,
    maxAge: 60 * 10,
    path: '/',
  });
  return response;
};
