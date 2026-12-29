import { v2 as cloudinary } from 'cloudinary';

const cloud_name = process.env.CLOUDINARY_CLOUD_NAME;
const api_key = process.env.CLOUDINARY_API_KEY;
const api_secret = process.env.CLOUDINARY_API_SECRET;

cloudinary.config({ cloud_name, api_key, api_secret });

export const uploadDrinkImage = async (
  image: FormDataEntryValue | null,
): Promise<string | null> => {
  if (!(image instanceof File)) {
    return null;
  }

  const buffer = Buffer.from(await image.arrayBuffer());
  const dataUri = `data:${image.type};base64,${buffer.toString('base64')}`;
  const uploadResult = await cloudinary.uploader.upload(dataUri, {
    folder: 'drink-master/drinks',
  });

  return uploadResult.secure_url;
};
