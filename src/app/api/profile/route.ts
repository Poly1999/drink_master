import { v2 as cloudinary } from 'cloudinary';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { pool } from '@/lib/db';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

interface TokenPayload {
  id: number;
}

export const PATCH = async (request: Request) => {
  const cookiesStore = await cookies();

  const token = cookiesStore.get('token')?.value;

  if (!token) {
    return NextResponse.json(
      { message: 'Not authenticated.' },
      { status: 401 },
    );
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as TokenPayload;
    const formData = await request.formData();
    const name = formData.get('name');

    if (typeof name !== 'string' || !name.trim()) {
      return NextResponse.json(
        { message: 'Name is required.' },
        { status: 400 },
      );
    }

    const avatar = formData.get('avatar');

    if (avatar instanceof File) {
      if (!avatar.type.startsWith('image/')) {
        return NextResponse.json(
          { message: 'Only images are allowed.' },
          { status: 400 },
        );
      }

      if (avatar.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { message: 'File is too large.' },
          { status: 400 },
        );
      }

      const buffer = Buffer.from(await avatar.arrayBuffer());

      const dataUri = `data:${avatar.type};base64,${buffer.toString('base64')}`;

      const result = await cloudinary.uploader.upload(dataUri, {
        folder: 'drink-master/avatars',
      });

      const { rows } = await pool.query(
        `
            UPDATE users
            SET name = $1, avatar_url = $2
            WHERE id = $3
            RETURNING id, name, email, avatar_url
            `,
        [name.trim(), result.secure_url, payload.id],
      );
      return NextResponse.json(rows[0]);
    }

    const { rows } = await pool.query(
      `
          UPDATE users
          SET name = $1
          WHERE id = $2
          RETURNING id, name, email, avatar_url
          `,
      [name.trim(), payload.id],
    );

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Failed to update profile.' },
      { status: 500 },
    );
  }
};
