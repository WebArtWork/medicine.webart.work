import { Rank } from '@wawjs/edu-practice';

/** Give the ranks names from your subject. A learner starts at 1000; questions are rated 1200, 1500 and 1800 by level. */
export const RANKS: Rank[] = [
	{ name: 'Beginner', nameUa: 'Новачок', from: 0 },
	{ name: 'Student', nameUa: 'Студент', from: 1100 },
	{ name: 'Intern', nameUa: 'Інтерн', from: 1250 },
	{ name: 'Resident', nameUa: 'Резидент', from: 1450 },
	{ name: 'Clinician', nameUa: 'Клініцист', from: 1650 },
	{ name: 'Consultant', nameUa: 'Консультант', from: 1850 },
];
