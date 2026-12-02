import Image from "next/image";
import Link from "next/link";
import { Footer, Header, ProjectLinks, Tags } from "./components";
import { contact, education, quizpop, skills, supportingProjects } from "./content";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div id="top">
      <div className="home">
        <Header home />
        <main id="main" tabIndex={-1}>
          <section className="hero" aria-labelledby="home-title">
            <div className="hero-copy wrap">
              <p className="eyebrow">Frontend Developer</p>
              <h1 id="home-title">Hendrix<br />Ejegi<span>.</span></h1>
              <p className="hero-intro">I build responsive web interfaces with React, Next.js, and TypeScript.</p>
              <div className="hero-actions">
                <Link className="button" href="/projects/quizpop">View QuizPop case study</Link>
                <a className="text-link" href="#work">Selected work</a>
              </div>
            </div>
          </section>

          <section id="work" className="work wrap" aria-labelledby="work-title">
            <h2 id="work-title">Selected work</h2>
            <article className="featured">
              <div className="project-art" aria-hidden="true">
                <span className="art-label"><i /> LIVE QUIZ</span>
                <strong>Quiz<span>Pop</span></strong>
                <div className="art-bars"><i /><i /><i /></div>
              </div>
              <div className="featured-copy">
                <p className="eyebrow">Featured project</p>
                <h3>{quizpop.name}</h3>
                <p>{quizpop.summary}</p>
                <Tags items={quizpop.technologies} />
                <Link className="text-link" href="/projects/quizpop">Read case study</Link>
                <ProjectLinks {...quizpop} />
              </div>
            </article>
            <div className="project-grid">
              {supportingProjects.map(project => (
                <article className="project-card" key={project.name}>
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <Tags items={project.technologies} />
                  <ProjectLinks {...project} />
                </article>
              ))}
            </div>
          </section>

          <section id="about" className="about">
            <div className="wrap split">
              <div className="about-portrait">
                <Image
                  src="/portfolio-picture.webp"
                  alt="Portrait of Hendrix Ejegi"
                  fill
                  sizes="(max-width: 23rem) calc(100vw - 3.5rem), (max-width: 42rem) 19rem, (max-width: 68rem) 40vw, 27.5rem"
                />
              </div>
              <div>
                <h2>About me</h2>
                <p>I’m Hendrix, a frontend developer based in Rivers, Nigeria. I like turning designs into interfaces people can use, from the first mobile layout to the details of loading, feedback, and state.</p>
                <p>At Calmify Technologies, I worked with a remote team on mental wellness tools. I built responsive pages, connected REST APIs, and refactored components in an existing codebase.</p>
                <a className="text-link" href="/resume.pdf">View résumé (PDF)</a>
              </div>
            </div>
          </section>

          <section id="skills" className="wrap section">
            <h2>Skills</h2>
            <dl className="skill-grid">
              {skills.map(skill => <div key={skill.group}><dt>{skill.group}</dt><dd>{skill.items}</dd></div>)}
            </dl>
          </section>

          <section className="wrap section split history" aria-labelledby="history-title">
            <h2 id="history-title">Experience<br />&amp; education</h2>
            <div className="timeline">
              <article><h3>Calmify Technologies</h3><p>Frontend Developer Intern · Remote</p><small>Jul 2025 – Oct 2025</small></article>
              {education.map(item => <article key={item.name}><h3>{item.name}</h3><p>{item.detail}</p><small>{item.dates}</small></article>)}
            </div>
          </section>

          <section id="contact" className="contact" aria-labelledby="contact-title">
            <div className="wrap contact-inner">
              <h2 id="contact-title">Get in touch<span>.</span></h2>
              <p>I’m open to junior frontend roles.</p>
              <div className="link-row">
                <a className="button" href={"mailto:" + contact.email}>Email me</a>
                <a href={contact.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
                <a href={contact.github}>GitHub <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </div>
  );
}
