export interface PhotoItem {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  note?: string;
  objectPosition?: string;
  layoutHint: "portrait" | "landscape" | "tall" | "feature";
}

export interface ReasonItem {
  id: number;
  label: string;
  message: string;
}

export interface TimelineEntry {
  id: string;
  chapter: string;
  title: string;
  description: string;
}

export const PERSONAL_DETAILS = {
  herNickname: "Chinnumma",
  myNickname: "Muddumma",
  birthdayLabel: "29 NOVEMBER",
};

export const OPENING_CONTENT = {
  headline: "A little world, made just for my Chinnumma.",
  subtitle: "Because someone as special as you deserves something special.",
  signature: "From your Muddumma, with love.",
  ctaLabel: "Open your surprise",
};

export const CHILDHOOD_CONTENT = {
  eyebrow: "Chapter I · Childhood",
  heading: "Once upon a time...",
  lead: "Before she became my Chinnumma...",
  body: "She was already becoming someone who would make the world a little more beautiful.",
  transitionLine:
    "And somewhere along the way, she became someone incredibly special to me.",
  photos: [
    {
      id: "childhood-1",
      src: "/images/1.jpeg",
      width: 720,
      height: 565,
      alt: "Little Chinnumma sitting in a colorful floral dress",
      caption: "Tiny footsteps, bright eyes, and a whole life ahead.",
      objectPosition: "50% 35%",
    },
    {
      id: "childhood-2",
      src: "/images/2.jpeg",
      width: 737,
      height: 1188,
      alt: "Little Chinnumma in a white dress and sun hat in a garden",
      caption: "Sweetness that was always effortlessly yours.",
      objectPosition: "50% 25%",
    },
  ],
};

export const BIRTHDAY_REVEAL_CONTENT = {
  eyebrow: "Chapter II · Birthday Celebration",
  dateLabel: "29 NOVEMBER",
  greeting: "HAPPY BIRTHDAY",
  nameLine: "CHINNUMMA ❤️",
  subline: "Today is all about you.",
  closingLine:
    "Today, the world celebrates you. And I get to celebrate my favorite person.",
};

export const MEMORIES_CONTENT = {
  eyebrow: "Chapter III · Treasured Frames",
  heading: "Little moments. Big memories.",
  subtitle:
    "Some moments might seem ordinary to everyone else. But to me, they are memories worth keeping.",
  /**
   * Reorder, update captions, or adjust objectPosition easily here.
   * Each photo uses its actual local asset in public/images/.
   */
  photos: [
    {
      id: "mem-3",
      src: "/images/3.jpeg",
      width: 720,
      height: 1080,
      alt: "Chinnumma smiling in a teal saree",
      caption: "A smile that always stays with me.",
      note: "Frame 01",
      objectPosition: "50% 22%",
      layoutHint: "portrait",
    },
    {
      id: "mem-6",
      src: "/images/6.jpeg",
      width: 960,
      height: 1280,
      alt: "Chinnumma smiling outdoors in a blue striped shirt",
      caption: "Warm light and your gentle smile.",
      note: "Frame 02",
      objectPosition: "52% 28%",
      layoutHint: "portrait",
    },
    {
      id: "mem-4",
      src: "/images/4.jpeg",
      width: 1280,
      height: 960,
      alt: "Muddumma and Chinnumma together outdoors in sunlight",
      caption: "Quietly my favorite place to be.",
      note: "Frame 03",
      objectPosition: "62% 32%",
      layoutHint: "landscape",
    },
    {
      id: "mem-9",
      src: "/images/9.jpeg",
      width: 960,
      height: 1280,
      alt: "Chinnumma sitting under green trees with a pink flower tucked behind her ear",
      caption: "Soft sunlight, green leaves, and that effortless grace.",
      note: "Frame 04",
      objectPosition: "50% 30%",
      layoutHint: "portrait",
    },
    {
      id: "mem-8",
      src: "/images/8.jpeg",
      width: 960,
      height: 1280,
      alt: "Chinnumma and Muddumma sitting together for a cozy selfie",
      caption: "Side by side, just as we are.",
      note: "Frame 05",
      objectPosition: "50% 32%",
      layoutHint: "feature",
    },
    {
      id: "mem-5",
      src: "/images/5.jpeg",
      width: 810,
      height: 1080,
      alt: "Chinnumma wearing a cozy black knit beanie",
      caption: "The simplest moments feel warmer with you.",
      note: "Frame 06",
      objectPosition: "46% 30%",
      layoutHint: "portrait",
    },
    {
      id: "mem-7",
      src: "/images/7.jpeg",
      width: 576,
      height: 1280,
      alt: "Muddumma and Chinnumma smiling together in an evening courtyard",
      caption: "Looking at each other like the world slowed down.",
      note: "Frame 07",
      objectPosition: "50% 25%",
      layoutHint: "tall",
    },
    {
      id: "mem-10",
      src: "/images/10.jpeg",
      width: 960,
      height: 1280,
      alt: "Candid moment of Chinnumma resting peacefully with a gentle smile",
      caption: "Even in quiet, sleepy moments, you look adorable.",
      note: "Frame 08",
      objectPosition: "55% 32%",
      layoutHint: "portrait",
    },
    {
      id: "mem-12",
      src: "/images/12.jpeg",
      width: 960,
      height: 1280,
      alt: "Chinnumma playfully wearing a brown hat and orange checkered cardigan",
      caption: "Your playful side makes every day brighter.",
      note: "Frame 09",
      objectPosition: "50% 18%",
      layoutHint: "portrait",
    },
    {
      id: "mem-11",
      src: "/images/11.jpeg",
      width: 960,
      height: 1280,
      alt: "Muddumma and Chinnumma smiling together beside pink blossoms",
      caption: "Just us, captured in a frame I never want to lose.",
      note: "Frame 10",
      objectPosition: "50% 30%",
      layoutHint: "feature",
    },
  ] satisfies PhotoItem[],
};

export const VIDEO_CONTENT = {
  eyebrow: "Chapter IV · Moving Memory",
  heading: "Some memories are better when they move.",
  subtitle: "A little piece of us.",
  src: "/images/ved.mp4",
  width: 576,
  height: 1024,
  caption: "A moment worth replaying, again and again.",
  fallbackText:
    "Your browser could not play this video directly, or the video file is unavailable.",
};

export const REASONS_CONTENT = {
  eyebrow: "Chapter V · Keepsakes",
  heading: "Little things I love about you.",
  subtitle: "Eight little reminders, just in case you ever forget.",
  items: [
    {
      id: 1,
      label: "Note I",
      message:
        "nenu nange nim uncle bakery ali sikidru kuda ali iro sweet aste sweet agidya adke ninna nekokke ista",
    },
    {
      id: 2,
      label: "Note II",
      message:
        "adu nanu ninna nekidaga atva kachidaga nenu kodo reaction andre nange ista adke ninge irritate adru kuda madtini",
    },
    {
      id: 3,
      label: "Note III",
      message:
        "Nin heart matte manasu beautiful agide adre nippu ina chanagi ide adke adu yella nange ista",
    },
    {
      id: 4,
      label: "Note IV",
      message:
        "I LOVE YOU PEDDUMMAAAA ❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️",
    },
    {
      id: 5,
      label: "Note V",
      message:
        "nin jote iroke nange ista adke nenu yavaglu nan jote iru yellu bittu ogbeda",
    },
    {
      id: 6,
      label: "Note VI",
      message:
        "nenu idre saku nange tumba kushi agutte yak andre aga nanu ninge irritate madi nin kopa madkolo muka nodbahudu",
    },
    {
      id: 7,
      label: "Note VII",
      message:
        "nenu nange irritate agi baiyodu andre nange ista but adre yavattu kuda serious agi baibeda avattu nenu baididdu nenp madkondre nange ena bhaya agutte",
    },
    {
      id: 8,
      label: "Note VIII",
      message:
        "NENU YENE MADU NAN JOTE IRU ILDE IRU NANNA MARTU ODRU KUDA NANU NINNA MARIYOLLA NANGE NENU YAVAGLU NENP IRTIYA THANKS FOR ALL THE BEAUTIFUL MEMORIES",
    },
  ] satisfies ReasonItem[],
};

export const TIMELINE_CONTENT = {
  eyebrow: "Chapter VI · Our Story",
  heading: "Every little moment becomes part of our story.",
  entries: [
    {
      id: "tl-1",
      chapter: "Beginning",
      title: "The day we started talking.",
      description:
        "UNCLE BAKERY ALI YAVATTU SIKIDDU ANTA NENP ILA ADRE NANU NENU MATADOKKE START MADI 1 YEAR AYTU",
    },
    {
      id: "tl-2",
      chapter: "Keepsake",
      title: "A memory I'll always keep.",
      description:
        "NIN JOTE IRODU YELLA NENP IRUTTE ADKE NENU YAVAGLU NAN JOTE IRU ADRU NANU NENU ALL NIGHT MATADIDDU ANDRE DEC 3 2025 INDA ",
    },
    {
      id: "tl-3",
      chapter: "Together",
      title: "One of our favorite moments.",
      description:
        "NANU NENU COMMIT AGIDU ANDRE NENU NANGE PROPOSE MADIDDU ANDRE JAN 3 2026 ADU NANGE E YEAR SIKID BEST GIFT",
    },
    {
      id: "tl-4",
      chapter: "29 November",
      title: "Today.",
      description:
        "NENU NANU MATADAKKE START AGI 1 YEAR AYTU BUT EVATTU NIN DINA ENJOY YOUR LIFE AND HAPPY BIRTYDAY CHINNUMMA(PEDDUMMA),(ANGRYBIRD)",
    },
    {
      id: "tl-5",
      chapter: "Always",
      title: "All the memories still waiting for us.",
      description:
        "NENU IRODU NAN MEMORIES MATTE PRESENT ALI BUT NENU NANGE FUTURE ALI KUDA BEKU NANU NENU JOTEGE 100TH YEAR WEDDING ANIVERSIRY MADKOLBEKU ADU ADRE SAKU",
    },
  ] satisfies TimelineEntry[],
};

export const LOVE_LETTER_CONTENT = {
  eyebrow: "Chapter VII · A Private Note",
  heading: "Something I wanted to tell you.",
  envelopePrompt: "Tap to open your letter",
  salutation: "My Chinnumma,",
  paragraphs: [
    "Happy birthday, peddummaaaaa.",
    "nanu nenu matadakke start madi 1 year aytu adu estu bega agutte anta gotirlilla",
    "nenu bandaga inda nenu nan life ali important part agidya adu yavaga inda start aytu gotilla but adu ena ange ide munde kuda irli",
    "Evattu nenu hutid dina irbahudu but nenu nan life ali barbeku anta time start agid dina kuda edu",
    "edu navu commit admele nin first birthday adre edanna estu simple agi madokke ista irlilla but nange bere dari ila promise next year ena memorable agi irutte",
    "Nan life ali nenu kushi kotidya ade tara nin life kushi inda irli adu adre nange ade saku",
    "Nan inda ninge tumba hurt agide bejar agide novu agide anta gottu adru kuda nanna bittu kotilla thanks adeke ",
    "Thank you Chinnumma.(MY DEAR ANGRY BIRD) ",
    "Ninge chinnumma anta yavagle karidru nenu nange ANGRU BIRD agi irtiya",
    "LAST BUT VADHDIVSACHYA HARDIK SHUBHECHHA, MAJHYA DEAR CUTIE, SEXY ANI MAJHYA BABY ANGRY BIRD! ❤️😂😘"
  ],
  signature: "Forever your Muddumma. ❤️",
};

export const FINAL_SURPRISE_CONTENT = {
  lead: "If I could give you one thing today...",
  revealLine: "It would be the ability to see yourself through my eyes.",
  followLine: "Because then you would understand how special you really are.",
  birthdayWish: "Happy Birthday, Chinnumma.",
  signOff: "With all my love, Muddumma. ❤️",
  footerDate: "29 November. A day that gave the world my favorite person.",
  footerTag: "Made with love. Just for you.",
};
