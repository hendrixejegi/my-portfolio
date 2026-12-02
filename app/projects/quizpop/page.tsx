import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import finalLeaderboard from "../../../public/quizpop/final-leaderboard.jpg";
import questionResults from "../../../public/quizpop/question-results.jpg";
import { Footer, Header, ProjectLinks, Tags } from "../../components";
import { quizpop, quizpopLeaderboardExample, quizpopStory } from "../../content";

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
          <section className="case-section">
            <h2>What I built</h2>
            <p>{quizpopStory.overview}</p>
          </section>

          <section className="case-section">
            <h2>Why equal scores share a rank</h2>
            <p>Every correct answer is worth 100 points, so ties can happen at any point in a quiz. I considered three ways to handle them.</p>
            <dl className="case-options">
              {quizpopStory.rankingOptions.map(option => (
                <div key={option.title}>
                  <dt>{option.title}</dt>
                  <dd>{option.text}</dd>
                </div>
              ))}
            </dl>
            <p>I shipped shared ranks. The standings follow the score participants earned, even when their connections behave differently.</p>
          </section>

          <section className="case-section">
            <h2>What participants and hosts see</h2>
            <p>{quizpopStory.participants}</p>
            <p>{quizpopStory.host}</p>
            <div className="case-captures">
              <figure>
                <Image src={questionResults} alt="QuizPop gives Ada 100 points for a correct answer and shows that her rank stayed at first." sizes="(max-width: 42rem) calc(100vw - 2rem), 24rem" />
                <figcaption>After a question, the participant sees answer feedback, points earned, and any change in rank.</figcaption>
              </figure>
              <figure>
                <Image src={finalLeaderboard} alt="QuizPop’s final leaderboard shows Ada finishing first with 100 points." sizes="(max-width: 42rem) calc(100vw - 2rem), 24rem" />
                <figcaption>When the quiz ends, the final leaderboard shows the participant’s finishing rank and total score.</figcaption>
              </figure>
            </div>
          </section>

          <section className="case-section">
            <h2>How ranks change after a question</h2>
            <p>In this fictional example, Ada and Chi answer question four correctly. Ben’s score stays the same, and he and Chi now share second place.</p>
            <div className="case-standings">
              <table>
                <caption>After question three</caption>
                <thead><tr><th scope="col">Player</th><th scope="col">Rank</th><th scope="col">Points</th></tr></thead>
                <tbody>
                  {quizpopLeaderboardExample.map(({ name, afterQuestionThree }) => (
                    <tr key={name}>
                      <th scope="row">{name}</th>
                      <td>{afterQuestionThree.rank}</td>
                      <td>{afterQuestionThree.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <table>
                <caption>After question four</caption>
                <thead><tr><th scope="col">Player</th><th scope="col">Rank</th><th scope="col">Points</th><th scope="col">Movement</th></tr></thead>
                <tbody>
                  {quizpopLeaderboardExample.map(({ name, afterQuestionFour }) => (
                    <tr key={name}>
                      <th scope="row">{name}</th>
                      <td>{afterQuestionFour.rank}</td>
                      <td>{afterQuestionFour.points}</td>
                      <td>{afterQuestionFour.movement}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="case-section">
            <h2>What I built independently</h2>
            <p>{quizpopStory.soloWork}</p>
          </section>
          <Link className="button dark-button" href="/#work">Back to selected work</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
