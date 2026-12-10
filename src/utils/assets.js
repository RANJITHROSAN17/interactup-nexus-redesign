/** Build a URL for a file in public/images that works from root and project Pages sites. */
export function publicImage(filename) {
  return `${import.meta.env.BASE_URL}images/${filename}`;
}
