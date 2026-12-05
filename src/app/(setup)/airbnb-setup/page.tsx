import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ProjectBrief } from './project-brief';
import { setupEmail, setupFacebookUrl, setupProjects } from '@/data/setup-projects';
import './setup.css';

export const metadata: Metadata = {
  title: 'Airbnb Setup, Installation & Staging | Bay Area & Visalia',
  description: 'SSHOME Airbnb setup and staging in the San Francisco Bay Area and Visalia. Space planning, furniture sourcing, assembly, installation and guest-ready finishing.',
  alternates: { canonical: '/airbnb-setup' },
  openGraph: { title: 'SSHOME | From empty space to welcome home.', description: 'Airbnb setup, installation & staging. San Francisco Bay Area + Visalia.', url: '/airbnb-setup', images: [{ url: '/stays/desert-retreat/living-room-1-hq.jpg' }] },
};

const services = [
  ['Plan the space', 'A layout with every stay in mind.', 'Room layouts, furniture direction and a practical shopping plan shaped around your property, guest count and budget.'],
  ['Source & coordinate', 'The right pieces, brought together.', 'Furniture, lighting, linens, kitchen essentials and finishing touches, with delivery and installation needs considered from the start.'],
  ['Assemble & install', 'Make the plan a real place.', 'Furniture assembly, room setup and agreed installation tasks, coordinated around site access and deliveries. Any specialist work is scoped separately.'],
  ['Style & finish', 'Ready for its close-up. And its guests.', 'Beds dressed, shelves styled, kitchen essentials organized and the final details checked before photography and your hosting handoff.'],
];

export default function SetupPage() {
  return <div className="setup-site">
    <a className="setup-skip" href="#setup-content">Skip to content</a>
    <header className="setup-header">
      <Link href="/airbnb-setup" className="wordmark setup-brand" aria-label="SSHOME Airbnb setup home">SSHOME<span className="brand-subtitle">Setup &amp; staging</span></Link>
      <nav aria-label="Setup navigation"><a href="#services">What we do</a><a href="#spaces">Our spaces</a><a href="#process">The process</a></nav>
      <a className="setup-button small" href="#start">Plan your setup</a>
    </header>

    <div id="setup-content">
      <section className="setup-hero">
        <div className="setup-hero-copy"><p className="setup-kicker">AIRBNB SETUP · INSTALLATION · STAGING</p><h1>From empty space<br />to <em>welcome home.</em></h1><p className="setup-intro">A thoughtfully furnished stay starts long before check-in. We bring the layout, furniture and finishing touches together so your Airbnb feels ready to welcome people in.</p><a className="setup-button" href="#start">Tell us about your property</a><p className="setup-region">SAN FRANCISCO BAY AREA & VISALIA, CA</p></div>
        <div className="setup-hero-image"><Image src="/stays/desert-retreat/living-room-1-hq.jpg" alt="The Sage House living room with warm wood furniture and a comfortable seating layout" fill priority sizes="(max-width: 800px) 100vw, 55vw" /><span className="setup-image-label">A space by SSHOME · The Sage House</span></div>
      </section>

      <section id="services" className="setup-section"><div className="setup-section-heading"><p className="setup-kicker">A HOME, ALL PUT TOGETHER</p><h2>The big pieces.<br /><em>The little details.</em></h2><p>Launching your first short-term rental or refreshing an existing one? Build a scope around what your home actually needs.</p></div><div className="setup-services">{services.map(([label, title, text]) => <article key={label}><p className="setup-kicker">{label}</p><h3>{title}</h3><p>{text}</p></article>)}</div></section>

      <section className="setup-feature"><div className="setup-feature-image"><Image src="/stays/sand-house/dining-hq.jpg" alt="Dining space at The Sand House, with a wood table and woven chairs" fill sizes="(max-width: 800px) 100vw, 50vw" /></div><div className="setup-feature-copy"><p className="setup-kicker">DESIGNED AROUND THE STAY</p><h2>Good-looking.<br /><em>Good to live in.</em></h2><p>A photo brings guests in. A comfortable, considered space shapes their time there. We think about both.</p><ul><li>Furniture layouts that leave room to move</li><li>Bedrooms that feel restful and put together</li><li>Kitchen and dining essentials for everyday use</li><li>Finishing touches that give each home its character</li></ul></div></section>

      <section id="spaces" className="setup-section"><div className="setup-section-heading"><p className="setup-kicker">SELECTED SSHOME SPACES</p><h2>Spaces with<br /><em>their own personality.</em></h2><p>Explore SSHOME client projects alongside our own Visalia homes. Each space offers a closer look at our approach to furnishing and styling.</p></div><div className="setup-spaces">{setupProjects.map(space => <Link className="setup-space" key={space.name} href={space.href}><div><Image src={space.image} alt={`${space.name} interior styled by SSHOME`} fill sizes="(max-width: 650px) 100vw, 50vw" /></div><h3>{space.name}</h3><p>{space.detail}</p><span>{space.href.startsWith('/airbnb-setup/projects/') ? 'View the project' : 'Explore this home'}</span></Link>)}</div><div className="setup-more-work"><p>More spaces. More SSHOME stories.</p><a className="setup-button" href={setupFacebookUrl} target="_blank" rel="noopener noreferrer">See more work on Facebook</a></div></section>

      <section id="process" className="setup-process setup-section"><div className="setup-section-heading"><p className="setup-kicker">FROM FIRST CONVERSATION TO FINAL WALKTHROUGH</p><h2>One considered step<br /><em>at a time.</em></h2><p>Scope, purchasing responsibilities, budget and timing are agreed before work begins.</p></div><div className="setup-steps">{[
        ['Share your space', 'Tell us where the property is, what is already there, your budget and your target launch date. Photos and a floor plan help.'],
        ['Agree on the plan', 'Define the rooms, design direction, shopping list and installation scope. Confirm what is included and who handles each purchase.'],
        ['Bring it together', 'Coordinate the agreed sourcing, assembly, installation and styling work around deliveries and property access.'],
        ['Walk through together', 'Review the finished setup, note any remaining items and hand over the space for photography and hosting preparations.'],
      ].map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></section>

      <section className="setup-section setup-faq"><div><p className="setup-kicker">BEFORE WE BEGIN</p><h2>A few things<br /><em>to know.</em></h2></div><div>{[
        ['Where do you work?', 'We serve the San Francisco Bay Area and Visalia, California. Share the property location so we can confirm site access and project logistics.'],
        ['Do I need a completely empty property?', 'No. Your brief can cover an empty home, selected rooms or a refresh using furniture you already own. We agree on the scope around your starting point.'],
        ['How much does a setup cost?', 'Each project is scoped individually. Property size, existing furniture, purchasing needs and installation work all affect the budget. Furniture and third-party costs should be identified separately in your proposal.'],
        ['How long does it take?', 'Timing depends on the agreed scope, product availability, deliveries and site access. Include your target date in the brief so scheduling can be discussed before you commit.'],
        ['Does setup include ongoing management or listing services?', 'This service focuses on the physical space: planning, furnishing, assembly, installation and staging. Photography, listing creation, cleaning and ongoing management require a separately agreed scope.'],
      ].map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>

      <section id="start" className="setup-start"><div><p className="setup-kicker">LET’S START WITH YOUR SPACE</p><h2>Your next chapter<br /><em>starts at home.</em></h2><p>Tell us about your Airbnb setup. Use the planner to prepare an email, or contact us directly with your property location, photos and target date.</p><p><a className="setup-facebook-contact" href={`mailto:${setupEmail}`}>{setupEmail}</a></p><p><a className="setup-facebook-contact" href={setupFacebookUrl} target="_blank" rel="noopener noreferrer">Visit SSHOME on Facebook</a></p><p className="setup-contact-note">The planner opens your email app with a project brief. Review and send it there, or download a copy to email later.</p></div><ProjectBrief /></section>
    </div>
    <footer className="setup-footer"><Link href="/airbnb-setup" className="wordmark setup-brand">SSHOME</Link><p>Airbnb setup, installation & staging.<br />San Francisco Bay Area · Visalia</p><nav aria-label="Setup footer"><Link href="/">Explore SSHOME stays</Link><Link href="/privacy">Privacy</Link></nav><p className="setup-disclaimer">SSHOME is an independent business and is not affiliated with Airbnb.</p></footer>
  </div>;
}
