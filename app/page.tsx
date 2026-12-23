import Link from "next/link";
import Terminal from "../components/Terminal";

export default function Home() {
  return (
    <div style={{ padding: '40px 20px', fontFamily: 'monospace' }}>
      <p style={{ marginBottom: '20px', fontSize: '1.2rem' }}>C:\NovaLabs&gt; whoami</p>
      
      <h1 style={{ fontSize: '3rem', margin: '0 0 20px 0', lineHeight: '1.2' }}>
        <div style={{ marginBottom: '10px' }}><span className="accent">01</span> <span className="accent">&lt;</span>Hello, I'm NovaLabs Tech<span className="accent">&gt;</span></div>
        <div><span className="accent">02</span> <span className="accent">&lt;</span>I build websites and apps.<span className="accent">&gt;</span></div>
      </h1>
      
      <p style={{ marginBottom: '30px', fontFamily: 'sans-serif' }}>
        I'm an independent developer who enjoys turning complex ideas into simple, useful digital products. From websites to applications, I focus on thoughtful design, functionality, and details that matter.
      </p>
      
      <Link href="/projects" style={{
        display: 'inline-block',
        padding: '10px 20px',
        border: '1px solid var(--accent-color)',
        color: 'var(--accent-color)',
        textDecoration: 'none',
        fontWeight: 'bold'
      }}>
        &gt; view projects
      </Link>
      <Terminal />
    </div>
  );
}
