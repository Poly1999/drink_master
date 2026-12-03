import { pool } from '@/lib/db';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

interface TokenPayload {
  id: number;
}

export const GET = async () => {
  const cookieStore = await cookies();

  const token = cookieStore.get('token')?.value;

  if (!token) {
    return NextResponse.json(
      { message: 'Not authenticated.' },
      { status: 401 },
    );
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as TokenPayload;

    const { rows } = await pool.query(
      `
    SELECT id , name , email, avatar_url
    FROM users
    WHERE id = $1
          `,
      [payload.id],
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { message: 'Not authenticated.' },
        { status: 401 },
      );
    }

    const user = rows[0];

    return NextResponse.json(user);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Not authenticated.' },
      { status: 401 },
    );
  }
};
