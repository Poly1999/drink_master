import { NextResponse } from 'next/server';

export const GET = () => {
  const state = crypto.randomUUID();

  const url = `https://github.com/login/oauth/authorize?client_id=${process.env.GITHUB_CLIENT_ID}&scope=user:email&state=${state}`;
  const response = NextResponse.redirect(url);
  response.cookies.set('oauth_state', state, {
    httpOnly: true,
    maxAge: 60 * 10,
    path: '/',
  });
  return response;
};
