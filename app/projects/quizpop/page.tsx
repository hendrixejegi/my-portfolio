import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header, ProjectLinks, Tags } from "../../components";
import { quizpop, quizpopStory } from "../../content";

export const metadata: Metadata = {
  title: "QuizPop case study",
  description: "How Hendrix Ejegi built leaderboard and scoring interfaces for a live quiz platform.",
  alternates: { canonical: "/projects/quizpop" },
  openGraph: {
    title: "QuizPop case study | Hendrix Ejegi",
    description: "Building live leaderboard and scoring interfaces for QuizPop.",
    url: "/projects/quizpop",
  },
};

export default function QuizPopCaseStudy() {
  return (
    <>
      <div className="case-header"><Header /></div>
      <main id="main" tabIndex={-1}>
        <div className="case-hero">
          <div className="wrap case-heading">
            <Link className="back" href="/#work">← Selected work</Link>
            <p className="eyebrow">Frontend case study</p>
            <h1>QuizPop<span>.</span></h1>
            <p>{quizpop.summary}</p>
            <Tags items={quizpop.technologies} />
            <ProjectLinks {...quizpop} />
          </div>
        </div>
        <div className="wrap case-body">
          {quizpopStory.map(section => (
            <section className="case-section" key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </section>
          ))}
          <Link className="button dark-button" href="/#work">Back to selected work</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
