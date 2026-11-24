import type { SvgIconComponent } from "@mui/icons-material";
import ArrowUp from "@mui/icons-material/ArrowUpward";
import Check from "@mui/icons-material/Check";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";
import X from "@mui/icons-material/Close";
import Menu from "@mui/icons-material/Menu";
import ExternalLink from "@mui/icons-material/OpenInNew";
import Search from "@mui/icons-material/Search";
import type { ComponentType, SVGProps } from "react";

export type IconType =
  | "arrowUp"
  | "check"
  | "chevronLeft"
  | "chevronRight"
  | "externalLink"
  | "menu"
  | "search"
  | "close"
  | ComponentType<SVGProps<SVGSVGElement>>;

const icons: Readonly<
  Record<
    Exclude<IconType, ComponentType<SVGProps<SVGSVGElement>>>,
    SvgIconComponent
  >
> = {
  arrowUp: ArrowUp,
  check: Check,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  externalLink: ExternalLink,
  menu: Menu,
  search: Search,
  close: X,
};

/** `Icon` UI 컴포넌트를 렌더링함 */
export function Icon({
  icon,
  className,
}: {
  readonly icon: IconType;
  readonly className?: string;
}) {
  const Component = typeof icon === "string" ? icons[icon] : icon;
  return <Component aria-hidden="true" className={className ?? "size-4"} />;
}
