import React from "react";

// Bundled with the site: the ImageKit copies of these logos were deleted and 404.
import LOGO_WHITE from "../assets/h2h-logo-on-dark.svg";
import LOGO_BLACK from "../assets/h2h-logo-on-light.svg";

interface H2HLogoProps {
  height?: number;
  className?: string;
  style?: React.CSSProperties;
  onDark?: boolean;
}

export function H2HLogo({ height = 60, className, style, onDark = true }: H2HLogoProps) {
  return (
    <img
      src={onDark ? LOGO_WHITE : LOGO_BLACK}
      alt="H2H Social Logo"
      className={className}
      style={{ height: style?.height ?? height, width: "auto", flexShrink: 0, objectFit: "contain", ...style }}
    />
  );
}
