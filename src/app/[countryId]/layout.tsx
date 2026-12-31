import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '../globals.css';
import '../year.css';
import { SiteShell } from '../../components/SiteShell';
import pages from '../../content/pages.json';
import { COUNTRIES, PREVIEW, publicUrl, type Country } from '../../routes';

type Props = { params: Promise<{ countryId: string }> };
const isCountry = (id: string): id is Country => (COUNTRIES as readonly string[]).includes(id);

export const dynamicParams = false;
export function generateStaticParams() {
  return COUNTRIES.map((countryId) => ({ countryId }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { countryId } = await params;
  if (!isCountry(countryId)) return {};
  const { title, description } = countryId === 'us' ? pages.us.story : pages.uk;
  const url = publicUrl(countryId);
  return {
    title,
    description,
    alternates: { canonical: url },
    icons: { icon: 'https://policyengine.org/favicon.ico' },
    openGraph: { type: 'website', title, description, url, images: [PREVIEW] },
    twitter: { card: 'summary_large_image', title, description, images: [PREVIEW.url] },
    ...(pages.draft ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function RootLayout({ children, params }: Props & { children: React.ReactNode }) {
  const { countryId } = await params;
  if (!isCountry(countryId)) notFound();
  return (
    <html lang={countryId === 'uk' ? 'en-GB' : 'en-US'} suppressHydrationWarning>
      <body>
        {/* Before the page paints: without this class, the parts that need JavaScript stay hidden. */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
        <SiteShell country={countryId}>{children}</SiteShell>
      </body>
    </html>
  );
}
