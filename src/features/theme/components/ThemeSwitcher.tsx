import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function ThemeSwitcher() {
  return (
    <div className="flex items-center gap-2">
      <Switch id="dark-mode" />

      <Label htmlFor="dark-mode" className="text-nowrap">
        Dark Mode
      </Label>
    </div>
  );
}
