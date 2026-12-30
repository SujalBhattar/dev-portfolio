import fs from 'fs';
import path from 'path';

const siteUrl = 'https://alexchen.dev';
const routes = [
  { path: '/', priority: 1.0, changefreq: 'weekly' },
  { path: '/#about', priority: 0.8, changefreq: 'monthly' },
  { path: '/#projects', priority: 0.9, changefreq: 'weekly' },
  { path: '/#resume', priority: 0.7, changefreq: 'monthly' },
  { path: '/#contact', priority: 0.6, changefreq: 'monthly' },
];

const lastmod = new Date().toISOString().split('T')[0];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes.map(route => `  <url>
    <loc>${siteUrl}${route.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

const distDir = path.resolve('dist');
const sitemapPath = path.join(distDir, 'sitemap.xml');

fs.writeFileSync(sitemapPath, sitemap);
console.log('✅ Sitemap generated at:', sitemapPath);