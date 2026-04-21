export const AGE_RANGES = ['18–24', '25–34', '35–44', '45–54', '55+']

export const GENDER_OPTIONS = [
  'Man', 'Woman', 'Non-binary', 'Genderqueer', 'Genderfluid',
  'Agender', 'Two-spirit', 'Prefer not to say', 'Prefer to self-describe',
]

export const PERSONALITY_CARDS = [
  { id: 'introvert',  label: 'Introvert',  emoji: '🪴', desc: 'I recharge alone' },
  { id: 'ambivert',  label: 'Ambivert',   emoji: '🌤️', desc: 'Depends on the day' },
  { id: 'extrovert', label: 'Extrovert',  emoji: '🎉', desc: 'People energise me' },
]

export const HANGOUT_CARDS = [
  { id: 'one-on-one',    label: 'One-on-one',        emoji: '☕', desc: 'Deeper connection' },
  { id: 'small-groups',  label: 'Small groups',      emoji: '🫂', desc: '3–5 people' },
  { id: 'big-events',    label: 'Big social events', emoji: '🥳', desc: 'The more the merrier' },
]

export const FREQUENCY_OPTIONS = [
  { id: 'weekly',          label: 'Weekly' },
  { id: 'few-times-month', label: 'A few times a month' },
  { id: 'occasionally',   label: 'Occasionally' },
]

export const INTERESTS = [
  { id: 'hiking',           label: 'Hiking',          category: 'Outdoors',    emoji: '🥾' },
  { id: 'cycling',          label: 'Cycling',         category: 'Outdoors',    emoji: '🚴' },
  { id: 'swimming',         label: 'Swimming',        category: 'Outdoors',    emoji: '🏊' },
  { id: 'coffee',           label: 'Coffee',          category: 'Food & Drink', emoji: '☕' },
  { id: 'cooking',          label: 'Cooking',         category: 'Food & Drink', emoji: '👨‍🍳' },
  { id: 'wine',             label: 'Wine & Craft Beer', category: 'Food & Drink', emoji: '🍷' },
  { id: 'museums',          label: 'Museums',         category: 'Arts',        emoji: '🏛️' },
  { id: 'theatre',          label: 'Theatre',         category: 'Arts',        emoji: '🎭' },
  { id: 'painting',         label: 'Painting',        category: 'Arts',        emoji: '🎨' },
  { id: 'gaming',           label: 'Gaming',          category: 'Tech',        emoji: '🎮' },
  { id: 'ai',               label: 'AI & Tech',       category: 'Tech',        emoji: '🤖' },
  { id: 'gadgets',          label: 'Gadgets',         category: 'Tech',        emoji: '📱' },
  { id: 'yoga',             label: 'Yoga',            category: 'Wellness',    emoji: '🧘' },
  { id: 'meditation',       label: 'Meditation',      category: 'Wellness',    emoji: '🌿' },
  { id: 'running',          label: 'Running',         category: 'Wellness',    emoji: '🏃' },
  { id: 'concerts',         label: 'Concerts',        category: 'Music',       emoji: '🎵' },
  { id: 'instruments',      label: 'Playing Instruments', category: 'Music',   emoji: '🎸' },
  { id: 'djing',            label: 'DJing',           category: 'Music',       emoji: '🎧' },
  { id: 'board-games',      label: 'Board Games',     category: 'Social',      emoji: '♟️' },
  { id: 'trivia',           label: 'Trivia',          category: 'Social',      emoji: '🧠' },
  { id: 'volunteering',     label: 'Volunteering',    category: 'Social',      emoji: '🤝' },
  { id: 'travel',           label: 'Travel',          category: 'Travel',      emoji: '✈️' },
  { id: 'reading',          label: 'Reading',         category: 'Reading',     emoji: '📚' },
  { id: 'film-tv',          label: 'Film & TV',       category: 'Film & TV',   emoji: '🎬' },
  { id: 'sports-playing',   label: 'Playing Sports',  category: 'Sports',      emoji: '⚽' },
  { id: 'sports-watching',  label: 'Watching Sports', category: 'Sports',      emoji: '🏟️' },
  { id: 'pets',             label: 'Pets',            category: 'Pets',        emoji: '🐾' },
]

export const CATEGORY_STYLES = {
  'Outdoors':    { bg: 'bg-green-100',   text: 'text-green-700',   border: 'border-green-200',   selBg: 'bg-green-500' },
  'Food & Drink':{ bg: 'bg-orange-100',  text: 'text-orange-700',  border: 'border-orange-200',  selBg: 'bg-orange-500' },
  'Arts':        { bg: 'bg-violet-100',  text: 'text-violet-700',  border: 'border-violet-200',  selBg: 'bg-violet-500' },
  'Tech':        { bg: 'bg-blue-100',    text: 'text-blue-700',    border: 'border-blue-200',    selBg: 'bg-blue-500' },
  'Wellness':    { bg: 'bg-teal-100',    text: 'text-teal-700',    border: 'border-teal-200',    selBg: 'bg-teal-500' },
  'Music':       { bg: 'bg-pink-100',    text: 'text-pink-700',    border: 'border-pink-200',    selBg: 'bg-pink-500' },
  'Social':      { bg: 'bg-rose-100',    text: 'text-rose-700',    border: 'border-rose-200',    selBg: 'bg-rose-500' },
  'Travel':      { bg: 'bg-sky-100',     text: 'text-sky-700',     border: 'border-sky-200',     selBg: 'bg-sky-500' },
  'Reading':     { bg: 'bg-amber-100',   text: 'text-amber-700',   border: 'border-amber-200',   selBg: 'bg-amber-500' },
  'Film & TV':   { bg: 'bg-red-100',     text: 'text-red-700',     border: 'border-red-200',     selBg: 'bg-red-500' },
  'Sports':      { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-200', selBg: 'bg-emerald-500' },
  'Pets':        { bg: 'bg-yellow-100',  text: 'text-yellow-700',  border: 'border-yellow-200',  selBg: 'bg-yellow-500' },
}

export const ACTIVITIES = [
  { id: 'morning-coffee',   label: 'Morning Coffee',   emoji: '☕' },
  { id: 'evening-walk',     label: 'Evening Walk',     emoji: '🌅' },
  { id: 'museum-visit',     label: 'Museum Visit',     emoji: '🏛️' },
  { id: 'cooking-together', label: 'Cook Together',    emoji: '👨‍🍳' },
  { id: 'trivia-night',     label: 'Trivia Night',     emoji: '🧠' },
  { id: 'hiking-trip',      label: 'Hiking Trip',      emoji: '⛰️' },
  { id: 'concert',          label: 'Concert',          emoji: '🎵' },
  { id: 'movie-night',      label: 'Movie Night',      emoji: '🍿' },
  { id: 'fitness-class',    label: 'Fitness Class',    emoji: '💪' },
  { id: 'book-club',        label: 'Book Club',        emoji: '📖' },
  { id: 'game-night',       label: 'Game Night',       emoji: '🎲' },
  { id: 'brunch',           label: 'Brunch',           emoji: '🥞' },
]

export const IMPORTANT_FACTORS = [
  { id: 'shared-values',    label: '🌱 Shared values' },
  { id: 'common-interests', label: '✨ Common interests' },
  { id: 'similar-stage',    label: '🎯 Similar life stage' },
  { id: 'proximity',        label: '📍 Proximity' },
  { id: 'all',              label: '🌟 All of the above' },
]

export const GENDER_PREFS = [
  { id: 'same-gender',   label: '👫 Same gender' },
  { id: 'any-gender',    label: '🌈 Any gender' },
  { id: 'similar-age',   label: '🎂 Prefer similar age group' },
  { id: 'open-all',      label: '🤸 Open to everyone' },
]

export const DISTANCE_OPTIONS = [
  { id: 'neighborhood', label: '🏘️ My neighbourhood' },
  { id: 'city',         label: '🌆 My city' },
  { id: '30km',         label: '🗺️ Within 30 km' },
  { id: 'anywhere',     label: '🌍 Anywhere' },
]

export const STEP_META = [
  { title: "Let's get to know you",      subtitle: 'Tell us a little about yourself to get started ✨', emoji: '👋' },
  { title: 'What\'s your social style?', subtitle: 'No wrong answers here — be honest!',               emoji: '🎉' },
  { title: 'What lights you up?',        subtitle: 'Pick everything that feels like you',               emoji: '✨' },
  { title: 'What would you actually do?',subtitle: 'Be real — these help us find your perfect match',   emoji: '🙌' },
  { title: 'Trust & your vibe',          subtitle: 'Helps us build a safer, warmer community',          emoji: '🤝' },
  { title: 'Who are you looking for?',   subtitle: 'Almost there — just a couple more things',          emoji: '🔍' },
]
