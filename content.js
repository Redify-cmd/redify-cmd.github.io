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
  languages: ['en', 'zh'],               // Languages in the dropdown. Add 'th' to bring Thai back (its text stays below).

  // ---------- Words used by the page itself (menus, buttons, headings) ----------
  // {p} and {s} are replaced by the number of projects and skills.
  ui: {
    en: {
      pageTitle: 'Portfolio', subtitle: 'Software Engineer',
      home: 'Home', projects: 'Projects', skills: 'Skills', experience: 'Experience', contact: 'Contact',
      contactMe: 'Contact me', resume: 'Download Resume',
      counts: '{p} Projects · {s} Skills', countsSkillsOnly: '{s} Skills',
      pinned: 'Pinned', demo: 'Demo', code: 'Code', details: 'Details',
      searchPlaceholder: 'Search projects', emptySearch: 'No matching projects.',
      latestUpdates: 'Latest updates', updateWord: 'Update', topSkills: 'Top skills', findMeOn: 'Find me on',
      copy: 'Copy', copied: 'Copied', wechatQr: 'WeChat QR code',
      education: 'Education', countsA: '{a} Activities', countsAOne: '{a} Activity',
      coverPlaceholder: 'COVER PLACEHOLDER', avatarPlaceholder: 'AVATAR', imagePlaceholder: 'PROJECT IMAGE PLACEHOLDER',
      footer: '',                       // Line at the bottom of the page ('' = no line)
      github: 'GitHub', email: 'Email', linkedin: 'LinkedIn', wechat: 'WeChat', facebook: 'Facebook',
    },
    th: {
      pageTitle: 'พอร์ตโฟลิโอ', subtitle: 'Software Engineer',
      home: 'หน้าแรก', projects: 'ผลงาน', skills: 'ทักษะ', experience: 'ประสบการณ์', contact: 'ติดต่อ',
      contactMe: 'ติดต่อฉัน', resume: 'ดาวน์โหลดเรซูเม่',
      counts: '{p} ผลงาน · {s} ทักษะ', countsSkillsOnly: '{s} ทักษะ',
      pinned: 'ปักหมุด', demo: 'ทดลองใช้', code: 'โค้ด', details: 'รายละเอียด',
      searchPlaceholder: 'ค้นหาผลงาน', emptySearch: 'ไม่พบผลงานที่ตรงกัน',
      latestUpdates: 'อัปเดตล่าสุด', updateWord: 'อัปเดต', topSkills: 'ทักษะเด่น', findMeOn: 'ติดตามฉันได้ที่',
      copy: 'คัดลอก', copied: 'คัดลอกแล้ว', wechatQr: 'คิวอาร์โค้ด WeChat',
      education: 'การศึกษา', countsA: '{a} กิจกรรม', countsAOne: '{a} กิจกรรม',
      coverPlaceholder: 'ภาพปกตัวอย่าง', avatarPlaceholder: 'รูปโปรไฟล์', imagePlaceholder: 'ภาพผลงานตัวอย่าง',
      footer: '',
      github: 'GitHub', email: 'อีเมล', linkedin: 'LinkedIn', wechat: 'WeChat', facebook: 'Facebook',
    },
    zh: {
      pageTitle: '作品集', subtitle: '软件工程师',
      home: '首页', projects: '项目', skills: '技能', experience: '经历', contact: '联系',
      contactMe: '联系我', resume: '下载简历',
      counts: '{p} 个项目 · {s} 项技能', countsSkillsOnly: '{s} 项技能',
      pinned: '置顶', demo: '演示', code: '代码', details: '详情',
      searchPlaceholder: '搜索项目', emptySearch: '没有匹配的项目。',
      latestUpdates: '最新动态', updateWord: '动态', topSkills: '主要技能', findMeOn: '在这里找到我',
      copy: '复制', copied: '已复制', wechatQr: '微信二维码',
      education: '教育背景', countsA: '{a} 项活动', countsAOne: '{a} 项活动',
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
      title: { en: 'CCT Mate: campus life guide for international students', th: 'CCT Mate คู่มือชีวิตในรั้วมหาวิทยาลัยสำหรับนักศึกษาต่างชาติ', zh: 'CCT Mate：国际学生校园生活助手小程序' },
      text: {
        en: 'A WeChat Mini Program that helps international students who cannot read Chinese with daily campus life: step-by-step photo guides (canteen and Alipay, food delivery, parcels, DiDi, laundry, bank account, health insurance), a campus map with 36 places, Chinese phrases with pinyin, and emergency numbers. Works in 6 languages. Built with WeChat Mini Program (WXML, WXSS, JavaScript), WeChat DevTools, Git/GitHub and Claude. I am the project lead and developer in a team of 3.',
        th: 'มินิโปรแกรมบน WeChat ที่ช่วยให้นักศึกษาต่างชาติที่อ่านภาษาจีนไม่ออกใช้ชีวิตในมหาวิทยาลัยได้สะดวกขึ้น\nมีคู่มือแบบภาพทีละขั้นตอน เช่น สั่งอาหารโรงอาหารและจ่ายผ่าน Alipay, สั่งอาหารเดลิเวอรี, รับพัสดุ, เรียก DiDi, ซักผ้า, เปิดบัญชีธนาคาร และประกันสุขภาพ\nมีแผนที่มหาวิทยาลัย 36 จุด วลีภาษาจีนพร้อมพินอิน และเบอร์ฉุกเฉิน รองรับ 6 ภาษา\nสร้างด้วย WeChat Mini Program (WXML, WXSS, JavaScript), WeChat DevTools, Git/GitHub และ Claude รับบทหัวหน้าโปรเจกต์และนักพัฒนาในทีม 3 คน',
        zh: '微信小程序，帮助看不懂中文的国际学生解决校园日常生活问题：图文分步指南（食堂点餐与支付宝付款、外卖、取快递、滴滴打车、洗衣、开银行账户、医疗保险）、含 36 个地点的校园地图、带拼音的中文常用语和紧急电话。支持 6 种语言。使用微信小程序（WXML、WXSS、JavaScript）、微信开发者工具、Git/GitHub 和 Claude 开发。我是 3 人团队的项目负责人兼开发者。',
      },
      date: { en: 'In development · private repo', th: 'อยู่ระหว่างพัฒนา · โค้ดไม่เปิดสาธารณะ', zh: '开发中 · 代码未公开' },
      image: 'images/cct-mate-1.png',
      pinned: true,
      demo: '',                         // Link to try it ('' = hide the Demo link)
      code: '',                         // Private repo, so no link ('' = hide the Code link)
      details: '',                      // Link to more details ('' = hide the Details link)
    },
    {
      title: { en: 'Hanzi lookup: Chinese character dictionary', th: 'Hanzi lookup เว็บค้นวิธีเขียนตัวอักษรจีน', zh: 'Hanzi lookup：汉字查询网站' },
      text: {
        en: 'A website for looking up how to write Chinese characters: type pinyin (even whole sentences), then see stroke-order animation and writing practice, readings, meanings and example sentences. The interface is in Thai, English, Russian and French. A static site with no server and no framework, built by me.',
        th: 'เว็บค้นวิธีเขียนตัวอักษรจีน พิมพ์พินอินแล้วดูลำดับขีดแบบเคลื่อนไหวและฝึกเขียนได้\nมีคำอ่าน ความหมาย และประโยคตัวอย่าง\nหน้าเว็บมี 4 ภาษา คือ ไทย อังกฤษ รัสเซีย ฝรั่งเศส สร้างเองทั้งหมด ไม่ใช้เซิร์ฟเวอร์และเฟรมเวิร์ก',
        zh: '汉字书写查询网站：输入拼音（也可输入整句），即可查看笔顺动画、书写练习、读音、释义和例句。界面支持泰语、英语、俄语和法语。纯静态网站，无服务器、无框架，由我独立开发。',
      },
      date: { en: 'Live · open source', th: 'เปิดใช้งานแล้ว · โค้ดเปิดสาธารณะ', zh: '已上线 · 代码公开' },
      image: 'images/hanzi-lookup-1.png',
      pinned: false,
      demo: 'https://chittapon4work.github.io/hanzi-lookup/',
      code: 'https://github.com/chittapon4work/hanzi-lookup',
      details: '',
    },
    {
      title: { en: '', th: '', zh: '' },  // Empty template: copy this block to add another project
      text: { en: '', th: '', zh: '' },
      date: { en: '', th: '', zh: '' },
      image: '',
      pinned: false,
      demo: '',
      code: '',
      details: '',
    },
  ],
  // ---------- Education card at the top of the Experience tab. Copy one { ... }, block to add another ----------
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

  // ---------- Activities during my studies, newest first (shown in the Experience tab) ----------
  // Copy one { ... }, block to add another. An activity with an empty title is hidden.
  // Pictures: put the files in images/activities/ and list them in `images` (1 to 4 pictures).
  activities: [
    {
      title: { en: '', th: '', zh: '' },      // Name of the activity, e.g. 'Game Jam 2025'
      date: { en: '', th: '', zh: '' },       // Shown text, e.g. 'Mar 2025' or '2024 – 2025'
      sortDate: '',                           // For the order only, newest first: 'YYYY-MM' or 'YYYY' (empty = keep the order of this list)
      place: { en: '', th: '', zh: '' },      // Organizer or place, e.g. 'RMUTT' (empty = hidden)
      role: { en: '', th: '', zh: '' },       // Your role, e.g. 'Team leader' (empty = hidden)
      text: { en: '', th: '', zh: '' },       // What you did. A new line in the text starts a new line on the page
      images: [],                             // e.g. ['images/activities/game-jam-1.jpg', 'images/activities/game-jam-2.jpg']
      links: [],                              // e.g. [{ label: { en: 'Certificate', zh: '证书' }, url: 'https://...' }]
      tags: [],                               // e.g. [{ en: 'Competition', th: 'การแข่งขัน', zh: '比赛' }]  (Competition, Volunteer, Workshop, Internship, Club ...)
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
