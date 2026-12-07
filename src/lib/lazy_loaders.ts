export const animationFeaturesLoader = () =>
  import("@/lib/features").then(({ animation }) => animation);

export const allFeaturesLoader = () =>
  import("@/lib/features").then(({ all }) => all);

export const navBarLoader = () => import("@/components/navigation/nav_bar");

export const themeButtonLoader = () => import("@/components/toggle_theme");

