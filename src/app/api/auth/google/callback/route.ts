import jwt from 'jsonwebtoken';
import { pool } from '@/lib/db';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export const GET = async (request: Request) => {
  const searchParams = new URL(request.url).searchParams;

  const code = searchParams.get('code');

  if (!code) {
    return NextResponse.redirect(new URL('/signin', request.url));
  }

  const state = searchParams.get('state');
  const cookieStore = await cookies();
  const savedState = cookieStore.get('oauth_state')?.value;

  if (!state || state !== savedState) {
    return NextResponse.redirect(new URL('/signin', request.url));
  }

  try {
    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      body: new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        code: code,
        redirect_uri: process.env.GOOGLE_REDIRECT_URI!,
        grant_type: 'authorization_code',
      }),
    });
    const tokenData = await tokenResponse.json();

    const accessToken = tokenData.access_token;

    if (!accessToken) {
      return NextResponse.redirect(new URL('/signin', request.url));
    }

    const profileResponse = await fetch(
      'https://openidconnect.googleapis.com/v1/userinfo',
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      },
    );

    const profile = await profileResponse.json();

    if (!profile.email || !profile.email_verified) {
      return NextResponse.redirect(new URL('/signin', request.url));
    }

    const providerUserId = profile.sub;
    let userId: number;
    const accountResult = await pool.query(
      `
          SELECT user_id
          FROM oauth_accounts
          WHERE provider = 'google' AND provider_user_id = $1
          `,
      [providerUserId],
    );

    if (accountResult.rows.length > 0) {
      userId = accountResult.rows[0].user_id;
    } else {
      const userResult = await pool.query(
        `
            SELECT id
            FROM users
            WHERE email = $1
              `,
        [profile.email],
      );

      if (userResult.rows.length > 0) {
        userId = userResult.rows[0].id;

        await pool.query(
          `
              INSERT INTO oauth_accounts (user_id , provider , provider_user_id)
              VALUES ($1 , 'google' , $2) 
              `,
          [userId, providerUserId],
        );
      } else {
        const name = profile.name || profile.email;

        const newUser = await pool.query(
          `
              INSERT INTO users (name, email, avatar_url)
              VALUES ($1 , $2 , $3)
              RETURNING id
              `,
          [name, profile.email, profile.picture],
        );

        userId = newUser.rows[0].id;

        await pool.query(
          `
              INSERT INTO oauth_accounts (user_id , provider , provider_user_id)
              VALUES ($1 , 'google' , $2)
              `,
          [userId, providerUserId],
        );
      }
    }

    const token = jwt.sign({ id: userId }, process.env.JWT_SECRET!, {
      expiresIn: '7d',
    });

    const response = NextResponse.redirect(new URL('/', request.url));

    response.cookies.set('token', token, {
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.redirect(new URL('/signin', request.url));
  }
};
