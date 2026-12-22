const STORAGE_KEY = "little-word-desk-v1";
const INTERVALS = [1, 2, 4, 7, 15, 30];
const PARTS_OF_SPEECH = ["n.", "v.", "adj.", "adv.", "phrase"];
const LEARNING_BUTTON_TRINKETS = ["pink-heart-button", "pink-flower-button", "pink-star-button", "blue-flower-button", "mint-clover-button", "yellow-star-button"];
const POSTCARD_TRINKETS = [
  ["sage-bow", "postcard-trinket"],
  ["pink-gingham-bow", "postcard-trinket"],
  ["blue-bow", "postcard-trinket"],
  ["pink-heart-button", "postcard-button-trinket"],
  ["pink-flower-button", "postcard-button-trinket"],
  ["pink-star-button", "postcard-button-trinket"],
  ["blue-flower-button", "postcard-button-trinket"],
  ["mint-clover-button", "postcard-button-trinket"],
  ["yellow-star-button", "postcard-button-trinket"]
];
const SHELF_TRINKETS = [
  ["blue-pushpin", "milestone-pushpin"],
  ["pink-pushpin", "milestone-pushpin milestone-pushpin-pink"],
  ["binder-clip", "milestone-binderclip"]
];
const MILESTONES = [
  { id: "learned-5", title: "First five", goal: "Learn 5 words", metric: "learned", target: 5, color: "#c9a5a0", height: 126 },
  { id: "learned-10", title: "Ten little leaves", goal: "Learn 10 words", metric: "learned", target: 10, color: "#a8c8b0", height: 138 },
  { id: "learned-25", title: "Word garden", goal: "Learn 25 words", metric: "learned", target: 25, color: "#a8b9d1", height: 148 },
  { id: "learned-50", title: "Fifty and flourishing", goal: "Learn 50 words", metric: "learned", target: 50, color: "#d8b69c", height: 156 },
  { id: "mastery-1", title: "A word well rooted", goal: "Master 1 word", metric: "mastered", target: 1, color: "#abc3a4", height: 128 },
  { id: "mastery-10", title: "Ten tiny triumphs", goal: "Master 10 words", metric: "mastered", target: 10, color: "#c9a5a0", height: 142 },
  { id: "mastery-25", title: "Fluent little garden", goal: "Master 25 words", metric: "mastered", target: 25, color: "#b6a8c9", height: 154 },
  { id: "streak-3", title: "Three-day bloom", goal: "Keep a 3-day streak", metric: "streak", target: 3, color: "#a8c8b0", height: 133 },
  { id: "streak-7", title: "A week in words", goal: "Keep a 7-day streak", metric: "streak", target: 7, color: "#a8b9d1", height: 145 },
  { id: "streak-14", title: "Fortnight of flowers", goal: "Keep a 14-day streak", metric: "streak", target: 14, color: "#d8b69c", height: 150 },
  { id: "streak-30", title: "Month of little steps", goal: "Keep a 30-day streak", metric: "streak", target: 30, color: "#c9a5a0", height: 158 },
  { id: "streak-100", title: "One hundred mornings", goal: "Keep a 100-day streak", metric: "streak", target: 100, color: "#b6a8c9", height: 166 },
  { id: "reviews-10", title: "A fond revisit", goal: "Complete 10 reviews", metric: "reviews", target: 10, color: "#a8c8b0", height: 130 },
  { id: "reviews-50", title: "Familiar favorites", goal: "Complete 50 reviews", metric: "reviews", target: 50, color: "#d8b69c", height: 142 },
  { id: "reviews-100", title: "A hundred returns", goal: "Complete 100 reviews", metric: "reviews", target: 100, color: "#a8b9d1", height: 154 },
  { id: "quizzes-1", title: "First quiz finished", goal: "Finish 1 quiz round", metric: "quizzes", target: 1, color: "#c9a5a0", height: 128 },
  { id: "quizzes-10", title: "Quiz-time regular", goal: "Finish 10 quiz rounds", metric: "quizzes", target: 10, color: "#abc3a4", height: 140 },
  { id: "quizzes-25", title: "Quick-thinking star", goal: "Finish 25 quiz rounds", metric: "quizzes", target: 25, color: "#b6a8c9", height: 152 },
  { id: "postcards-1", title: "Wish you were here", goal: "Collect 1 postcard", metric: "postcards", target: 1, color: "#a8b9d1", height: 130 },
  { id: "postcards-5", title: "Five places remembered", goal: "Collect 5 postcards", metric: "postcards", target: 5, color: "#d8b69c", height: 142 },
  { id: "postcards-10", title: "Postcard wanderer", goal: "Collect 10 postcards", metric: "postcards", target: 10, color: "#c9a5a0", height: 154 },
  { id: "stickers-5", title: "Sticker sweet spot", goal: "Unlock 5 stickers", metric: "stickers", target: 5, color: "#abc3a4", height: 130 },
  { id: "stickers-10", title: "A page of sparkle", goal: "Unlock 10 stickers", metric: "stickers", target: 10, color: "#b6a8c9", height: 142 },
  { id: "stickers-20", title: "Sticker keepsake book", goal: "Unlock all 20 stickers", metric: "stickers", target: 20, color: "#c9a5a0", height: 154 },
  { id: "custom-1", title: "A word of your own", goal: "Add 1 custom word", metric: "custom", target: 1, color: "#d8b69c", height: 130 },
  { id: "custom-5", title: "Your own word garden", goal: "Add 5 custom words", metric: "custom", target: 5, color: "#a8b9d1", height: 142 },
  { id: "custom-10", title: "The little lexicographer", goal: "Add 10 custom words", metric: "custom", target: 10, color: "#abc3a4", height: 154 }
];
const DEFAULT_WORD_BOOKS = [
  { id: "everyday-cozy", name: "Everyday Cozy Words", color: "#cde2f5" },
  { id: "school-exam", name: "School / Exam Prep", color: "#f9d5dd" },
  { id: "literature-stories", name: "Literature & Stories", color: "#cfe0c8" }
];
const STARTER_WORDS = [
  ["abundant", "adj.", "existing in large quantities; plentiful", "/əˈbʌndənt/", "Wildflowers were abundant along the path."],
  ["brisk", "adj.", "quick and energetic; pleasantly cool", "/brɪsk/", "We took a brisk walk before breakfast."],
  ["candid", "adj.", "truthful and straightforward", "/ˈkændɪd/", "She gave a candid answer to the question."],
  ["delicate", "adj.", "easy to damage; fine or subtle", "/ˈdelɪkət/", "The delicate paper lantern glowed softly."],
  ["elusive", "adj.", "difficult to find, catch, or understand", "/ɪˈluːsɪv/", "The answer remained elusive for a while."],
  ["flourish", "v.", "to grow or develop in a healthy way", "/ˈflɜːrɪʃ/", "A little sunlight helps the seedlings flourish."],
  ["glimpse", "n./v.", "a brief look; to see briefly", "/ɡlɪmps/", "I caught a glimpse of the moon through the trees."],
  ["humble", "adj.", "not proud; modest in manner", "/ˈhʌmbəl/", "He stayed humble after his success."],
  ["intricate", "adj.", "having many small, carefully arranged parts", "/ˈɪntrɪkət/", "The artist drew an intricate pattern."],
  ["jubilant", "adj.", "feeling or showing great joy", "/ˈdʒuːbɪlənt/", "The team was jubilant after the final point."],
  ["kindle", "v.", "to start a fire or inspire a feeling", "/ˈkɪndəl/", "The story kindled her curiosity about space."],
  ["linger", "v.", "to stay somewhere longer than expected", "/ˈlɪŋɡər/", "The scent of cinnamon lingered in the kitchen."],
  ["meander", "v.", "to follow a winding route", "/miˈændər/", "We let the little road meander through the hills."],
  ["nurture", "v.", "to care for and encourage growth", "/ˈnɜːrtʃər/", "Good habits nurture a curious mind."],
  ["oppose", "v.", "to disagree with or act against", "/əˈpoʊz/", "Some neighbors oppose the new plan."],
  ["plausible", "adj.", "seeming reasonable or likely to be true", "/ˈplɔːzəbəl/", "That sounds like a plausible explanation."],
  ["quaint", "adj.", "attractively unusual or old-fashioned", "/kweɪnt/", "We found a quaint bookshop by the canal."],
  ["radiant", "adj.", "shining brightly; expressing great happiness", "/ˈreɪdiənt/", "Her radiant smile filled the room."],
  ["serene", "adj.", "calm, peaceful, and untroubled", "/səˈriːn/", "The garden felt serene after the rain."],
  ["thrive", "v.", "to grow, develop, or succeed well", "/θraɪv/", "The herbs thrive on the sunny windowsill."],
  ["unravel", "v.", "to undo something; to solve a mystery", "/ʌnˈrævəl/", "Together they began to unravel the puzzle."],
  ["vivid", "adj.", "producing clear, strong images in the mind", "/ˈvɪvɪd/", "He painted a vivid picture of the coast."],
  ["wander", "v.", "to walk or move without a fixed direction", "/ˈwɑːndər/", "We like to wander through the Saturday market."],
  ["yearn", "v.", "to long strongly for something", "/jɜːrn/", "She yearned for a quiet afternoon by the sea."],
  ["zeal", "n.", "great energy or enthusiasm", "/ziːl/", "He approached every new recipe with zeal."],
  ["bloom", "v.", "to produce flowers; to develop successfully", "/bluːm/", "The cherry trees bloom in early spring."],
  ["cherish", "v.", "to love and protect something deeply", "/ˈtʃerɪʃ/", "I cherish the notes my friend sends me."],
  ["dappled", "adj.", "marked with small patches of light or color", "/ˈdæpəld/", "We rested in the dappled shade of an oak."],
  ["earnest", "adj.", "serious and sincere", "/ˈɜːrnɪst/", "Her earnest effort made a real difference."]
].map(([word, pos, definition, phonetic, example], index) => ({
  id: `starter-${index + 1}`, word, pos, definition, phonetic, example,
  bookIds: [
    index < 10 ? "everyday-cozy" : index < 21 ? "school-exam" : "literature-stories",
    ...([4, 7, 16, 18, 20, 21, 27].includes(index) ? ["literature-stories"] : [])
  ],
  level: 0,
  lastReviewed: null, nextReviewDate: null, learned: false, custom: false
}));

const toDateKey = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const today = () => toDateKey(new Date());
const dateLabel = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" });
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
function posOptions(selected = "n.") {
  return PARTS_OF_SPEECH.map(pos => `<option value="${pos}" ${selected === pos ? "selected" : ""}>${pos}</option>`).join("");
}
function normalizePos(value) {
  const pos = String(value).trim().toLocaleLowerCase().replace(/\.$/, "");
  return ({ n: "n.", noun: "n.", v: "v.", verb: "v.", adj: "adj.", adjective: "adj.", adv: "adv.", adverb: "adv.", phrase: "phrase", phr: "phrase" })[pos] || "";
}
function trinketImage(asset, className) {
  return `<img class="trinket-image ${className}" src="assets/trinkets/${asset}.png" alt="" aria-hidden="true" loading="lazy" decoding="async">`;
}

function learningTrinkets(word, pageReview = false) {
  const wordKey = word ? [...word.word].reduce((sum, character) => sum + character.charCodeAt(0), 0) : 0;
  const button = LEARNING_BUTTON_TRINKETS[wordKey % LEARNING_BUTTON_TRINKETS.length];
  const bottomButton = LEARNING_BUTTON_TRINKETS[(wordKey + 3) % LEARNING_BUTTON_TRINKETS.length];
  const bow = pageReview ? "pink-gingham-bow" : "blue-gingham-bow";
  return `${trinketImage(bow, "learning-bow")}${trinketImage(button, "learning-button")}${trinketImage(bottomButton, "learning-bottom-button")}`;
}

function freshState() {
  return {
    words: STARTER_WORDS.map(word => ({ ...word })),
    stamps: 0, streak: 0, longestStreak: 0, lifetimeReviews: 0, lifetimeQuizzes: 0,
    lastActiveDate: null, learnedIds: [], reviewsToday: 0,
    daily: { date: today(), learned: 0, reviews: 0, quizDone: false, claimed: [] },
    postcards: [], stickers: [], achievements: [], albumTab: "postcards",
    wordBooks: DEFAULT_WORD_BOOKS.map(book => ({ ...book })), currentBookId: DEFAULT_WORD_BOOKS[0].id, wordFilterId: "all",
    bookSchemaVersion: 2,
    mode: "flashcard", page: "desk", flashRevealed: false, quiz: null,
    spellingHint: false, importOpen: false, importRows: [], importBookIds: [], importMessage: "", importError: "", importRawText: ""
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || !Array.isArray(saved.words)) return freshState();
    const base = freshState();
    const state = { ...base, ...saved, daily: { ...base.daily, ...(saved.daily || {}) } };
    if (state.daily.date !== today()) state.daily = { date: today(), learned: 0, reviews: 0, quizDone: false, claimed: [] };
    state.wordBooks = Array.isArray(saved.wordBooks) && saved.wordBooks.length ? saved.wordBooks : base.wordBooks;
    state.achievements = Array.isArray(saved.achievements) ? saved.achievements : Array.isArray(saved.books) ? saved.books : [];
    delete state.books;
    const hasCurrentBookAssignments = Number(saved.bookSchemaVersion) >= 2;
    state.words = state.words.map(word => ({
      ...word,
      level: Number(word.level) || 0,
      bookIds: hasCurrentBookAssignments && Array.isArray(word.bookIds)
        ? [...new Set(word.bookIds.filter(id => state.wordBooks.some(book => book.id === id)))]
        : STARTER_WORDS.find(starter => starter.id === word.id)?.bookIds || [state.wordBooks[0].id]
    }));
    state.bookSchemaVersion = 2;
    state.currentBookId = state.wordBooks.some(book => book.id === saved.currentBookId) ? saved.currentBookId : state.wordBooks[0].id;
    state.learnedIds = [...new Set([...(state.learnedIds || []), ...state.words.filter(word => word.learned).map(word => word.id)])];
    state.longestStreak = Math.max(Number(state.longestStreak) || 0, Number(state.streak) || 0);
    state.lifetimeReviews = Number(state.lifetimeReviews) || 0;
    state.lifetimeQuizzes = Number(state.lifetimeQuizzes) || 0;
    return state;
  } catch (error) {
    console.warn("Could not load saved vocabulary progress.", error);
    return freshState();
  }
}

let state = loadState();
let toastTimer;
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (error) { console.error("Could not save vocabulary progress.", error); toast("Progress could not be saved in this browser."); }
}

function localDatePlus(days) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return toDateKey(date);
}
function dueWords() {
  return state.words.filter(word => word.bookIds.includes(state.currentBookId) && word.learned && word.nextReviewDate && word.nextReviewDate <= today());
}
function newWords() { return state.words.filter(word => word.bookIds.includes(state.currentBookId) && !word.learned); }
function currentBookWords() { return state.words.filter(word => word.bookIds.includes(state.currentBookId)); }
function currentBook() { return state.wordBooks.find(book => book.id === state.currentBookId) || state.wordBooks[0]; }
function getDailyTasks() {
  return [
    { id: "learn", title: "Learn 5 new words", detail: `${Math.min(state.daily.learned, 5)} of 5 tucked away`, done: state.daily.learned >= 5 },
    { id: "review", title: "Review due words", detail: dueWords().length ? `${state.daily.reviews} reviewed today` : "Your review pile is all clear", done: state.daily.reviews > 0 || (dueWords().length === 0 && state.daily.reviews > 0) },
    { id: "quiz", title: "Finish 1 quiz round", detail: state.daily.quizDone ? "Round finished — lovely work" : "A tiny check-in for your memory", done: state.daily.quizDone }
  ];
}

function awardDailyTasks() {
  getDailyTasks().forEach(task => {
    if (task.done && !state.daily.claimed.includes(task.id)) {
      state.daily.claimed.push(task.id);
      state.stamps += 2;
      toast(`Task complete! +2 postage stamps`);
    }
  });
}

function checkMilestones() {
  const metrics = {
    learned: state.learnedIds.length,
    mastered: state.words.filter(word => word.level >= 3).length,
    streak: state.longestStreak,
    reviews: state.lifetimeReviews,
    quizzes: state.lifetimeQuizzes,
    postcards: state.postcards.length,
    stickers: stickerCatalog.filter(ownsSticker).length,
    custom: state.words.filter(word => word.custom).length
  };
  MILESTONES.forEach(milestone => {
    if (metrics[milestone.metric] >= milestone.target && !state.achievements.some(book => book.id === milestone.id)) {
      state.achievements.push({ id: milestone.id, title: milestone.title, date: today(), note: milestone.goal, color: milestone.color, height: milestone.height });
      toast(`Milestone reached: ${milestone.title}!`);
    }
  });
}

function markActivity() {
  if (state.lastActiveDate !== today()) {
    if (state.lastActiveDate === localDatePlus(-1)) state.streak += 1;
    else state.streak = 1;
    state.lastActiveDate = today();
    state.longestStreak = Math.max(state.longestStreak, state.streak);
  }
}

function addStamp(amount, message) {
  state.stamps += amount;
  if (message) toast(message);
}

function recordLearning(word) {
  const wasNew = !word.learned;
  word.learned = true;
  word.level = Math.max(1, word.level);
  word.lastReviewed = today();
  word.nextReviewDate = localDatePlus(INTERVALS[Math.max(0, word.level - 1)]);
  if (wasNew) {
    state.daily.learned += 1;
    if (!state.learnedIds.includes(word.id)) state.learnedIds.push(word.id);
    addStamp(1, "A new word learned — +1 stamp!");
  }
  markActivity();
  checkMilestones();
  awardDailyTasks();
  state.flashRevealed = false;
  state.quiz = null;
  save();
  render();
}

function reviewWord(word, rating) {
  markActivity();
  const wasNew = !word.learned;
  if (rating === "know") word.level = Math.min(INTERVALS.length, Math.max(1, word.level + (word.level ? 1 : 1)));
  else if (rating === "fuzzy") word.level = Math.max(1, word.level - 1);
  else word.level = 0;
  word.learned = true;
  word.lastReviewed = today();
  word.nextReviewDate = localDatePlus(INTERVALS[Math.max(0, word.level - 1)]);
  if (wasNew) {
    state.daily.learned += 1;
    if (!state.learnedIds.includes(word.id)) state.learnedIds.push(word.id);
  } else {
    state.daily.reviews += 1;
    state.lifetimeReviews += 1;
  }
  addStamp(1, rating === "know" ? "Nicely done — +1 stamp!" : "Good practice — +1 stamp!");
  checkMilestones();
  awardDailyTasks();
  save();
  render();
}

function toast(message) {
  let node = document.querySelector(".modal-toast");
  if (!node) {
    node = document.createElement("div");
    node.className = "modal-toast";
    node.setAttribute("role", "status");
    document.body.appendChild(node);
  }
  node.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.remove(), 2400);
}

function speak(word) {
  if (!("speechSynthesis" in window)) { toast("Audio pronunciation is not available in this browser."); return; }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US";
  utterance.rate = 0.88;
  window.speechSynthesis.speak(utterance);
}

function heading(eyebrow, title, subtitle) {
  return `<div class="page-heading"><p class="eyebrow">${escapeHtml(eyebrow)}</p><h1>${escapeHtml(title)}</h1><p class="subtitle">${escapeHtml(subtitle)}</p><span class="heading-spark" aria-hidden="true">✧</span></div>`;
}
function stat(label, value) {
  return `<div class="stat-card"><span class="stat-value">${value}</span><span class="stat-label">${label}</span></div>`;
}

function renderBookSelector() {
  return `<section class="book-picker" aria-label="Choose a word book"><div class="book-picker-heading"><div><p class="eyebrow">YOUR WORD BOOKS</p><h2>Pick a little collection</h2></div><span class="hand-note">currently: ${escapeHtml(currentBook().name)}</span></div><div class="book-picker-list">${state.wordBooks.map(book => {
    const words = state.words.filter(word => word.bookIds.includes(book.id));
    const learned = words.filter(word => word.learned).length;
    const due = words.filter(word => word.learned && word.nextReviewDate && word.nextReviewDate <= today()).length;
    const percent = words.length ? Math.round(learned / words.length * 100) : 0;
    return `<button class="book-picker-item ${book.id === state.currentBookId ? "active" : ""}" data-action="select-book" data-id="${escapeHtml(book.id)}" style="--book-color:${escapeHtml(book.color)}">${book.id === state.currentBookId && book.id !== "everyday-cozy" ? trinketImage("binder-clip", "book-trinket-clip") : ""}<span class="book-picker-title">${escapeHtml(book.name)}</span><span class="book-picker-count">${learned}/${words.length} learned · ${due} due</span><span class="book-progress-track"><span style="width:${percent}%"></span></span></button>`;
  }).join("")}</div></section>`;
}

function renderDesk() {
  const tasks = getDailyTasks();
  const completion = tasks.filter(task => task.done).length;
  const bookWords = currentBookWords();
  const learned = bookWords.filter(word => word.learned).length;
  const learnedPercent = Math.round((learned / Math.max(1, bookWords.length)) * 100);
  return `${heading("A LITTLE NOTE FOR TODAY", "A fresh page, just for you.", "Small steps make lovely things. What shall we learn today?")}
    ${renderBookSelector()}
    <div class="desk-grid">
      <section>
        <div class="paper-card welcome-card"><span class="tape" aria-hidden="true"></span>${trinketImage("pink-gingham-bow", "desk-welcome-bow")}
          <p class="eyebrow">YOUR COZY CORNER</p>
          <h2>Words grow a little <em>every day.</em></h2>
          <p>A few minutes with your words is plenty. Your next little adventure is waiting.</p>
          <div class="button-row"><button class="button" data-action="navigate" data-page="learn">✎ &nbsp; Learn a new word</button><button class="soft-button" data-action="navigate" data-page="review">↻ &nbsp; Review due words</button></div>
        </div>
        <div class="stats-grid">${stat("NEW IN THIS BOOK", newWords().length)}${stat("DUE IN THIS BOOK", dueWords().length)}${stat("WORDS IN THIS BOOK", bookWords.length)}</div>
        <div class="streak-stamp">${trinketImage("mint-clover-button", "streak-trinket")}<strong>daily streak</strong><b>${state.streak} ${state.streak === 1 ? "day" : "days"}</b></div>
      </section>
      <section class="paper-card task-card">${trinketImage("blue-star-button", "task-trinket-button")}${trinketImage("pink-flower-button", "task-bottom-button")}<div class="section-title"><h2>Today's little list</h2><span class="hand-note">${completion}/3 done!</span></div>
        <div class="task-list">${tasks.map(task => `<div class="task-item"><button class="task-check ${task.done ? "done" : ""}" aria-label="${task.done ? "Completed" : "Not completed"}: ${escapeHtml(task.title)}">${task.done ? "✓" : ""}</button><div class="task-copy">${escapeHtml(task.title)}<small>${escapeHtml(task.detail)}</small></div><span class="task-reward">+2 ✉</span></div>`).join("")}</div>
        <p class="hand-note" style="margin:18px 0 0;text-align:right">a little is a lot ♡</p>
      </section>
    </div>
    <div class="desk-bottom"><div class="paper-card quote-card"><span class="quote-mark">“</span><blockquote>One word at a time is still moving forward.<cite>A note to keep close</cite></blockquote></div>
      <div class="paper-card mini-progress">${trinketImage("blue-pushpin", "desk-progress-pin")}<h3>${escapeHtml(currentBook().name)}</h3><div class="progress-copy"><span>${learned} of ${bookWords.length} learned</span><span>${learnedPercent}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${learnedPercent}%"></div></div></div>
    </div>`;
}

function activeQueue() {
  if (state.page === "review") return dueWords();
  return newWords();
}
function renderLearning() {
  const pageReview = state.page === "review";
  const queue = activeQueue();
  const mode = state.mode || "flashcard";
  const answeredQuiz = mode === "quiz" && state.quiz?.answered;
  if (!queue.length && !answeredQuiz) {
    const message = pageReview ? "All caught up, lovely!" : "Your word box is empty.";
    const detail = pageReview ? "There are no words due just now. Come back when your little review pile is ready." : "Add a few words to your collection and your next lesson will be waiting.";
    return `${heading(pageReview ? "A GENTLE REVIEW" : "YOUR NEXT LITTLE LESSON", pageReview ? "A little look back." : "Let's learn something new.", pageReview ? "A little repetition helps words find their way home." : "Meet one new word, and take it at your own pace.")}
      <div class="learning-wrap ${pageReview ? "review-wrap" : "learn-wrap"}"><div class="paper-card empty-state">${learningTrinkets(null, pageReview)}<div class="empty-illustration">✿ ✧</div><h2>${message}</h2><p>${detail}</p><button class="button" data-action="navigate" data-page="${pageReview ? "desk" : "words"}">${pageReview ? "Back to your desk" : "Add a word"}</button></div></div>`;
  }
  const word = answeredQuiz ? state.words.find(item => item.id === state.quiz.wordId) : queue[0];
  const position = answeredQuiz ? "QUIZ ANSWER · NICE WORK" : `${pageReview ? "REVIEW" : "NEW WORD"} · ${queue.length} ${queue.length === 1 ? "WORD" : "WORDS"} IN THIS PILE`;
  let body = "";
  if (mode === "flashcard") {
    body = `<div class="paper-card learning-card"><span class="tape" aria-hidden="true"></span>${learningTrinkets(word, pageReview)}<div class="word-topline"><span>${position}</span><span>${word.pos}</span></div><h2 class="word-main">${escapeHtml(word.word)}</h2><p class="word-phonetic">${escapeHtml(word.phonetic)}</p>
      ${state.flashRevealed ? `<p class="card-definition">${escapeHtml(word.definition)}</p><p class="card-example">“${escapeHtml(word.example)}”</p><button class="audio-button" data-action="speak" data-word="${escapeHtml(word.word)}">♫ Hear it</button><div class="flash-actions"><button class="button green" data-action="rate" data-rating="know" data-id="${word.id}">Know it ✓</button><button class="button" data-action="rate" data-rating="fuzzy" data-id="${word.id}">A little fuzzy</button><button class="button pink" data-action="rate" data-rating="forgot" data-id="${word.id}">Forgot it</button></div>` : `<div class="center-actions"><button class="button" data-action="flip">Turn the card over ↻</button><p class="flip-hint" style="margin-top:14px">Take a guess before you peek!</p></div>`}</div>`;
  } else if (mode === "quiz") {
    if (!state.quiz || state.quiz.wordId !== word.id) state.quiz = makeQuiz(word);
    const quiz = state.quiz;
    body = `<div class="paper-card learning-card"><span class="tape" aria-hidden="true"></span>${learningTrinkets(word, pageReview)}<div class="word-topline"><span>${position}</span><span>QUICK QUIZ</span></div><div class="quiz-question"><p>What does this word mean?</p><h2>${escapeHtml(word.word)}</h2><p>${escapeHtml(word.phonetic)}</p><button class="audio-button" data-action="speak" data-word="${escapeHtml(word.word)}">♫ Listen</button></div><div class="answer-grid">${quiz.choices.map((choice, i) => `<button class="answer-choice ${quiz.answered && i === quiz.correctChoice ? "correct" : ""} ${quiz.answered && i === quiz.selectedChoice && i !== quiz.correctChoice ? "wrong" : ""}" data-action="answer" data-index="${i}" data-id="${word.id}" ${quiz.answered ? "disabled" : ""}>${escapeHtml(choice)}</button>`).join("")}</div><p class="feedback">${quiz.feedback ? escapeHtml(quiz.feedback) : ""}</p>${quiz.answered ? `<div class="center-actions"><button class="button" data-action="quiz-next">${queue.length ? "Next word →" : "Finish quiz round ✓"}</button></div>` : ""}</div>`;
  } else {
    body = `<div class="paper-card learning-card spelling-card"><span class="tape" aria-hidden="true"></span>${learningTrinkets(word, pageReview)}<div class="word-topline"><span>${position}</span><span>SPELL IT FROM MEMORY</span></div><p class="eyebrow" style="margin-top:26px">WHAT'S THE WORD?</p><h2>Can you remember it?</h2><p class="spelling-definition">${escapeHtml(word.definition)}</p><p class="hint-text">${state.spellingHint ? `Hint: ${word.word[0]}${" · ".repeat(Math.max(0, word.word.length - 1))} (${word.word.length} letters)` : `${word.word.length} letters · try without a hint first`}</p><form id="spelling-form"><input class="spelling-input" name="answer" autocomplete="off" autocapitalize="none" aria-label="Type the vocabulary word" /><div class="flash-actions"><button class="soft-button" type="button" data-action="hint">Show letter hint</button><button class="button" type="submit">Check my spelling ✓</button></div></form><p class="feedback">${state.quiz?.feedback ? escapeHtml(state.quiz.feedback) : ""}</p></div>`;
  }
  return `${heading(pageReview ? "A GENTLE REVIEW" : "YOUR NEXT LITTLE LESSON", pageReview ? "A little look back." : "Let's learn something new.", `${pageReview ? "A little repetition helps words find their way home." : "Meet one new word, and take it at your own pace."} Book: ${currentBook().name}.`)}
    ${renderBookSelector()}<div class="learning-wrap ${pageReview ? "review-wrap" : "learn-wrap"}"><div class="mode-bar"><button class="mode-pill ${mode === "flashcard" ? "active" : ""}" data-action="mode" data-mode="flashcard">✉ Flashcards</button><button class="mode-pill ${mode === "quiz" ? "active" : ""}" data-action="mode" data-mode="quiz">✿ Multiple choice</button><button class="mode-pill ${mode === "spelling" ? "active" : ""}" data-action="mode" data-mode="spelling">✎ Spelling</button></div>${body}<p class="hand-note" style="text-align:center;margin-top:22px">you've got this ♡</p></div>`;
}

function makeQuiz(correctWord) {
  const others = currentBookWords().filter(word => word.id !== correctWord.id);
  const choices = [correctWord.definition];
  while (choices.length < 4 && others.length) {
    const randomIndex = Math.floor(Math.random() * others.length);
    const definition = others.splice(randomIndex, 1)[0].definition;
    if (!choices.includes(definition)) choices.push(definition);
  }
  const gentleDistractors = [
    "a small place where people gather",
    "to move gently from one place to another",
    "a bright color seen in the evening sky",
    "a tool used to make a simple picture"
  ];
  while (choices.length < 4) {
    const distractor = gentleDistractors.shift();
    if (!choices.includes(distractor)) choices.push(distractor);
  }
  return { wordId: correctWord.id, choices: choices.sort(() => Math.random() - 0.5), answered: false, feedback: "", correctChoice: null };
}

const postcardCatalog = [
  { id: "matcha", title: "Morning Matcha", caption: "A quiet sip in the garden", icon: "☕", cost: 5 },
  { id: "meadow", title: "Starry Meadow", caption: "A wish beneath the stars", icon: "✦", cost: 5 },
  { id: "bicycle", title: "Bicycle Ride", caption: "The long way home", icon: "🚲", cost: 7 },
  { id: "bakery", title: "Bakery Afternoon", caption: "Something sweet for later", icon: "🥐", cost: 7 },
  { id: "rainy", title: "Rainy Window", caption: "Tea, a book, and soft rain", icon: "☂", cost: 9 },
  { id: "wildflower", title: "Wildflower Note", caption: "Picked just for you", icon: "✿", cost: 9 },
  { id: "seaside", title: "Seaside Postbox", caption: "Salt air and a blue horizon", icon: "🐚", cost: 10 },
  { id: "moonmail", title: "Moonlight Mail", caption: "A little note from the night", icon: "☾", cost: 10 },
  { id: "orchard", title: "Apple Orchard", caption: "The sweetest day of fall", icon: "🍎", cost: 11 },
  { id: "teagarden", title: "Tea Garden", caption: "A slow afternoon in bloom", icon: "🫖", cost: 11 },
  { id: "cottage", title: "Little Cottage", caption: "A warm light in the window", icon: "🏡", cost: 12 },
  { id: "cloudwalk", title: "Cloud Walk", caption: "Somewhere soft and sky-blue", icon: "☁", cost: 12 },
  { id: "lemonade", title: "Lemonade Stand", caption: "A sunny glass on the porch", icon: "🍋", cost: 12 },
  { id: "bookshop", title: "Corner Bookshop", caption: "One more chapter, please", icon: "📚", cost: 12 },
  { id: "greenhouse", title: "Glass Greenhouse", caption: "Little leaves after the rain", icon: "🪴", cost: 12 },
  { id: "poppyfield", title: "Poppy Field", caption: "Red petals dancing in the breeze", icon: "🌺", cost: 12 },
  { id: "seashell", title: "Shell Collector", caption: "A pocket full of seaside finds", icon: "🐚", cost: 13 },
  { id: "lantern", title: "Paper Lanterns", caption: "Warm lights for a summer night", icon: "🏮", cost: 13 },
  { id: "postbox", title: "The Red Postbox", caption: "A letter is on its way", icon: "📮", cost: 13 },
  { id: "catnap", title: "Afternoon Catnap", caption: "A quiet corner in the sun", icon: "🐈", cost: 13 },
  { id: "pond", title: "Lily Pond", caption: "Still water and tiny ripples", icon: "🪷", cost: 13 },
  { id: "rainboots", title: "Puddle Stroll", caption: "Rain boots make it better", icon: "🌧️", cost: 13 },
  { id: "mushroom", title: "Mushroom Lane", caption: "A tiny path through the woods", icon: "🍄", cost: 14 },
  { id: "pears", title: "Pear Harvest", caption: "Golden fruit from the orchard", icon: "🍐", cost: 14 },
  { id: "sundaybrunch", title: "Sunday Brunch", caption: "Fresh toast and slow mornings", icon: "🍞", cost: 14 },
  { id: "bluehour", title: "Blue Hour", caption: "The sky turns soft before dark", icon: "🌌", cost: 14 },
  { id: "flowercart", title: "Flower Cart", caption: "Choose a bunch to take home", icon: "💐", cost: 14 },
  { id: "mountain", title: "Quiet Mountain", caption: "A little trail above the clouds", icon: "⛰️", cost: 14 },
  { id: "cinnamon", title: "Cinnamon Kitchen", caption: "Something warm in the oven", icon: "🥧", cost: 14 },
  { id: "seaglass", title: "Sea Glass", caption: "Smooth treasures by the shore", icon: "🩵", cost: 15 },
  { id: "fireflies", title: "Firefly Evening", caption: "Small lights in the tall grass", icon: "✨", cost: 15 },
  { id: "booknook", title: "Window Book Nook", caption: "A chapter while the kettle sings", icon: "📖", cost: 15 },
  { id: "sunhat", title: "Straw Hat Day", caption: "A little shade for a long walk", icon: "👒", cost: 15 },
  { id: "violet", title: "Violet Garden", caption: "A handful of purple petals", icon: "🪻", cost: 15 },
  { id: "harvestmoon", title: "Harvest Moon", caption: "A bright moon over sleepy fields", icon: "🌕", cost: 15 },
  { id: "picnic", title: "Meadow Picnic", caption: "A blanket beneath the trees", icon: "🧺", cost: 15 },
  { id: "snowglobe", title: "First Snow", caption: "The whole town goes quiet", icon: "❄️", cost: 16 },
  { id: "citrusgrove", title: "Citrus Grove", caption: "Sunshine tucked into every branch", icon: "🍊", cost: 16 },
  { id: "nighttrain", title: "Night Train", caption: "Window seats and faraway lights", icon: "🚂", cost: 16 },
  { id: "swanlake", title: "Swan Lake", caption: "A feather drifting on the water", icon: "🦢", cost: 16 },
  { id: "kites", title: "Kite on the Hill", caption: "A bright tail against the sky", icon: "🪁", cost: 16 },
  { id: "patisserie", title: "Little Patisserie", caption: "A treat wrapped up to go", icon: "🧁", cost: 16 },
  { id: "bluebell", title: "Bluebell Woods", caption: "A blue carpet under the trees", icon: "🔔", cost: 17 },
  { id: "seasunset", title: "Peachy Sunset", caption: "The last light over the water", icon: "🌅", cost: 17 },
  { id: "greenbike", title: "Bicycle Basket", caption: "A baguette and a bunch of blooms", icon: "🚲", cost: 17 },
  { id: "bonsai", title: "Window Bonsai", caption: "A little green world of its own", icon: "盆", cost: 17 },
  { id: "starjar", title: "Jar of Stars", caption: "A pocket-sized night sky", icon: "🌟", cost: 18 },
  { id: "lavender", title: "Lavender Field", caption: "Purple rows beneath the sun", icon: "💜", cost: 18 },
  { id: "postcardparade", title: "Postcard Parade", caption: "A stack of notes from everywhere", icon: "💌", cost: 20 },
  { id: "sewingroom", title: "Sunday Sewing Room", caption: "A tiny mending kit and afternoon light", icon: "🧵", cost: 20 }
];
const stickerCatalog = [
  { id: "sticker-star", title: "Golden star", icon: "✦", cost: 2 },
  { id: "sticker-bow", title: "Blush bow", icon: "🎀", cost: 2 },
  { id: "sticker-berry", title: "Strawberry", icon: "🍓", cost: 2 },
  { id: "sticker-clover", title: "Lucky clover", icon: "☘", cost: 2 },
  { id: "sticker-teacup", title: "Tiny teacup", icon: "☕", cost: 2 },
  { id: "sticker-flower", title: "Daisy", icon: "✿", cost: 2 },
  { id: "sticker-heart", title: "Paper heart", icon: "♡", cost: 2 },
  { id: "sticker-moon", title: "Little moon", icon: "☾", cost: 2 },
  { id: "sticker-peach", title: "Peach", icon: "🍑", cost: 3 },
  { id: "sticker-butterfly", title: "Butterfly", icon: "🦋", cost: 3 },
  { id: "sticker-envelope", title: "Love letter", icon: "💌", cost: 3 },
  { id: "sticker-leaf", title: "Sage leaf", icon: "❧", cost: 3 },
  { id: "sticker-cloud", title: "Sleepy cloud", icon: "☁", cost: 3 },
  { id: "sticker-cherry", title: "Pair of cherries", icon: "🍒", cost: 3 },
  { id: "sticker-mushroom", title: "Tiny mushroom", icon: "🍄", cost: 3 },
  { id: "sticker-sun", title: "Pocket sunshine", icon: "☀", cost: 3 },
  { id: "sticker-seashell", title: "Seashell", icon: "🐚", cost: 3 },
  { id: "sticker-cake", title: "Birthday slice", icon: "🍰", cost: 3 },
  { id: "sticker-umbrella", title: "Rainy-day umbrella", icon: "☂", cost: 3 },
  { id: "sticker-bird", title: "Little bluebird", icon: "🐦", cost: 3 }
];

function ownsSticker(sticker) {
  return state.stickers.some(item => item === sticker.id || item === sticker.icon || item?.id === sticker.id);
}

function postcardIllustration(index) {
  const drawings = [
    `<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M29 31h37v20a8 8 0 0 1-8 8H37a8 8 0 0 1-8-8z" fill="#fff9ed" stroke="#4a403a" stroke-width="3" stroke-linejoin="round"/><path d="M66 36h8a8 8 0 0 1 0 16h-8M25 63h49M39 25c-5-6 4-7 0-13M52 25c-5-6 4-7 0-13" fill="none" stroke="#4a403a" stroke-width="3" stroke-linecap="round"/></svg>`,
    `<svg viewBox="0 0 100 80" aria-hidden="true"><circle cx="25" cy="55" r="15" fill="none" stroke="#4a403a" stroke-width="3"/><circle cx="73" cy="55" r="15" fill="none" stroke="#4a403a" stroke-width="3"/><path d="m25 55 17-24 14 24H25l13-17h17m0 0h13l5 17M38 31h-9m29 24 12-24m-5 0h11" fill="none" stroke="#4a403a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="42" cy="31" r="3" fill="#f2c6ce"/></svg>`,
    `<svg viewBox="0 0 100 80" aria-hidden="true"><path d="m50 9 9 22 24 2-18 15 6 23-21-13-21 13 6-23-18-15 24-2z" fill="#f9e6a2" stroke="#4a403a" stroke-width="3" stroke-linejoin="round"/></svg>`,
    `<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M43 43h22v23H43z" fill="#fff5e2" stroke="#4a403a" stroke-width="3"/><path d="M24 43c0-17 12-28 30-28s30 11 30 28c-17 7-43 7-60 0z" fill="#f2c6ce" stroke="#4a403a" stroke-width="3" stroke-linejoin="round"/><path d="M36 43v2m14-2v3m14-3v2" stroke="#4a403a" stroke-width="3" stroke-linecap="round"/></svg>`,
    `<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M66 13a29 29 0 1 0 21 48A31 31 0 0 1 66 13z" fill="#f9e6a2" stroke="#4a403a" stroke-width="3" stroke-linejoin="round"/><circle cx="77" cy="21" r="3" fill="#d4b59e"/><circle cx="83" cy="34" r="2" fill="#d4b59e"/></svg>`,
    `<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M48 39C22 6 9 29 39 43 10 52 28 75 49 48 70 75 89 52 60 43 90 29 77 6 51 39" fill="#f2c6ce" stroke="#4a403a" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="43" r="6" fill="#f9e6a2" stroke="#4a403a" stroke-width="3"/><path d="M49 49v17m5-17v17" stroke="#4a403a" stroke-width="3" stroke-linecap="round"/></svg>`,
    `<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M50 47v25m0-13c-10-8-16-2-16 4 8 4 13 2 16-4m0-8c10-8 16-2 16 4-8 4-13 2-16-4" fill="none" stroke="#4a403a" stroke-width="3" stroke-linecap="round"/><g fill="#f2c6ce" stroke="#4a403a" stroke-width="2"><ellipse cx="50" cy="24" rx="7" ry="13"/><ellipse cx="50" cy="24" rx="7" ry="13" transform="rotate(60 50 36)"/><ellipse cx="50" cy="24" rx="7" ry="13" transform="rotate(120 50 36)"/></g><circle cx="50" cy="36" r="6" fill="#f9e6a2" stroke="#4a403a" stroke-width="2"/></svg>`
  ];
  return drawings[index % drawings.length];
}

function milestoneBookIllustration(color, height) {
  return `<svg viewBox="0 0 100 120" aria-hidden="true" style="height:${Math.round(height * 0.72)}px">
    <ellipse cx="54" cy="107" rx="29" ry="5" fill="#6b574322"/>
    <path d="M29 18a8 8 0 0 1 8-8h39v86H37a8 8 0 0 1-8-8z" fill="${escapeHtml(color)}" stroke="#4a403a" stroke-width="2" stroke-linejoin="round"/>
    <path d="M37 10v86" fill="none" stroke="#4a403a" stroke-width="2"/>
    <path d="M43 23h25v43H43z" fill="#fffaf0" fill-opacity=".52" stroke="#4a403a" stroke-width="1.5"/>
    <path d="m55 32 2.2 5 5.3.5-4 3.5 1.2 5-4.7-2.7-4.7 2.7 1.2-5-4-3.5 5.3-.5z" fill="#f4d98c" stroke="#4a403a" stroke-width="1"/>
    <path d="M47 54h17M47 60h17" fill="none" stroke="#8c7868" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M65 96v14l-7-4-7 4V96" fill="#d99ca5" stroke="#4a403a" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`;
}

function renderCollection() {
  const tab = state.albumTab || "postcards";
  let content;
  if (tab === "postcards") {
    content = `<div class="album-toolbar"><p>Every little place you visit, saved on paper.</p><span class="hand-note">${state.postcards.length} collected</span></div><div class="album-grid">${postcardCatalog.map((card, index) => {
      const owned = state.postcards.some(item => item.id === card.id);
      const acquired = state.postcards.find(item => item.id === card.id);
      const trinket = index % 3 === 0
        ? trinketImage(...POSTCARD_TRINKETS[Math.floor(index / 3) % POSTCARD_TRINKETS.length])
        : "";
      return `<article class="postcard ${owned ? "" : "unowned"}">${trinket}<div class="postcard-art">${postcardIllustration(index)}${owned ? "" : `<span class="sealed-cover" aria-label="Illustration shown as a silhouette until collected"><span>✉</span><small>POSTMARK</small></span>`}</div><h3 class="postcard-title">${escapeHtml(card.title)}</h3><p class="postcard-caption">${escapeHtml(card.caption)}</p>${owned ? `<span class="postcard-date">COLLECTED ${escapeHtml(acquired.date)}</span>` : `<span class="cost">${card.cost} ✉ stamps</span><button class="soft-button" style="margin-top:7px" data-action="buy-postcard" data-id="${card.id}" ${state.stamps < card.cost ? "disabled" : ""}>Collect postcard</button>`}</article>`;
    }).join("")}</div><div class="sticker-collection"><div class="section-title"><div><h2>Sticker collection</h2><p class="sticker-intro">Collectible designs for decorating your scrapbook. Each one is hidden until you unlock it.</p></div><span class="hand-note">${stickerCatalog.filter(ownsSticker).length}/${stickerCatalog.length} unlocked</span></div><div class="sticker-catalog">${stickerCatalog.map(sticker => {
      const owned = ownsSticker(sticker);
      return `<article class="sticker-card ${owned ? "owned" : "locked"}"><div class="sticker-art">${escapeHtml(sticker.icon)}${owned ? "" : `<span class="sealed-cover" aria-label="Design hidden until unlocked"><span>✦</span><small>LOCKED</small></span>`}</div><h3>${escapeHtml(sticker.title)}</h3>${owned ? `<span class="postcard-date">IN YOUR COLLECTION</span>` : `<span class="cost">${sticker.cost} ✉ stamps</span><button class="soft-button" style="margin-top:7px" data-action="buy-sticker" data-id="${sticker.id}" ${state.stamps < sticker.cost ? "disabled" : ""}>Unlock design</button>`}</article>`;
    }).join("")}</div>`;
  } else {
      const unlockedCount = MILESTONES.filter(milestone => state.achievements.some(book => book.id === milestone.id)).length;
      content = `<div class="album-toolbar"><p>Every book has a little goal. Reach it to add the book to your collection.</p><span class="hand-note">${unlockedCount}/${MILESTONES.length} unlocked</span></div><div class="shelf"><div class="milestone-grid">${MILESTONES.map((milestone, index) => {
        const unlocked = state.achievements.find(book => book.id === milestone.id);
        const hardwareSlot = Math.floor(index / 3) % 4;
        const hardware = index % 3 === 0 && hardwareSlot !== 0
          ? trinketImage(...SHELF_TRINKETS[hardwareSlot - 1])
          : "";
        return `<article class="postcard milestone-card ${unlocked ? "milestone-unlocked" : "unowned"}" data-milestone-id="${escapeHtml(milestone.id)}">${hardware}<div class="postcard-art milestone-art" style="--milestone-color:${escapeHtml(milestone.color)}" role="img" aria-label="${unlocked ? "Unlocked" : "Locked"} book illustration for ${escapeHtml(milestone.title)}">${milestoneBookIllustration(milestone.color, milestone.height)}${unlocked ? "" : `<span class="sealed-cover"><span>▤</span><small>LOCKED</small></span>`}</div><h3 class="postcard-title milestone-title">${escapeHtml(milestone.title)}</h3><p class="postcard-caption milestone-requirement">${escapeHtml(milestone.goal)}</p>${unlocked ? `<span class="postcard-date milestone-earned">UNLOCKED ${escapeHtml(unlocked.date)}</span>` : `<span class="postcard-date milestone-locked">MILESTONE NOT REACHED</span>`}</article>`;
      }).join("")}</div></div>`;
  }
  return `${heading("THE LITTLE THINGS YOU'VE GATHERED", "A pocketful of memories.", "Postcards from your learning journey, and books for the milestones along the way.")}
    <div class="collection-tabs"><button class="collection-tab ${tab === "postcards" ? "active" : ""}" data-action="collection-tab" data-tab="postcards">✉ Postcard album</button><button class="collection-tab ${tab === "shelf" ? "active" : ""}" data-action="collection-tab" data-tab="shelf">▤ Paper bookshelf</button></div>${content}`;
}

function renderBookCheckboxes(selectedIds, name, className = "book-check-list") {
  return `<div class="${className}">${state.wordBooks.map(book => `<label class="book-check"><input type="checkbox" name="${name}" value="${escapeHtml(book.id)}" ${selectedIds.includes(book.id) ? "checked" : ""} /><span class="book-swatch" style="background:${escapeHtml(book.color)}"></span>${escapeHtml(book.name)}</label>`).join("")}</div>`;
}

function renderBookLibrary() {
  return `<section class="book-library paper-card"><div class="section-title"><div><h2>Your Word Books</h2><p class="sticker-intro">Keep study sets separate, or put a shared word in more than one book.</p></div><span class="hand-note">${state.wordBooks.length} books</span></div><div class="book-library-grid">${state.wordBooks.map(book => {
    const words = state.words.filter(word => word.bookIds.includes(book.id));
    const learned = words.filter(word => word.learned).length;
    const percent = words.length ? Math.round(learned / words.length * 100) : 0;
    return `<article class="book-library-card ${book.id === state.currentBookId ? "selected" : ""}" style="--book-color:${escapeHtml(book.color)}"><button class="book-library-select" data-action="select-book" data-id="${escapeHtml(book.id)}"><span class="book-library-name">${escapeHtml(book.name)}</span><span>${learned}/${words.length} learned · ${words.filter(word => word.learned && word.nextReviewDate && word.nextReviewDate <= today()).length} due</span><span class="book-progress-track"><span style="width:${percent}%"></span></span></button><div class="book-library-actions"><button class="text-button" data-action="rename-book" data-id="${escapeHtml(book.id)}">Rename</button><button class="text-button danger" data-action="delete-book" data-id="${escapeHtml(book.id)}" ${state.wordBooks.length === 1 ? "disabled" : ""}>Delete</button></div></article>`;
  }).join("")}</div><form id="create-book-form" class="create-book-form"><h3>Create a Word Book</h3><label>Book name<input name="name" required maxlength="48" placeholder="e.g. Travel Phrases" /></label><label>Cover color<input name="color" type="color" value="#e7c8b6" aria-label="Book cover color" /></label><button class="button" type="submit">＋ Create book</button></form></section>`;
}

function renderImportPanel() {
  if (!state.importOpen) return "";
  const preview = state.importRows.length ? `<div class="import-preview">
    <div class="section-title"><div><h3>Check your word list</h3><p class="sticker-intro">${state.importRows.length} rows found. Edit the fields or remove rows before adding.</p></div><span class="hand-note">${state.importRows.length} rows</span></div>
    <div class="import-table-wrap"><table class="word-table import-table"><thead><tr><th>Word</th><th>Part of speech</th><th>Definition</th><th>Example</th><th>Remove</th></tr></thead><tbody>${state.importRows.map((row, index) => `<tr><td><input data-import-word="${index}" value="${escapeHtml(row.word)}" aria-label="Imported word ${index + 1}" /></td><td><select data-import-pos="${index}" aria-label="Part of speech for ${escapeHtml(row.word)}">${posOptions(normalizePos(row.pos) || "n.")}</select></td><td><input data-import-definition="${index}" value="${escapeHtml(row.definition)}" aria-label="Definition for ${escapeHtml(row.word)}" /></td><td><input data-import-example="${index}" value="${escapeHtml(row.example || "")}" aria-label="Example for ${escapeHtml(row.word)}" /></td><td><button class="text-button danger" data-action="remove-import-row" data-index="${index}">Remove</button></td></tr>`).join("")}</tbody></table></div>
    <h4>Add these words to</h4>${renderBookCheckboxes(state.importBookIds || [state.currentBookId], "import-bookIds", "import-book-list")}<button class="button green" data-action="save-import">Add ${state.importRows.length} words to selected books</button></div>` : "";
  return `<section class="paper-card import-panel"><div class="section-title"><div><h2>Bring in a word list</h2><p class="sticker-intro">PDFs are read in your browser; nothing is uploaded.</p></div><button class="text-button" data-action="close-import">Close</button></div><label class="file-drop">Choose a PDF study sheet<input id="pdf-file" type="file" accept="application/pdf,.pdf" /></label><p class="import-note">Works best with selectable text and lists like “abundant — plentiful”. Scanned image PDFs need OCR; paste their text below instead.</p><p class="import-message">${escapeHtml(state.importMessage)}</p><p class="import-error" role="alert">${escapeHtml(state.importError)}</p><label class="paste-label">Or paste a word list<textarea id="paste-word-list" rows="5" placeholder="abundant | adj. | plentiful | Wildflowers were abundant along the path.&#10;brisk - quick and energetic">${escapeHtml(state.importRawText)}</textarea></label><p class="import-note">Use one entry per line: word, part of speech, definition, example. Separate columns with tabs or “|”. Simple “word - meaning” lines still work.</p><button class="soft-button" data-action="parse-paste">Preview pasted words</button>${preview}</section>`;
}

function renderWords() {
  const filter = state.wordFilterId || "all";
  const visibleWords = filter === "all" ? state.words : state.words.filter(word => word.bookIds.includes(filter));
  const rows = visibleWords.map(word => {
    const due = word.learned && word.nextReviewDate ? new Date(`${word.nextReviewDate}T12:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "New";
    const tags = word.bookIds.map(id => state.wordBooks.find(book => book.id === id)).filter(Boolean).map(book => `<span class="word-book-tag" style="--book-color:${escapeHtml(book.color)}">${escapeHtml(book.name)}</span>`).join("");
    return `<tr data-word-row data-search="${escapeHtml(`${word.word} ${word.definition} ${word.pos}`.toLowerCase())}"><td>${escapeHtml(word.word)}<span class="pos">${escapeHtml(word.pos)}</span><div class="word-book-tags">${tags || `<span class="word-book-tag unassigned">No book</span>`}</div><details class="word-book-editor"><summary>Manage books</summary>${renderBookCheckboxes(word.bookIds, "word-bookIds", "inline-book-list").replaceAll('name="word-bookIds"', `name="word-bookIds" data-word-book="${escapeHtml(word.id)}"`)}</details></td><td>${escapeHtml(word.definition)}</td><td>${escapeHtml(word.example)}</td><td><span class="level-dots">${"●".repeat(Math.min(word.level, 6))}${"○".repeat(6 - Math.min(word.level, 6))}</span></td><td>${escapeHtml(due)}</td><td><button class="table-audio" data-action="speak" data-word="${escapeHtml(word.word)}" aria-label="Hear ${escapeHtml(word.word)}">♫</button></td><td><button class="text-button danger" data-action="delete-word" data-id="${escapeHtml(word.id)}" aria-label="Delete ${escapeHtml(word.word)}">Delete</button></td></tr>`;
  }).join("");
  const selectedBookIds = state.wordBooks.some(book => book.id === state.currentBookId) ? [state.currentBookId] : [];
  return `${heading("YOUR WORD BOOKS", "A collection in progress.", `${state.words.length} unique words. A word can live in several books while keeping one shared review schedule.`)}
    ${renderBookSelector()}${renderBookLibrary()}
    <div class="word-tools"><input class="search-input" id="word-search" type="search" placeholder="Find a word or meaning…" aria-label="Search words" /><label class="filter-label">Show<select id="word-book-filter"><option value="all" ${filter === "all" ? "selected" : ""}>All books</option>${state.wordBooks.map(book => `<option value="${escapeHtml(book.id)}" ${filter === book.id ? "selected" : ""}>${escapeHtml(book.name)}</option>`).join("")}</select></label><span class="hand-note">${visibleWords.length} words shown</span><button class="button blue" data-action="open-import">Import from PDF</button></div>
    ${renderImportPanel()}
    <div class="word-list-wrap"><table class="word-table"><thead><tr><th>Word &amp; books</th><th>Meaning</th><th>Example</th><th>Level</th><th>Next look</th><th>Audio</th><th>Action</th></tr></thead><tbody>${rows || `<tr><td colspan="7">No words in this view yet. Add a word or import a list.</td></tr>`}</tbody></table></div>
    <form class="paper-card word-form" id="add-word-form"><h2>Pin a new word to your collection</h2><input name="word" type="text" required maxlength="40" placeholder="English word" aria-label="English word" /><select name="pos" aria-label="Part of speech">${posOptions()}</select><input class="form-wide" name="definition" type="text" required maxlength="180" placeholder="What does it mean?" aria-label="Definition" /><input class="form-wide" name="example" type="text" required maxlength="180" placeholder="A short example sentence" aria-label="Example sentence" /><input name="phonetic" type="text" maxlength="40" placeholder="Pronunciation (optional)" aria-label="Pronunciation" /><fieldset class="form-wide book-fieldset"><legend>Add this word to one or more books</legend>${renderBookCheckboxes(selectedBookIds, "bookIds", "word-form-book-list")}</fieldset><button class="button" type="submit">＋ Add to word box</button><p class="form-help">New words start in the selected book or books. One shared word means one shared review schedule.</p></form>`;
}

function parseVocabularyText(text) {
  const parsed = [];
  const seen = new Set();
  text.split(/\r?\n/).forEach(line => {
    const cleaned = line.trim().replace(/^\s*(?:\d+[.)]|[-*•])\s*/, "");
    if (!cleaned) return;
    const cleanCell = value => value.trim().replace(/^["'“”]+|["'“”]+$/g, "");
    let word = "";
    let pos = "n.";
    let definition = "";
    let example = "";
    const delimiter = cleaned.includes("\t") ? "\t" : cleaned.includes("|") ? "|" : "";
    if (delimiter) {
      const columns = cleaned.split(delimiter).map(cleanCell);
      word = columns[0] || "";
      const columnPos = normalizePos(columns[1] || "");
      const trailingPos = normalizePos(columns[3] || "");
      if (columnPos) {
        pos = columnPos;
        definition = columns[2] || "";
        example = columns.slice(3).join(" ").trim();
      } else if (columns.length >= 4 && trailingPos) {
        definition = columns[1] || "";
        example = columns[2] || "";
        pos = trailingPos;
      } else {
        definition = columns[1] || "";
        example = columns.slice(2).join(" ").trim();
      }
    } else {
      const match = cleaned.match(/^(.+?)\s*(?:[:：]|[–—-])\s*(.+)$/u);
      if (!match) return;
      word = cleanCell(match[1]);
      definition = cleanCell(match[2]);
      const suffixPos = word.match(/^(.*?)\s+\((n\.?|noun|v\.?|verb|adj\.?|adjective|adv\.?|adverb|phrase)\)$/i);
      if (suffixPos) {
        word = suffixPos[1].trim();
        pos = normalizePos(suffixPos[2]) || pos;
      }
    }
    const key = word.toLocaleLowerCase();
    if (!word || !definition || seen.has(key)) return;
    seen.add(key);
    parsed.push({ word, pos, definition, example });
  });
  return parsed;
}

let pdfJsPromise;
function loadPdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (pdfJsPromise) return pdfJsPromise;
  pdfJsPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    script.onload = () => {
      if (!window.pdfjsLib) return reject(new Error("PDF.js loaded without its browser API."));
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      resolve(window.pdfjsLib);
    };
    script.onerror = () => reject(new Error("Could not load PDF.js. Check your connection and try again."));
    document.head.appendChild(script);
  }).catch(error => {
    pdfJsPromise = null;
    throw error;
  });
  return pdfJsPromise;
}

function extractPdfLines(items) {
  const lines = [];
  items.filter(item => typeof item.str === "string" && item.str.trim()).forEach(item => {
    const y = item.transform?.[5] ?? 0;
    let line = lines.find(candidate => Math.abs(candidate.y - y) < 2);
    if (!line) {
      line = { y, items: [] };
      lines.push(line);
    }
    line.items.push(item);
  });
  return lines.sort((a, b) => b.y - a.y).map(line => {
    const fragments = line.items.sort((a, b) => a.transform[4] - b.transform[4]);
    let text = "";
    let previousEnd = null;
    fragments.forEach(item => {
      const x = item.transform[4];
      const gap = previousEnd === null ? 0 : x - previousEnd;
      text += gap > 24 ? "\t" : gap > 2 ? " " : "";
      text += item.str;
      previousEnd = x + (item.width || 0);
    });
    return text;
  }).join("\n");
}

async function importPdf(file) {
  state.importMessage = "Opening your PDF in this browser…";
  state.importError = "";
  render();
  try {
    const pdfjs = await loadPdfJs();
    const documentProxy = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
    const pageLines = [];
    for (let pageNumber = 1; pageNumber <= documentProxy.numPages; pageNumber += 1) {
      const page = await documentProxy.getPage(pageNumber);
      const content = await page.getTextContent();
      pageLines.push(extractPdfLines(content.items));
    }
    const text = pageLines.join("\n");
    if (!text.trim()) {
      state.importRows = [];
      state.importRawText = "";
      state.importMessage = "";
      state.importError = "No selectable text was found. This PDF may be a scan or image; use OCR first or paste its text below.";
    } else {
      state.importRawText = text;
      state.importRows = parseVocabularyText(text);
      state.importMessage = state.importRows.length
        ? `Found ${state.importRows.length} vocabulary pairs in ${documentProxy.numPages} page${documentProxy.numPages === 1 ? "" : "s"}.`
        : `Read ${documentProxy.numPages} page${documentProxy.numPages === 1 ? "" : "s"}, but no word-definition pairs were detected. Paste or edit the list below.`;
      state.importError = "";
    }
  } catch (error) {
    console.error("Could not import this PDF.", error);
    state.importMessage = "";
    state.importError = error instanceof Error ? error.message : "Could not read this PDF. Try another file or paste the text list.";
  }
  render();
}

function render() {
  document.querySelector("#stamp-count").textContent = state.stamps;
  document.querySelector("#today-label").textContent = dateLabel.format(new Date());
  document.querySelectorAll(".nav-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.page === state.page));
  const app = document.querySelector("#app");
  app.innerHTML = state.page === "desk" ? renderDesk() :
    (state.page === "learn" || state.page === "review") ? renderLearning() :
    state.page === "collection" ? renderCollection() : renderWords();
}

document.addEventListener("click", event => {
  const nav = event.target.closest("[data-page]");
  if (nav && nav.classList.contains("nav-tab")) {
    state.page = nav.dataset.page;
    state.flashRevealed = false;
    state.quiz = null;
    render();
    return;
  }
  const action = event.target.closest("[data-action]");
  if (!action) return;
  const name = action.dataset.action;
  if (name === "select-book") {
    const book = state.wordBooks.find(item => item.id === action.dataset.id);
    if (book) {
      state.currentBookId = book.id;
      if (state.page === "words") state.wordFilterId = book.id;
      state.flashRevealed = false;
      state.quiz = null;
      save();
    }
  } else if (name === "open-import") {
    state.importOpen = true;
    state.importBookIds = [state.currentBookId];
    state.importRows = [];
    state.importMessage = "";
    state.importError = "";
  } else if (name === "close-import") {
    state.importOpen = false;
    state.importRows = [];
    state.importError = "";
  } else if (name === "parse-paste") {
    state.importRawText = document.querySelector("#paste-word-list")?.value || "";
    state.importRows = parseVocabularyText(state.importRawText);
    state.importMessage = state.importRows.length ? `Found ${state.importRows.length} vocabulary pairs.` : "";
    state.importError = state.importRows.length ? "" : "No words found. Try “word - definition” or columns separated by tabs or “|”: word, part of speech, definition, example.";
  } else if (name === "remove-import-row") {
    state.importRows.splice(Number(action.dataset.index), 1);
  } else if (name === "save-import") {
    const selectedBooks = [...document.querySelectorAll('input[name="import-bookIds"]:checked')].map(input => input.value);
    const rows = state.importRows.map((row, index) => ({
      word: document.querySelector(`[data-import-word="${index}"]`)?.value.trim() || "",
      pos: normalizePos(document.querySelector(`[data-import-pos="${index}"]`)?.value || row.pos) || "n.",
      definition: document.querySelector(`[data-import-definition="${index}"]`)?.value.trim() || "",
      example: document.querySelector(`[data-import-example="${index}"]`)?.value.trim() || ""
    })).filter(row => row.word && row.definition);
    if (!selectedBooks.length) {
      state.importError = "Choose at least one Word Book for these words.";
    } else if (!rows.length) {
      state.importError = "Add at least one word and definition to the preview.";
    } else {
      let added = 0;
      let assigned = 0;
      rows.forEach(row => {
        let word = state.words.find(item => item.word.toLocaleLowerCase() === row.word.toLocaleLowerCase());
        if (!word) {
          word = {
            id: `custom-${Date.now()}-${added}`, word: row.word, pos: row.pos, definition: row.definition,
            phonetic: "/say it aloud/", example: row.example || `The word “${row.word}” came from your word list.`,
            bookIds: [], level: 0, lastReviewed: null, nextReviewDate: null, learned: false, custom: true
          };
          state.words.push(word);
          added += 1;
        }
        selectedBooks.forEach(id => {
          if (state.wordBooks.some(book => book.id === id) && !word.bookIds.includes(id)) {
            word.bookIds.push(id);
            assigned += 1;
          }
        });
      });
      state.importRows = [];
      state.importError = "";
      state.importMessage = `Added ${added} new words and assigned ${assigned} book links.`;
      checkMilestones();
      save();
      toast(`${added} new words added to your selected books.`);
    }
  } else if (name === "delete-word") {
    const word = state.words.find(item => item.id === action.dataset.id);
    if (word && window.confirm(`Delete “${word.word}” from your collection? This removes it from every book and clears its review history.`)) {
      state.words = state.words.filter(item => item.id !== word.id);
      state.learnedIds = state.learnedIds.filter(id => id !== word.id);
      if (state.quiz?.wordId === word.id) state.quiz = null;
      state.flashRevealed = false;
      save();
      toast(`“${word.word}” deleted from your collection.`);
    }
  } else if (name === "rename-book") {
    const book = state.wordBooks.find(item => item.id === action.dataset.id);
    const newName = book && window.prompt("Rename this Word Book:", book.name)?.trim();
    if (book && newName) {
      if (state.wordBooks.some(item => item.id !== book.id && item.name.toLocaleLowerCase() === newName.toLocaleLowerCase())) {
        toast("A Word Book already has that name.");
      } else {
        book.name = newName.slice(0, 48);
        save();
      }
    }
  } else if (name === "delete-book") {
    const book = state.wordBooks.find(item => item.id === action.dataset.id);
    if (book && state.wordBooks.length > 1 && window.confirm(`Delete “${book.name}”? Words in it will stay in your collection and any other books.`)) {
      state.wordBooks = state.wordBooks.filter(item => item.id !== book.id);
      state.words.forEach(word => { word.bookIds = word.bookIds.filter(id => id !== book.id); });
      if (state.currentBookId === book.id) state.currentBookId = state.wordBooks[0].id;
      if (state.wordFilterId === book.id) state.wordFilterId = "all";
      save();
    }
  } else if (name === "navigate") {
    state.page = action.dataset.page;
    state.flashRevealed = false;
    state.quiz = null;
  } else if (name === "flip") state.flashRevealed = true;
  else if (name === "mode") {
    state.mode = action.dataset.mode;
    state.flashRevealed = false;
    state.quiz = null;
    state.spellingHint = false;
  } else if (name === "speak") speak(action.dataset.word);
  else if (name === "rate") {
    const word = state.words.find(item => item.id === action.dataset.id);
    if (word) reviewWord(word, action.dataset.rating);
    return;
  } else if (name === "answer") {
    const word = state.words.find(item => item.id === action.dataset.id);
    if (!word || !state.quiz || state.quiz.answered) return;
    const selected = state.quiz.choices[Number(action.dataset.index)];
    state.quiz.answered = true;
    state.quiz.selectedChoice = Number(action.dataset.index);
    state.quiz.correctChoice = state.quiz.choices.indexOf(word.definition);
    const correct = selected === word.definition;
    const wasLearned = word.learned;
    state.quiz.feedback = correct ? "That's right — lovely remembering!" : `Not quite — ${word.word} means “${word.definition}”.`;
    state.daily.quizDone = true;
    state.lifetimeQuizzes += 1;
    if (wasLearned) state.lifetimeReviews += 1;
    markActivity();
    if (correct) {
      if (word.learned) state.daily.reviews += 1;
      else {
        state.daily.learned += 1;
        if (!state.learnedIds.includes(word.id)) state.learnedIds.push(word.id);
      }
      word.learned = true;
      word.level = Math.min(INTERVALS.length, Math.max(1, word.level + 1));
      word.lastReviewed = today();
      word.nextReviewDate = localDatePlus(INTERVALS[word.level - 1]);
      addStamp(1, "Quiz answer remembered — +1 stamp!");
    } else if (word.learned) {
      word.level = Math.max(0, word.level - 1);
      word.nextReviewDate = localDatePlus(1);
      word.lastReviewed = today();
    } else {
      word.learned = true;
      word.level = 1;
      word.lastReviewed = today();
      word.nextReviewDate = localDatePlus(1);
      state.daily.learned += 1;
      if (!state.learnedIds.includes(word.id)) state.learnedIds.push(word.id);
      addStamp(1, "A new word learned — +1 stamp!");
    }
    checkMilestones();
    awardDailyTasks();
    save();
  } else if (name === "quiz-next") {
    state.quiz = null;
  } else if (name === "hint") state.spellingHint = true;
  else if (name === "collection-tab") state.albumTab = action.dataset.tab;
  else if (name === "buy-postcard") {
    const card = postcardCatalog.find(item => item.id === action.dataset.id);
    if (card && state.stamps >= card.cost && !state.postcards.some(item => item.id === card.id)) {
      state.stamps -= card.cost;
      state.postcards.push({ id: card.id, date: today() });
      toast(`${card.title} tucked into your album!`);
      checkMilestones();
      save();
    }
  } else if (name === "buy-sticker") {
    const sticker = stickerCatalog.find(item => item.id === action.dataset.id);
    if (sticker && state.stamps >= sticker.cost && !ownsSticker(sticker)) {
      state.stamps -= sticker.cost;
      state.stickers.push(sticker.id);
      toast(`${sticker.title} unlocked for your scrapbook!`);
      checkMilestones();
      save();
    }
  }
  render();
});

document.addEventListener("submit", event => {
  if (event.target.id === "create-book-form") {
    event.preventDefault();
    const form = new FormData(event.target);
    const name = String(form.get("name")).trim();
    const color = String(form.get("color"));
    if (!name) return;
    if (state.wordBooks.some(book => book.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
      toast("A Word Book already has that name.");
      return;
    }
    const id = `${name.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "word-book"}-${Date.now()}`;
    state.wordBooks.push({ id, name: name.slice(0, 48), color: /^#[\da-f]{6}$/i.test(color) ? color : "#e7c8b6" });
    state.currentBookId = id;
    state.wordFilterId = id;
    save();
    render();
    toast(`${name} is ready for its first words.`);
  } else if (event.target.id === "add-word-form") {
    event.preventDefault();
    const form = new FormData(event.target);
    const wordText = String(form.get("word")).trim();
    const selectedBooks = [...new Set(form.getAll("bookIds").map(String))].filter(id => state.wordBooks.some(book => book.id === id));
    if (!selectedBooks.length) {
      toast("Choose at least one Word Book for this word.");
      return;
    }
    let word = state.words.find(item => item.word.toLocaleLowerCase() === wordText.toLocaleLowerCase());
    if (word) {
      selectedBooks.forEach(id => { if (!word.bookIds.includes(id)) word.bookIds.push(id); });
      toast(`${wordText} already had one shared word record; its book assignments were updated.`);
    } else {
      state.words.push({
        id: `custom-${Date.now()}`, word: wordText, pos: String(form.get("pos")),
        definition: String(form.get("definition")).trim(), phonetic: String(form.get("phonetic")).trim() || "/say it aloud/",
        example: String(form.get("example")).trim(), bookIds: selectedBooks, level: 0,
        lastReviewed: null, nextReviewDate: null, learned: false, custom: true
      });
    }
    checkMilestones();
    save();
    render();
    if (!word) toast(`${wordText} added to your word box!`);
  } else if (event.target.id === "spelling-form") {
    event.preventDefault();
    const queue = activeQueue();
    const word = queue[0];
    const answer = String(new FormData(event.target).get("answer")).trim();
    if (!word || !answer) return;
    if (answer.toLowerCase() === word.word.toLowerCase()) {
      state.quiz = { feedback: "Perfect spelling — you found it!" };
      reviewWord(word, "know");
    } else {
      state.quiz = { feedback: `Not quite. The word was “${word.word}”. Keep it in your pocket for next time.` };
      reviewWord(word, "forgot");
    }
  }
});

document.addEventListener("input", event => {
  if (event.target.id === "word-search") {
    const query = event.target.value.trim().toLowerCase();
    document.querySelectorAll("[data-word-row]").forEach(row => {
      row.hidden = !row.dataset.search.includes(query);
    });
  }
  const wordIndex = event.target.dataset.importWord;
  const definitionIndex = event.target.dataset.importDefinition;
  const exampleIndex = event.target.dataset.importExample;
  if (wordIndex !== undefined && state.importRows[Number(wordIndex)]) state.importRows[Number(wordIndex)].word = event.target.value;
  if (definitionIndex !== undefined && state.importRows[Number(definitionIndex)]) state.importRows[Number(definitionIndex)].definition = event.target.value;
  if (exampleIndex !== undefined && state.importRows[Number(exampleIndex)]) state.importRows[Number(exampleIndex)].example = event.target.value;
});

document.addEventListener("change", event => {
  if (event.target.matches("[data-import-pos]")) {
    const index = Number(event.target.dataset.importPos);
    if (state.importRows[index]) state.importRows[index].pos = normalizePos(event.target.value) || "n.";
  } else if (event.target.matches("[data-word-book]")) {
    const word = state.words.find(item => item.id === event.target.dataset.wordBook);
    if (!word) return;
    const bookId = event.target.value;
    word.bookIds = event.target.checked
      ? [...new Set([...word.bookIds, bookId])]
      : word.bookIds.filter(id => id !== bookId);
    save();
    render();
  } else if (event.target.matches('input[name="import-bookIds"]')) {
    state.importBookIds = [...document.querySelectorAll('input[name="import-bookIds"]:checked')].map(input => input.value);
  } else if (event.target.id === "word-book-filter") {
    state.wordFilterId = event.target.value;
    if (event.target.value !== "all") state.currentBookId = event.target.value;
    save();
    render();
  } else if (event.target.id === "pdf-file") {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      state.importError = "Please choose a PDF file.";
      render();
      return;
    }
    importPdf(file);
  }
});

state.daily = state.daily || { date: today(), learned: 0, reviews: 0, quizDone: false, claimed: [] };
state.daily.claimed = state.daily.claimed || [];
checkMilestones();
save();
render();
