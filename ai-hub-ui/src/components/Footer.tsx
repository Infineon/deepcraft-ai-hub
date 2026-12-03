import { useEffect } from 'react';
import loadAndRunCookieScript from '../utils/loadCookieScript';

export interface FooterProps {
  links: {
    [key: string]: string;
  };
}
const links_list = ['Terms of Use', 'Privacy Policy', 'Imprint', 'About'];
// The end year follows the current year, so it never goes stale.
const copyright = `\u00A9 1999-${new Date().getFullYear()} Infineon Technologies AG`;
const Footer: React.FC<FooterProps> = ({ links }) => {
  useEffect(() => {
    const domainScript = process.env.VITE_ONETRUST_DOMAIN_ID;
    if (!domainScript) {
      console.warn('OneTrust domain script ID missing. Set VITE_ONETRUST_DOMAIN_ID in env.');
    } else if (!document.querySelector('script[data-domain-script]')) {
      const s = document.createElement('script');
      s.src = 'https://cdn.cookielaw.org/scripttemplates/otSDKStub.js';
      s.type = 'text/javascript';
      s.charset = 'UTF-8';
      s.setAttribute('data-domain-script', domainScript);
      s.setAttribute('data-document-language', 'true');
      document.head.appendChild(s);
    }
    (window as any).OptanonWrapper = function () {};
  }, []);

  return (
    <div className="footer-container">
      {links_list.map((link, index) => (
        <span key={index}>
          <a className="footer-link" href={links[link]} target="_blank" rel="noopener noreferrer">
            {link}
          </a>
          <span className="footer-seperator">{index < links_list.length && ' | '}</span>
        </span>
      ))}

      <span>
        <a className="footer-link" onClick={loadAndRunCookieScript}>
          Cookies
        </a>
      </span>
      <span className="footer-copyright-spearator">{'|'}</span>
      <span className="footer-link">{copyright}</span>
    </div>
  );
};

export default Footer;
