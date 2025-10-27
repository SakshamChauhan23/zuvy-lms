import AssessmentSessionPage from '@/page-components/adaptive-assessment/AssessmentSessionPage';

interface PageProps {
  params: Promise<{
    sessionId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { sessionId } = await params;
  return <AssessmentSessionPage sessionId={sessionId} />;
}
