import NavLinks, {
  sectionNavigation,
  type Sections,
} from "@/components/navigation/nav_links";
import LogoLink from "./logo_link";

export function NavSkeleton({ sections }: { sections: Sections }) {
  return (
    <header
      className="sticky w-full top-0 z-50 bg-surface-raised/60 backdrop-blur-md border-b border-border"
      style={{ opacity: 0 }}
    >
      <nav className="blackbox-nav-inner mx-auto px-5 h-14 flex items-center justify-between">
        <LogoLink />
        <NavLinks
          sections={sections}
          sectionNavigation={sectionNavigation}
          className="flex items-center gap-8 text-sm"
        ></NavLinks>
      </nav>
    </header>
  );
}

