import Link from "next/link";
import { Bookmark } from "lucide-react";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { SearchPalette } from "@/features/search/search-palette";
import { siteConfig } from "@/lib/site";

import { MainNav } from "./main-nav";
import { MobileNav } from "./mobile-nav";
import { Wordmark } from "./wordmark";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-6 px-4 sm:px-6">
        <Wordmark />
        <MainNav
          items={siteConfig.nav}
          className="hidden items-center gap-1 lg:flex"
        />
        <div className="ml-auto flex items-center gap-2">
          <SearchPalette />
          {/* Below lg, bookmarks and the theme toggle move into the menu. */}
          <Button
            variant="ghost"
            size="icon-sm"
            asChild
            className="hidden lg:inline-flex"
          >
            <Link href="/bookmarks" aria-label="Bookmarks" title="Bookmarks">
              <Bookmark aria-hidden="true" />
            </Link>
          </Button>
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
