import type { IconType } from "react-icons/lib";
import {
  FaWindows,
  FaPlaystation,
  FaXbox,
  FaAndroid,
  FaApple,
  FaLinux,
} from "react-icons/fa";
import { MdPhoneIphone, MdGamepad } from "react-icons/md";
import { SiAtari, SiCommodore, SiSega } from "react-icons/si";
import { BsNintendoSwitch, BsGlobe } from "react-icons/bs";

import type { Platform } from "@/features/platform/utils/types";

type Props = {
  platforms?: Platform[];
};

const iconMap: { [key: string]: IconType } = {
  pc: FaWindows,
  playstation: FaPlaystation,
  xbox: FaXbox,
  ios: MdPhoneIphone,
  android: FaAndroid,
  mac: FaApple,
  linux: FaLinux,
  nintendo: BsNintendoSwitch,
  atari: SiAtari,
  "commodore-amiga": SiCommodore,
  sega: SiSega,
  "3do": MdGamepad,
  "neo-geo": MdGamepad,
  web: BsGlobe,
};

export default function GamePlatforms({ platforms }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {platforms?.map((platform) => {
        const Icon = iconMap[platform.slug];

        return (
          <Icon key={platform.id} className="text-muted-foreground size-4" />
        );
      })}
    </div>
  );
}
