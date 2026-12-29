import { pool } from '@/lib/db';

export const getCategoryId = async (category: string) => {
  const categoryResult = await pool.query(
    `
    SELECT id
    FROM categories
    WHERE name = $1
    `,
    [category],
  );

  if (categoryResult.rows.length === 0) {
    return null;
  }

  const categoryId = categoryResult.rows[0].id;

  return categoryId;
};
