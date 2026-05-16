"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "\uD0C0\uC774\uBA38" },
  { href: "/stats", label: "\uD1B5\uACC4" },
  { href: "/settings", label: "\uC124\uC815" },
];

export function AppNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
        <Link href="/dashboard" className="text-lg font-semibold tracking-tight text-primary">
          {"\uC5F4\uD488\uD0C0"}
        </Link>
        <nav className="flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                pathname === link.href
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
          <Button
            variant="ghost"
            size="sm"
            className="ml-1 text-muted-foreground"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            {"\uB85C\uADF8\uC544\uC6C3"}
          </Button>
        </nav>
      </div>
    </header>
  );
}
