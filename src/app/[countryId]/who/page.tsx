import type { Metadata } from 'next';
import { DraftBanner } from '../../../components/DraftBanner';
import pages from '../../../content/pages.json';
import { publicUrl, type Country, PREVIEW } from '../../../routes';

type Props = { params: Promise<{ countryId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = (await params).countryId as Country;
  const { title, description } = pages[c].who;
  const url = `${publicUrl(c)}/who`;
  return { title, description, alternates: { canonical: url }, openGraph: { type: 'website', title, description, url, images: [PREVIEW] }, twitter: { card: 'summary_large_image', title, description, images: [PREVIEW.url] } };
}

/** Who used or cited the model: words and links only, so it needs no script. */
export default async function Page({ params }: Props) {
  return (
    <>
      <DraftBanner />
      <div className="yir" dangerouslySetInnerHTML={{ __html: pages[(await params).countryId as Country].who.html }} />
    </>
  );
}
