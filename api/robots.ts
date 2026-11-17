export default function handler(_req: any, res: any) {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.status(200).send(
    'User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: https://srspakistan.com/sitemap.xml\n'
  );
}
