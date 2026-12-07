"use client";
import { navBarLoader } from "@/lib/lazy_loaders";
import dynamic from "next/dynamic";
import type { Sections } from "./nav_links";
import { NavSkeleton } from "./skeleton";

function NavigationSkeleton() {
  return <NavSkeleton sections={[]} />;
}

const LazyNavBar = dynamic(navBarLoader, {
  ssr: false,
  loading: NavigationSkeleton,
});

export default function Navigation({ sections }: { sections: Sections }) {
  return <LazyNavBar sections={sections}></LazyNavBar>;
}

