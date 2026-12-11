export const DEFAULT_PRODUCTION_SITE_URL = "https://portfolio-eric.pages.dev";

const DEFAULT_LOCAL_SITE_URL = "http://localhost:3000";

function normalizeSiteURL(value: string | undefined): string {
  return (value ?? "").trim().replace(/\/+$/, "");
}

export function resolveBaseURL(env: NodeJS.ProcessEnv = process.env): string {
  const configuredURL = normalizeSiteURL(env.NEXT_PUBLIC_SITE_URL);
  if (configuredURL) {
    return configuredURL;
  }

  if (env.CF_PAGES === "1") {
    const previewURL = normalizeSiteURL(env.CF_PAGES_URL);
    if (env.CF_PAGES_BRANCH === "main" || !previewURL) {
      return DEFAULT_PRODUCTION_SITE_URL;
    }
    return previewURL;
  }

  return DEFAULT_LOCAL_SITE_URL;
}

export const baseURL = resolveBaseURL();
