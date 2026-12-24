import React from 'react';
import { Metadata } from 'next';
import BaseCard from '@/components/common/BaseCard';
import { REPO_URL } from '@/constants/site';

export const metadata: Metadata = {
  title: 'Privacy | Prismxy',
  description: 'What the Prismxy prototype does and does not do with your data.',
};

// Everything on this page describes the code in this repository. If the app gains a backend,
// accounts, analytics or any new third-party request, update it in the same change.
const LAST_REVIEWED = 'December 15, 2026';

const PrivacyPage = () => {
  return (
    <main className="relative z-10 py-8 px-4 sm:py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-gradient">
            Privacy
          </h1>
          <p className="text-lg sm:text-xl opacity-80">Last reviewed: {LAST_REVIEWED}</p>
        </div>

        <div className="space-y-6 sm:space-y-8">
          <BaseCard className="border-0 shadow-lg">
            <div className="space-y-6">
              <section>
                <h2 className="text-xl sm:text-2xl font-semibold mb-4">What this site is</h2>
                <div className="space-y-3 text-sm sm:text-base">
                  <p>
                    Prismxy is a front-end prototype. It has no accounts, no database and no
                    server code of its own. This page describes what the code in the{' '}
                    <a href={REPO_URL} className="underline">
                      public repository
                    </a>{' '}
                    does.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-semibold mb-4">What you type</h2>
                <div className="space-y-3 text-sm sm:text-base">
                  <p>
                    The profile wizard, the dashboard and the contact form keep what you enter in
                    your browser&apos;s memory only. Nothing is sent to a server, and it is gone
                    when you close or reload the page.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-semibold mb-4">Stored in your browser</h2>
                <div className="space-y-3 text-sm sm:text-base">
                  <p>
                    The app saves your chosen theme in your browser&apos;s local storage under the
                    key <code>prismxy-theme</code>. It stays on your device. The app sets no
                    cookies and runs no analytics or advertising scripts.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-semibold mb-4">Third parties</h2>
                <div className="space-y-3 text-sm sm:text-base">
                  <p>
                    The site is hosted on Netlify, which, like any web host, may log requests
                    (such as your IP address and browser) as part of serving it.
                  </p>
                  <p>
                    Every page loads its fonts from Google Fonts, so your browser requests them
                    from Google&apos;s servers.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-semibold mb-4">Questions</h2>
                <div className="space-y-3 text-sm sm:text-base">
                  <p>
                    Open an issue on the{' '}
                    <a href={`${REPO_URL}/issues`} className="underline">
                      GitHub repository
                    </a>
                    .
                  </p>
                </div>
              </section>
            </div>
          </BaseCard>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPage;
