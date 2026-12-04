import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from '../styles/CookieNotice.module.css';

const NOTICE_KEY = 'gpa-cookie-notice-v2';

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(window.localStorage.getItem(NOTICE_KEY) !== 'acknowledged');
    } catch {
      setVisible(true);
    }
  }, []);

  function dismiss() {
    setVisible(false);
    try {
      window.localStorage.setItem(NOTICE_KEY, 'acknowledged');
    } catch {
      // The notice can still be dismissed when browser storage is unavailable.
    }
  }

  if (!visible) return null;

  return (
    <aside className={styles.notice} aria-labelledby="cookie-notice-title">
      <div>
        <h2 id="cookie-notice-title">About cookies on this site</h2>
        <p>
          Google reCAPTCHA helps protect our forms from spam. This site also uses
          browser storage to remember this notice and save CNA application drafts.
          See our <Link href="/privacy-policy#cookies">Privacy Policy</Link> for
          details and browser controls.
        </p>
      </div>
      <button type="button" onClick={dismiss}>Dismiss notice</button>
    </aside>
  );
}
