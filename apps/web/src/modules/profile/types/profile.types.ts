export type ProfileStatus = 'active' | 'inactive' | 'pending';

export type UserProfile = {
  id: string;
  fullName: string;
  displayName: string;
  email: string;
  phone: string;
  role: string;
  level: string;
  status: ProfileStatus;
  isEmailVerified: boolean;
  joinedAt: string;
  lastLoginAt: string;
  avatarFallback: string;
  bio: string;
};

export type LearningSummary = {
  totalCourses: number;
  activeCourses: number;
  completedCourses: number;
  totalLessons: number;
  completedLessons: number;
  totalVocabularyTarget: number;
  learnedVocabulary: number;
  weeklyStudyHours: number;
  streakDays: number;
};

export type CourseProgress = {
  id: string;
  title: string;
  level: string;
  completedLessons: number;
  totalLessons: number;
  description: string;
};

export type RecentActivity = {
  id: string;
  title: string;
  occurredAt: string;
  score?: number;
  duration?: string;
};

export type Badge = {
  id: string;
  name: string;
  description: string;
  earnedAt: string;
};

export type SecuritySession = {
  id: string;
  deviceName: string;
  browser: string;
  location: string;
  isCurrent: boolean;
  lastActiveAt: string;
};

export type ProfileMockData = {
  user: UserProfile;
  learningSummary: LearningSummary;
  courses: CourseProgress[];
  recentActivities: RecentActivity[];
  badges: Badge[];
  securitySessions: SecuritySession[];
};
