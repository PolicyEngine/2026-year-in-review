import pages from '../content/pages.json';

export function DraftBanner() {
  return pages.draft ? <p className="bg-black px-4 py-2 text-center text-sm text-white">Draft for review, not published</p> : null;
}
