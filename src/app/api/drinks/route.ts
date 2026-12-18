import { pool } from '@/lib/db';
import { DrinksResponse } from '@/types/drink';
import { NextRequest, NextResponse } from 'next/server';

export const GET = async (request: NextRequest) => {
  try {
    const page = Number(request.nextUrl.searchParams.get('page')) || 1;
    const search = request.nextUrl.searchParams.get('search') || '';
    const category = request.nextUrl.searchParams.get('category') || '';
    const ingredient = request.nextUrl.searchParams.get('ingredient') || '';

    const searchPattern = `%${search}%`;

    const limit = 9;
    const offset = (page - 1) * limit;

    const drinksResult = await pool.query(
      `
  SELECT drinks.id, drinks.name, drinks.image_url
  FROM drinks
  JOIN categories ON drinks.category_id = categories.id
  WHERE drinks.name ILIKE $1
    AND ($2 = '' OR categories.name = $2)
    AND ($3 = '' OR drinks.id IN (
      SELECT drink_ingredients.drink_id
      FROM drink_ingredients
      JOIN ingredients ON drink_ingredients.ingredient_id = ingredients.id
      WHERE ingredients.title = $3
    ))
  ORDER BY drinks.created_at DESC, drinks.id DESC
  LIMIT $4 OFFSET $5
  `,
      [searchPattern, category, ingredient, limit, offset],
    );

    const countResult = await pool.query(
      `
  SELECT count(*)
  FROM drinks
  JOIN categories ON drinks.category_id = categories.id
  WHERE drinks.name ILIKE $1
    AND ($2 = '' OR categories.name = $2)
    AND ($3 = '' OR drinks.id IN (
      SELECT drink_ingredients.drink_id
      FROM drink_ingredients
      JOIN ingredients ON drink_ingredients.ingredient_id = ingredients.id
      WHERE ingredients.title = $3
    ))
  `,
      [searchPattern, category, ingredient],
    );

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
