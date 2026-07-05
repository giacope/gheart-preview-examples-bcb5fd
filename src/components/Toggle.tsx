import { useState } from 'react';
export default function Toggle() {
  const [on, setOn] = useState(false);
  return <button className={`toggle ${on ? 'on' : ''}`} onClick={() => setOn(!on)}>{on ? '🌙' : '☀️'}</button>;
}
