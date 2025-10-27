'use client';

import Link from 'next/link';
import {
  Sparkles,
  BarChart3,
  Settings,
  BookOpen,
  GraduationCap,
  ClipboardCheck,
  Trophy,
  Brain,
  Target,
  TrendingUp,
  Users,
  FileQuestion,
  ArrowRight,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  badge?: string;
  badgeVariant?: 'default' | 'secondary' | 'success' | 'warning';
  features: string[];
}

function FeatureCard({
  title,
  description,
  icon,
  href,
  badge,
  badgeVariant = 'default',
  features,
}: FeatureCardProps) {
  return (
    <Link href={href}>
      <Card className="p-6 hover:shadow-8dp transition-all duration-300 hover:scale-[1.02] cursor-pointer group h-full">
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              {icon}
            </div>
            {badge && (
              <Badge
                className={
                  badgeVariant === 'success'
                    ? 'bg-green-500 text-white'
                    : badgeVariant === 'warning'
                    ? 'bg-yellow-500 text-white'
                    : ''
                }
              >
                {badge}
              </Badge>
            )}
          </div>

          <div>
            <h3 className="font-heading text-h6 font-semibold mb-2 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-body2 text-muted-foreground mb-4">{description}</p>

            <ul className="space-y-2 mb-4">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center text-primary font-medium text-sm group-hover:gap-3 gap-2 transition-all">
              Explore
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}

export default function AdaptiveAssessmentHub() {
  const adminFeatures: FeatureCardProps[] = [
    {
      title: 'Question Bank & AI Generator',
      description: 'Create and manage questions with AI-powered generation',
      icon: <Sparkles className="h-6 w-6 text-primary" />,
      href: '/admin/questions',
      badge: 'AI Powered',
      badgeVariant: 'success',
      features: [
        'Manual question creation with rich editor',
        'AI question generation (Single/Bulk/Curriculum)',
        'Quality control review system',
        'Difficulty and topic management',
        'Search, filter, and organize questions',
      ],
    },
    {
      title: 'Assessment Management',
      description: 'Configure and manage adaptive assessments',
      icon: <Settings className="h-6 w-6 text-primary" />,
      href: '/admin/assessments',
      badge: 'Admin',
      features: [
        'Create custom assessment configurations',
        'Set time limits and passing scores',
        'Configure retry attempts and policies',
        'Topic-based question selection',
        'Duplicate and edit assessments',
      ],
    },
    {
      title: 'Analytics Dashboard',
      description: 'Monitor student performance and identify intervention opportunities',
      icon: <BarChart3 className="h-6 w-6 text-primary" />,
      href: '/admin/analytics',
      badge: 'Insights',
      badgeVariant: 'warning',
      features: [
        'Real-time performance metrics',
        'Student proficiency tracking',
        'Topic performance analysis with charts',
        'Intervention alerts for struggling students',
        'Export data for reporting',
      ],
    },
  ];

  const studentFeatures: FeatureCardProps[] = [
    {
      title: 'Student Dashboard',
      description: 'View available assessments and track your progress',
      icon: <GraduationCap className="h-6 w-6 text-primary" />,
      href: '/student/dashboard',
      badge: 'Student',
      features: [
        'Available assessments with details',
        'Resume in-progress assessments',
        'View completed assessment history',
        'Quick stats and performance overview',
        'Proficiency level tracking',
      ],
    },
    {
      title: 'Take Assessment',
      description: 'Interactive adaptive assessment experience',
      icon: <ClipboardCheck className="h-6 w-6 text-primary" />,
      href: '/student/assessment/session-1',
      badge: 'Interactive',
      badgeVariant: 'success',
      features: [
        'Adaptive difficulty adjustment',
        'Real-time timer and progress tracking',
        'Instant feedback with explanations',
        'Question navigation sidebar',
        'Offline-first with auto-sync',
      ],
    },
    {
      title: 'Assessment Results',
      description: 'Detailed analysis of your performance',
      icon: <Trophy className="h-6 w-6 text-primary" />,
      href: '/student/results/session-1',
      badge: 'Analysis',
      features: [
        'Overall score and proficiency level',
        'Topic-wise performance breakdown',
        'Question-by-question review',
        'Explanations and learning resources',
        'Downloadable performance report',
      ],
    },
  ];

  const keyCapabilities = [
    {
      icon: <Brain className="h-5 w-5" />,
      title: 'Adaptive Learning',
      description: 'Questions adjust to student proficiency in real-time',
    },
    {
      icon: <Sparkles className="h-5 w-5" />,
      title: 'AI-Powered',
      description: 'Generate questions automatically using advanced AI',
    },
    {
      icon: <Target className="h-5 w-5" />,
      title: 'Zone of Proximal Development',
      description: 'Keeps students in optimal learning zone',
    },
    {
      icon: <TrendingUp className="h-5 w-5" />,
      title: 'Real-time Analytics',
      description: 'Track performance and identify intervention needs',
    },
  ];

  return (
    <div className="w-full px-6 py-8 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="mb-12 text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
          <Sparkles className="h-4 w-4" />
          <span className="text-sm font-medium">Adaptive Assessment System</span>
        </div>
        <h1 className="font-heading text-h3 font-bold mb-4">
          Intelligent MCQ Assessment Platform
        </h1>
        <p className="text-body1 text-muted-foreground max-w-3xl mx-auto mb-8">
          A comprehensive adaptive assessment system with AI-powered question generation,
          real-time difficulty adjustment, and detailed analytics to optimize learning outcomes.
        </p>

        {/* Key Capabilities */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {keyCapabilities.map((capability, idx) => (
            <Card key={idx} className="p-4 bg-muted/50">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  {capability.icon}
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-sm mb-1">{capability.title}</h4>
                  <p className="text-xs text-muted-foreground">{capability.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Admin Features */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Users className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="font-heading text-h5 font-semibold">Admin Features</h2>
            <p className="text-body2 text-muted-foreground">
              Manage questions, assessments, and monitor student performance
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {adminFeatures.map((feature, idx) => (
            <FeatureCard key={idx} {...feature} />
          ))}
        </div>
      </div>

      {/* Student Features */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <GraduationCap className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="font-heading text-h5 font-semibold">Student Features</h2>
            <p className="text-body2 text-muted-foreground">
              Take assessments, track progress, and review detailed results
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studentFeatures.map((feature, idx) => (
            <FeatureCard key={idx} {...feature} />
          ))}
        </div>
      </div>

      {/* Technical Highlights */}
      <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-heading text-h6 font-semibold mb-4 flex items-center gap-2">
              <FileQuestion className="h-5 w-5 text-primary" />
              Technical Features
            </h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <span>
                  <strong>Adaptive Engine:</strong> Dynamic difficulty adjustment based on
                  performance
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <span>
                  <strong>Offline-First:</strong> IndexedDB storage with background sync
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <span>
                  <strong>Instant Feedback:</strong> Immediate explanations and learning resources
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <span>
                  <strong>Topic Rotation:</strong> Prevents consecutive same-topic questions
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-h6 font-semibold mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Integration
            </h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <span>
                  <strong>Multiple AI Providers:</strong> OpenAI, Anthropic, Google Gemini support
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <span>
                  <strong>Quality Control:</strong> Review and approve AI-generated questions
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <span>
                  <strong>Confidence Scoring:</strong> AI provides confidence levels for each
                  question
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <span>
                  <strong>Bulk Generation:</strong> Create multiple questions in one go
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-primary/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">
                📚 Comprehensive documentation available in project README files
              </p>
            </div>
            <div className="flex gap-3">
              <Link href="/admin/questions">
                <Button className="gap-2">
                  <Sparkles className="h-4 w-4" />
                  Try AI Generator
                </Button>
              </Link>
              <Link href="/student/dashboard">
                <Button variant="outline" className="gap-2">
                  <GraduationCap className="h-4 w-4" />
                  Student View
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Card>

      {/* Quick Links Footer */}
      <div className="mt-12 text-center">
        <p className="text-sm text-muted-foreground mb-4">Quick Navigation</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/admin/questions">
            <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
              Question Bank
            </Badge>
          </Link>
          <Link href="/admin/assessments">
            <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
              Assessments
            </Badge>
          </Link>
          <Link href="/admin/analytics">
            <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
              Analytics
            </Badge>
          </Link>
          <Link href="/student/dashboard">
            <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
              Student Dashboard
            </Badge>
          </Link>
          <Link href="/student/assessment/session-1">
            <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
              Take Assessment
            </Badge>
          </Link>
          <Link href="/student/results/session-1">
            <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
              View Results
            </Badge>
          </Link>
        </div>
      </div>
    </div>
  );
}
