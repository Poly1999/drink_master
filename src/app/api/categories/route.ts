import { pool } from '@/lib/db';
import { NextResponse } from 'next/server';

export const GET = async () => {
  try {
    const result = await pool.query(
      `
            SELECT name
            FROM categories
            ORDER BY id
            `,
    );

    const categories = result.rows.map(row => row.name);

    return NextResponse.json(categories);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Failed to load categories.' },
      { status: 500 },
    );
  }
};
