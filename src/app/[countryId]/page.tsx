import { DraftBanner } from '../../components/DraftBanner';
import { Year } from '../../components/Year';
import pages from '../../content/pages.json';
import type { Country } from '../../routes';

/** The US address holds the story of the year. The UK address holds what the UK model now calculates. */
export default async function Page({ params }: { params: Promise<{ countryId: string }> }) {
  const country = (await params).countryId as Country;
  return (
    <>
      <DraftBanner />
      <div className="yir">
        {country === 'us' ? <div dangerouslySetInnerHTML={{ __html: pages.us.story.html }} /> : <Year html={pages.uk.html} data={pages.uk.data} />}
      </div>
    </>
  );
}
