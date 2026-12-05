import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { bayAreaProjectPhotos } from '@/data/setup-projects';
import '../../setup.css';

const projectPath = '/airbnb-setup/projects/bay-area-three-bedroom';
export const metadata: Metadata = {
  title: 'Bay Area Three-Bedroom Home | SSHOME Setup & Staging Portfolio',
  description: 'An SSHOME client project in the San Francisco Bay Area. Explore the interior styling of a three-bedroom home, from shared spaces to restful bedrooms.',
  alternates: { canonical: projectPath },
  openGraph: { title: 'Bay Area · Three-Bedroom Home | SSHOME', description: 'Warm wood, soft textures and considered details. An SSHOME client project.', url: projectPath, images: [{ url: '/projects/bay-area-three-bedroom/living-room.jpg', width: 1200, height: 802 }] },
};

export default function BayAreaProjectPage() {
  return <div className="setup-site setup-project-page">
    <a className="setup-skip" href="#project-content">Skip to content</a>
    <header className="setup-header"><Link href="/airbnb-setup" className="wordmark setup-brand" aria-label="SSHOME setup home">SSHOME<span className="brand-subtitle">Setup &amp; staging</span></Link><Link href="/airbnb-setup#spaces">View all projects</Link><Link className="setup-button small" href="/airbnb-setup#start">Plan your setup</Link></header>
    <article id="project-content">
      <section className="setup-project-intro"><p className="setup-kicker">CLIENT PROJECT · SAN FRANCISCO BAY AREA</p><h1>A thoughtful home.<br /><em>Room by room.</em></h1><p className="setup-project-location">Bay Area · Three-Bedroom Home</p><p>Warm wood, soft textures and graphic accents bring this three-bedroom client home together. Explore the SSHOME styling details, from the first impression at the door to the quieter corners inside.</p></section>
      <figure className="setup-project-cover"><Image src="/projects/bay-area-three-bedroom/living-room.jpg" alt="SSHOME client project living room with a tan sofa and rounded white armchairs" width={1200} height={802} priority sizes="(max-width: 1400px) 100vw, 1400px" /></figure>
      <section className="setup-project-overview"><div><p className="setup-kicker">THE DESIGN DIRECTION</p><h2>Connected spaces.<br /><em>Individual character.</em></h2></div><div><p>A shared palette of warm neutrals, natural wood and black accents gives the rooms a consistent feel. Curved silhouettes and layered textiles soften the contrast.</p><p>Each space has its own moment: a checked entry rug, a small dining corner, earth-toned bedding and a bright workspace. Together, they show how the details can make a home feel complete.</p><p className="setup-project-note">Shown as an SSHOME design and staging portfolio project.</p></div></section>
      <section className="setup-project-gallery" aria-label="Project spaces">{bayAreaProjectPhotos.map((photo, index) => <figure key={photo.file}><Image src={`/projects/bay-area-three-bedroom/${photo.file}`} alt={photo.alt} width={1200} height={index === 4 ? 801 : index === 5 ? 799 : 802} sizes="(max-width: 700px) 100vw, 50vw" /><figcaption><h3>{photo.title}</h3><p>{photo.description}</p></figcaption></figure>)}</section>
      <section className="setup-project-cta"><p className="setup-kicker">YOUR PROPERTY, YOUR NEXT CHAPTER</p><h2>Let’s bring your<br /><em>space together.</em></h2><p>Airbnb setup, installation and staging in the San Francisco Bay Area and Visalia.</p><Link className="setup-button" href="/airbnb-setup#start">Discuss your setup with SSHOME</Link></section>
    </article>
    <footer className="setup-footer"><Link href="/airbnb-setup" className="wordmark setup-brand">SSHOME</Link><p>Setup, installation &amp; staging.<br />San Francisco Bay Area · Visalia</p><nav aria-label="Project footer"><Link href="/airbnb-setup#spaces">Our projects</Link><Link href="/airbnb-setup#start">Plan your setup</Link><Link href="/privacy">Privacy</Link></nav><p className="setup-disclaimer">SSHOME is an independent business and is not affiliated with Airbnb.</p></footer>
  </div>;
}
