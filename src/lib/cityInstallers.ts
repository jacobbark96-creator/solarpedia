import installerDataset from '../data/certifiedInstallers.json';

// Build-time only. This module reads the full MCS-sourced installer dataset, so
// it must only ever be imported from Astro frontmatter (which runs during the
// build) and never from a client-hydrated React component.

type Installer = {
  slug: string;
  citySlugs?: string[];
};

const installers = ((installerDataset as { installers?: Installer[] }).installers ?? []);

const countsByCity = new Map<string, number>();
for (const installer of installers) {
  for (const slug of installer.citySlugs ?? []) {
    countsByCity.set(slug, (countsByCity.get(slug) ?? 0) + 1);
  }
}

/** Number of MCS-sourced directory installers whose coverage includes the city. */
export function getInstallerCountForCity(slug: string): number {
  return countsByCity.get(slug) ?? 0;
}
