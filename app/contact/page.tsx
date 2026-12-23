import { site } from "../../lib/site";

export default function Contact() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'var(--font-mono)' }}>
      <h1>C:\NovaLabs&gt; contact<span className="cursor"></span></h1>
      <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem', fontSize: '2rem' }}>
        {site.xHandle && (
          <a href={`https://x.com/${site.xHandle}`} target="_blank" rel="noopener noreferrer" className="accent">
            X
          </a>
        )}
        {site.email && (
          <a href={`mailto:${site.email}`} className="accent">
            Email
          </a>
        )}
      </div>
    </div>
  );
}
