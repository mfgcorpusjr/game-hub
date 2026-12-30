import { useState } from "react";

import { Button } from "@/components/ui/button";

type Props = {
  children: string;
  maxChars?: number;
};

export default function ExpandableText({ children, maxChars = 300 }: Props) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (children.length <= maxChars)
    return <p className="leading-7">{children}</p>;

  const handleToggleIsExpanded = () =>
    setIsExpanded((prevIsExpanded) => !prevIsExpanded);

  const text = isExpanded ? children : `${children.slice(0, maxChars)}...`;

  return (
    <div className="space-y-1">
      <p className="leading-7">{text}</p>

      <Button onClick={handleToggleIsExpanded} size="xs" variant="secondary">
        {isExpanded ? "Show less" : "Show more"}
      </Button>
    </div>
  );
}
