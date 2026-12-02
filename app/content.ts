type Project = {
	name: string;
	summary: string;
	technologies: readonly string[];
	source?: string;
	demo?: string;
};

export const contact = {
	email: 'thendrixejegi@gmail.com',
	linkedin: 'https://www.linkedin.com/in/hendrixabugewaejegi/',
	github: 'https://github.com/hendrixejegi',
};

export const quizpop: Project = {
	name: 'QuizPop',
	summary:
		'A live quiz platform with real-time rankings, score updates, and answer feedback.',
	technologies: ['React', 'FastAPI'],
	source: 'https://github.com/hendrixejegi/quiz-app',
	demo: 'https://www.quizpop.name.ng/',
};

export const supportingProjects: Project[] = [
	{
		name: 'QueueUp',
		summary:
			'A responsive ticket management prototype that takes users from simulated sign-in to creating, updating, and organizing tickets.',
		technologies: ['React', 'JavaScript'],
		source: 'https://github.com/hendrixejegi/hng-2-ticket-app/tree/main/react',
		demo: 'https://hng-2-ticket-app.vercel.app/',
	},
];

type ExampleStanding = {
	name: string;
	afterQuestionThree: { rank: number; points: number };
	afterQuestionFour: {
		rank: number;
		points: number;
		movement: 'Stayed in place' | 'Moved up' | 'Moved down';
	};
};

export const quizpopStory = {
	overview:
		'A host runs a live quiz while participants answer questions and earn points. My team and I built the main quiz feature together. I built the leaderboard and scoring interfaces, including rank movement, points earned, and answer feedback.',
	rankingOptions: [
		{
			title: 'Award a speed bonus',
			text: 'Give extra points to the first participant to submit. A faster connection could make a later submission reach the server first, so server arrival order was an unreliable basis for the bonus.',
		},
		{
			title: 'Ask a tiebreaker question',
			text: 'Give tied participants another question to decide the result.',
		},
		{
			title: 'Share the rank',
			text: 'Give participants with the same total the same rank. If two people tie for first, they both see rank 1 and the next person sees rank 3.',
		},
	],
	participants:
		'After each question, participants see their current rank and whether they moved up, moved down, or stayed in place. When the quiz ends, they can see the full leaderboard, a top-three view, and their answer feedback.',
	host: 'The host can monitor the quiz and see the leaderboard while the session is still running.',
	soloWork:
		'After the team build, I continued working on QuizPop independently. I improved authentication and worked on organizations, dashboards, and shared quizzes.',
};

export const quizpopLeaderboardExample: readonly ExampleStanding[] = [
	{
		name: 'Ada',
		afterQuestionThree: { rank: 1, points: 300 },
		afterQuestionFour: {
			rank: 1,
			points: 400,
			movement: 'Stayed in place',
		},
	},
	{
		name: 'Ben',
		afterQuestionThree: { rank: 1, points: 300 },
		afterQuestionFour: { rank: 2, points: 300, movement: 'Moved down' },
	},
	{
		name: 'Chi',
		afterQuestionThree: { rank: 3, points: 200 },
		afterQuestionFour: { rank: 2, points: 300, movement: 'Moved up' },
	},
];

export const skills = [
	{ group: 'Interfaces', items: 'React, Next.js, HTML, CSS, Tailwind CSS' },
	{ group: 'Application logic', items: 'TypeScript, JavaScript' },
	{ group: 'API integration', items: 'REST APIs, React Query, Axios, Fetch' },
];

export const education = [
	{
		name: 'University of the People',
		detail: 'Bachelor’s degree in Computer Science',
		dates: 'Nov 2026 – Present',
	},
	{
		name: 'Learn2Earn Nigeria',
		detail: 'AI-Native Fullstack Engineering Programme',
		dates: 'Jul 2026 – Present',
	},
	{
		name: 'TS Academy',
		detail: 'Backend development bootcamp',
		dates: 'Nov 2025 – Apr 2026',
	},
	{
		name: 'AltSchool Africa',
		detail: 'Diploma in Frontend Engineering',
		dates: 'Jul 2024 – Jun 2025',
	},
];
