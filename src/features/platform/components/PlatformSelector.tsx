import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import usePlatforms from "@/features/platform/hooks/usePlatforms";
import useGameQueryStore from "@/features/game/stores/useGameQueryStore";

export default function PlatformSelector() {
  const { data, error } = usePlatforms();

  const selectedPlatformId = useGameQueryStore(
    (state) => state.query.platformId,
  );
  const setPlatformId = useGameQueryStore((state) => state.setPlatformId);

  if (error) return null;

  return (
    <Field>
      <FieldLabel className="text-muted-foreground">Platform:</FieldLabel>

      <Select
        value={selectedPlatformId?.toString() || ""}
        onValueChange={(value) => setPlatformId(value ? +value : undefined)}
      >
        <SelectTrigger className="w-full md:w-60">
          <SelectValue placeholder="All" />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            <SelectItem value="">All</SelectItem>

            {data?.results.map((platform) => (
              <SelectItem key={platform.id} value={platform.id.toString()}>
                {platform.name}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  );
}
