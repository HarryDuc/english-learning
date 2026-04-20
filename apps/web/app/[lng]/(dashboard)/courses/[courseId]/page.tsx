import { notFound } from 'next/navigation';

import {
  getVocabularyCourseById,
  VocabularyCoursePage,
} from '../../../../../src/modules/vocabulary-course';

type CourseDetailPageProps = {
  params: { courseId: string };
};

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { courseId } = await params;
  const course = getVocabularyCourseById(courseId);

  if (!course) {
    notFound();
  }

  return <VocabularyCoursePage course={course} />;
}
