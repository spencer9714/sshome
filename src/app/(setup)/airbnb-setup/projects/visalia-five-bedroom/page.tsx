import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { setupEmail, visaliaProjectPhotos } from '@/data/setup-projects';
import '../../setup.css';

const projectPath = '/airbnb-setup/projects/visalia-five-bedroom';
export const metadata: Metadata = {
  title: 'Visalia Five-Bedroom Home | SSHOME Setup & Staging Portfolio',
  description: 'An SSHOME client interior project in Visalia. Explore warm, layered living spaces, a dining room, loft and bedrooms in a five-bedroom home.',
  alternates: { canonical: projectPath },
  openGraph: { title: 'Visalia · Five-Bedroom Home | SSHOME', description: 'Natural wood, layered neutrals and spaces to gather. An SSHOME interior project.', url: projectPath, images: [{ url: '/projects/visalia-five-bedroom/living-room.jpg' }] },
};

export default function VisaliaProjectPage() {
  return <div className="setup-site setup-project-page">
    <a className="setup-skip" href="#project-content">Skip to content</a>
    <header className="setup-header"><Link href="/airbnb-setup" className="wordmark setup-brand" aria-label="SSHOME setup home">SSHOME<span className="brand-subtitle">Setup &amp; staging</span></Link><Link href="/airbnb-setup#spaces">View all projects</Link><Link className="setup-button small" href="/airbnb-setup#start">Plan your setup</Link></header>
    <article id="project-content">
      <section className="setup-project-intro"><p className="setup-kicker">CLIENT PROJECT · VISALIA, CALIFORNIA</p><h1>Warmth in the details.<br /><em>Space to come together.</em></h1><p className="setup-project-location">Visalia · Five-Bedroom Home</p><p>Natural wood, soft upholstery and considered accents connect the interiors of this five-bedroom client home. Each room brings a different expression of the same warm, relaxed palette.</p></section>
      <figure className="setup-project-cover"><Image src="/projects/visalia-five-bedroom/living-room.jpg" alt="SSHOME living room styling with a tan sofa, cream chairs, green accents and exposed wood beams" width={1440} height={960} priority sizes="(max-width: 1400px) 100vw, 1400px" /></figure>
      <section className="setup-project-overview"><div><p className="setup-kicker">THE DESIGN DIRECTION</p><h2>A common thread.<br /><em>Room to be different.</em></h2></div><div><p>Wood tones and layered neutrals tie the shared spaces together. Green cushions, blue textiles and warm brass accents give individual rooms their own personality.</p><p>The furniture arrangements reflect the character of each space: a welcoming living room, a separate family lounge, a low-seating loft and bedrooms with distinct textile palettes.</p><p className="setup-project-note">An SSHOME design and staging portfolio project, shown through selected interior photographs.</p></div></section>
      <section className="setup-project-gallery" aria-label="Selected interior spaces">{visaliaProjectPhotos.map(photo => <figure key={photo.file}><Image src={`/projects/visalia-five-bedroom/${photo.file}`} alt={photo.alt} width={1440} height={photo.file === 'bedroom-warm.jpg' ? 961 : 960} sizes="(max-width: 700px) 100vw, 50vw" /><figcaption><h3>{photo.title}</h3><p>{photo.description}</p></figcaption></figure>)}</section>
      <section className="setup-project-cta"><p className="setup-kicker">YOUR PROPERTY, YOUR NEXT CHAPTER</p><h2>A home with<br /><em>your own point of view.</em></h2><p>Talk to SSHOME about Airbnb setup, installation and staging in the San Francisco Bay Area and Visalia.</p><Link className="setup-button" href="/airbnb-setup#start">Discuss your setup with SSHOME</Link><p><a className="setup-facebook-contact" href={`mailto:${setupEmail}`}>{setupEmail}</a></p></section>
    </article>
    <footer className="setup-footer"><Link href="/airbnb-setup" className="wordmark setup-brand">SSHOME</Link><p>Setup, installation &amp; staging.<br />San Francisco Bay Area · Visalia</p><nav aria-label="Project footer"><Link href="/airbnb-setup#spaces">Our projects</Link><Link href="/airbnb-setup#start">Plan your setup</Link><Link href="/privacy">Privacy</Link></nav><p className="setup-disclaimer">SSHOME is an independent business and is not affiliated with Airbnb.</p></footer>
  </div>;
}
