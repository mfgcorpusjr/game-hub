import placeholderImg from "@/assets/images/placeholder.webp";

export const getCroppedImageUrl = (url: string | null) => {
  if (!url) return placeholderImg;

  const target = "media/";
  const [first, second] = url.split(target);

  return `${first}${target}crop/600/400/${second}`;
};
