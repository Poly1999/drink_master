import jwt from 'jsonwebtoken';
import { pool } from '@/lib/db';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

interface GithubEmail {
  email: string;
  primary: boolean;
  verified: boolean;
}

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
    const tokenResponse = await fetch(
      'https://github.com/login/oauth/access_token',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          client_id: process.env.GITHUB_CLIENT_ID,
          client_secret: process.env.GITHUB_CLIENT_SECRET,
          code: code,
        }),
      },
    );
    const tokenData = await tokenResponse.json();
    const accessToken = tokenData.access_token;

    if (!accessToken) {
      return NextResponse.redirect(new URL('/signin', request.url));
    }

    const userResponse = await fetch('https://api.github.com/user', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    const profile = await userResponse.json();

    const emailResponse = await fetch('https://api.github.com/user/emails', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    const emails = await emailResponse.json();

    const primaryEmail = emails.find(
      (item: GithubEmail) => item.primary && item.verified,
    )?.email;

    if (!primaryEmail) {
      return NextResponse.redirect(new URL('/signin', request.url));
    }

    const providerUserId = String(profile.id);

    let userId: number;

    const accountResult = await pool.query(
      `
          SELECT user_id
          FROM oauth_accounts
          WHERE provider = 'github' AND provider_user_id = $1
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
        [primaryEmail],
      );

      if (userResult.rows.length > 0) {
        userId = userResult.rows[0].id;

        await pool.query(
          `
            INSERT INTO oauth_accounts (user_id, provider, provider_user_id)
            VALUES ($1 , 'github' , $2)
            `,
          [userId, providerUserId],
        );
      } else {
        const name = profile.name || profile.login;

        const newUser = await pool.query(
          `
              INSERT INTO users (name ,email ,avatar_url)
              VALUES ($1, $2, $3)
              RETURNING id
              `,
          [name, primaryEmail, profile.avatar_url],
        );

        userId = newUser.rows[0].id;

        await pool.query(
          `
              INSERT INTO oauth_accounts (user_id , provider , provider_user_id)
              VALUES ($1 , 'github' , $2)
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
