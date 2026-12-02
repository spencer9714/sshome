import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FaqList } from '@/components/faq-list';
import { JsonLd } from '@/components/json-ld';
import { pageUpdates } from '@/data/page-updates';
import { airbnbUrl, factsCheckedOn, stays, type Faq } from '@/data/stays';
import { languageAlternates } from '@/lib/locales';
import { breadcrumbSchema, faqSchema, stayPath } from '@/lib/schema';
import { absoluteUrl } from '@/lib/site';

const path = '/visalia-crew-housing';
const title = 'Visalia Crew Housing for Contractors & Work Teams | SSHOME';
const description =
  'Visalia homes for work crews: a separate bed for 5 or 6 per home, or 12 in two homes next door. Full kitchens, laundry, parking. Up to 29 days on Airbnb.';
const image = '/stays/desert-retreat/kitchen-1-hq.jpg';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path, languages: languageAlternates(path, '/zh-tw/visalia-crew-housing') },
  openGraph: { title, description, url: path, type: 'article', images: [{ url: image }] },
};

const [desert, sand, family] = stays;

const homes = [
  {
    stay: desert,
    rooms: '4 private bedrooms, plus a room with 2 twin beds',
    work: 'Bedroom 2 has a desk, chair, monitor, and lamp for catching up on paperwork.',
  },
  {
    stay: sand,
    rooms: '4 private bedrooms, plus a room with 2 twin beds',
    work: 'Bedroom 2 has a desk, chair, monitor, and lamp for catching up on paperwork.',
  },
  {
    stay: family,
    rooms: '3 private bedrooms, plus a room with 2 single beds',
    work: 'Wi-Fi is available; there is no dedicated workspace.',
  },
];

const tips = [
  {
    title: 'Trucks and parking',
    body: 'Check the parking details for each home before arrival. Please avoid blocking neighbors’ driveways and follow posted signs.',
  },
  {
    title: 'Work boots and tools',
    body: 'Ask the host where you can store work boots and tools before arrival. Confirm garage access in advance and keep indoor areas clean.',
  },
  {
    title: 'Early starts',
    body: `Heading out for an early shift? Quiet hours are 9:00 PM to 8:00 AM, so please keep conversations quiet and avoid idling vehicles.`,
  },
  {
    title: 'Arrival and checkout',
    body: `Check-in is at ${desert.rules.checkIn} and checkout is at ${desert.rules.checkOut}. If your crew needs different times, ask the host, since early check-in and late checkout may be available for a fee.`,
  },
];

const faqs: Faq[] = [
  {
    question: 'What is the longest stay a crew can book?',
    answer: 'The longest stay is 29 days. Airbnb shows the minimum stay, any discounts and the total price for your dates.',
  },
  {
    question: 'Can my company book directly and pay by invoice?',
    answer: 'No. All bookings and payments are made on Airbnb, and your trip receipt is available there.',
  },
  {
    question: 'Can someone book for a crew without staying at the home?',
    answer: 'Before booking, message the host on Airbnb with your dates, crew size, and the names of the people staying. Confirm that the booking arrangement is suitable first.',
  },
  {
    question: 'What if our crew has more than 6 people?',
    answer: `Each home allows up to 14 overnight guests, but anyone beyond ${desert.beds} people at ${desert.name} or ${sand.name}, or ${family.beds} at ${family.name}, would use a sofa bed, couch or air mattress. For a larger crew, book ${desert.name} and ${sand.name} together if both are available. They are next door to each other, connected by a backyard gate, with ${desert.beds + sand.beds} bedroom beds and 6 driveway spaces between them.`,
  },
  {
    question: 'Can we bring a trailer or a large work vehicle?',
    answer: 'The Sage House and The Sand House each offer 3 driveway spaces and The Amber House offers 2, with additional street parking nearby. Street spaces are not reserved. If you are bringing extra vehicles, a trailer or an oversized vehicle, message the host before booking.',
  },
  {
    question: 'How close are the homes to our job site?',
    answer: 'You can see the approximate location on Airbnb before booking; the exact address is shared afterward. Send the host your job site location if you need help assessing the commute.',
  },
];

export default function CrewHousingPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: title,
          description,
          url: absoluteUrl(path),
          image: absoluteUrl(image),
          dateModified: pageUpdates[path],
          author: { '@type': 'Organization', name: 'SSHOME' },
          publisher: { '@type': 'Organization', name: 'SSHOME' },
        }}
      />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Crew housing', path },
        ])}
      />

      <article className="journal-page mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-20">
        <p className="text-sm font-medium text-ember">Work stays</p>
        <h1 className="mt-3 text-4xl leading-tight sm:text-6xl">Housing for contractors and work crews in Visalia</h1>
        <p className="mt-6 text-xl leading-relaxed">
          Bringing a work crew to Visalia, Tulare, or elsewhere in the Central Valley? Choose from three private homes with
          separate bedroom beds for 5 or 6 guests, full kitchens, laundry facilities, Wi-Fi, and driveway parking.
          Two of them sit next door to each other, so a crew of 12 can each have a bed. Stay up to 29 days and book
          on Airbnb.
        </p>

        <div className="relative mt-10 aspect-[3/2] overflow-hidden rounded-lg">
          <Image
            src={image}
            alt="Kitchen with a gas range, large refrigerator and breakfast bar at The Sage House in Visalia"
            fill
            priority
            sizes="(min-width: 896px) 848px, 100vw"
            className="object-cover"
          />
        </div>

        <section className="mt-14">
          <h2 className="text-3xl">Which home suits your crew?</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {homes.map(({ stay, rooms, work }) => (
              <div key={stay.slug} className="rounded-lg border border-line bg-white p-6">
                <h3 className="text-2xl">
                  <Link href={stayPath(stay)} className="hover:text-ember">
                    {stay.name}
                  </Link>
                </h3>
                <p className="mt-2 text-sm font-medium">
                  {stay.beds} guests, each with a bedroom bed · {stay.baths} baths
                </p>
                <p className="mt-3 leading-relaxed text-stone">{rooms}. {work}</p>
                <p className="mt-3 text-sm leading-relaxed"><span className="font-medium">Parking:</span> {stay.compare.parking}</p>
                <a href={airbnbUrl(stay)} data-airbnb-intent="booking" data-booking-placement="crew-page" className="mt-4 inline-block py-1 text-sm font-medium underline hover:text-ember">
                  Check dates on Airbnb
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl">Make the workweek a little easier</h2>
          <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {tips.map((tip) => (
              <div key={tip.title}>
                <h3 className="font-sans text-base font-semibold tracking-normal">{tip.title}</h3>
                <p className="mt-1.5 leading-relaxed text-stone">{tip.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl">Questions about crew stays</h2>
          <div className="mt-6">
            <FaqList faqs={faqs} />
          </div>
        </section>

        <p className="mt-10 text-xs text-stone">Listing details checked {factsCheckedOn}. Airbnb has the current rules, availability and pricing.</p>
      </article>
    </>
  );
}
