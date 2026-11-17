import firebaseConfig from '../firebase-applet-config.json';

const FALLBACK_PROJECT_SLUGS = [
  'construction',
  'pipe-factory',
  'srs-farm-center',
  'crusher-plant',
  'karakoram-residency',
  'bpo-technology-solutions',
];

const FALLBACK_PROPERTY_SLUGS = [
  '786-sw-123th-ave',
  'karakoram-alpine-residences',
  'shigar-sandstone-villa',
];

async function fetchSlugsFromFirestore(collectionName: string): Promise<string[]> {
  try {
    const url = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/${firebaseConfig.firestoreDatabaseId}/documents:runQuery?key=${firebaseConfig.apiKey}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: collectionName }],
          limit: 100,
        },
      }),
    });
    if (!res.ok) return [];
    const rows = (await res.json()) as Array<{
      document?: { fields?: { slug?: { stringValue?: string } } };
    }>;
    return rows
      .map((row) => row.document?.fields?.slug?.stringValue)
      .filter((slug): slug is string => Boolean(slug));
  } catch {
    return [];
  }
}

export default async function handler(_req: any, res: any) {
  const baseUrl = 'https://srspakistan.com';
  const today = new Date().toISOString().split('T')[0];

  const [liveProjectSlugs, livePropertySlugs] = await Promise.all([
    fetchSlugsFromFirestore('projects'),
    fetchSlugsFromFirestore('properties'),
  ]);

  const projectSlugs = liveProjectSlugs.length > 0 ? liveProjectSlugs : FALLBACK_PROJECT_SLUGS;
  const propertySlugs = livePropertySlugs.length > 0 ? livePropertySlugs : FALLBACK_PROPERTY_SLUGS;

  const staticUrls = [
    { loc: `${baseUrl}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${baseUrl}/about`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${baseUrl}/projects`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${baseUrl}/properties`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${baseUrl}/book-meeting`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${baseUrl}/contact`, changefreq: 'monthly', priority: '0.8' },
  ];

  const allUrls = [
    ...staticUrls,
    ...projectSlugs.map((slug) => ({
      loc: `${baseUrl}/projects/${slug}`,
      changefreq: 'monthly',
      priority: '0.8',
    })),
    ...propertySlugs.map((slug) => ({
      loc: `${baseUrl}/property/${slug}`,
      changefreq: 'weekly',
      priority: '0.8',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allUrls
    .map(
      (u) =>
        `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join('\n')}\n</urlset>\n`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.status(200).send(xml);
}
