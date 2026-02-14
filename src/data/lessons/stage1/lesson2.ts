import type { VocabularyItem, GrammarPoint, Lesson } from '@/types/curriculum'
import type { ExerciseSet } from '@/types/exercise'

export const lesson2Vocabulary: VocabularyItem[] = [
  {
    id: 'v-1-2-01',
    character: '你好',
    pinyin: 'nǐ hǎo',
    pinyinNumbered: 'ni3 hao3',
    meaning: 'hello',
    tones: [3, 3],
    partOfSpeech: 'interjection',
    exampleSentences: [
      { chinese: '你好！我是小明。', pinyin: 'Nǐ hǎo! Wǒ shì Xiǎo Míng.', english: 'Hello! I am Xiao Ming.' },
    ],
    stageId: 'stage-1',
    lessonId: 'lesson-1-2',
    tags: ['greetings', 'basic'],
  },
  {
    id: 'v-1-2-02',
    character: '再见',
    pinyin: 'zài jiàn',
    pinyinNumbered: 'zai4 jian4',
    meaning: 'goodbye',
    tones: [4, 4],
    partOfSpeech: 'interjection',
    exampleSentences: [
      { chinese: '再见！明天见。', pinyin: 'Zài jiàn! Míngtiān jiàn.', english: 'Goodbye! See you tomorrow.' },
    ],
    stageId: 'stage-1',
    lessonId: 'lesson-1-2',
    tags: ['greetings', 'basic'],
  },
  {
    id: 'v-1-2-03',
    character: '谢谢',
    pinyin: 'xiè xie',
    pinyinNumbered: 'xie4 xie5',
    meaning: 'thank you',
    tones: [4, 5],
    partOfSpeech: 'interjection',
    exampleSentences: [
      { chinese: '谢谢你！', pinyin: 'Xiè xie nǐ!', english: 'Thank you!' },
    ],
    stageId: 'stage-1',
    lessonId: 'lesson-1-2',
    tags: ['greetings', 'basic', 'polite'],
  },
  {
    id: 'v-1-2-04',
    character: '叫',
    pinyin: 'jiào',
    pinyinNumbered: 'jiao4',
    meaning: 'to be called, to call',
    tones: [4],
    partOfSpeech: 'verb',
    exampleSentences: [
      { chinese: '你叫什么名字？', pinyin: 'Nǐ jiào shénme míngzi?', english: 'What is your name?' },
    ],
    stageId: 'stage-1',
    lessonId: 'lesson-1-2',
    tags: ['introductions', 'verbs'],
  },
  {
    id: 'v-1-2-05',
    character: '是',
    pinyin: 'shì',
    pinyinNumbered: 'shi4',
    meaning: 'to be (am/is/are)',
    tones: [4],
    partOfSpeech: 'verb',
    exampleSentences: [
      { chinese: '我是学生。', pinyin: 'Wǒ shì xuéshēng.', english: 'I am a student.' },
    ],
    stageId: 'stage-1',
    lessonId: 'lesson-1-2',
    tags: ['basic', 'verbs', 'grammar'],
  },
  {
    id: 'v-1-2-06',
    character: '人',
    pinyin: 'rén',
    pinyinNumbered: 'ren2',
    meaning: 'person, people',
    tones: [2],
    partOfSpeech: 'noun',
    exampleSentences: [
      { chinese: '他是中国人。', pinyin: 'Tā shì Zhōngguó rén.', english: 'He is Chinese.' },
    ],
    stageId: 'stage-1',
    lessonId: 'lesson-1-2',
    tags: ['basic', 'people'],
  },
  {
    id: 'v-1-2-07',
    character: '名字',
    pinyin: 'míng zi',
    pinyinNumbered: 'ming2 zi5',
    meaning: 'name',
    tones: [2, 5],
    partOfSpeech: 'noun',
    exampleSentences: [
      { chinese: '你的名字很好听。', pinyin: 'Nǐ de míngzi hěn hǎotīng.', english: 'Your name sounds nice.' },
    ],
    stageId: 'stage-1',
    lessonId: 'lesson-1-2',
    tags: ['introductions', 'basic'],
  },
]

export const lesson2Grammar: GrammarPoint[] = [
  {
    id: 'g-1-2-01',
    pattern: 'Subject + 是 + Noun',
    patternChinese: '主语 + 是 + 名词',
    name: '是-sentences (to be)',
    explanation:
      'The verb 是 (shì) works like "am/is/are" in English. It connects a subject to a noun. Unlike English, there is no conjugation — 是 stays the same regardless of the subject. Note: 是 is NOT used with adjectives (we\'ll learn that pattern later).',
    examples: [
      { chinese: '我是学生。', pinyin: 'Wǒ shì xuéshēng.', english: 'I am a student.' },
      { chinese: '他是老师。', pinyin: 'Tā shì lǎoshī.', english: 'He is a teacher.' },
      { chinese: '她是中国人。', pinyin: 'Tā shì Zhōngguó rén.', english: 'She is Chinese.' },
    ],
    stageId: 'stage-1',
    lessonId: 'lesson-1-2',
  },
  {
    id: 'g-1-2-02',
    pattern: 'Subject + 叫 + Name',
    patternChinese: '主语 + 叫 + 名字',
    name: 'Introducing your name with 叫',
    explanation:
      '叫 (jiào) literally means "to call." When used for introductions, it means "to be called" or "my name is." This is the most common way to state or ask someone\'s name.',
    examples: [
      { chinese: '我叫小明。', pinyin: 'Wǒ jiào Xiǎo Míng.', english: 'My name is Xiao Ming.' },
      { chinese: '你叫什么名字？', pinyin: 'Nǐ jiào shénme míngzi?', english: 'What is your name?' },
    ],
    stageId: 'stage-1',
    lessonId: 'lesson-1-2',
  },
]

export const lesson2Exercises: ExerciseSet = {
  id: 'ex-1-2',
  lessonId: 'lesson-1-2',
  exercises: [
    {
      id: 'ex-1-2-01',
      lessonId: 'lesson-1-2',
      order: 1,
      type: 'multiple-choice',
      prompt: 'Choose the correct answer.',
      question: 'How do you say "hello" in Chinese?',
      options: ['再见', '谢谢', '你好', '名字'],
      correctIndex: 2,
    },
    {
      id: 'ex-1-2-02',
      lessonId: 'lesson-1-2',
      order: 2,
      type: 'multiple-choice',
      prompt: 'Choose the correct answer.',
      question: 'What does 再见 mean?',
      options: ['hello', 'thank you', 'sorry', 'goodbye'],
      correctIndex: 3,
    },
    {
      id: 'ex-1-2-03',
      lessonId: 'lesson-1-2',
      order: 3,
      type: 'fill-in-blank',
      prompt: 'Fill in the blank with the correct word.',
      sentence: '我___小明。(My name is Xiao Ming.)',
      blank: '___',
      answer: '叫',
      acceptableAnswers: ['叫'],
    },
    {
      id: 'ex-1-2-04',
      lessonId: 'lesson-1-2',
      order: 4,
      type: 'translation',
      prompt: 'Translate this sentence.',
      source: 'I am a student.',
      sourceLanguage: 'english',
      answer: '我是学生',
      acceptableAnswers: ['我是学生', '我是学生。'],
    },
    {
      id: 'ex-1-2-05',
      lessonId: 'lesson-1-2',
      order: 5,
      type: 'character-pinyin-match',
      prompt: 'Match each word with its correct pinyin.',
      pairs: [
        { character: '你好', pinyin: 'nǐ hǎo' },
        { character: '再见', pinyin: 'zài jiàn' },
        { character: '谢谢', pinyin: 'xiè xie' },
        { character: '名字', pinyin: 'míng zi' },
      ],
    },
    {
      id: 'ex-1-2-06',
      lessonId: 'lesson-1-2',
      order: 6,
      type: 'multiple-choice',
      prompt: 'Choose the correct answer.',
      question: 'Which sentence pattern is correct for "I am Chinese"?',
      options: ['我叫中国人', '我是中国人', '我好中国人', '我人中国'],
      correctIndex: 1,
    },
  ],
}

export const lesson2: Lesson = {
  id: 'lesson-1-2',
  stageId: 'stage-1',
  order: 2,
  title: 'Greetings & Introductions',
  titleChinese: '问候和介绍',
  description: 'Learn essential greetings and how to introduce yourself in Mandarin.',
  vocabularyIds: lesson2Vocabulary.map((v) => v.id),
  grammarIds: lesson2Grammar.map((g) => g.id),
  sections: [
    {
      type: 'introduction',
      title: 'Saying Hello',
      content:
        'Greetings are the first step in any conversation. In Chinese, the most common greeting is **你好** (nǐ hǎo), literally "you good." Unlike English, Chinese doesn\'t change greetings based on time of day — 你好 works anytime!',
    },
    {
      type: 'vocabulary',
      title: 'Essential Greetings',
      content: 'Master these three phrases and you can handle basic social situations anywhere in the Chinese-speaking world.',
      items: ['v-1-2-01', 'v-1-2-02', 'v-1-2-03'],
    },
    {
      type: 'grammar',
      title: 'The 是 (shì) Sentence',
      content:
        'The verb **是** (shì) is one of the most important words in Chinese. It works like "am/is/are" in English, but only to connect a subject with a **noun** (not an adjective).\n\nPattern: **Subject + 是 + Noun**\n\n- 我是学生。(Wǒ shì xuéshēng.) — I am a student.\n- 他是老师。(Tā shì lǎoshī.) — He is a teacher.',
      items: ['v-1-2-05'],
    },
    {
      type: 'vocabulary',
      title: 'Introducing Yourself',
      content: 'These words let you ask and tell names in Chinese.',
      items: ['v-1-2-04', 'v-1-2-06', 'v-1-2-07'],
    },
    {
      type: 'grammar',
      title: 'Using 叫 (jiào) for Names',
      content:
        '**叫** (jiào) means "to be called." Use it to introduce yourself or ask someone\'s name.\n\nPattern: **Subject + 叫 + Name**\n\n- 我叫小明。(Wǒ jiào Xiǎo Míng.) — My name is Xiao Ming.\n- 你叫什么名字？(Nǐ jiào shénme míngzi?) — What is your name?',
    },
    {
      type: 'dialogue',
      title: 'A Simple Introduction',
      content:
        '**A:** 你好！(Nǐ hǎo!) — Hello!\n**B:** 你好！(Nǐ hǎo!) — Hello!\n**A:** 你叫什么名字？(Nǐ jiào shénme míngzi?) — What is your name?\n**B:** 我叫小红。你呢？(Wǒ jiào Xiǎo Hóng. Nǐ ne?) — My name is Xiao Hong. And you?\n**A:** 我叫大卫。(Wǒ jiào Dàwèi.) — My name is David.\n**B:** 很高兴认识你！(Hěn gāoxìng rènshi nǐ!) — Nice to meet you!\n**A:** 我也很高兴。再见！(Wǒ yě hěn gāoxìng. Zài jiàn!) — Me too. Goodbye!',
    },
    {
      type: 'practice',
      title: 'Practice Time',
      content: 'Test your knowledge of greetings, introductions, and basic sentence patterns.',
    },
  ],
  exerciseSetId: 'ex-1-2',
}
