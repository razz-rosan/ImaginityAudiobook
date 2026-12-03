/**
 * Centralized book and chapter configuration.
 *
 * Each chapter object combines:
 * - id, numberLabel, title, description, durationSeconds
 * - audioSrc: static MP3 path inside `public/audio/`
 * - image: static artwork path inside `public/images/`
 * - summaryPdf: static PDF path inside `public/summaries/` (or null if pending)
 * - summary: extracted summary paragraphs array
 * - keyTakeaways: extracted key takeaways array ({ title, description })
 */

import { SUMMARIES_PART_1 } from './summaries/part1.js';
import { SUMMARIES_PART_2 } from './summaries/part2.js';

const SUMMARY_LOOKUP = {
  ...SUMMARIES_PART_1,
  ...SUMMARIES_PART_2,
};

export const BOOK_INFO = {
  title: 'Alchemy',
  subtitle: 'The Dark Art and Curious Science of Creating Magic in Brands, Business, and Life',
  author: 'Rory Sutherland',
  authorRole: 'Vice Chairman, Ogilvy',
  coverImage: '/images/book-cover.jpg',
  shortDescription:
    'Why logic alone fails to explain human behavior—and how irrational ideas, creative framing, and psychological insight unlock extraordinary results.',
  aboutParagraphs: [
    'In Alchemy, Rory Sutherland—legendary advertising executive and Vice Chairman of Ogilvy—argues that the most powerful breakthroughs in business, branding, and everyday life rarely come from cold spreadsheet logic.',
    'Drawing on behavioral economics, evolutionary psychology, and decades of real-world experiments, this audiobook explores why small, counterintuitive shifts in perception often create far greater value than purely rational engineering.',
  ],
  details: [
    { label: 'Author', value: 'Rory Sutherland' },
    { label: 'Sections', value: '9 Audio Parts' },
    { label: 'Total Duration', value: '5 hr 01 min' },
    { label: 'Format', value: 'Unabridged MP3 + Summaries' },
  ],
};

const BASE_CHAPTERS = [
  {
    id: 1,
    slug: 'introduction',
    numberLabel: 'Introduction',
    shortLabel: 'INTRO',
    title: 'Introduction: Cracking the (Human) Code',
    description: 'Why human decisions follow psycho-logic rather than pure spreadsheet rationality.',
    durationSeconds: 2732, // 45:32
    audioSrc: '/audio/introduction.mp3',
    image: '/images/introduction.svg',
    summaryPdf: '/summaries/introduction-summary.pdf',
  },
  {
    id: 2,
    slug: 'chapter-1',
    numberLabel: 'Chapter 1',
    shortLabel: '01',
    title: 'Chapter 1: On the Uses and Abuses of Reason',
    description: 'The limits of narrow logic, broken binoculars, and psychological moonshots.',
    durationSeconds: 2584, // 43:04
    audioSrc: '/audio/chapter-01.mp3',
    image: '/images/chapter-01.svg',
    summaryPdf: '/summaries/chapter-01-summary.pdf',
  },
  {
    id: 3,
    slug: 'chapter-2',
    numberLabel: 'Chapter 2',
    shortLabel: '02',
    title: "Chapter 2: An Alchemist's Tale",
    description: 'Alchemy of semantics, universal design, and why less is sometimes more.',
    durationSeconds: 3320, // 55:20
    audioSrc: '/audio/chapter-02.mp3',
    image: '/images/chapter-02.svg',
    summaryPdf: '/summaries/chapter-02-summary.pdf',
  },
  {
    id: 4,
    slug: 'chapter-3',
    numberLabel: 'Chapter 3',
    shortLabel: '03',
    title: 'Chapter 3: Signalling',
    description: 'Costly signalling, trust, continuation probability, and why branding creates accountability.',
    durationSeconds: 1886, // 31:26
    audioSrc: '/audio/chapter-03.mp3',
    image: '/images/chapter-03.svg',
    summaryPdf: '/summaries/chapter-03-summary.pdf',
  },
  {
    id: 5,
    slug: 'chapter-4',
    numberLabel: 'Chapter 4',
    shortLabel: '04',
    title: 'Chapter 4: Subconscious Hacking',
    description: 'Placebo effects, self-placebbing, reframing, and influencing our own perceptions.',
    durationSeconds: 1921, // 32:01
    audioSrc: '/audio/chapter-04.mp3',
    image: '/images/chapter-04.svg',
    summaryPdf: '/summaries/chapter-04-summary.pdf',
  },
  {
    id: 6,
    slug: 'chapter-5',
    numberLabel: 'Chapter 5',
    shortLabel: '05',
    title: 'Chapter 5: Satisficing',
    description: 'Why being approximately right and avoiding worst-case outcomes beats optimizing.',
    durationSeconds: 1800, // 30:00
    audioSrc: '/audio/chapter-05.mp3',
    image: '/images/chapter-05.svg',
    summaryPdf: '/summaries/chapter-05-summary.pdf',
  },
  {
    id: 7,
    slug: 'chapter-6',
    numberLabel: 'Chapter 6',
    shortLabel: '06',
    title: 'Chapter 6: Psychophysics',
    description: 'How sensory cues, language, context, and effort reshape perceived value and taste.',
    durationSeconds: 1938, // 32:18
    audioSrc: '/audio/chapter-06.mp3',
    image: '/images/chapter-06.svg',
    summaryPdf: '/summaries/chapter-06-summary.pdf',
  },
  {
    id: 8,
    slug: 'chapter-7',
    numberLabel: 'Chapter 7',
    shortLabel: '07',
    title: 'Chapter 7: How to Be an Alchemist',
    description: 'Practical ways to test counterintuitive ideas and apply psycho-logic in practice.',
    durationSeconds: 1625, // 27:05
    audioSrc: '/audio/chapter-07.mp3',
    image: '/images/chapter-07.svg',
    summaryPdf: null, // Upload chapter-07-summary.pdf into public/summaries/ and set path here
  },
  {
    id: 9,
    slug: 'conclusion',
    numberLabel: 'Conclusion',
    shortLabel: 'OUTRO',
    title: 'Conclusion',
    description: "Bringing logic and psycho-logic together, Chesterton's Fence, and scenting the soap.",
    durationSeconds: 1448, // 24:08
    audioSrc: '/audio/conclusion.mp3',
    image: '/images/conclusion.svg',
    summaryPdf: '/summaries/conclusion-summary.pdf',
  },
];

export const CHAPTERS = BASE_CHAPTERS.map((chapter) => {
  const extracted = SUMMARY_LOOKUP[chapter.slug] || {};
  return {
    ...chapter,
    summaryPending: Boolean(extracted.isPending || !chapter.summaryPdf),
    summary: extracted.paragraphs || [],
    keyTakeaways: extracted.keyTakeaways || [],
  };
});

export function getChapterBySlug(slug) {
  return CHAPTERS.find((chapter) => chapter.slug === slug) || null;
}

export function getChapterById(id) {
  return CHAPTERS.find((chapter) => chapter.id === Number(id)) || null;
}
