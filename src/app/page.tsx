import React from 'react';
import HeroSection from '@/components/landing/HeroSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import CallToActionSection from '@/components/landing/CallToActionSection';

const LANDING_DATA = {
  hero: {
    title: 'Create Your',
    subtitle: 'Digital Identity',
    description:
      'Build stunning, customizable profile pages that showcase your skills, projects, and personality. Stand out in the digital world with Prismxy.',
    primaryAction: {
      text: 'Create Your Profile',
      href: '/create',
    },
    secondaryAction: {
      text: 'View Dashboard',
      href: '/dashboard',
    },
  },
  features: {
    title: 'Everything You Need to Shine Online',
    features: [
      {
        icon: 'pi pi-palette',
        title: 'Customizable Themes',
        description:
          'Pick a theme and a font, or set your own colors with the color picker in the profile wizard.',
        gradient: 'bg-linear-to-r/srgb from-cyan-400 to-blue-500',
      },
      {
        icon: 'pi pi-th-large',
        title: 'Flexible Sections',
        description:
          'Add, remove, and reorder sections to match your needs. Hero, skills, portfolio, and more.',
        gradient: 'bg-linear-to-r/srgb from-purple-400 to-pink-500',
      },
      {
        icon: 'pi pi-mobile',
        title: 'Mobile First',
        description:
          'A responsive layout that adapts to desktop, tablet, and mobile screens.',
        gradient: 'bg-linear-to-r/srgb from-green-400 to-teal-500',
      },
      {
        icon: 'pi pi-bolt',
        title: 'Lightning Fast',
        description:
          'Built with Next.js, so pages are prerendered at build time and served as static files.',
        gradient: 'bg-linear-to-r/srgb from-orange-400 to-red-500',
      },
      {
        icon: 'pi pi-share-alt',
        title: 'Profile Pages',
        description:
          'Each profile gets its own /user/<name> page. In this prototype only two sample profiles exist.',
        gradient: 'bg-linear-to-r/srgb from-indigo-400 to-purple-500',
      },
      {
        icon: 'pi pi-github',
        title: 'Open Source',
        description:
          'Prismxy is a front-end prototype released under the MIT license. Read the code on GitHub.',
        gradient: 'bg-linear-to-r/srgb from-pink-400 to-rose-500',
      },
    ],
  },
  cta: {
    title: 'Ready to Try It?',
    description:
      'Walk through the profile wizard and see how a Prismxy page comes together. Nothing is saved or sent anywhere.',
    actionText: 'Get Started Now',
    actionHref: '/create',
  },
};

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <HeroSection {...LANDING_DATA.hero} />
      <FeaturesSection {...LANDING_DATA.features} />
      <CallToActionSection {...LANDING_DATA.cta} />
    </main>
  );
}
