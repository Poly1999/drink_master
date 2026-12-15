import { pool } from '@/lib/db';
import { DrinksResponse } from '@/types/drink';
import { NextRequest, NextResponse } from 'next/server';

export const GET = async (request: NextRequest) => {
  try {
    const page = Number(request.nextUrl.searchParams.get('page')) || 1;

    const limit = 9;
    const offset = (page - 1) * limit;

    const drinksResult = await pool.query(
      'SELECT id, name, image_url FROM drinks ORDER BY created_at DESC, id DESC LIMIT $1 OFFSET $2',
      [limit, offset],
    );

    const countResult = await pool.query('SELECT count(*) FROM drinks');

    const result: DrinksResponse = {
      drinks: drinksResult.rows,
      total: Number(countResult.rows[0].count),
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Failed to load drinks.' },
      { status: 500 },
    );
  }
};
