import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { fetchLiveBuses, fetchRideTimeline, parseCorridorParam } from './api/_lib/cotral';
import { fetchLiveTrains, parseRouteParams } from './api/_lib/viaggiatreno';

function localApiPlugin(): Plugin {
  return {
    name: 'local-pendolare-api',
    configureServer(server) {
      server.middlewares.use('/api/trains', async (req, res) => {
        const url = new URL(req.url ?? '', 'http://localhost');
        const { from, to } = parseRouteParams(
          url.searchParams.get('from') ?? undefined,
          url.searchParams.get('to') ?? undefined,
          url.searchParams.get('direction') ?? undefined
        );
        res.setHeader('Content-Type', 'application/json');
        try {
          const payload = await fetchLiveTrains(from, to);
          res.statusCode = 200;
          res.end(JSON.stringify(payload));
        } catch (error) {
          res.statusCode = 502;
          res.end(
            JSON.stringify({
              error: 'LIVE_UNAVAILABLE',
              message: error instanceof Error ? error.message : 'Upstream error',
            })
          );
        }
      });

      server.middlewares.use('/api/buses', async (req, res) => {
        const url = new URL(req.url ?? '', 'http://localhost');
        const corridor = parseCorridorParam(url.searchParams.get('corridor') ?? undefined);
        res.setHeader('Content-Type', 'application/json');
        try {
          const payload = await fetchLiveBuses(corridor);
          res.statusCode = 200;
          res.end(JSON.stringify(payload));
        } catch (error) {
          res.statusCode = 502;
          res.end(
            JSON.stringify({
              error: 'LIVE_UNAVAILABLE',
              message: error instanceof Error ? error.message : 'Upstream error',
            })
          );
        }
      });

      server.middlewares.use('/api/ride', async (req, res) => {
        const url = new URL(req.url ?? '', 'http://localhost');
        const id = (url.searchParams.get('id') ?? '').trim();
        const isLive = url.searchParams.get('isLive') !== 'false';
        res.setHeader('Content-Type', 'application/json');
        if (!id || !/^\d+$/.test(id)) {
          res.statusCode = 400;
          res.end(JSON.stringify({ error: 'INVALID_RIDE_ID' }));
          return;
        }
        try {
          const payload = await fetchRideTimeline(id, isLive);
          res.statusCode = 200;
          res.end(JSON.stringify(payload));
        } catch (error) {
          res.statusCode = 502;
          res.end(
            JSON.stringify({
              error: 'RIDE_UNAVAILABLE',
              message: error instanceof Error ? error.message : 'Upstream ride error',
            })
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    localApiPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'],
      manifest: {
        name: 'Pendolare · Ciampino ⇄ Grottaferrata',
        short_name: 'Pendolare CG',
        description:
          'Treni FL4, Bus Cotral e ATAC 515 in tempo reale con Piani B automatici Casa ⇄ Lavoro',
        theme_color: '#0b1120',
        background_color: '#0b1120',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        lang: 'it',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webmanifest}'],
        runtimeCaching: [
          {
            urlPattern: /^\/api\/(trains|buses)/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'pendolare-live-cache',
              networkTimeoutSeconds: 12,
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 15 },
            },
          },
        ],
      },
    }),
  ],
});
