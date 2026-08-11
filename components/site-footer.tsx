import Image from "next/image";
import Link from "next/link";
import {
  footerDescription,
  footerPrimaryGroups,
  footerSecondaryGroups,
  footerSocialLinks,
  type FooterLinkGroup,
} from "./footer-content";

function FooterLinkGroup({ group }: { group: FooterLinkGroup }) {
  return (
    <section className="site-footer__group" aria-labelledby={`footer-${group.title.toLowerCase().replaceAll(" ", "-")}`}>
      <h2 id={`footer-${group.title.toLowerCase().replaceAll(" ", "-")}`}>{group.title}</h2>
      <ul>
        {group.links.map((link) => (
          <li key={link.label}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__link-area">
        <div className="site-footer__primary-links">
          {footerPrimaryGroups.map((group) => (
            <FooterLinkGroup key={group.title} group={group} />
          ))}
        </div>
        <div className="site-footer__secondary-links">
          {footerSecondaryGroups.map((group) => (
            <FooterLinkGroup key={group.title} group={group} />
          ))}
        </div>
      </div>

      <div className="site-footer__brand-area">
        <div className="site-footer__brand-copy">
          <h2>Velearn</h2>
          <p>{footerDescription}</p>
          <div className="site-footer__location">
            <Image src="/assets/footer-location-bg.svg" alt="" fill aria-hidden="true" />
            <span>We provide our courses across Tamil Nadu, bringing quality learning to students in every region.</span>
          </div>
        </div>

        <div className="site-footer__follow-area">
          <h2>Follow Us</h2>
          <ul className="site-footer__social-list">
            {footerSocialLinks.map((socialLink) => (
              <li key={socialLink.label}>
                <a href={socialLink.href} target="_blank" rel="noreferrer" aria-label={socialLink.label}>
                  <Image src={socialLink.assetPath} alt="" width={32} height={32} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__actions">
          <a href="#google-play" className="site-footer__store-badge" aria-label="Get it on Google Play">
            <Image src="/assets/footer-google-play.png" alt="" width={85} height={22} />
          </a>
          <a href="#app-store" className="site-footer__store-badge" aria-label="Download on the App Store">
            <Image src="/assets/footer-app-store.png" alt="" width={96} height={25} />
          </a>
          <Link href="#rewards-referrals">Refer &amp; Earn</Link>
          <Link href="#affiliate">Became an affiliate</Link>
        </div>
      </div>

      <div className="site-footer__legal">
        <p>© 2025 All Rights Reserved by <span>Velearn</span></p>
        <Link href="#terms">Terms &amp; Conditions</Link>
        <Link href="#privacy">Privacy Policy</Link>
      </div>
    </footer>
  );
}
