import jwt from 'jsonwebtoken';
import { pool } from '@/lib/db';
import { DrinksResponse } from '@/types/drink';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { createDrink, IngredientItem } from '@/lib/add-drink/create-drink';
import { uploadDrinkImage } from '@/lib/add-drink/image';
import { getCategoryId } from '@/lib/add-drink/category';
import { getGlassId } from '@/lib/add-drink/glass';

interface TokenPayload {
  id: number;
}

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

export const POST = async (request: NextRequest) => {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as TokenPayload;
    const userId = payload.id;

    const formData = await request.formData();

    const title = formData.get('title') as string;
    const about = formData.get('about') as string;
    const category = formData.get('category') as string;
    const glass = formData.get('glass') as string;
    const isAlcoholic = formData.get('isAlcoholic') as string;
    const ingredients = formData.get('ingredients') as string;
    const recipe = formData.get('recipe') as string;
    const image = formData.get('image');

    const ingredientList = JSON.parse(ingredients) as IngredientItem[];

    if (!title || !recipe || ingredientList.length === 0) {
      return NextResponse.json(
        {
          message: 'Fill in the title, the recipe and at least one ingredient.',
        },
        { status: 400 },
      );
    }

    const imageUrl = await uploadDrinkImage(image);

    const categoryId = await getCategoryId(category);

    if (categoryId === null) {
      return NextResponse.json(
        { message: 'Category not found.' },
        { status: 400 },
      );
    }

    const glassId = await getGlassId(glass);

    if (glassId === null) {
      return NextResponse.json(
        { message: 'Glass not found.' },
        { status: 400 },
      );
    }

    const drinkId = await createDrink({
      title,
      about,
      recipe,
      isAlcoholic,
      imageUrl,
      categoryId,
      glassId,
      userId,
      ingredientList,
    });

    if (drinkId === null) {
      return NextResponse.json(
        { message: 'Ingredient not found.' },
        { status: 400 },
      );
    }

    return NextResponse.json({ id: drinkId }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Failed to create drink.' },
      { status: 500 },
    );
  }
};
