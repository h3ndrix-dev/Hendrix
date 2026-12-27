import Link from "next/link";
import { createPageMetadata } from "@/lib/page-metadata";
import styles from "./about.module.css";

export const metadata = createPageMetadata(
  "About — HENDRIX",
  "Meet Testimony Moronkola, a Software Engineering student in Abuja exploring software, cybersecurity, photography, and creative technology.",
);

const explorationTopics = [
  "Software engineering",
  "Cybersecurity · SOC analysis",
  "Emerging technology",
  "Creative experimentation",
] as const;

export default function AboutPage() {
  return (
    <article className={`container ${styles.aboutPage}`}>
      <header className={styles.aboutHeader}>
        <p className={`eyebrow ${styles.aboutEyebrow}`}>01 / INTRODUCTION</p>
        <div className={styles.aboutIntro}>
          <h1>I’m Testimony Moronkola.</h1>
          <p className={styles.aboutLead}>
            I’m a Software Engineering student at Federal University of Technology Minna, based in Abuja, Nigeria. I’m interested in building useful digital products and staying curious about how technology can help people.
          </p>
        </div>
      </header>

      <div className={styles.aboutSections}>
        <section className={styles.aboutSection} aria-labelledby="journey-title">
          <p className={styles.aboutSectionIndex}>02 / MY JOURNEY</p>
          <h2 id="journey-title">Learning by making.</h2>
          <div className={styles.aboutSectionBody}>
            <p>
              I’m drawn to software because it lets me work through a question by making something people can use. I like learning by doing: exploring an idea, trying a solution, and staying open to what needs more thought.
            </p>
            <p>
              I participate on the technical team at Google Developer Groups on Campus. Learning alongside other people gives me another way to keep asking questions and growing through practical work.
            </p>
          </div>
        </section>

        <section className={styles.aboutSection} aria-labelledby="building-title">
          <p className={styles.aboutSectionIndex}>03 / BUILDING THINGS</p>
          <h2 id="building-title">Ideas, then useful details.</h2>
          <div className={styles.aboutSectionBody}>
            <p>
              I’ve worked on <Link className={styles.aboutInlineLink} href="/projects/nairasense">NairaSense</Link>, a student budget tracker, and <Link className={styles.aboutInlineLink} href="/projects/fusion-ai-tutor">Fusion AI Tutor</Link>, an education-focused concept built around course materials and AI assistance.
            </p>
            <p>
              On <Link className={styles.aboutInlineLink} href="/projects/crowd-campus">Crowd Campus</Link>, I’ve contributed through frontend development, project management, and quality assurance. Moving between implementation, coordination, and review has helped me appreciate the different kinds of care a project needs.
            </p>
          </div>
        </section>

        <section className={styles.aboutSection} aria-labelledby="photography-title">
          <p className={styles.aboutSectionIndex}>04 / BEYOND THE SCREEN</p>
          <h2 id="photography-title">Photography and visual stories.</h2>
          <div className={styles.aboutSectionBody}>
            <p>
              Photography gives me a different way to tell a story. Through Hendrix Photos, I enjoy noticing moments and details, and exploring how an image can say something without needing many words. It keeps me experimenting with composition and looking more carefully.
            </p>
            <Link className={styles.aboutInlineLink} href="/photography">
              Visit Hendrix Photos <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className={styles.aboutSection} aria-labelledby="exploring-title">
          <p className={styles.aboutSectionIndex}>05 / WHAT I’M EXPLORING</p>
          <h2 id="exploring-title">Curiosity with a direction.</h2>
          <div className={styles.aboutSectionBody}>
            <p>
              I’m particularly interested in cybersecurity and SOC analysis. I’ve undertaken cybersecurity learning and training and am still building my understanding of the field. I’m also interested in emerging technology and creative experiments.
            </p>
            <ul className={styles.explorationList} aria-label="Current interests">
              {explorationTopics.map((topic) => <li key={topic}>{topic}</li>)}
            </ul>
          </div>
        </section>

        <section className={styles.aboutSection} aria-labelledby="looking-ahead-title">
          <p className={styles.aboutSectionIndex}>06 / LOOKING AHEAD</p>
          <h2 id="looking-ahead-title">Keep learning. Keep creating.</h2>
          <div className={styles.aboutSectionBody}>
            <p>
              I want to keep growing as a software engineer, deepen my cybersecurity knowledge, and make useful things with care for the people who use them. I’m looking forward to learning through new projects, sharing ideas, and finding thoughtful ways for technology and creativity to meet.
            </p>
            <Link className={styles.aboutInlineLink} href="/projects">
              Explore the projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
