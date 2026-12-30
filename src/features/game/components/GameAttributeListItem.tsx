type Props = {
  title: string;
  children: React.ReactNode;
};

export default function GameAttributeListItem({ title, children }: Props) {
  return (
    <div className="space-y-4">
      <h4 className="text-sm text-muted-foreground">{title}</h4>

      {children}
    </div>
  );
}
