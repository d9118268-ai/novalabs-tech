'use client';
import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { useRouter } from 'next/navigation';

export default function Terminal() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<{ command: string; result: string }[]>([]);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const jokes = [
    "Why do programmers prefer dark mode? Because light attracts bugs.",
    "How many programmers does it take to change a light bulb? None, that's a hardware problem.",
    "Why do Java programmers wear glasses? Because they don't C#.",
    "What is a programmer's favorite hangout place? Foo Bar.",
    "Why do programmers hate nature? It has too many bugs."
  ];

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    let result = '';

    switch (trimmed) {
      case 'hello':
        result = "Hey, wassup! Welcome to NovaLabs Tech.";
        break;
      case 'help':
        result = "Available commands: hello, help, whoami, joke, coffee, sudo, projects, contact, clear.";
        break;
      case 'whoami':
        result = "A curious visitor. I like you already.";
        break;
      case 'joke':
        result = jokes[Math.floor(Math.random() * jokes.length)];
        break;
      case 'coffee':
        result = "Error 418: I'm a teapot.";
        break;
      case 'sudo':
        result = "Nice try. Permission denied.";
        break;
      case 'projects':
        router.push('/projects');
        return;
      case 'contact':
        router.push('/contact');
        return;
      case 'clear':
        setOutput([]);
        return;
      default:
        result = `'${cmd}' is not recognized. Type 'help'.`;
    }

    setOutput(prev => [...prev.slice(-19), { command: cmd, result }]);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    }
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [output]);

  return (
    <div style={{ marginTop: '40px', fontFamily: 'var(--font-mono)', border: '1px solid var(--accent-color)', padding: '10px', maxWidth: '600px' }}>
      <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
        {output.map((line, i) => (
          <div key={i} style={{ marginBottom: '5px' }}>
            <div style={{ color: 'var(--accent-color)' }}>C:\NovaLabs&gt; {line.command}</div>
            <div style={{ marginBottom: '10px', color: 'var(--text-color)' }}>{line.result}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div style={{ marginTop: '10px', marginBottom: '10px' }}>
        {['hello', 'help', 'whoami', 'joke', 'coffee', 'clear'].map(cmd => (
          <button key={cmd} onClick={() => handleCommand(cmd)} style={{ background: 'none', border: '1px solid var(--accent-color)', color: 'var(--accent-color)', marginRight: '5px', cursor: 'pointer', padding: '2px 5px' }}>
            {cmd}
          </button>
        ))}
      </div>

      <div onClick={() => inputRef.current?.focus()} style={{ display: 'flex', alignItems: 'center', cursor: 'text' }}>
        <span style={{ color: 'var(--accent-color)', marginRight: '5px' }}>C:\NovaLabs&gt;</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Terminal command input"
          style={{ background: 'transparent', border: 'none', color: 'var(--text-color)', outline: 'none', fontSize: '1rem', caretColor: 'transparent', fontFamily: 'var(--font-mono)', width: `${Math.max(0, input.length)}ch` }}
        />
        <span className="cursor"></span>
      </div>
    </div>
  );
}
