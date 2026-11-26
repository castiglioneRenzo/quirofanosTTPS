import React from "react";
import { Icon, type IconName } from "./Icon";

export function Button({ children, variant = "primary", icon, onClick, className = "", type = "button", iconOnly = false, title }: {
  children?: React.ReactNode; variant?: "primary" | "secondary" | "ghost" | "soft" | "danger"; icon?: IconName; onClick?: () => void; className?: string; type?: "button" | "submit"; iconOnly?: boolean; title?: string;
}) {
  if (iconOnly) return React.createElement("button", { className: `btn btn-${variant} btn-icon ${className}`, onClick, type, title, "aria-label": title }, icon && <Icon name={icon} />);
  return React.createElement("button", { className: `btn btn-${variant} ${className}`, onClick, type, title }, icon && <Icon name={icon} />, children && <span>{children}</span>);
}
