export type TranslationMapping = {
  type: string;
  englishPhrases: string[];
  chineseMap: {
    chars: string;
    translation: string;
    type: string;
    englishIndices: number[];
  }[];
};

export const translationMappings: Record<string, TranslationMapping> = {
  "孟子曰：「梓匠轮舆能与人规矩，不能使人巧。」": {
    type: "main",
    englishPhrases: [
      "Mencius", // 0
      "said", // 1
      ",", // 2
      "'", // 3
      "A carpenter", // 4
      "or", // 5
      "a carriage-maker", // 6
      "may", // 7
      "give", // 8
      "a man", // 9
      "the circle and square", // 10
      ",", // 11
      "but", // 12
      "cannot", // 13
      "make", // 14
      "him", // 15
      "skilful in the use of them", // 16
      ".", // 17
      "'", // 18
    ],
    chineseMap: [
      {
        chars: "孟子",
        translation: "Mencius",
        type: "name",
        englishIndices: [0],
      },
      { chars: "曰", translation: "said", type: "verb", englishIndices: [1] },
      {
        chars: "：",
        translation: "",
        type: "punctuation",
        englishIndices: [2],
      },
      {
        chars: '"',
        translation: "",
        type: "punctuation",
        englishIndices: [3],
      },
      {
        chars: "梓匠",
        translation: "carpenter",
        type: "noun",
        englishIndices: [4],
      },
      {
        chars: "轮舆",
        translation: "carriage-maker",
        type: "noun",
        englishIndices: [5, 6],
      },
      {
        chars: "能",
        translation: "can/may",
        type: "verb",
        englishIndices: [7],
      },
      { chars: "与", translation: "give", type: "verb", englishIndices: [8] },
      {
        chars: "人",
        translation: "person",
        type: "noun",
        englishIndices: [9],
      },
      {
        chars: "规矩",
        translation: "compass/square",
        type: "noun",
        englishIndices: [10],
      },
      {
        chars: "，",
        translation: "",
        type: "punctuation",
        englishIndices: [11],
      },
      {
        chars: "不能",
        translation: "cannot",
        type: "verb",
        englishIndices: [12, 13],
      },
      {
        chars: "使",
        translation: "make",
        type: "verb",
        englishIndices: [14],
      },
      { chars: "人", translation: "him", type: "noun", englishIndices: [15] },
      {
        chars: "巧",
        translation: "skillful",
        type: "adjective",
        englishIndices: [16],
      },
      {
        chars: "。",
        translation: "",
        type: "punctuation",
        englishIndices: [17],
      },
      {
        chars: '"',
        translation: "",
        type: "punctuation",
        englishIndices: [18],
      },
    ],
  },
  "尹氏曰：'规矩，法度可告者也。巧则在其人，虽大匠亦末如之何也已。盖下学可以言传，上达必由心悟，庄周所论斫轮之意盖如此。'":
    {
      type: "commentary",
      englishPhrases: [
        "Mr. Yin", // 0
        "said", // 1
        ":", // 2
        "'", // 3
        "The compass and square", // 4
        ",", // 5
        "these rules and measures", // 6
        "can be", // 7
        "taught", // 8
        "to others", // 9
        ".", // 10
        "Skill", // 11
        ",", // 12
        "however", // 13
        ",", // 14
        "lies", // 15
        "within", // 16
        "the person himself", // 17
        ",", // 18
        "and even", // 19
        "a master craftsman", // 20
        "cannot", // 21
        "do anything", // 22
        "about it", // 23
        ".", // 24
        "Generally speaking", // 25
        ",", // 26
        "lower learning", // 27
        "can be", // 28
        "transmitted", // 29
        "through words", // 30
        ",", // 31
        "but", // 32
        "higher understanding", // 33
        "must", // 34
        "come from", // 35
        "inner realization", // 36
        ".", // 37
        "This", // 38
        "is roughly", // 39
        "the meaning", // 40
        "of", // 41
        "Zhuangzi's", // 42
        "discussion", // 43
        "about", // 44
        "wheel-making", // 45
        ".", // 46
        "'", // 47
      ],
      chineseMap: [
        {
          chars: "尹氏",
          translation: "Mr. Yin",
          type: "name",
          englishIndices: [0],
        },
        {
          chars: "曰",
          translation: "said",
          type: "verb",
          englishIndices: [1],
        },
        {
          chars: "：",
          translation: "",
          type: "punctuation",
          englishIndices: [2],
        },
        {
          chars: "'",
          translation: "",
          type: "punctuation",
          englishIndices: [3],
        },
        {
          chars: "规矩",
          translation: "compass/square",
          type: "noun",
          englishIndices: [4],
        },
        {
          chars: "，",
          translation: "",
          type: "punctuation",
          englishIndices: [5],
        },
        {
          chars: "法度",
          translation: "rules/measures",
          type: "noun",
          englishIndices: [6],
        },
        {
          chars: "可",
          translation: "can be",
          type: "verb",
          englishIndices: [7],
        },
        {
          chars: "告",
          translation: "taught",
          type: "verb",
          englishIndices: [8],
        },
        {
          chars: "者",
          translation: "to others",
          type: "particle",
          englishIndices: [9],
        },
        {
          chars: "也",
          translation: "",
          type: "particle",
          englishIndices: [10],
        },
        {
          chars: "。",
          translation: "",
          type: "punctuation",
          englishIndices: [10],
        },
        {
          chars: "巧",
          translation: "skill",
          type: "noun",
          englishIndices: [11],
        },
        {
          chars: "则",
          translation: "however",
          type: "particle",
          englishIndices: [12, 13],
        },
        {
          chars: "在",
          translation: "lies within",
          type: "verb",
          englishIndices: [15, 16],
        },
        {
          chars: "其",
          translation: "his/the",
          type: "pronoun",
          englishIndices: [17],
        },
        {
          chars: "人",
          translation: "person",
          type: "noun",
          englishIndices: [17],
        },
        {
          chars: "，",
          translation: "",
          type: "punctuation",
          englishIndices: [18],
        },
        {
          chars: "虽",
          translation: "even",
          type: "particle",
          englishIndices: [19],
        },
        {
          chars: "大匠",
          translation: "master craftsman",
          type: "noun",
          englishIndices: [20],
        },
        {
          chars: "亦",
          translation: "also",
          type: "particle",
          englishIndices: [21],
        },
        {
          chars: "末",
          translation: "cannot",
          type: "verb",
          englishIndices: [21],
        },
        {
          chars: "如之何",
          translation: "do anything about it",
          type: "phrase",
          englishIndices: [22, 23],
        },
        {
          chars: "也已",
          translation: "",
          type: "particle",
          englishIndices: [24],
        },
        {
          chars: "。",
          translation: "",
          type: "punctuation",
          englishIndices: [24],
        },
        {
          chars: "盖",
          translation: "generally",
          type: "particle",
          englishIndices: [25],
        },
        {
          chars: "下学",
          translation: "lower learning",
          type: "noun",
          englishIndices: [27],
        },
        {
          chars: "可以",
          translation: "can be",
          type: "verb",
          englishIndices: [28],
        },
        {
          chars: "言传",
          translation: "transmitted by words",
          type: "verb",
          englishIndices: [29, 30],
        },
        {
          chars: "，",
          translation: "",
          type: "punctuation",
          englishIndices: [31],
        },
        {
          chars: "上达",
          translation: "higher understanding",
          type: "noun",
          englishIndices: [33],
        },
        {
          chars: "必",
          translation: "must",
          type: "adverb",
          englishIndices: [34],
        },
        {
          chars: "由",
          translation: "come from",
          type: "verb",
          englishIndices: [35],
        },
        {
          chars: "心悟",
          translation: "inner realization",
          type: "noun",
          englishIndices: [36],
        },
        {
          chars: "，",
          translation: "",
          type: "punctuation",
          englishIndices: [37],
        },
        {
          chars: "庄周",
          translation: "Zhuangzi",
          type: "name",
          englishIndices: [42],
        },
        {
          chars: "所",
          translation: "",
          type: "particle",
          englishIndices: [43],
        },
        {
          chars: "论",
          translation: "discussion",
          type: "verb",
          englishIndices: [43],
        },
        {
          chars: "斫轮",
          translation: "wheel-making",
          type: "noun",
          englishIndices: [45],
        },
        {
          chars: "之",
          translation: "of",
          type: "particle",
          englishIndices: [41],
        },
        {
          chars: "意",
          translation: "meaning",
          type: "noun",
          englishIndices: [40],
        },
        {
          chars: "盖",
          translation: "roughly",
          type: "particle",
          englishIndices: [39],
        },
        {
          chars: "如此",
          translation: "like this",
          type: "phrase",
          englishIndices: [38],
        },
        {
          chars: "。",
          translation: "",
          type: "punctuation",
          englishIndices: [46],
        },
        {
          chars: "'",
          translation: "",
          type: "punctuation",
          englishIndices: [47],
        },
      ],
    },
};
