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
		movement: 'No rank change' | 'Up 1 place' | 'Down 1 place';
	};
};

export const quizpopLeaderboardExample: readonly ExampleStanding[] = [
	{
		name: 'Ada',
		afterQuestionThree: { rank: 1, points: 300 },
		afterQuestionFour: {
			rank: 1,
			points: 400,
			movement: 'No rank change',
		},
	},
	{
		name: 'Ben',
		afterQuestionThree: { rank: 1, points: 300 },
		afterQuestionFour: { rank: 2, points: 300, movement: 'Down 1 place' },
	},
	{
		name: 'Chi',
		afterQuestionThree: { rank: 3, points: 200 },
		afterQuestionFour: { rank: 2, points: 300, movement: 'Up 1 place' },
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
