"use client";

import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import {
  buttonVariants,
  type ButtonSize,
  type ButtonVariant,
} from "./button";

export interface ButtonLinkProps
  extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/**
 * A `Button` that navigates. It uses the locale-aware `Link`, so the current
 * language prefix is kept and the result is a real `<a>` (middle-click, open in
 * new tab and keyboard focus all work).
 */
export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonVariants({ variant, size, className })} {...props}>
      {children}
    </Link>
  );
}
