/* ════════════════════════════════════════════════════════════════
   ✏️  EDIT ME — ALL the words in the card live in this one file.
   ────────────────────────────────────────────────────────────────
   Change any text between the quotes. Keep the quotes and commas.
   Emoji are fine anywhere. Save the file and refresh the page.
   ════════════════════════════════════════════════════════════════ */

const CONFIG = {

  /* ── LANDING SCREEN ─────────────────────────────────────────── */
  landingTitle: "For My Beautiful Girlfriend ❤️",
  landingButton: "Open Your Birthday Card",

  /* ── PAGE 1 · THE MESSAGE ───────────────────────────────────── */
  messageEyebrow: "It's your special day",
  messageTitle: "Happy Birthday, my love",
  // Each string below becomes its own gently fading paragraph.
  messageParagraphs: [
    "Happy birthday Caitlin!",
    "You are the most special and beautiful woman ever, I love you so much!",
  ],
  messageButton: "Next →",

  /* ── PAGE 2 · THINGS I LOVE ABOUT YOU ───────────────────────── */
  reasonsTitle: "Things I Love About You",
  reasonsSubtitle: "Tap the button to reveal them, one at a time.",
  reasonsRevealButton: "Reveal one ❤",
  reasonsButton: "Continue →",
  // 8–10 reasons. Add, remove, or reword freely.
  reasons: [
    "The way your smile brightens my day",
    "Your amazing wit always makes me smile",
    "The cute face you make when concentrating",
    "Your kindness and compassion towards others",
    "Your calm and comforting nature",
    "Your never-ending support",
    "The limitless gratefulness you show daily",
    "Your willingness to give",
    "The intelligence you constantly astound me with",
    "YOUR BOOBIES!!",
  ],

  /* ── PAGE 3 · A LETTER TO YOU ───────────────────────────────── */
  letterTitle: "A Letter To You",
  letterButton: "Continue →",
  // Each string is one paragraph — write as many as you like.
  letterParagraphs: [
    "Happy Birthday, my beautiful girl. ❤️",
    "I just want you to know how grateful I am to have you in my life. You make every day brighter, and you've brought so much happiness, love, and laughter into my world. Your kindness, beautiful smile, and the way you care for the people around you are just a few of the many reasons I love you.",
    "Thank you for always supporting me, making me laugh, and being the amazing person you are. I genuinely don't know what I'd do without you, and I feel so lucky that I get to call you mine.",
    "I hope today is as wonderful as you are. You deserve all the love and happiness in the world.",
    "Happy Birthday, my love. I love you so much. ❤️",
  ],
  letterSignoff: "Forever yours ❤",

  /* ── PAGE 4 · BIRTHDAY WISHES ───────────────────────────────── */
  wishesTitle: "A Few Birthday Wishes",
  wishesTeaser: "But I have one more surprise...",
  wishesButton: "Show me →",
  // Each wish becomes its own softly floating card.
  wishes: [
    { icon: "✨", text: "May this year bring you everything you've quietly wished for." },
    { icon: "🌷", text: "May you always find reasons to smile — and may I be one of them." },
    { icon: "🕯️", text: "May every candle you blow out come true, even the secret ones." },
    { icon: "💛", text: "May you feel as loved every day as you are today." },
    { icon: "🌙", text: "May your softest dreams find their way to you." },
  ],

  /* ── PAGE 5 · THE SURPRISE ──────────────────────────────────── */
  surpriseText: "Close your eyes... okay, open them. This one's for you.",
  surpriseButton: "🎁 Open Your Gift",

  /* ── FINAL PAGE ─────────────────────────────────────────────── */
  finalHeading: "Happy Birthday ❤️",
  finalSubtext: "I love you more than words — but I'll keep trying anyway.",
  finalReplayButton: "↺ Read it again",

  /* ── OPTIONS ────────────────────────────────────────────────── */
  /* 🎵 Background music: set to true AFTER you have
     1) added your file at assets/music.mp3
     2) uncommented the <source> line inside <audio> in index.html */
  ENABLE_MUSIC: false,
  MUSIC_VOLUME: 0.35, // 0.0 (silent) to 1.0 (full volume)
};
