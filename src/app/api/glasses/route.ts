import { pool } from '@/lib/db';
import { NextResponse } from 'next/server';

export const GET = async () => {
  try {
    const result = await pool.query(
      `
            SELECT name
            FROM glasses
            ORDER BY id
            `,
    );

    const glasses = result.rows.map(row => row.name);
    return NextResponse.json(glasses);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Failed to load glasses.' },
      { status: 500 },
    );
  }
};
