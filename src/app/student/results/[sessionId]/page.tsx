import AssessmentResultsPage from '@/page-components/adaptive-assessment/AssessmentResultsPage';

interface PageProps {
  params: Promise<{
    sessionId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { sessionId } = await params;
  return <AssessmentResultsPage sessionId={sessionId} />;
}
