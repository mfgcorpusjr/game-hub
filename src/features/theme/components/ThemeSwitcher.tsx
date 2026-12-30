import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

import { useTheme } from "@/features/theme/providers/ThemeProvider";

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  const handleCheckedChange = (value: boolean) =>
    setTheme(value ? "dark" : "light");

  return (
    <div className="flex items-center gap-2">
      <Switch
        id="dark-mode"
        checked={theme === "dark"}
        onCheckedChange={handleCheckedChange}
      />

      <Label htmlFor="dark-mode" className="text-nowrap">
        Dark Mode
      </Label>
    </div>
  );
}
