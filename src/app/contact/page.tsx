import { createPageMetadata } from "@/lib/page-metadata";
import styles from "./contact.module.css";

export const metadata = createPageMetadata(
  "Contact — HENDRIX",
  "Contact Testimony Moronkola by email, phone, or one of the public profiles shared on HENDRIX.",
);

const socialLinks = [
  { name: "GitHub", handle: "@h3ndrix-dev", href: "https://github.com/h3ndrix-dev" },
  { name: "TikTok", handle: "@hendrix_photos", href: "https://www.tiktok.com/@hendrix_photos?_r=1&_t=ZS-9CZJuCYXEW4" },
  { name: "X", handle: "@TestimonyM55508", href: "https://x.com/TestimonyM55508" },
  { name: "Instagram", handle: "@hendrix_media1", href: "https://www.instagram.com/hendrix_media1?dmpr=MXgxOGV4NXJyZmd0eQ==" },
  { name: "Snapchat", handle: "@oluwanifemi4", href: "https://www.snapchat.com/add/oluwanifemi4?share_id=7wb0TVNdqzE&locale=en-US" },
] as const;

export default function ContactPage() {
  return (
    <div className={`container ${styles.contactPage}`}>
      <header className={styles.pageHeader}>
        <p className="eyebrow">HENDRIX / CONTACT</p>
        <h1>Let’s talk.</h1>
        <p className={styles.pageIntro}>
          For project conversations and other enquiries, here are the contact details and public profiles I’ve shared.
        </p>
      </header>

      <div className={styles.contactGrid}>
        <section className={styles.directContact} aria-labelledby="direct-contact-title">
          <p className="eyebrow">DIRECT CONTACT</p>
          <h2 id="direct-contact-title">Reach me directly.</h2>
          <dl className={styles.contactDetails}>
            <div className={styles.contactDetail}>
              <dt>Email</dt>
              <dd><a href="mailto:mikkyandtboy@gmail.com">mikkyandtboy@gmail.com</a></dd>
            </div>
            <div className={styles.contactDetail}>
              <dt>Phone</dt>
              <dd><a href="tel:09037799686">09037799686</a></dd>
            </div>
          </dl>
        </section>

        <section className={styles.socialSection} aria-labelledby="social-links-title">
          <p className="eyebrow">PUBLIC PROFILES</p>
          <h2 id="social-links-title">Find me around the web.</h2>
          <ul className={styles.socialList}>
            {socialLinks.map((social) => (
              <li key={social.name}>
                <a className={styles.socialLink} href={social.href} target="_blank" rel="noreferrer">
                  <span>{social.name}</span>
                  <span className={styles.socialHandle}>{social.handle}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
