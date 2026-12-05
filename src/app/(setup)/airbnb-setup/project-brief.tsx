'use client';

import { useState, type FormEvent } from 'react';
import { setupEmail } from '@/data/setup-projects';

export function ProjectBrief() {
  const [status, setStatus] = useState('');
  function prepareBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const brief = ['SSHOME — Airbnb setup project brief', ...['Location', 'Bedrooms', 'Starting point', 'Budget', 'Target date', 'Details'].map(key => `${key}: ${form.get(key) || 'To discuss'}`)].join('\n\n');
    const action = ((event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value;
    if (action !== 'download') {
      window.location.href = `mailto:${setupEmail}?subject=${encodeURIComponent('Airbnb setup inquiry')}&body=${encodeURIComponent(brief)}`;
      setStatus('Email draft requested. Review and send it in your email app. If it does not open, download your brief and email it to the address shown.');
      return;
    }
    const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'sshome-setup-brief.txt';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus('Your download has started. Email the brief to business@sshomedesigns.com when you are ready.');
  }
  return <form className="setup-brief" onSubmit={prepareBrief} onChange={() => setStatus('')}>
    <label>Property location<input name="Location" placeholder="City or neighborhood" required maxLength={160} autoComplete="address-level2" /></label>
    <div className="setup-form-row"><label>Bedrooms<select name="Bedrooms" defaultValue=""><option value="" disabled>Select</option>{['Studio', '1', '2', '3', '4', '5+'].map(value => <option key={value}>{value}</option>)}</select></label><label>Starting point<select name="Starting point"><option>Empty property</option><option>Partly furnished</option><option>Existing rental refresh</option></select></label></div>
    <div className="setup-form-row"><label>Approximate budget<input name="Budget" placeholder="e.g. $25,000 total" maxLength={100} /></label><label>Target launch date<input type="date" name="Target date" /></label></div>
    <label>Tell us a little more<textarea name="Details" rows={3} placeholder="Rooms, furniture you already have, installation needs…" maxLength={3000} /></label>
    <button className="setup-button" type="submit" value="email">Prepare email to SSHOME</button>
    <button className="setup-brief-download" type="submit" value="download">Download my project brief</button>
    <p role="status" aria-live="polite">{status || 'Opens a draft in your email app. Your inquiry is sent only after you choose Send.'}</p>
  </form>;
}
