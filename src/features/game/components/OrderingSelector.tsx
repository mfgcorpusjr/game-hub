import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import useGameQueryStore from "@/features/game/stores/useGameQueryStore";

const orderings = [
  { value: "", label: "Relevance" },
  { value: "-added", label: "Date added" },
  { value: "name", label: "Name" },
  { value: "-released", label: "Release date" },
  { value: "-metacritic", label: "Popularity" },
  { value: "-rating", label: "Average rating" },
];

export default function OrderingSelector() {
  const selectedOrdering = useGameQueryStore((state) => state.query.ordering);
  const setOrdering = useGameQueryStore((state) => state.setOrdering);

  return (
    <Field className="w-full md:w-60">
      <FieldLabel className="text-muted-foreground">Order by:</FieldLabel>

      <Select
        value={selectedOrdering || ""}
        onValueChange={(value) => setOrdering(value || undefined)}
      >
        <SelectTrigger>
          <SelectValue placeholder="Relevance" />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            {orderings.map((ordering) => (
              <SelectItem key={ordering.value} value={ordering.value}>
                {ordering.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  );
}
