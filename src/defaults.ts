// Default data shown in Remotion Studio. The JSON files in data/ hold the same
// shapes; pass one with --props to render a real post.
import type {SinglePostProps} from './templates/SinglePost';
import type {CarouselProps} from './templates/Carousel';
import type {ReelProps} from './templates/Reel';
import type {NewsReelProps} from './templates/NewsReel';

export const singleDefault: SinglePostProps = {
  category: 'News',
  kicker: 'Diaspora · 4 Dec 2026',
  headline: 'Headline from the source story sits here, set to two or three lines',
  summary: 'A one-sentence summary in plain words, so the post makes sense without the caption.',
  source: 'Source: [Outlet]',
  photo: '',
};

export const carouselDefault: CarouselProps = {
  slides: [
    {type: 'question', label: 'Africa trivia · Independence', question: 'In which year did Ghana become independent?', hint: 'Think you know? Swipe for the options.'},
    {type: 'options', label: 'Pick one', options: ['1952', '1957', '1960', '1963'], footer: 'Comment your answer, then swipe.'},
    {type: 'answer', label: 'Answer', answer: '1957', explanation: 'Ghana became independent on 6 March 1957, led by Kwame Nkrumah.', cta: 'Play the full quiz in the Afrourban app'},
  ],
};

export const reelDefault: ReelProps = {
  kicker: '60-second quiz',
  title: 'How well do you know Africa?',
  subtitle: '5 questions · Independence and history',
  questions: [
    {question: 'In which year did Ghana become independent?', options: ['1952', '1957', '1960', '1963'], answerIndex: 1, fact: 'Ghana became independent on 6 March 1957, led by Kwame Nkrumah.'},
    {question: 'Which country defeated Italy at the Battle of Adwa in 1896?', options: ['Kenya', 'Ethiopia', 'Nigeria', 'Senegal'], answerIndex: 1, fact: 'Ethiopia’s victory at Adwa kept it independent through the Scramble for Africa.'},
    {question: 'How many African countries became independent in 1960?', options: ['5', '11', '17', '24'], answerIndex: 2, fact: '1960 is called the Year of Africa: 17 countries gained independence.'},
    {question: 'On which date did Nigeria become independent?', options: ['6 March 1957', '1 October 1960', '27 April 1961', '12 December 1963'], answerIndex: 1, fact: 'Nigeria became independent from Britain on 1 October 1960.'},
    {question: 'In which year did Nelson Mandela become president of South Africa?', options: ['1990', '1994', '1999', '2004'], answerIndex: 1, fact: 'Mandela became South Africa’s first democratically elected president in 1994.'},
  ],
  outro: 'How many did you get?',
  cta: 'Play the full quiz in the Afrourban app',
  secondsPerQuestion: 6,
  revealSeconds: 3,
  music: '',
};

export const newsReelDefault: NewsReelProps = {
  "category": "News",
  "kicker": "Diaspora · 4 Dec 2026",
  "hook": "The most striking fact or number sits here",
  "beats": [
    {
      "title": "What happened",
      "body": "Who, what and when, in one or two plain sentences.",
      "photo": ""
    },
    {
      "title": "Why it matters",
      "body": "What this means for Africans and the diaspora, especially in Scandinavia.",
      "photo": ""
    },
    {
      "title": "What's next",
      "body": "The stakes, or what to watch for in the coming weeks.",
      "photo": ""
    }
  ],
  "source": "Source: [Outlet], [Outlet]",
  "outro": "What do you think? Tell us in the comments.",
  "cta": "Follow Afrourban for more",
  "hookSeconds": 3,
  "secondsPerBeat": 5,
  "music": ""
};
