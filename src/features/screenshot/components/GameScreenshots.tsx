import useScreenshots from "@/features/screenshot/hooks/useScreenshots";
import { getCroppedImageUrl } from "@/utils/image";

type Props = {
  id: number;
};

export default function GameScreenshots({ id }: Props) {
  const { data, error } = useScreenshots(id);

  if (error) return null;

  return (
    <ul className="grid sm:grid-cols-2 gap-4">
      {data?.results.map((screenshot) => (
        <img
          key={screenshot.id}
          src={getCroppedImageUrl(screenshot.image)}
          className="object-cover rounded"
        />
      ))}
    </ul>
  );
}
