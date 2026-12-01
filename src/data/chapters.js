/**
 * Centralized book and chapter configuration.
 *
 * To replace any chapter's audio file or image:
 * 1. Place the new file inside `public/audio/` or `public/images/`.
 * 2. Update the corresponding `audioSrc` or `image` path below.
 */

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
    { label: 'Format', value: 'Unabridged MP3 Audio' },
  ],
};

export const CHAPTERS = [
  {
    id: 1,
    slug: 'introduction',
    numberLabel: 'Introduction',
    shortLabel: 'INTRO',
    title: 'Introduction',
    description: 'Opening reflections on why real-world human decision-making defies pure logic.',
    durationSeconds: 2732, // 45:32
    audioSrc: '/audio/introduction.mp3',
    image: '/images/introduction.svg',
  },
  {
    id: 2,
    slug: 'chapter-1',
    numberLabel: 'Chapter 1',
    shortLabel: '01',
    title: 'Chapter 1',
    description: 'First part of the audiobook exploring perception, value, and hidden psychology.',
    durationSeconds: 2584, // 43:04
    audioSrc: '/audio/chapter-01.mp3',
    image: '/images/chapter-01.svg',
  },
  {
    id: 3,
    slug: 'chapter-2',
    numberLabel: 'Chapter 2',
    shortLabel: '02',
    title: 'Chapter 2',
    description: 'Second part examining counterintuitive solutions and behavioral framing.',
    durationSeconds: 3320, // 55:20
    audioSrc: '/audio/chapter-02.mp3',
    image: '/images/chapter-02.svg',
  },
  {
    id: 4,
    slug: 'chapter-3',
    numberLabel: 'Chapter 3',
    shortLabel: '03',
    title: 'Chapter 3',
    description: 'Third part on signaling, trust, and why seemingly wasteful choices work.',
    durationSeconds: 1886, // 31:26
    audioSrc: '/audio/chapter-03.mp3',
    image: '/images/chapter-03.svg',
  },
  {
    id: 5,
    slug: 'chapter-4',
    numberLabel: 'Chapter 4',
    shortLabel: '04',
    title: 'Chapter 4',
    description: 'Fourth part on unconscious heuristics and the power of context.',
    durationSeconds: 1921, // 32:01
    audioSrc: '/audio/chapter-04.mp3',
    image: '/images/chapter-04.svg',
  },
  {
    id: 6,
    slug: 'chapter-5',
    numberLabel: 'Chapter 5',
    shortLabel: '05',
    title: 'Chapter 5',
    description: 'Fifth part exploring magic, placebos, and psychological satisfaction.',
    durationSeconds: 1800, // 30:00
    audioSrc: '/audio/chapter-05.mp3',
    image: '/images/chapter-05.svg',
  },
  {
    id: 7,
    slug: 'chapter-6',
    numberLabel: 'Chapter 6',
    shortLabel: '06',
    title: 'Chapter 6',
    description: 'Sixth part investigating creativity versus conventional optimization.',
    durationSeconds: 1938, // 32:18
    audioSrc: '/audio/chapter-06.mp3',
    image: '/images/chapter-06.svg',
  },
  {
    id: 8,
    slug: 'chapter-7',
    numberLabel: 'Chapter 7',
    shortLabel: '07',
    title: 'Chapter 7',
    description: 'Seventh part on applying psycho-logic to brands, business, and life.',
    durationSeconds: 1625, // 27:05
    audioSrc: '/audio/chapter-07.mp3',
    image: '/images/chapter-07.svg',
  },
  {
    id: 9,
    slug: 'conclusion',
    numberLabel: 'Conclusion',
    shortLabel: 'OUTRO',
    title: 'Conclusion',
    description: 'Closing thoughts on embracing mystery, experimentation, and creative alchemy.',
    durationSeconds: 1448, // 24:08
    audioSrc: '/audio/conclusion.mp3',
    image: '/images/conclusion.svg',
  },
];

export function getChapterBySlug(slug) {
  return CHAPTERS.find((chapter) => chapter.slug === slug) || null;
}

export function getChapterById(id) {
  return CHAPTERS.find((chapter) => chapter.id === Number(id)) || null;
}
