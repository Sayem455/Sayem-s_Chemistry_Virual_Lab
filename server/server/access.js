// Shared authorization policy for the protected study-material endpoint.
export const DOCUMENT_TYPES = new Set(["pdf", "book", "slides", "bank"]);
export const BUNDLED_ASSET = /^(?:qualitative-slides\/)?[\w-]+\.(?:png|pdf|pptx|mp4)$/i;
export const FILE_TYPES = Object.freeze({
  ".pdf": "application/pdf", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation", ".mp4": "video/mp4",
});
export const isProtectedResource = data => Boolean(data && (data.public !== true || DOCUMENT_TYPES.has(data.type)));
export const belongsToBatch = (data, profile) => Boolean(data && profile && (!data.batch || data.batch === profile.batch));
export function privateAssetName(url, bucket) {
  const prefix = `gs://${bucket}/private-materials/`;
  if (typeof url !== "string" || !url.startsWith(prefix)) return null;
  const name = url.slice(prefix.length);
  if (!/^[\w./-]+$/.test(name) || name.split("/").some(part => !part || part === ".." || part === ".")) return null;
  const filename = name.split("/").at(-1);
  const extension = filename.slice(filename.lastIndexOf(".")).toLowerCase();
  return Object.hasOwn(FILE_TYPES, extension) ? name : null;
}
export function protectedResource(data, profile, bucket) {
  return isProtectedResource(data) && belongsToBatch(data, profile) && privateAssetName(data.url, bucket) !== null;
}
export function publicResource(data) {
  // Only intentionally public demonstrations, videos and models remain available without a login.
  return data?.public === true && ["experiment", "video", "model"].includes(data.type) && !data.batch;
}
