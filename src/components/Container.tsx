import { cn } from "cn";

type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function Container({ children, className }: Props) {
  return (
    <div className={cn("container mx-auto px-4", className)}>{children}</div>
  );
}
