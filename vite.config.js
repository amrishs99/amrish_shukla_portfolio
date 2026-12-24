import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Injects canonical URL / og:url and emits sitemap.xml when VITE_SITE_URL
 * (or Netlify's URL / Vercel's VERCEL_PROJECT_PRODUCTION_URL) is present,
 * ensuring no placeholder domains are ever emitted in production.
 */
function seoMetaPlugin(siteUrl) {
  const cleanUrl = siteUrl ? siteUrl.replace(/\/+$/, '') : '';
  return {
    name: 'seo-meta-plugin',
    transformIndexHtml(html) {
      if (!cleanUrl) return html;
      const canonicalTag = `    <link rel="canonical" href="${cleanUrl}/" />\n    <meta property="og:url" content="${cleanUrl}/" />`;
      return html.replace('</head>', `${canonicalTag}\n  </head>`);
    },
    generateBundle() {
      if (!cleanUrl) return;
      const today = new Date().toISOString().split('T')[0];
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${cleanUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: sitemap,
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const vercelUrl = env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
    : '';
  const siteUrl = env.VITE_SITE_URL || env.URL || vercelUrl || '';

  return {
    plugins: [react(), tailwindcss(), seoMetaPlugin(siteUrl)],
    build: {
      rollupOptions: {
        output: {
          codeSplitting: {
            groups: [
              { name: 'vendor-motion', test: /node_modules[\\/]framer-motion/ },
              { name: 'vendor-icons', test: /node_modules[\\/]lucide-react/ },
            ],
          },
        },
      },
    },
  };
});
