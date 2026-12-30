import { useNavigate } from "react-router";

import SearchGamesForm from "@/features/game/components/SearchGamesForm";
import ThemeSwitcher from "@/features/theme/components/ThemeSwitcher";

import useGameQueryStore from "@/features/game/stores/useGameQueryStore";
import logoImg from "@/assets/images/logo.webp";

export default function NavBar() {
  const navigate = useNavigate();

  const reset = useGameQueryStore((state) => state.reset);

  const handleLogoClick = () => {
    reset();

    navigate("/");
  };

  return (
    <nav className="flex flex-col sm:flex-row gap-4 items-center py-4">
      <img
        src={logoImg}
        alt="Game Hub logo"
        className="size-16 cursor-pointer"
        onClick={handleLogoClick}
      />

      <SearchGamesForm />

      <ThemeSwitcher />
    </nav>
  );
}
