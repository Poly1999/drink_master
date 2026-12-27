import { pool } from '@/lib/db';
import { NextResponse } from 'next/server';

export const GET = async () => {
  try {
    const result = await pool.query(
      `
          SELECT id, name, short_description, image_url
          FROM drinks
          WHERE is_popular = true
          ORDER BY id
            `,
    );

    return NextResponse.json(result.rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Failed to load popular drinks.' },
      { status: 500 },
    );
  }
};
