import type { NextConfig } from "next";

// SITIO EN REVISIÓN TÉCNICA (11/12/2026): true = todas las rutas muestran
// /mantenimiento (texto puro, nada que descargar). Quedan abiertos /admin, /api
// (crons y feed de la org), /_next y /mantenimiento. Para reabrir el sitio:
// pasar a false y deployar.
const MAINTENANCE = false;

const nextConfig: NextConfig = {
  async rewrites() {
    if (!MAINTENANCE) return [];
    return {
      beforeFiles: [
        {
          source: "/:path((?!admin|api|_next|mantenimiento).*)",
          destination: "/mantenimiento",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    if (!MAINTENANCE) return [];
    return [
      {
        source: "/:path((?!admin|api|_next).*)",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  // Solo desarrollo: sin esto, abrir el dev server desde el celular por la IP
  // de la red LAN funciona pero el hot reload queda bloqueado. No tiene ningún
  // efecto en producción. Si cambia la IP que da el router, se actualiza acá.
  allowedDevOrigins: ["192.168.0.78"],
  images: {
    // MODO AHORRO (11/12/2026): cero transformaciones en Vercel. Todas las
    // <Image> se sirven tal cual, sin pasar por /_next/image. Los assets de
    // public/ ya están comprimidos y los del bucket vienen en WebP/JPG. Para
    // volver a optimizar, pasar a false (el resto de la config sigue vigente).
    unoptimized: false,
    // Next 16 valida `quality` contra esta lista: cualquier valor que no esté
    // acá devuelve 400 (INVALID_IMAGE_OPTIMIZE_REQUEST) y el `quality` del
    // componente se ignora. 90 es el de las placas del carrusel, que ya se
    // estiran y no aguantan una segunda pasada de compresión; 75 sigue siendo
    // el default del resto del sitio.
    qualities: [75, 90],
    // Plan Hobby de Vercel: 5.000 transformaciones/mes con corte duro. Cada
    // combinación (imagen, ancho, calidad) cuenta una vez, así que se achica la
    // lista de anchos y se alarga el caché (default: 4 h) para no regenerar.
    minimumCacheTTL: 60 * 60 * 24 * 31,
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [48, 96, 256, 384],
    // Fotos de galería servidas desde el bucket público de Supabase Storage.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cryexzchtnerqkcchboj.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      // Fotos de speakers que publica la app de la organización (Firebase Storage).
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
        pathname: "/v0/b/labitconf-2026.*/o/**",
      },
    ],
  },
};

export default nextConfig;
