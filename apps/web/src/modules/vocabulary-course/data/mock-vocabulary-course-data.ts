import {
  CourseCatalogItem,
  VocabularyCourseMockData,
} from '../types/vocabulary-course.types';

const toeicZeroToThreeHundred: VocabularyCourseMockData = {
  overview: {
    courseId: 'toeic-0-300',
    title: 'Từ vựng Toeic 0 - 300',
    subtitle: 'Nền tảng giao tiếp và công việc',
    level: 'Beginner',
    thumbnailColor: 'from-blue-500 to-indigo-600',
    totalWords: 680,
    completedWords: 120,
    totalLessons: 34,
    completedLessons: 6,
  },
  lessons: [
    { id: 'lesson-1', title: 'List 1', learnedWords: 20, totalWords: 20 },
    { id: 'lesson-2', title: 'List 2', learnedWords: 20, totalWords: 20 },
    { id: 'lesson-3', title: 'List 3', learnedWords: 20, totalWords: 20 },
    { id: 'lesson-4', title: 'List 4', learnedWords: 20, totalWords: 20 },
    { id: 'lesson-5', title: 'List 5', learnedWords: 20, totalWords: 20 },
    { id: 'lesson-6', title: 'List 6', learnedWords: 20, totalWords: 20 },
    { id: 'lesson-7', title: 'List 7', learnedWords: 0, totalWords: 20 },
  ],
  wordsByLesson: {
    'lesson-1': [
      {
        id: 'word-1',
        word: 'Help',
        pronunciation: '/help/',
        partOfSpeech: 'v',
        meaning: 'Giúp đỡ',
        example: 'Can you help me with this task?',
        isLearned: true,
      },
      {
        id: 'word-2',
        word: 'Company',
        pronunciation: '/ˈkʌm.pə.ni/',
        partOfSpeech: 'n',
        meaning: 'Công ty',
        example: 'I work for a software company.',
        isLearned: true,
      },
      {
        id: 'word-3',
        word: 'Read',
        pronunciation: '/riːd/',
        partOfSpeech: 'v',
        meaning: 'Đọc',
        example: 'I read reports every morning.',
        isLearned: true,
      },
      {
        id: 'word-4',
        word: 'Check',
        pronunciation: '/tʃek/',
        partOfSpeech: 'v',
        meaning: 'Kiểm tra',
        example: 'Please check your schedule.',
        isLearned: true,
      },
    ],
  },
  quizByLesson: {
    'lesson-1': [
      {
        id: 'quiz-1',
        prompt: 'Read',
        options: ['Uống', 'Đọc', 'Kiểm tra', 'Đặt trước'],
        correctAnswer: 'Đọc',
      },
    ],
  },
  flashcardsByLesson: {
    'lesson-1': [
      { id: 'pair-1', front: 'Drink', back: 'Uống' },
      { id: 'pair-2', front: 'Customer', back: 'Khách hàng' },
      { id: 'pair-3', front: 'Close', back: 'Đóng' },
      { id: 'pair-4', front: 'Job', back: 'Công việc' },
    ],
  },
  fillBlankByLesson: {
    'lesson-1': [
      {
        id: 'fill-1',
        prompt: 'Dịch từ này sang tiếng Anh: Công việc',
        expectedAnswer: 'job',
        hint: 'Từ có 3 ký tự',
      },
    ],
  },
  listeningByLesson: {
    'lesson-1': [
      {
        id: 'listen-1',
        audioLabel: 'Help',
        instruction: 'Bạn nghe thấy từ gì?',
        expectedAnswer: 'help',
      },
    ],
  },
};

const businessEmail: VocabularyCourseMockData = {
  overview: {
    courseId: 'business-email',
    title: 'Email công sở chuyên nghiệp',
    subtitle: 'Viết mail chuẩn và lịch sự',
    level: 'Intermediate',
    thumbnailColor: 'from-emerald-500 to-teal-600',
    totalWords: 420,
    completedWords: 84,
    totalLessons: 21,
    completedLessons: 4,
  },
  lessons: [
    { id: 'lesson-1', title: 'Opening Email', learnedWords: 20, totalWords: 20 },
    { id: 'lesson-2', title: 'Clarifying Request', learnedWords: 20, totalWords: 20 },
    { id: 'lesson-3', title: 'Follow-up', learnedWords: 20, totalWords: 20 },
    { id: 'lesson-4', title: 'Closing Email', learnedWords: 20, totalWords: 20 },
    { id: 'lesson-5', title: 'Apology Email', learnedWords: 4, totalWords: 20 },
  ],
  wordsByLesson: {
    'lesson-1': [
      {
        id: 'word-1',
        word: 'Regards',
        pronunciation: '/rɪˈɡɑːrdz/',
        partOfSpeech: 'n',
        meaning: 'Trân trọng',
        example: 'Best regards, Minh',
        isLearned: true,
      },
      {
        id: 'word-2',
        word: 'Schedule',
        pronunciation: '/ˈskedʒ.uːl/',
        partOfSpeech: 'n',
        meaning: 'Lịch trình',
        example: 'Please confirm your schedule.',
        isLearned: true,
      },
      {
        id: 'word-3',
        word: 'Confirm',
        pronunciation: '/kənˈfɜːrm/',
        partOfSpeech: 'v',
        meaning: 'Xác nhận',
        example: 'Could you confirm the meeting time?',
        isLearned: false,
      },
    ],
  },
  quizByLesson: {
    'lesson-1': [
      {
        id: 'quiz-1',
        prompt: 'Confirm',
        options: ['Xác nhận', 'Hủy', 'Dời lịch', 'Đính kèm'],
        correctAnswer: 'Xác nhận',
      },
    ],
  },
  flashcardsByLesson: {
    'lesson-1': [
      { id: 'pair-1', front: 'Regards', back: 'Trân trọng' },
      { id: 'pair-2', front: 'Schedule', back: 'Lịch trình' },
    ],
  },
  fillBlankByLesson: {
    'lesson-1': [
      {
        id: 'fill-1',
        prompt: 'Dịch từ này sang tiếng Anh: Xác nhận',
        expectedAnswer: 'confirm',
        hint: 'Bắt đầu bằng chữ c',
      },
    ],
  },
  listeningByLesson: {
    'lesson-1': [
      {
        id: 'listen-1',
        audioLabel: 'Regards',
        instruction: 'Bạn nghe thấy từ gì?',
        expectedAnswer: 'regards',
      },
    ],
  },
};

const travelCommunication: VocabularyCourseMockData = {
  overview: {
    courseId: 'travel-communication',
    title: 'Giao tiếp du lịch',
    subtitle: 'Từ vựng sân bay, khách sạn, nhà hàng',
    level: 'Elementary',
    thumbnailColor: 'from-orange-500 to-rose-500',
    totalWords: 360,
    completedWords: 36,
    totalLessons: 18,
    completedLessons: 2,
  },
  lessons: [
    { id: 'lesson-1', title: 'Airport Basics', learnedWords: 20, totalWords: 20 },
    { id: 'lesson-2', title: 'Hotel Check-in', learnedWords: 16, totalWords: 20 },
    { id: 'lesson-3', title: 'Restaurant Order', learnedWords: 0, totalWords: 20 },
  ],
  wordsByLesson: {
    'lesson-1': [
      {
        id: 'word-1',
        word: 'Boarding pass',
        pronunciation: '/ˈbɔːr.dɪŋ pæs/',
        partOfSpeech: 'n',
        meaning: 'Thẻ lên máy bay',
        example: 'Where is my boarding pass?',
        isLearned: true,
      },
      {
        id: 'word-2',
        word: 'Luggage',
        pronunciation: '/ˈlʌɡ.ɪdʒ/',
        partOfSpeech: 'n',
        meaning: 'Hành lý',
        example: 'My luggage is heavy.',
        isLearned: true,
      },
      {
        id: 'word-3',
        word: 'Delay',
        pronunciation: '/dɪˈleɪ/',
        partOfSpeech: 'n',
        meaning: 'Sự trì hoãn',
        example: 'The flight has a delay.',
        isLearned: false,
      },
    ],
  },
  quizByLesson: {
    'lesson-1': [
      {
        id: 'quiz-1',
        prompt: 'Luggage',
        options: ['Hành lý', 'Hộ chiếu', 'Khách sạn', 'Vé tàu'],
        correctAnswer: 'Hành lý',
      },
    ],
  },
  flashcardsByLesson: {
    'lesson-1': [{ id: 'pair-1', front: 'Delay', back: 'Sự trì hoãn' }],
  },
  fillBlankByLesson: {
    'lesson-1': [
      {
        id: 'fill-1',
        prompt: 'Dịch từ này sang tiếng Anh: Thẻ lên máy bay',
        expectedAnswer: 'boarding pass',
        hint: 'Gồm 2 từ',
      },
    ],
  },
  listeningByLesson: {
    'lesson-1': [
      {
        id: 'listen-1',
        audioLabel: 'Luggage',
        instruction: 'Nhập từ bạn vừa nghe',
        expectedAnswer: 'luggage',
      },
    ],
  },
};

export const vocabularyCourseMockDataById: Record<string, VocabularyCourseMockData> = {
  [toeicZeroToThreeHundred.overview.courseId]: toeicZeroToThreeHundred,
  [businessEmail.overview.courseId]: businessEmail,
  [travelCommunication.overview.courseId]: travelCommunication,
};

export const vocabularyCourseCatalogMockData: CourseCatalogItem[] = Object.values(
  vocabularyCourseMockDataById,
).map(course => ({
  courseId: course.overview.courseId,
  title: course.overview.title,
  subtitle: course.overview.subtitle,
  level: course.overview.level,
  thumbnailColor: course.overview.thumbnailColor,
  totalWords: course.overview.totalWords,
  completedWords: course.overview.completedWords,
  totalLessons: course.overview.totalLessons,
  completedLessons: course.overview.completedLessons,
}));

export const getVocabularyCourseById = (courseId: string) =>
  vocabularyCourseMockDataById[courseId];
