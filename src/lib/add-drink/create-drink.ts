import { pool } from '@/lib/db';

export interface IngredientItem {
  ingredient: string;
  count: string;
}

export interface CreateDrinkData {
  title: string;
  about: string;
  recipe: string;
  isAlcoholic: string;
  imageUrl: string | null;
  categoryId: number;
  glassId: number;
  userId: number;
  ingredientList: IngredientItem[];
}

export const createDrink = async (data: CreateDrinkData) => {
  const alcoholicValue =
    data.isAlcoholic === 'true' ? 'Alcoholic' : 'Non alcoholic';

  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const drinkResult = await client.query(
      `
          INSERT INTO drinks (name, short_description, instructions, image_url, alcoholic, category_id, glass_id, owner_id)
          VALUES ($1 , $2 , $3 , $4 , $5 , $6 , $7 , $8)
          RETURNING id
          `,
      [
        data.title,
        data.about,
        data.recipe,
        data.imageUrl,
        alcoholicValue,
        data.categoryId,
        data.glassId,
        data.userId,
      ],
    );

    const drinkId = drinkResult.rows[0].id;

    for (const item of data.ingredientList) {
      const ingredientResult = await client.query(
        `
              SELECT id
              FROM ingredients
              WHERE title = $1
              `,
        [item.ingredient],
      );

      if (ingredientResult.rows.length === 0) {
        await client.query('ROLLBACK');
        return null;
      }

      const ingredientId = ingredientResult.rows[0].id;

      await client.query(
        `
            INSERT INTO drink_ingredients (drink_id, ingredient_id, measure)
            VALUES ($1, $2, $3)
            `,
        [drinkId, ingredientId, item.count],
      );
    }

    await client.query('COMMIT');
    return drinkId;
  } catch (error) {
    await client.query('ROLLBACK');
    console.error(error);
    throw error;
  } finally {
    client.release();
  }
};
