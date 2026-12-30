import SearchGamesForm from "@/features/game/components/SearchGamesForm";
import ThemeSwitcher from "@/features/theme/components/ThemeSwitcher";

import logoImg from "@/assets/images/logo.webp";

export default function NavBar() {
  return (
    <nav className="flex flex-col sm:flex-row gap-4 items-center py-4">
      <img src={logoImg} alt="Game Hub logo" className="size-16" />

      <SearchGamesForm />

      <ThemeSwitcher />
    </nav>
  );
}
