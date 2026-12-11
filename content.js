/* =========================================================
   YOUR CONTENT: edit the text between the quotes '...'
   Keep the commas and brackets. Save, then refresh the page.

   3 LANGUAGES: write each text 3 times:
     { en: 'English', th: 'ภาษาไทย', zh: '中文' }
   If th or zh is empty ('') the English text is shown instead.
   Links, pictures and true/false stay plain (one value only).

   An empty value ('') or an empty list hides that part of the page.
   Fill it in and it shows up again by itself.
   ========================================================= */
window.PORTFOLIO = {
  defaultLang: 'en',                    // Language shown first: 'en', 'th' or 'zh'

  // ---------- Words used by the page itself (menus, buttons, headings) ----------
  // {p} and {s} are replaced by the number of projects and skills.
  ui: {
    en: {
      pageTitle: 'Portfolio', subtitle: 'Software Engineer',
      home: 'Home', projects: 'Projects', skills: 'Skills', experience: 'Experience', contact: 'Contact',
      contactButton: 'Contact', contactMe: 'Contact me', resume: 'Download Resume',
      counts: '{p} Projects · {s} Skills', countsSkillsOnly: '{s} Skills',
      pinned: 'Pinned', demo: 'Demo', code: 'Code', details: 'Details',
      searchPlaceholder: 'Search projects', emptySearch: 'No matching example projects.',
      latestUpdates: 'Latest updates', updateWord: 'Update', topSkills: 'Top skills', findMeOn: 'Find me on',
      copy: 'Copy', copied: 'Copied', wechatQr: 'WeChat QR code',
      coverPlaceholder: 'COVER PLACEHOLDER', avatarPlaceholder: 'AVATAR', imagePlaceholder: 'PROJECT IMAGE PLACEHOLDER',
      footer: '',                       // Line at the bottom of the page ('' = no line)
      github: 'GitHub', email: 'Email', linkedin: 'LinkedIn', wechat: 'WeChat', facebook: 'Facebook',
    },
    th: {
      pageTitle: 'พอร์ตโฟลิโอ', subtitle: 'Software Engineer',
      home: 'หน้าแรก', projects: 'ผลงาน', skills: 'ทักษะ', experience: 'ประสบการณ์', contact: 'ติดต่อ',
      contactButton: 'ติดต่อ', contactMe: 'ติดต่อฉัน', resume: 'ดาวน์โหลดเรซูเม่',
      counts: '{p} ผลงาน · {s} ทักษะ', countsSkillsOnly: '{s} ทักษะ',
      pinned: 'ปักหมุด', demo: 'ทดลองใช้', code: 'โค้ด', details: 'รายละเอียด',
      searchPlaceholder: 'ค้นหาผลงาน', emptySearch: 'ไม่พบผลงานตัวอย่างที่ตรงกัน',
      latestUpdates: 'อัปเดตล่าสุด', updateWord: 'อัปเดต', topSkills: 'ทักษะเด่น', findMeOn: 'ติดตามฉันได้ที่',
      copy: 'คัดลอก', copied: 'คัดลอกแล้ว', wechatQr: 'คิวอาร์โค้ด WeChat',
      coverPlaceholder: 'ภาพปกตัวอย่าง', avatarPlaceholder: 'รูปโปรไฟล์', imagePlaceholder: 'ภาพผลงานตัวอย่าง',
      footer: '',
      github: 'GitHub', email: 'อีเมล', linkedin: 'LinkedIn', wechat: 'WeChat', facebook: 'Facebook',
    },
    zh: {
      pageTitle: '作品集', subtitle: '软件工程师',
      home: '首页', projects: '项目', skills: '技能', experience: '经历', contact: '联系',
      contactButton: '联系', contactMe: '联系我', resume: '下载简历',
      counts: '{p} 个项目 · {s} 项技能', countsSkillsOnly: '{s} 项技能',
      pinned: '置顶', demo: '演示', code: '代码', details: '详情',
      searchPlaceholder: '搜索项目', emptySearch: '没有匹配的示例项目。',
      latestUpdates: '最新动态', updateWord: '动态', topSkills: '主要技能', findMeOn: '在这里找到我',
      copy: '复制', copied: '已复制', wechatQr: '微信二维码',
      coverPlaceholder: '封面占位图', avatarPlaceholder: '头像', imagePlaceholder: '项目图片占位',
      footer: '',
      github: 'GitHub', email: '邮箱', linkedin: 'LinkedIn', wechat: '微信', facebook: 'Facebook',
    },
  },

  // ---------- About you ----------
  name: { en: 'CHITTAPON SRIJAMPA' },   // Your name, shown everywhere (add th/zh to show it differently per language)
  handle: '@ShinlaDev',               // Short username shown under your name
  initials: '',                         // Letters in the top-left logo (empty = made from the English name)
  bio: {                                // One or two sentences about you
    en: 'B.Sc. graduate in Learning Innovation and Information Technology. I build apps, games and VR media, and automate work with AI.',
    th: 'วิทยาศาสตรบัณฑิต สาขานวัตกรรมการเรียนรู้และเทคโนโลยีสารสนเทศ สร้างแอป เกม และสื่อ VR และใช้ AI ทำงานอัตโนมัติ',
    zh: '学习创新与信息技术专业理学学士。开发应用、游戏和 VR 内容，并用 AI 实现工作自动化。',
  },
  location: { en: 'Ramintra, Bangkok, Thailand', th: 'รามอินทรา กรุงเทพฯ', zh: '泰国曼谷 Ramintra' }, // City or country
  link: {                               // A link under your bio (url '#contact' opens the Contact tab). Empty label = hidden
    label: { en: '', th: '', zh: '' },  // e.g. { en: 'My blog', th: 'บล็อกของฉัน', zh: '我的博客' }
    url: '',                            // e.g. 'https://example.com'
  },
  joined: { en: '', th: '', zh: '' },   // Small "joined" text, e.g. { en: 'Joined Jan 2027' }. Empty = hidden
  avatar: 'images/avatar.jpg',          // Your photo, e.g. 'images/avatar.jpg' (empty = grey circle)
  banner: 'images/cover-8bit-1.png',    // Wide cover picture, about 3:1 (empty = coloured box)
  resumeUrl: '',                        // Link of the "Download Resume" button, e.g. 'images/resume.pdf' (empty = no button)

  // ---------- Status card ("Open to full-time work") ----------
  openTo: {
    show: true,                         // false = hide this card
    title: { en: 'Open to full-time work', th: 'พร้อมรับงานประจำ', zh: '寻求全职工作' }, // Card heading
    text: {                             // One line under the heading
      en: 'Looking for a Software Engineer role. Also interested in 3D/VR, game development and cyber security.',
      th: 'มองหางานตำแหน่ง Software Engineer และสนใจงาน 3D/VR การสร้างเกม และความปลอดภัยไซเบอร์',
      zh: '寻找软件工程师职位，也对 3D/VR、游戏开发和网络安全感兴趣。',
    },
  },

  // ---------- Skills (Skills tab + "Top skills" card) ----------
  skills: [
    // The first ones (topSkillsCount) also appear in the "Top skills" card
    { en: 'Python' },
    { en: 'C#' },
    { en: 'JavaScript' },
    { en: 'Unity', th: 'Unity' },
    { en: 'AI automation', th: 'ระบบอัตโนมัติด้วย AI', zh: 'AI 自动化' },
    { en: 'C++' },
    { en: 'HTML' },
    { en: 'CSS' },
    { en: 'SQL' },
    { en: 'Game development', th: 'การสร้างเกม', zh: '游戏开发' },
    { en: 'VR media', th: 'สื่อ VR', zh: 'VR 内容制作' },
    { en: 'GitHub' },
    { en: 'VS Code' },
    { en: 'AI tools (ChatGPT, Claude)', th: 'เครื่องมือ AI (ChatGPT, Claude)', zh: 'AI 工具（ChatGPT、Claude）' },
    { en: 'Programming logic', th: 'ตรรกะการเขียนโปรแกรม', zh: '编程逻辑' },
    { en: 'Problem solving', th: 'การแก้ปัญหา', zh: '解决问题' },
  ],
  topSkillsCount: 5,                    // How many skills the "Top skills" card shows
  skillsIntro: { en: 'Languages, tools and strengths I use.', th: 'ภาษาโปรแกรม เครื่องมือ และจุดแข็งที่ใช้ทำงาน', zh: '我使用的编程语言、工具和能力。' }, // Text at the top of the Skills tab

  // ---------- Projects, newest first. Copy one { ... }, block to add another ----------
  // A project with an empty title is hidden. With no projects, the Projects tab is hidden too.
  projects: [
    {
      title: { en: '', th: '', zh: '' },  // Project name, e.g. { en: 'CCT Mate mini program' }
      text: { en: '', th: '', zh: '' },   // Short description
      date: { en: '', th: '', zh: '' },   // When you made it, e.g. { en: 'Dec 2026' }
      image: '',                        // Screenshot, e.g. 'images/project1.png' (empty = grey box)
      pinned: true,                     // true = show "Pinned" above this card
      demo: '',                         // Link to try it ('' = hide the Demo link)
      code: '',                         // Link to the code ('' = hide the Code link)
      details: '',                      // Link to more details ('' = hide the Details link)
    },
  ],
  // ---------- Work, internships, school. Copy one { ... }, block to add another ----------
  experienceIntro: { en: 'Education and experience.', th: 'การศึกษาและประสบการณ์', zh: '教育背景与经历。' },
  experience: [
    {
      role: {                           // Job title or degree
        en: 'B.Sc. in Learning Innovation and Information Technology',
        th: 'วิทยาศาสตรบัณฑิต สาขานวัตกรรมการเรียนรู้และเทคโนโลยีสารสนเทศ',
        zh: '理学学士 · 学习创新与信息技术',
      },
      place: { en: 'Rajamangala University of Technology Thanyaburi (RMUTT)', th: 'มหาวิทยาลัยเทคโนโลยีราชมงคลธัญบุรี', zh: 'Rajamangala University of Technology Thanyaburi（泰国）' },
      dates: { en: '', th: '', zh: '' },  // Years, e.g. { en: '2021 – 2025' } (empty = hidden)
      text: {                           // What you learned or did
        en: 'Foundation in programming logic, Python, C#, C++, HTML, CSS, JavaScript and SQL, plus game making, VR media and AI automation.',
        th: 'พื้นฐานตรรกะการเขียนโปรแกรม Python, C#, C++, HTML, CSS, JavaScript และ SQL รวมถึงการสร้างเกม สื่อ VR และระบบอัตโนมัติด้วย AI',
        zh: '掌握编程逻辑及 Python、C#、C++、HTML、CSS、JavaScript、SQL 基础，并具备游戏制作、VR 内容和 AI 自动化经验。',
      },
    },
  ],

  // ---------- "Latest updates" card (the word "Update" is added after the date) ----------
  // An update with an empty title is hidden. With no updates, the card is hidden.
  updates: [
    { title: { en: '', th: '', zh: '' }, date: { en: '', th: '', zh: '' } }, // e.g. title { en: 'Started a new project' }, date { en: 'Dec 2026' }
  ],
  // ---------- Contact channels ("Find me on" card + Contact tab) ----------
  // type: 'github', 'email', 'linkedin', 'wechat' or 'facebook' (picks the icon and name)
  // value: what people see. Empty '' = this channel is hidden.
  // url: full link. Email needs no url (it opens the mail app). WeChat has no link: it gets a Copy button.
  contacts: [
    { type: 'github', value: '@chittapon4work', url: 'https://github.com/chittapon4work' },
    { type: 'email', value: 'chittapon4work@gmail.com' },
    { type: 'linkedin', value: '', url: '' },             // Not given yet: hidden
    { type: 'wechat', value: 'SE-Shinla' },               // Your WeChat ID
    { type: 'facebook', value: 'chittapon.srijampn', url: 'https://www.facebook.com/chittapon.srijampn/' },
  ],
  wechatQr: '',                         // WeChat QR picture, e.g. 'images/wechat-qr.png' (empty = no QR)
  contactIntro: { en: '', th: '', zh: '' }, // Text at the top of the Contact tab (empty = no text)
};
