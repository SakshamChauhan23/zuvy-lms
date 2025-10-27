# 🎓 Adaptive Assessment System - Complete Documentation

## 📋 Overview

A production-ready, adaptive MCQ assessment platform with intelligent difficulty adjustment, instant feedback, comprehensive analytics, and session management.

### ✨ Key Features

- **Adaptive Difficulty Engine**: Questions adjust based on student performance (+1/-1 difficulty)
- **Instant Feedback**: Educational explanations with distractor rationales
- **Question Bank Management**: Full CRUD for questions with difficulty levels
- **Assessment Configuration**: Flexible assessment creation with topic selection
- **Student Dashboard**: Track progress, resume sessions, view results
- **Analytics Dashboard**: Performance metrics, topic analysis, intervention alerts
- **Session Management**: Save/resume progress, time tracking
- **Professional UI**: Tailwind CSS, shadcn/ui components, responsive design

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd zuvy-nexus-admin

# Install dependencies (if not already done)
npm install

# Start development server
npm run dev

# Server runs on http://localhost:8081
```

### First-Time Setup

The application comes with mock data pre-loaded. No database setup required for development!

---

## 📍 Application Routes

### Admin Routes (Instructor/Mentor Access)

| Route | Purpose | Features |
|-------|---------|----------|
| `/admin/questions` | Question Bank | Create, edit, delete questions with difficulty levels |
| `/admin/assessments` | Assessment Management | Configure assessments, set topics, time limits |
| `/admin/analytics` | Analytics Dashboard | Student performance, topic analysis, alerts |

### Student Routes

| Route | Purpose | Features |
|-------|---------|----------|
| `/student/dashboard` | Student Dashboard | View available assessments, resume in-progress |
| `/student/assessment/[sessionId]` | Take Assessment | Adaptive questions, instant feedback, timer |
| `/student/results/[sessionId]` | View Results | Detailed breakdown, topic analysis, review |

---

## 🎮 Feature Walkthrough

### 1. Creating Questions (Admin)

**Route:** `/admin/questions`

**Steps:**
1. Click "Create Question"
2. Fill in details:
   - Question text
   - Answer options (mark correct with star)
   - Difficulty level (1-10 slider)
   - Topic and subtopic
   - Explanation (why correct answer is right)
   - Distractor rationales (why wrong answers are tempting)
3. Save question

**Best Practices:**
- Create 10+ questions per difficulty level per topic
- Write clear, concise explanations
- Add helpful distractor rationales
- Use appropriate difficulty ratings

### 2. Creating Assessments (Admin)

**Route:** `/admin/assessments`

**Steps:**
1. Click "Create Assessment"
2. Configure:
   - Title and description
   - Select topics to test
   - Number of questions (5-50)
   - Time limit (10-180 minutes)
   - Passing score (0-100%)
   - Retry settings
   - Feedback options
3. Save configuration

**Recommendations:**
- 15 questions = ~30 minutes
- Select 2-3 topics for balanced coverage
- Set passing score at 60-70%
- Enable instant feedback for learning

### 3. Taking Assessments (Student)

**Route:** `/student/dashboard` → Start Assessment

**Flow:**
1. View available assessments
2. Click "Start Assessment"
3. Answer questions one-by-one
4. Get instant feedback after each answer
5. See difficulty adjust automatically
6. Complete all questions
7. View detailed results

**Features:**
- Adaptive difficulty (starts at level 5)
- Timer with countdown
- Progress tracking
- Sidebar navigation
- Resume capability

### 4. Viewing Results (Student)

**Route:** `/student/results/[sessionId]`

**What You See:**
- Overall score and pass/fail status
- Topic-wise performance breakdown
- Question-by-question review
- Explanations for missed questions
- Personalized recommendations

### 5. Monitoring Performance (Admin)

**Route:** `/admin/analytics`

**Insights Available:**
- Total students and average scores
- Proficiency distribution (Basic/Intermediate/Advanced)
- Student performance table (sortable, filterable)
- Topic performance charts
- Intervention alerts for struggling students

---

## 🧠 How the Adaptive Engine Works

### Difficulty Adjustment Algorithm

```
Starting Difficulty: 5/10
Correct Answer → Difficulty + 1 (max 10)
Incorrect Answer → Difficulty - 1 (min 1)
```

### Topic Rotation

- No consecutive questions from the same topic
- Balanced distribution across selected topics
- 20-question history window (no repeats)

### Proficiency Estimation

After 5 questions, the system estimates:
- **Basic**: <60% accuracy
- **Intermediate**: 60-80% accuracy
- **Advanced**: >80% accuracy

---

## 📦 Tech Stack

### Core Framework
- **Next.js 15** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety

### UI Components
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **Radix UI** - Accessible primitives
- **Lucide Icons** - Icon library
- **Recharts** - Charts and graphs

### Form & Validation
- **React Hook Form** - Form management
- **Zod** - Schema validation

### State Management
- **TanStack React Query** - Server state
- **React Context** - Client state

---

## 📂 Project Structure

```
src/
├── app/                                    # Next.js routes
│   ├── admin/
│   │   ├── questions/                      # Question Bank
│   │   ├── assessments/                    # Assessment Config
│   │   └── analytics/                      # Analytics Dashboard
│   └── student/
│       ├── dashboard/                      # Student Dashboard
│       ├── assessment/[sessionId]/         # Take Assessment
│       └── results/[sessionId]/            # View Results
│
├── components/
│   ├── ui/                                 # Base UI components (40+)
│   └── adaptive-assessment/                # Feature components
│       ├── QuestionDisplay.tsx
│       ├── FeedbackPanel.tsx
│       ├── TimerWidget.tsx
│       ├── ProgressIndicator.tsx
│       ├── QuestionEditor.tsx
│       ├── AssessmentConfigForm.tsx
│       └── analytics/
│           ├── PerformanceMetrics.tsx
│           ├── StudentPerformanceTable.tsx
│           ├── TopicPerformanceChart.tsx
│           └── InterventionAlerts.tsx
│
├── page-components/                        # Container components
│   └── adaptive-assessment/
│       ├── AssessmentSessionPage.tsx
│       ├── QuestionBankPage.tsx
│       ├── AssessmentManagementPage.tsx
│       ├── StudentDashboardPage.tsx
│       ├── AssessmentResultsPage.tsx
│       └── AnalyticsDashboardPage.tsx
│
├── lib/
│   ├── adaptive-engine.ts                  # Difficulty algorithm
│   └── utils.ts                            # Helper functions
│
└── types/
    ├── adaptive-assessment.ts              # TypeScript types
    ├── mock-adaptive-data.ts               # Mock data
    └── index.ts                            # Existing types
```

---

## 🎨 Design System

### Typography
- Headings: `text-h1` to `text-h5`
- Body: `text-body1`, `text-body2`
- Custom font scale

### Colors
- Primary: Blue (`bg-primary`)
- Success: Green (`bg-success`)
- Warning: Yellow (`bg-warning`)
- Destructive: Red (`bg-destructive`)

### Spacing
- Base: 4px
- Common: 8px, 16px, 24px, 32px
- Consistent throughout

### Components
- Cards with hover effects (`shadow-4dp`, `shadow-8dp`)
- Badges for status indicators
- Progress bars for tracking
- Buttons with icon support

---

## 🔧 Configuration

### Assessment Defaults

Located in `src/types/adaptive-assessment.ts`:

```typescript
const DEFAULT_CONFIG: AdaptiveEngineConfig = {
  startingDifficulty: 5,
  difficultyIncrementCorrect: 1,
  difficultyDecrementIncorrect: 1,
  maxConsecutiveSameTopic: 1,
  questionHistoryWindow: 20,
  proficiencyEstimationThreshold: 5,
};
```

### Mock Data

Mock questions and configurations in:
- `src/types/mock-adaptive-data.ts`

To add more mock questions, follow the pattern in this file.

---

## 📊 Data Models

### Key Interfaces

**AdaptiveQuestion:**
```typescript
{
  id: string
  questionText: string
  options: QuestionOption[]
  difficulty: 1-10
  topic: string
  explanation: string
  correctAnswerIds: string[]
}
```

**AssessmentSession:**
```typescript
{
  id: string
  studentId: string
  questions: AdaptiveQuestion[]
  currentQuestionIndex: number
  score: number
  timeRemaining: number
  status: 'in-progress' | 'completed'
}
```

**Full type definitions:** `src/types/adaptive-assessment.ts`

---

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Environment Variables (if needed)

Create `.env.local`:

```
# API endpoints (when ready)
NEXT_PUBLIC_API_URL=your-api-url

# Feature flags
NEXT_PUBLIC_ENABLE_ANALYTICS=true
```

### Deployment Platforms

**Recommended:**
- Vercel (optimized for Next.js)
- Netlify (already configured with `@netlify/plugin-nextjs`)
- AWS Amplify
- Docker container

### Database Integration (Future)

Current: Mock data in memory

Production: Replace with:
- PostgreSQL for relational data
- Redis for caching/sessions
- S3 for file uploads

API routes to implement:
- `POST /api/questions` - Create question
- `GET /api/assessments` - List assessments
- `POST /api/sessions` - Start session
- `PUT /api/sessions/:id` - Update progress
- `GET /api/analytics` - Fetch metrics

---

## 🧪 Testing Checklist

### Before Deployment

- [ ] Test all 6 routes load correctly
- [ ] Create a question in Question Bank
- [ ] Create an assessment in Assessment Management
- [ ] Start an assessment from Student Dashboard
- [ ] Answer questions and see adaptive difficulty
- [ ] Complete assessment and view results
- [ ] Check analytics dashboard loads
- [ ] Test responsive design on mobile
- [ ] Verify all buttons and actions work
- [ ] Check loading states
- [ ] Test error scenarios

### Performance

- [ ] Page load times <2s
- [ ] Question evaluation <100ms
- [ ] Smooth animations and transitions
- [ ] No console errors

---

## 📚 Additional Resources

### Learning Pedagogy

Based on research-backed principles:
- **Zone of Proximal Development** (Vygotsky)
- **Immediate Corrective Feedback** (Hattie)
- **Mastery Learning** (Bloom)

### Future Enhancements

**Phase 8 - Offline-First:**
- IndexedDB for local storage
- Background sync
- Question pre-caching
- Better connectivity handling

**Additional Features:**
- Question import/export (CSV, JSON)
- AI-generated questions
- Video explanations
- Collaborative learning
- Gamification (badges, leaderboards)
- Mobile app (React Native)

---

## 🐛 Troubleshooting

### Common Issues

**Port 8081 already in use:**
```bash
lsof -ti :8081 | xargs kill -9
npm run dev
```

**TypeScript errors:**
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

**Dependencies issues:**
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 📝 License

[Your License Here]

---

## 👥 Contributors

- Your Team

---

## 📞 Support

For issues or questions:
- GitHub Issues: [link]
- Email: [email]
- Documentation: [link]

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
