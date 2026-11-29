"use client";

import { Logo } from "@/components";
import { FooterNav, Copyright } from "./components";

export function Footer() {
  return (
    <footer className="py-7 pb-5 border-t border-neutral-800">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Logo />
          <FooterNav />
        </div>
        <div className="mt-6 pt-8 border-t border-neutral-800">
          <Copyright />
        </div>
      </div>
    </footer>
  );
}
