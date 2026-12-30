import useMovies from "@/features/movie/hooks/useMovies";

type Props = {
  id: number;
};

export default function GameMovie({ id }: Props) {
  const { data, error } = useMovies(id);

  if (error) return null;

  const first = data?.results[0];

  if (!first) return null;

  return <video src={first.data[480]} poster={first.preview} controls />;
}
