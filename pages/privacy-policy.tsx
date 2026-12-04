import Head from 'next/head';
import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <article style={containerStyle}>
      <Head><title>Privacy Policy | Gridley Post Acute</title></Head>
      <h1>Privacy Policy</h1>
      <p><strong>Last Updated: December 4, 2026</strong></p>
      <p>This policy describes how Gridley Post Acute handles information on this website. It does not describe how we handle patient health records. Please do not send medical records or other sensitive health information through our public website forms or general email.</p>

      <h2>1. Information We Collect</h2>
      <ul style={listStyle}>
        <li><strong>Inquiries:</strong> When you contact us through a form, we receive the contact details and message you provide.</li>
        <li><strong>Applications:</strong> If you apply for a job or to the CNA training program, we receive the information you enter, such as contact details, education or work history, and any résumé you choose to upload. Uploading a résumé sends it to our storage provider before you submit the form.</li>
        <li><strong>Technical information:</strong> Our hosting and security providers may receive information needed to serve and protect the site, such as your IP address, browser details, and requested pages.</li>
      </ul>

      <h2>2. How We Use and Share Information</h2>
      <p>We use this information to respond to inquiries, review job or training applications, and operate and protect the site. We use service providers for hosting, email delivery, file storage, and spam protection. We may also disclose information when required by law.</p>

      <h2 id="cookies" style={{ scrollMarginTop: '8rem' }}>3. Cookies and Browser Storage</h2>
      <ul style={listStyle}>
        <li><strong>Form security:</strong> Google reCAPTCHA helps protect our forms from automated abuse. It can load when you visit the site and may set a security cookie (<code>_GRECAPTCHA</code>). See Google&apos;s <a href="https://policies.google.com/privacy">Privacy Policy</a> and <a href="https://policies.google.com/terms">Terms of Service</a>.</li>
        <li><strong>Notice dismissal:</strong> When you choose “Dismiss notice,” the site saves that choice in your browser on this device. It does not change what cookies the site uses or grant consent to tracking.</li>
        <li><strong>CNA application drafts:</strong> The form saves draft entries and your current step in this browser so you can return later. The form discards expired drafts when reopened more than 30 days after the last save. A successful submission clears the local draft. Uploaded files are not stored in the browser draft. On a shared device, clear this site&apos;s data when you finish.</li>
        <li><strong>Third-party content:</strong> Some pages request images from Pexels or fonts from Google, and our contact page embeds Google Maps. These services receive requests directly from your browser and may use cookies or similar technologies under their own policies.</li>
      </ul>
      <p>You can block cookies or clear this site&apos;s stored data in your browser settings. Clearing site data also removes your saved draft and resets the notice. Blocking cookies or browser storage may affect form security or draft saving. This website does not change its behavior in response to browser Do Not Track signals.</p>

      <h2>4. Your Choices and How to Contact Us</h2>
      <p>To ask a privacy question, request access to, correction of, or deletion of information you submitted, or ask us to stop contacting you, email <a href="mailto:gridleyinfo@westharborhc.com">gridleyinfo@westharborhc.com</a> or call <a href="tel:+15304560400">(530) 456-0400</a>.</p>

      <h2>5. Changes to This Policy</h2>
      <p>We will post changes here and update the date at the top of this page.</p>
    </article>
  );
};

const listStyle: React.CSSProperties = { paddingLeft: '20px' };

const containerStyle: React.CSSProperties = {
  maxWidth: '800px',
  margin: '0 auto',
  padding: '20px',
  overflowWrap: 'anywhere',
  fontFamily: 'Arial, sans-serif',
};

export default PrivacyPolicy;
