import React from 'react';
import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'Mweya Green Energy';
const SITE_URL = 'https://mweya.vercel.app';
const DEFAULT_OG_IMAGE = `${SITE_URL}/android-chrome-512x512.png`;

type SeoProps = {
  title: string;
  description: string;
  path?: string;
  imageUrl?: string;
  noIndex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

function absoluteUrl(pathOrUrl: string) {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  if (!pathOrUrl.startsWith('/')) return `${SITE_URL}/${pathOrUrl}`;
  return `${SITE_URL}${pathOrUrl}`;
}

function buildCanonical(path?: string) {
  if (!path) return SITE_URL;
  if (!path.startsWith('/')) return `${SITE_URL}/${path}`;
  return `${SITE_URL}${path}`;
}

export default function Seo({
  title,
  description,
  path,
  imageUrl,
  noIndex,
  jsonLd,
}: SeoProps) {
  const canonical = buildCanonical(path);
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const img = absoluteUrl(imageUrl ?? DEFAULT_OG_IMAGE);
  const robots = noIndex ? 'noindex, nofollow' : 'index, follow';

  const jsonLdArray = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta name="robots" content={robots} />

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={img} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />

      {jsonLdArray.map((item, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(item)}
        </script>
      ))}
    </Helmet>
  );
}
