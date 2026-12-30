import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { SearchIcon } from "lucide-react";

import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "@/components/ui/input-group";

import useGameQueryStore from "@/features/game/stores/useGameQueryStore";

export default function SearchGamesForm() {
  const inputRef = useRef<HTMLInputElement>(null);

  const navigate = useNavigate();

  const search = useGameQueryStore((state) => state.query.search);
  const setSearch = useGameQueryStore((state) => state.setSearch);

  useEffect(() => {
    inputRef.current!.value = search || "";
  }, [search]);

  const handleSearch = (e: React.SubmitEvent) => {
    e.preventDefault();

    setSearch(inputRef.current!.value.trim() || undefined);

    navigate("/");
  };

  return (
    <form className="w-full" onSubmit={handleSearch}>
      <InputGroup>
        <InputGroupInput ref={inputRef} placeholder="Search games..." />

        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>
    </form>
  );
}
