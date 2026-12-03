import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import finalLeaderboard from "../../../public/quizpop/final-leaderboard.jpg";
import questionResults from "../../../public/quizpop/question-results.jpg";
import { Footer, Header, ProjectLinks, Tags } from "../../components";
import { quizpop, quizpopLeaderboardExample } from "../../content";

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
            <p>A live quiz app with timed questions, shared ranks, and feedback after every round.</p>
            <Tags items={quizpop.technologies} />
            <ProjectLinks {...quizpop} />
          </div>
        </div>
        <div className="wrap case-body">
          <section className="case-section">
            <h2>What I worked on</h2>
            <p>My team and I built the main quiz feature together. The host runs the game, players join by code, and everyone answers the same timed questions. My part was the scoring interface: the leaderboard, points earned, rank changes, and answer feedback.</p>
            <p>I used Codex to help make implementation decisions during development. For this write-up, Codex also walked through the current code with me, checked how the components fit together, and ran the frontend tests.
</p>
          </section>

          <section className="case-section">
            <h2>Why two players can both come first</h2>
            <p>Every correct answer is worth 100 points, so ties happen pretty easily. A speed bonus sounds simple until you think about what the server actually sees. Someone can tap first and still have their answer arrive second because of their connection. A tiebreaker question would work, but it would add another round.</p>
            <p>QuizPop gives players with the same score the same rank. If two people tie for first, they both see rank 1, and the next person sees rank 3.</p>
            <p>Say Ada and Chi get question four right, while Ben stays on 300 points.</p>
            <div className="case-standings">
              <table>
                <caption>Example leaderboard across two questions</caption>
                <thead>
                  <tr>
                    <th scope="col">Player</th>
                    <th scope="col">After question three</th>
                    <th scope="col">After question four</th>
                    <th scope="col">What the player sees</th>
                  </tr>
                </thead>
                <tbody>
                  {quizpopLeaderboardExample.map(({ name, afterQuestionThree, afterQuestionFour }) => (
                    <tr key={name}>
                      <th scope="row">{name}</th>
                      <td>Rank {afterQuestionThree.rank} · {afterQuestionThree.points} points</td>
                      <td>Rank {afterQuestionFour.rank} · {afterQuestionFour.points} points</td>
                      <td>{afterQuestionFour.movement}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>Ben is the interesting one here. His score stays the same, but his rank changes. That’s why the results screen shows points earned and rank movement separately.
</p>
          </section>

          <section className="case-section">
            <h2>What players see after a question</h2>
            <p>There are only a few seconds between questions. In that time, a player needs to find out whether they got it right, how many points they earned, and where they stand.</p>
            <p>The React participant page switches screens as the game moves from the lobby to a question, round results, and final results. During the break, <code>QuestionResults</code> puts the question, personal feedback, and leaderboard together. <code>QuestionFeedback</code> turns the server’s data into short messages like “Correct,” “+100 points,” and “Up 1 place.” <code>RankingList</code> shows the top three, and there’s a separate spot for your own rank and score so you can still find yourself if you’re outside the top three.</p>
            <p><code>RankingList</code> uses the rank from the server. If Ben and Chi both come second, both rows say 2, even though they sit on different rows.</p>
            <p>At the end, <code>FinalResults</code> leads with your finishing rank and total score. From there, you can see the final standings in <code>FinalPodium</code> and go back through your answers in <code>AnswerReview</code>. The host has a separate view of the leaderboard while the game is running.
</p>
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
            <h2>What gets tricky when the game is live</h2>
            <p>When you tap an answer, it highlights straight away. At that point, the browser knows what you picked and the request is still on its way. The server confirms whether it accepted the answer, then sends the score and rank change when the round ends.</p>
            <p>The participant hook ties the temporary selection to the current question. If the request fails, the highlight clears and an error appears. If a successful response comes back after the next question has started, the hook checks the question position before applying it. And if you refresh, the game can restore an answer the server already saved.</p>
            <p>The timer works in a similar way. The browser uses the server’s deadline and an estimate of the difference between the two clocks to keep the countdown moving between updates. The server decides whether an answer arrived in time.</p>
            <p>The host gets updates over a WebSocket. If it drops, the client falls back to HTTP polling. One edge case is a slow polling response arriving just after the socket reconnects. The subscription keeps that older response from replacing the newer game state.</p>
            <p>Codex ran the frontend suite while reviewing this write-up. All 31 tests passed, including checks for restoring a saved answer after reconnecting, keeping the countdown moving between updates, and handling that late polling response.
</p>
          </section>

          <section className="case-section">
            <h2>Accessibility</h2>
            <p>QuizPop puts answer outcomes, points, and rank changes into words, so you can read “Down 1 place” without having to figure out what a color means. Each leaderboard row includes the displayed rank, the player’s name, and their score. The quiz also has visible keyboard focus styles and respects reduced-motion preferences.</p>
            <p>Codex spotted something worth testing in the code. The countdown can update a screen-reader live region every second, and the round feedback has its own live region. I’d want to play through a round with a screen reader to hear what actually gets announced before the next question starts. I’d also check where keyboard focus goes when the answer buttons become disabled, and how a screen reader reads two players who share second place. Those checks are still pending.
</p>
          </section>

          <section className="case-section">
            <h2>What I worked on after the team build</h2>
            <p>I kept working on QuizPop on my own after the team build. That later work covered authentication, organizations, dashboards, and shared quizzes.</p>
          </section>
          <Link className="button dark-button" href="/#work">Back to selected work</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
