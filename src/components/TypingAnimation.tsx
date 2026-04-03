import { useState, useEffect } from 'react';

interface Props {
  text: string;
  speed?: number;
  onComplete?: () => void;
}

export default function TypingAnimation({ text, speed = 80, onComplete }: Props) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (displayed.length < text.length) {
      const timeout = setTimeout(() => {
        setDisplayed(text.slice(0, displayed.length + 1));
      }, speed);
      return () => clearTimeout(timeout);
    } else {
      setDone(true);
      onComplete?.();
      document.dispatchEvent(new CustomEvent('typing-complete'));
    }
  }, [displayed, text, speed, onComplete]);

  return (
    <span>
      {displayed}
      {!done && (
        <span
          className="inline-block w-[3px] h-[1em] bg-accent-400 align-middle ml-1 animate-cursor-blink"
          aria-hidden="true"
        />
      )}
    </span>
  );
}
