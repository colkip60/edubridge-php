import React, { useEffect, useState } from "react";

const COOKIE_NAME = "edubridge_cookie_consent";

function readConsent() {
  return document.cookie.split("; ").find((row) => row.startsWith(`${COOKIE_NAME}=`))?.split("=")[1] || null;
}

function saveConsent(value) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE_NAME}=${value}; Max-Age=${60 * 60 * 24 * 180}; Path=/; SameSite=Lax${secure}`;
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!readConsent()) setVisible(true);
  }, []);

  function choose(value) {
    saveConsent(value);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="cookie-banner" role="dialog" aria-label="Cookie preferences" aria-live="polite">
      <div className="cookie-copy">
        <strong>We use cookies</strong>
        <p>
          EduBridge uses essential cookies to keep the site working and remember your
          cookie choice. You can accept all cookies or continue with essential cookies only.
        </p>
      </div>
      <div className="cookie-actions">
        <button className="cookie-button cookie-secondary" onClick={() => choose("essential")}>
          Essential only
        </button>
        <button className="cookie-button cookie-primary" onClick={() => choose("all")}>
          Accept all
        </button>
      </div>
    </aside>
  );
}
