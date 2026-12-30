import { Badge } from "@/components/ui/badge";

type Props = {
  score: number | null;
};

export default function GameScore({ score }: Props) {
  if (!score) return null;

  return (
    <Badge variant={score >= 80 ? "default" : "destructive"}>{score}</Badge>
  );
}
