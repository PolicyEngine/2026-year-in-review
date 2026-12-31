import type { Metadata } from 'next';
import { DraftBanner } from '../../../components/DraftBanner';
import { Year } from '../../../components/Year';
import pages from '../../../content/pages.json';
import { publicUrl, PREVIEW } from '../../../routes';

const { title, description, html, data } = pages.us;
const url = `${publicUrl('us')}/states`;

export const metadata: Metadata = { title, description, alternates: { canonical: url }, openGraph: { type: 'website', title, description, url, images: [PREVIEW] }, twitter: { card: 'summary_large_image', title, description, images: [PREVIEW.url] } };

/** Only the US has this page. The layout above lists both countries, so this narrows it. */
export function generateStaticParams() {
  return [{ countryId: 'us' }];
}

/** What the US model calculates in each state. */
export default function Page() {
  return (
    <>
      <DraftBanner />
      <div className="yir">
        <Year html={html} data={data} />
      </div>
    </>
  );
}
