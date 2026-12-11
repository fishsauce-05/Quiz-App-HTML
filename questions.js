const questionBank = {};
const webTeacherName = 'Hưng';
const cnxhTeacherName = 'Khánh';
const physicTeacherName = 'Einstein';
const tthcmTeacherName = 'Ninh';

function addQuestionBank(subjectId, bank) {
  if (Array.isArray(bank)) {
    questionBank[subjectId] = bank;
  }
}

addQuestionBank('web', typeof webQ === 'undefined' ? null : webQ);
addQuestionBank('htmlPractice', typeof htmlQ === 'undefined' ? null : htmlQ);
addQuestionBank('cssPractice', typeof cssQ === 'undefined' ? null : cssQ);
addQuestionBank('jsPractice', typeof jsQ === 'undefined' ? null : jsQ);
addQuestionBank('mysqlPractice', typeof mysqlQ === 'undefined' ? null : mysqlQ);
addQuestionBank('phpPractice', typeof phpQ === 'undefined' ? null : phpQ);
addQuestionBank('bootstrapPractice', typeof bootstrapQ === 'undefined' ? null : bootstrapQ);
addQuestionBank('jqueryPractice', typeof jqueryQ === 'undefined' ? null : jqueryQ);
addQuestionBank('cnxhPTIT', typeof cnxhPtitBank === 'undefined' ? null : cnxhPtitBank);
addQuestionBank('cnxhChapter1', typeof cnxhChapter1 === 'undefined' ? null : cnxhChapter1);
addQuestionBank('cnxhChapter2', typeof cnxhChapter2 === 'undefined' ? null : cnxhChapter2);
addQuestionBank('cnxhChapter3', typeof cnxhChapter3 === 'undefined' ? null : cnxhChapter3);
addQuestionBank('cnxhChapter4', typeof cnxhChapter4 === 'undefined' ? null : cnxhChapter4);
addQuestionBank('cnxhChapter5', typeof cnxhChapter5 === 'undefined' ? null : cnxhChapter5);
addQuestionBank('cnxhChapter6', typeof cnxhChapter6 === 'undefined' ? null : cnxhChapter6);
addQuestionBank('cnxhChapter7', typeof cnxhChapter7 === 'undefined' ? null : cnxhChapter7);
addQuestionBank('vludChapter1', typeof vlud1 === 'undefined' ? null : vlud1);
addQuestionBank('vludChapter2', typeof vlud2 === 'undefined' ? null : vlud2);
addQuestionBank('vludChapter3', typeof vlud3 === 'undefined' ? null : vlud3);
addQuestionBank('vludChapter4', typeof vlud4 === 'undefined' ? null : vlud4);
addQuestionBank('vludChapter5', typeof vlud5 === 'undefined' ? null : vlud5);
addQuestionBank('vludChapter6', typeof vlud6 === 'undefined' ? null : vlud6);
addQuestionBank('vludChapter7', typeof vlud7 === 'undefined' ? null : vlud7);
addQuestionBank('vludChapter8', typeof vlud8 === 'undefined' ? null : vlud8);
addQuestionBank('vludChapter9', typeof vlud9 === 'undefined' ? null : vlud9);
addQuestionBank('tthcmChapter1', typeof tthcmChapter1 === 'undefined' ? null : tthcmChapter1);
addQuestionBank('tthcmChapter2', typeof tthcmChapter2 === 'undefined' ? null : tthcmChapter2);
addQuestionBank('tthcmChapter3', typeof tthcmChapter3 === 'undefined' ? null : tthcmChapter3);
addQuestionBank('tthcmChapter4', typeof tthcmChapter4 === 'undefined' ? null : tthcmChapter4);
addQuestionBank('tthcmChapter5', typeof tthcmChapter5 === 'undefined' ? null : tthcmChapter5);
addQuestionBank('tthcmChapter6', typeof tthcmChapter6 === 'undefined' ? null : tthcmChapter6);

const webPracticeQuestionBankIds = [
  'htmlPractice',
  'cssPractice',
  'jsPractice',
  'mysqlPractice',
  'phpPractice',
  'bootstrapPractice',
  'jqueryPractice'
];

if (webPracticeQuestionBankIds.every(function(subjectId) {
  return Array.isArray(questionBank[subjectId]);
})) {
  questionBank.totalWebReview = webPracticeQuestionBankIds.flatMap(function(subjectId) {
    return questionBank[subjectId];
  });
}

const cnxhChapterQuestionBankIds = [
  'cnxhChapter1',
  'cnxhChapter2',
  'cnxhChapter3',
  'cnxhChapter4',
  'cnxhChapter5',
  'cnxhChapter6',
  'cnxhChapter7'
];

if (cnxhChapterQuestionBankIds.every(function(subjectId) {
  return Array.isArray(questionBank[subjectId]);
})) {
  questionBank.cnxhTotalReview = cnxhChapterQuestionBankIds.flatMap(function(subjectId) {
    return questionBank[subjectId];
  });
}

const vludChapterQuestionBankIds = [
  'vludChapter1',
  'vludChapter2',
  'vludChapter3',
  'vludChapter4',
  'vludChapter5',
  'vludChapter6',
  'vludChapter7',
  'vludChapter8',
  'vludChapter9'
];

if (vludChapterQuestionBankIds.every(function(subjectId) {
  return Array.isArray(questionBank[subjectId]);
})) {
  questionBank.vludTotalReview = vludChapterQuestionBankIds.flatMap(function(subjectId) {
    return questionBank[subjectId];
  });
}

const tthcmChapterQuestionBankIds = [
  'tthcmChapter1',
  'tthcmChapter2',
  'tthcmChapter3',
  'tthcmChapter4',
  'tthcmChapter5',
  'tthcmChapter6'
];

if (tthcmChapterQuestionBankIds.every(function(subjectId) {
  return Array.isArray(questionBank[subjectId]);
})) {
  questionBank.tthcmTotalReview = tthcmChapterQuestionBankIds.flatMap(function(subjectId) {
    return questionBank[subjectId];
  });
}

const subjectConfigs = [
  {
    id: 'web',
    name: 'Lập trình Web',
    shortName: 'WEB',
    description: 'HTML, CSS, JavaScript, PHP, SQL, XML, Bootstrap, jQuery',
    categoryPath: 'index/web.html',
    teacherName: webTeacherName
  },
  {
    id: 'totalWebReview',
    name: 'Tổng ôn web',
    shortName: 'ALL WEB',
    description: 'Trộn tất cả câu hỏi từ các bộ Practice',
    categoryPath: 'index/web.html',
    teacherName: webTeacherName
  },
  {
    id: 'htmlPractice',
    name: 'HTML Practice',
    shortName: 'HTML',
    description: 'HTML elements, attributes, links, lists, forms, media',
    categoryPath: 'index/web.html',
    teacherName: webTeacherName
  },
  {
    id: 'cssPractice',
    name: 'CSS Practice',
    shortName: 'CSS',
    description: 'CSS selectors, syntax, text, spacing, borders, positioning',
    categoryPath: 'index/web.html',
    teacherName: webTeacherName
  },
  {
    id: 'jsPractice',
    name: 'JavaScript Practice',
    shortName: 'JS',
    description: 'JavaScript syntax, functions, loops, arrays, events',
    categoryPath: 'index/web.html',
    teacherName: webTeacherName
  },
  {
    id: 'mysqlPractice',
    name: 'MySQL Practice',
    shortName: 'SQL',
    description: 'MySQL statements, queries, filters, joins, constraints',
    categoryPath: 'index/web.html',
    teacherName: webTeacherName
  },
  {
    id: 'phpPractice',
    name: 'PHP Practice',
    shortName: 'PHP',
    description: 'PHP syntax, variables, forms, files, functions, arrays',
    categoryPath: 'index/web.html',
    teacherName: webTeacherName
  },
  {
    id: 'bootstrapPractice',
    name: 'Bootstrap Practice',
    shortName: 'BOOT',
    description: 'Bootstrap grid, components, buttons, navbars, plugins',
    categoryPath: 'index/web.html',
    teacherName: webTeacherName
  },
  {
    id: 'jqueryPractice',
    name: 'jQuery Practice',
    shortName: 'JQ',
    description: 'jQuery selectors, methods, AJAX, events, animation',
    categoryPath: 'index/web.html',
    teacherName: webTeacherName
  },
  {
    id: 'cnxhPTIT',
    name: 'Chủ nghĩa xã hội khoa học PTIT',
    shortName: 'CNXH',
    description: 'Bộ câu hỏi Chủ nghĩa xã hội khoa học PTIT',
    categoryPath: 'index/cnxh.html',
    teacherName: cnxhTeacherName
  },
  {
    id: 'cnxhTotalReview',
    name: 'Total Review',
    shortName: 'TOTAL',
    description: 'Trộn toàn bộ câu hỏi từ chương 1-7',
    categoryPath: 'index/cnxh.html',
    teacherName: cnxhTeacherName
  },
  {
    id: 'cnxhChapter1',
    name: 'CNXH Chương 1',
    shortName: 'CH1',
    description: 'Chương 1 - Những vấn đề chung về chủ nghĩa xã hội khoa học',
    categoryPath: 'index/cnxh.html',
    teacherName: cnxhTeacherName
  },
  {
    id: 'cnxhChapter2',
    name: 'CNXH Chương 2',
    shortName: 'CH2',
    description: 'Chương 2 - Giai cấp công nhân và phong trào công nhân quốc tế',
    categoryPath: 'index/cnxh.html',
    teacherName: cnxhTeacherName
  },
  {
    id: 'cnxhChapter3',
    name: 'CNXH Chương 3',
    shortName: 'CH3',
    description: 'Chương 3 - Thời kỳ quá độ từ chủ nghĩa tư bản lên chủ nghĩa xã hội',
    categoryPath: 'index/cnxh.html',
    teacherName: cnxhTeacherName
  },
  {
    id: 'cnxhChapter4',
    name: 'CNXH Chương 4',
    shortName: 'CH4',
    description: 'Chương 4 - Dân chủ xã hội chủ nghĩa và Nhà nước xã hội chủ nghĩa',
    categoryPath: 'index/cnxh.html',
    teacherName: cnxhTeacherName
  },
  {
    id: 'cnxhChapter5',
    name: 'CNXH Chương 5',
    shortName: 'CH5',
    description: 'Chương 5 - Cơ cấu xã hội - giai cấp và liên minh giai cấp, tầng lớp',
    categoryPath: 'index/cnxh.html',
    teacherName: cnxhTeacherName
  },
  {
    id: 'cnxhChapter6',
    name: 'CNXH Chương 6',
    shortName: 'CH6',
    description: 'Chương 6 - Vấn đề dân tộc và tôn giáo trong thời kỳ quá độ',
    categoryPath: 'index/cnxh.html',
    teacherName: cnxhTeacherName
  },
  {
    id: 'cnxhChapter7',
    name: 'CNXH Chương 7',
    shortName: 'CH7',
    description: 'Chương 7 - Vấn đề gia đình trong thời kỳ quá độ',
    categoryPath: 'index/cnxh.html',
    teacherName: cnxhTeacherName
  },
  {
    id: 'vludTotalReview',
    name: 'Tổng ôn Vật lý ứng dụng',
    shortName: 'TOTAL',
    description: 'Trộn toàn bộ câu hỏi từ chương 1-9',
    categoryPath: 'index/vlud.html',
    teacherName: physicTeacherName
  },
  {
    id: 'vludChapter1',
    name: 'VLUD Chương 1',
    shortName: 'CH1',
    description: 'Chương 1 - Vật lý ứng dụng',
    categoryPath: 'index/vlud.html',
    teacherName: physicTeacherName
  },
  {
    id: 'vludChapter2',
    name: 'VLUD Chương 2',
    shortName: 'CH2',
    description: 'Chương 2 - Từ trường, cảm ứng điện từ, sóng điện từ',
    categoryPath: 'index/vlud.html',
    teacherName: physicTeacherName
  },
  {
    id: 'vludChapter3',
    name: 'VLUD Chương 3',
    shortName: 'CH3',
    description: 'Chương 3 - Sóng cơ học, giao thoa ánh sáng',
    categoryPath: 'index/vlud.html',
    teacherName: physicTeacherName
  },
  {
    id: 'vludChapter4',
    name: 'VLUD Chương 4',
    shortName: 'CH4',
    description: 'Chương 4 - Nhiễu xạ ánh sáng',
    categoryPath: 'index/vlud.html',
    teacherName: physicTeacherName
  },
  {
    id: 'vludChapter5',
    name: 'VLUD Chương 5',
    shortName: 'CH5',
    description: 'Chương 5 - Phân cực ánh sáng',
    categoryPath: 'index/vlud.html',
    teacherName: physicTeacherName
  },
  {
    id: 'vludChapter6',
    name: 'VLUD Chương 6',
    shortName: 'CH6',
    description: 'Chương 6 - Bức xạ nhiệt, quang điện, hiệu ứng Compton',
    categoryPath: 'index/vlud.html',
    teacherName: physicTeacherName
  },
  {
    id: 'vludChapter7',
    name: 'VLUD Chương 7',
    shortName: 'CH7',
    description: 'Chương 7 - Cơ học tương đối tính',
    categoryPath: 'index/vlud.html',
    teacherName: physicTeacherName
  },
  {
    id: 'vludChapter8',
    name: 'VLUD Chương 8',
    shortName: 'CH8',
    description: 'Chương 8 - Cơ học lượng tử',
    categoryPath: 'index/vlud.html',
    teacherName: physicTeacherName
  },
  {
    id: 'vludChapter9',
    name: 'VLUD Chương 9',
    shortName: 'CH9',
    description: 'Chương 9 - Nguyên tử hiđrô',
    categoryPath: 'index/vlud.html',
    teacherName: physicTeacherName
  },
  {
    id: 'tthcmTotalReview',
    name: 'Tổng ôn Tư tưởng Hồ Chí Minh',
    shortName: 'TOTAL',
    description: 'Trộn toàn bộ câu hỏi từ chương 1-6',
    categoryPath: 'index/tthcm.html',
    teacherName: tthcmTeacherName
  },
  {
    id: 'tthcmChapter1',
    name: 'TTHCM Chương 1',
    shortName: 'CH1',
    description: 'Chương 1 - Bộ câu hỏi ôn tập Tư tưởng Hồ Chí Minh',
    categoryPath: 'index/tthcm.html',
    teacherName: tthcmTeacherName
  },
  {
    id: 'tthcmChapter2',
    name: 'TTHCM Chương 2',
    shortName: 'CH2',
    description: 'Chương 2 - Bộ câu hỏi ôn tập Tư tưởng Hồ Chí Minh',
    categoryPath: 'index/tthcm.html',
    teacherName: tthcmTeacherName
  },
  {
    id: 'tthcmChapter3',
    name: 'TTHCM Chương 3',
    shortName: 'CH3',
    description: 'Chương 3 - Bộ câu hỏi ôn tập Tư tưởng Hồ Chí Minh',
    categoryPath: 'index/tthcm.html',
    teacherName: tthcmTeacherName
  },
  {
    id: 'tthcmChapter4',
    name: 'TTHCM Chương 4',
    shortName: 'CH4',
    description: 'Chương 4 - Bộ câu hỏi ôn tập Tư tưởng Hồ Chí Minh',
    categoryPath: 'index/tthcm.html',
    teacherName: tthcmTeacherName
  },
  {
    id: 'tthcmChapter5',
    name: 'TTHCM Chương 5',
    shortName: 'CH5',
    description: 'Chương 5 - Bộ câu hỏi ôn tập Tư tưởng Hồ Chí Minh',
    categoryPath: 'index/tthcm.html',
    teacherName: tthcmTeacherName
  },
  {
    id: 'tthcmChapter6',
    name: 'TTHCM Chương 6',
    shortName: 'CH6',
    description: 'Chương 6 - Bộ câu hỏi ôn tập Tư tưởng Hồ Chí Minh',
    categoryPath: 'index/tthcm.html',
    teacherName: tthcmTeacherName
  }
];

const subjects = subjectConfigs
  .filter(function(subject) {
    return Array.isArray(questionBank[subject.id]);
  })
  .map(function(subject) {
    return {
      id: subject.id,
      name: subject.name,
      shortName: subject.shortName,
      description: subject.description,
      categoryPath: subject.categoryPath,
      teacherName: subject.teacherName,
      questionCount: questionBank[subject.id].length
    };
  });

const questions = subjects.length ? questionBank[subjects[0].id] : [];
