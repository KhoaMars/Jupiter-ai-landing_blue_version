import type { SVGAttributes } from "react";
import type { UiIconName } from "../icon-names";

type IconSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, "children"> {
  name: UiIconName;
  size?: IconSize;
  label?: string;
  spriteHref?: string;
}

export function Icon({
  name,
  size = "md",
  label,
  spriteHref = "/design-system/icons.svg",
  className = "",
  ...props
}: IconProps) {
  const decorative = !label;
  return (
    <svg
      {...props}
      className={`ui-icon ui-icon--${size} ${className}`.trim()}
      aria-hidden={decorative ? true : undefined}
      aria-label={label}
      role={decorative ? undefined : "img"}
    >
      <use href={`${spriteHref}#ui-icon-${name}`} />
    </svg>
  );
}
