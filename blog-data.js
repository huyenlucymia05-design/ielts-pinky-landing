// IELTS Pinky — Shared Blog Data & Seed SEO Articles
window.PINKY_STORAGE_KEY = 'ielts_pinky_posts_v1';

window.PINKY_SEED_POSTS = [
  {
    id: 'post-1',
    title: 'IELTS for Beginners: How to Go from Band 3.5 to 5.5 Without Stress',
    slug: 'ielts-for-beginners-band-3-5-to-5-5',
    category: 'Beginners',
    status: 'published',
    author: 'Ms. Pinky (IELTS 8.5)',
    date: '2026-12-28',
    readTime: '5 min read',
    coverGradient: 'from-pink-200 via-rose-100 to-pink-50',
    excerpt: 'Starting IELTS from scratch can feel overwhelming. Discover our gentle 15-minute daily Cute IELTS method to build grammar, vocabulary, and speaking confidence.',
    focusKeyword: 'IELTS for beginners',
    metaTitle: 'IELTS for Beginners: Band 3.5 to 5.5 Study Guide | IELTS Pinky',
    metaDescription: 'Learn IELTS for beginners the stress-free way. Follow our 15-minute daily Cute IELTS routine to build core grammar, vocabulary, and speaking confidence.',
    tags: ['IELTS for beginners', 'Band 5.5', 'Study Plan', 'Cute IELTS'],
    content: `## Why Most Beginners Quit IELTS Too Early

Starting **IELTS for beginners** often feels intimidating because traditional textbooks throw dense academic passages at you on Day 1. At **IELTS Pinky**, we believe cognitive ease is the secret to fast progress.

## The 3-Step Pinky Foundation Routine

- **Step 1: 10 Pastel Flashcards a Day** — Focus on high-frequency everyday topics like hobbies, hometown, and food before touching abstract academic words.
- **Step 2: Shadowing for 5 Minutes** — Listen to short, friendly British or Australian clips and repeat the melody out loud.
- **Step 3: One Mini-Paragraph** — Write 3–4 clean sentences using present simple and past simple correctly. Accuracy beats complexity!

> Tip: Take our 2-minute Pinky Ribbon Level Challenge on the home page to see if you are ready for Beginners or Juniors!`
  },
  {
    id: 'post-2',
    title: 'IELTS Speaking Part 2 Cue Cards: Cute & Natural Band 7.5+ Templates',
    slug: 'ielts-speaking-part-2-band-7-5-templates',
    category: 'Juniors',
    status: 'published',
    author: 'Coach Mia (Ex-Examiner Prep)',
    date: '2026-12-25',
    readTime: '6 min read',
    coverGradient: 'from-rose-200 via-pink-100 to-amber-50',
    excerpt: 'Stop memorizing robotic scripts! Learn how to structure any IELTS Speaking Part 2 cue card naturally using the 4-Ribbon Storytelling Method.',
    focusKeyword: 'IELTS Speaking Part 2',
    metaTitle: 'IELTS Speaking Part 2: Natural Band 7.5+ Templates | IELTS Pinky',
    metaDescription: 'Master IELTS Speaking Part 2 cue cards without sounding robotic. Use our 4-Ribbon Storytelling Method to speak fluently for 2 full minutes.',
    tags: ['IELTS Speaking Part 2', 'Juniors', 'Band 7.5', 'Cue Cards'],
    content: `## Why Memorized Scripts Lower Your Band Score

Examiners are trained to spot rehearsed answers immediately. For **IELTS Speaking Part 2**, fluency and natural intonation matter far more than stuffing rare idioms into every sentence.

## The 4-Ribbon Storytelling Method

- **Ribbon 1 — The Hook (15s):** Set the scene with when and where.
- **Ribbon 2 — The Core Detail (45s):** Describe 2–3 vivid sensory details.
- **Ribbon 3 — Your Feelings (30s):** Explain *why* it mattered to you personally.
- **Ribbon 4 — The Wrap-Up (20s):** Reflect on how it connects to your life today.

### High-Scoring Vocabulary Boosters
Instead of saying *"very happy"*, try *"over the moon"* or *"genuinely thrilled"*.`
  },
  {
    id: 'post-3',
    title: 'IELTS Writing Task 2: How to Upgrade Band 6.5 Essays to Band 8.0+',
    slug: 'ielts-writing-task-2-band-6-5-to-8-0',
    category: 'Advanced',
    status: 'published',
    author: 'Dr. Hannah Tran (IELTS 9.0)',
    date: '2026-12-20',
    readTime: '7 min read',
    coverGradient: 'from-fuchsia-100 via-pink-100 to-rose-50',
    excerpt: 'Stuck at Band 6.5 in Writing? Learn the exact cohesion, topic-sentence, and C1 lexical precision upgrades examiners look for in Band 8.0+ essays.',
    focusKeyword: 'IELTS Writing Task 2',
    metaTitle: 'IELTS Writing Task 2: Upgrade Band 6.5 to 8.0+ | IELTS Pinky',
    metaDescription: 'Break past the Band 6.5 plateau in IELTS Writing Task 2. Discover examiner-approved topic sentences, cohesion tricks, and C1 lexical upgrades.',
    tags: ['IELTS Writing Task 2', 'Advanced', 'Band 8.0', 'Essay Tips'],
    content: `## The #1 Reason Students Stay Stuck at Band 6.5

In **IELTS Writing Task 2**, most Band 6.5 candidates have good ideas, but their paragraphs list too many points without developing any single argument deeply.

## 3 Examiner-Level Upgrades

- **One Central Idea Per Body Paragraph:** State your claim, explain *why* it happens, and give one concrete, realistic example.
- **Natural Cohesion Over Mechanical Linkers:** Replace overused *"Firstly, Secondly, Moreover"* with referencing like *"This shift..."* or *"Such policies..."*.
- **Precision Collocations:** Write *"alleviate urban congestion"* instead of *"make traffic less bad"*.`
  }
];

window.PinkyBlogStore = {
  getPosts() {
    try {
      const raw = localStorage.getItem(window.PINKY_STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(window.PINKY_STORAGE_KEY, JSON.stringify(window.PINKY_SEED_POSTS));
        return [...window.PINKY_SEED_POSTS];
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length ? parsed : [...window.PINKY_SEED_POSTS];
    } catch {
      return [...window.PINKY_SEED_POSTS];
    }
  },
  savePosts(posts) {
    localStorage.setItem(window.PINKY_STORAGE_KEY, JSON.stringify(posts));
  },
  getPublishedPosts() {
    return this.getPosts().filter(p => p.status === 'published');
  },
  renderMarkdown(md) {
    if (!md) return '';
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const lines = md.split('\n');
    let html = '';
    let inList = false;
    for (let rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        if (inList) { html += '</ul>'; inList = false; }
        continue;
      }
      const fmt = (t) => esc(t)
        .replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold text-[#3D1226]">$1</strong>')
        .replace(/\*(.+?)\*/g, '<em class="italic">$1</em>')
        .replace(/`(.+?)`/g, '<code class="bg-pink-50 text-[#E13A7A] px-1.5 py-0.5 rounded font-mono text-xs">$1</code>');

      if (line.startsWith('### ')) {
        if (inList) { html += '</ul>'; inList = false; }
        html += `<h3 class="font-editorial text-xl font-bold text-[#3D1226] mt-6 mb-2">${fmt(line.slice(4))}</h3>`;
      } else if (line.startsWith('## ')) {
        if (inList) { html += '</ul>'; inList = false; }
        html += `<h2 class="font-editorial text-2xl font-bold text-[#3D1226] mt-7 mb-3">${fmt(line.slice(3))}</h2>`;
      } else if (line.startsWith('> ')) {
        if (inList) { html += '</ul>'; inList = false; }
        html += `<blockquote class="my-4 p-4 rounded-2xl bg-pink-50/80 border-l-4 border-[#E13A7A] text-sm text-[#572A40] italic">${fmt(line.slice(2))}</blockquote>`;
      } else if (line.startsWith('- ') || line.startsWith('* ')) {
        if (!inList) { html += '<ul class="list-disc pl-5 space-y-2 my-3 text-[#572A40]">'; inList = true; }
        html += `<li>${fmt(line.slice(2))}</li>`;
      } else {
        if (inList) { html += '</ul>'; inList = false; }
        html += `<p class="text-[#572A40] leading-relaxed my-3">${fmt(line)}</p>`;
      }
    }
    if (inList) html += '</ul>';
    return html;
  }
};
