import type { Metadata } from 'next';
import Link from 'next/link';
import { airbnbUrl, stays } from '@/data/stays';
import { stayPath } from '@/lib/schema';
import { languageAlternates } from '@/lib/locales';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About SSHOME & Contact',
  description: 'Explore three thoughtfully designed vacation homes in Visalia for families and groups. Compare the homes and contact your host on Airbnb.',
  alternates: { canonical: '/about', languages: languageAlternates('/about', '/zh-tw/about') },
  openGraph: { title: 'About SSHOME & Contact', url: '/about', images: [{ url: site.ogImage }] },
};

export default function AboutPage() {
  return <article className="journal-page mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
    <p className="text-sm font-medium text-ember">About SSHOME</p>
    <h1 className="mt-3 text-4xl sm:text-6xl">The best part? Everyone is here.</h1>
    <p className="mt-6 text-xl leading-relaxed">Some of the best vacation moments happen between the big plans: coffee before anyone else is up, a meal that turns into a long conversation, one more game before bed. Our three Visalia homes give you space for all of it, with Sequoia and Kings Canyon on the itinerary.</p>
    <section className="mt-10 rounded-lg bg-sand p-6 sm:p-8">
      <h2 className="text-3xl">A stay that fits your plans</h2>
      <p className="mt-4 leading-relaxed">Have a question about the rooms, the hot tub, or bringing everyone along? Send us a message through Airbnb.</p>
      <p className="mt-4 leading-relaxed text-stone">Need to check in with work between adventures? All three homes have Wi-Fi. The Sage House and The Sand House each have a desk and monitor in Bedroom 2; The Amber House has no dedicated workspace.</p>
    </section>
    <p className="mt-5 leading-relaxed text-stone">Pick The Sage House for poolside afternoons and the fire pit, The Sand House next door for its pool and putting green, or The Amber House for a game of pool and time in the loft. Book the two neighbors together and a backyard gate connects them. Every home has a full kitchen and a hot tub, and each welcomes up to 14 guests with the listed extra sleeping arrangements.</p>
    <section className="mt-12"><h2 className="text-3xl">Questions before booking?</h2><p className="mt-4 leading-relaxed text-stone">Find your home on Airbnb and choose “Contact host” or “Message host.” Ask about beds, hot tub availability, EV charging, or extra fees before you book. You will also find current availability, house rules, and cancellation terms there.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-3">{stays.map((stay) => <div key={stay.slug} className="rounded-lg border border-line bg-white p-6"><h3 className="text-2xl">{stay.name}</h3><Link href={stayPath(stay)} className="mt-4 block text-sm underline">Explore the home</Link><a href={airbnbUrl(stay)} data-booking-placement="about-contact" data-airbnb-intent="contact" className="mt-4 inline-block rounded-md bg-ember px-4 py-3 text-sm font-medium text-white">View on Airbnb &amp; message us</a></div>)}</div>
    </section>
    <section className="mt-12"><h2 className="text-3xl">Plan your park days</h2><p className="mt-4 text-stone">Our homes are in Visalia, outside the parks. Allow extra time beyond the park entrances to reach the giant sequoia groves.</p><Link href="/sequoia-kings-canyon-guide" className="mt-4 inline-block underline">Read the park guide</Link></section>
  </article>;
}
