import { pool } from '@/lib/db';
import { NextResponse } from 'next/server';

export const GET = async () => {
  try {
    const result = await pool.query(
      `
            SELECT title
            FROM ingredients
            ORDER BY title
            `,
    );

    const ingredients = result.rows.map(row => row.title);

    return NextResponse.json(ingredients);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Failed to load ingredients.' },
      { status: 500 },
    );
  }
};
