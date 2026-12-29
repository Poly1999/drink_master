import { pool } from '@/lib/db';

export const getGlassId = async (glass: string) => {
  const glassResult = await pool.query(
    `
        SELECT id
        FROM glasses
        WHERE name = $1
        `,
    [glass],
  );

  if (glassResult.rows.length === 0) {
    return null;
  }

  const glassId = glassResult.rows[0].id;

  return glassId;
};
