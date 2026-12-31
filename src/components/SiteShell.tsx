'use client';

import { PolicyEngineShell } from '@policyengine/ui-kit/layout';
import { COUNTRIES, countryPath, publicUrl, type Country } from '../routes';

export function SiteShell({ country, children }: { country: Country; children: React.ReactNode }) {
  return (
    <PolicyEngineShell
      country={country}
      headerProps={{
        // A full page load, so the other page starts its own script.
        onCountryChange: (id: string) => window.location.assign(countryPath(id, window.location.pathname)),
      }}
    >
      {/* The header's country menu needs JavaScript. */}
      <noscript>
        <nav aria-label="Country" className="flex justify-end gap-5 px-7 pt-3">
          {COUNTRIES.map((c) => (
            <a key={c} href={publicUrl(c)} aria-current={c === country ? 'page' : undefined} className="underline">
              {c.toUpperCase()}
            </a>
          ))}
        </nav>
      </noscript>
      {children}
    </PolicyEngineShell>
  );
}
