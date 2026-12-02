import React from "react";

// Bundled with the site (made from the H2H LinkedIn profile logo); the old ImageKit logo files were deleted.
import LOGO_WHITE from "../assets/h2h-logo-on-dark.png";
import LOGO_BLACK from "../assets/h2h-logo-on-light.png";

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
