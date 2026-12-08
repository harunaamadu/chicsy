const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "dqylma6u3";

/** Builds a Cloudinary delivery URL from a "v123/file.jpg" path. */
export function cloudinaryUrl(path: string, transform = "f_auto,q_auto") {
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transform}/${path}`;
}