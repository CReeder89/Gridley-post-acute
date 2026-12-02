import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from '../styles/CookieNotice.module.css';

const NOTICE_KEY = 'gpa-cookie-notice-v1';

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
        <h2 id="cookie-notice-title">Cookies and browser storage</h2>
        <p>
          This site uses cookies and browser storage for features such as
          form security and saving your CNA application progress. See our{' '}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </div>
      <button type="button" onClick={dismiss}>Got it</button>
    </aside>
  );
}
