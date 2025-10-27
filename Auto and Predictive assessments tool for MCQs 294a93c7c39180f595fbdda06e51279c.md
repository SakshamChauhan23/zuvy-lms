# Auto and Predictive assessments tool for MCQs

Progress: 0
Created time: October 22, 2025 11:47 AM
Priority: P0
Created by: Saksham Chauhan
Product: Zuvy (https://www.notion.so/Zuvy-192a93c7c3918042a535ff0f1704a870?pvs=21)
Tech Lead: Arunesh Dhar
Designer(s): Narendra Singh
Total Time: 1
Deadline: October 23, 2025
Stage: Design
: Saksham Chauhan

## Working Prototype

[https://adaptive-insight-assess.lovable.app/](https://adaptive-insight-assess.lovable.app/)

We're building an intelligent MCQ assessment system where questions adapt to student proficiency in real-time, feedback is immediate and contextual, and mentors receive actionable insights without manual grading.

**What This Solves:**

- Students get personalised difficulty that keeps them engaged
- Instant, educational feedback transforms wrong answers into learning moments
- Mentors focus on intervention instead of grading
- Platform scales with a consistent architecture for all question types

**Current State Problems**

**For Students:**

- Fixed difficulty frustrates both advanced learners (too easy) and struggling students (too hard)
- Network failures on 2G connections lose progress and waste limited data
- No explanation for wrong answers means repeating the same mistakes
- No guidance on what to study next

**For Platform:**

- Current AI question generation lacks quality control
- Separate evaluation logic for each question type creates maintenance burden
- Cannot scale personalised learning
- Blocks AI Interviewer feature integration

### Student Workflow

/Users/apple/Zuvy Landing Page/Zuvy-AI/zuvy-nexus-admin/Student Workflow.png

---

## 2. Why: Pedagogy Rationale

### Learning Science Principles

**Zone of Proximal Development (Vygotsky)**

Adaptive difficulty keeps students in their optimal learning zone—challenging enough to promote growth, achievable enough to prevent frustration. Our system adjusts within 3 questions to find this zone.

**Immediate Corrective Feedback (Hattie)**

Research shows feedback is most effective when immediate and specific. Our < 2-second evaluation with contextual explanations maximises learning from mistakes.

**Mastery Learning (Bloom)**

Students progress when they demonstrate proficiency, not just completion. Our proficiency estimation ensures advancement requires understanding, not just finishing questions.

**Metacognitive Awareness**

Visual difficulty indicators and progress tracking help students understand their learning journey, building self-awareness and ownership.

---

## How: Technical Approach

### Architecture

**Component Layer:**

```
┌─────────────────────────────────────┐
│     STUDENT INTERFACE               │
│  (Mobile App / Web)                 │
└──────────────┬──────────────────────┘
               ↓
┌──────────────────────────────────────┐
│   ASSESSMENT ORCHESTRATOR            │
│  • Session management                │
│  • Workflow state machine            │
│  • Error recovery                    │
└──────────────┬───────────────────────┘
               ↓
    ┌──────────┴──────────┐
    ↓                     ↓
┌──────────┐      ┌──────────────┐
│ Question │      │ Submission   │
│ Manager  │      │ Processor    │
│          │      │              │
│ Adaptive │      │ Validation   │
│ selection│      │ Storage      │
└────┬─────┘      └──────┬───────┘
     │                   │
     │                   ↓
     │           ┌───────────────┐
     │           │ MCQ Evaluator │
     │           │ Plugin        │
     │           │               │
     │           │ • Check answer│
     │           │ • Score       │
     │           └───────┬───────┘
     │                   │
     │                   ↓
     │           ┌───────────────┐
     │           │  Feedback     │
     │           │  Generator    │
     │           │               │
     │           │ • Explanation │
     │           │               │ 
     └───────────┴───────┬───────┘
                         │
                         ↓
                 ┌───────────────┐
                 │  Analytics    │
                 │  Aggregator   │
                 │               │
                 │ • Student     │
                 │   metrics     │
                 │               │
                 │               │
                 └───────────────┘

```

---

## User Stories, Acceptance Criteria & Edge Cases

### Epic 1: Adaptive Question Selection

### Story 1.1: Initial Difficulty Calibration

**User Story:**

As a new student taking my first assessment, I want the system to quickly find my proficiency level based on the baseline assessment so subsequent questions match my ability without wasting time on too-easy or too-hard questions.

| **Acceptance Criteria** | **Validation Method** |
| --- | --- |
| First question presented at medium difficulty (level 5/10) | Verify in logs that session_start questions default to level 5 |
| Second question adjusts ±2 levels based on first answer | Test: Correct answer → level 7 question; Incorrect → level 3 |
| Third question refines within ±1 level of second | Test: Track difficulty progression across 3 questions |
| System estimates proficiency tier by question 5 | Verify proficiency_estimate field populated after Q5 |
| Student cannot manually select or see difficulty number | UI verification: No difficulty selector visible |

| **Edge Case** | **Expected Behavior** |
| --- | --- |
| All medium questions answered correctly quickly | Jump to level 7, skipping level 6 (accelerated progression) |
| First question fails to load due to network | Display cached level 4 backup question, log incident for retry |
| Student abandons after 2 questions | Next session resumes at last estimated level (stored in student profile) |
| Network timeout during question fetch | Show offline indicator, allow retry button, preserve session state |

---

### Story 1.2: Dynamic Difficulty Adjustment During Assessment

**User Story:**

As a student progressing through an assessment, I want the question difficulty to adapt to my performance so I stay challenged without becoming overwhelmed or bored.

| **Acceptance Criteria** | **Validation Method** |
| --- | --- |
| Correct answer increases next difficulty by +1 level | Test across all difficulty levels (1-10) |
| Incorrect answer decreases next difficulty by -1 level | Test across all difficulty levels |
| No more than ±1 difficulty change per question | Test rapid correct-incorrect patterns, verify smooth transitions |
| Visual progress indicator updates after each answer | UI test: Progress bar reflects current position in assessment |

| **Edge Case** | **Expected Behavior** |
| --- | --- |
| Student at maximum difficulty (10/10) answers correctly | Remain at level 10, select harder topics/concepts within that tier |
| Student at minimum difficulty (1/10) answers incorrectly | Remain at level 1 |
| Network interruption mid-assessment | Save current difficulty state locally, resume at same level when reconnected |
| All questions at current difficulty exhausted | Draw from ±1 adjacent level, notify student "Challenging you with nearby difficulty" |

---

### Story 1.3: Topic Coverage & Question Rotation

**User Story:**

As a student taking MCQ over time, I want to see varied questions across topics without repetition so I can demonstrate a comprehensive understanding.

| **Acceptance Criteria** | **Validation Method** |
| --- | --- |
| Minimum 3 topics covered per MCQ (if available) | Query test plan, verify topic distribution |
| Each topic gets proportional question allocation | 15-question assessment with 3 topics = 5 questions each |
| Same topic questions not consecutive | Verify question sequence never has 2+ same-topic adjacent |
| Student sees maximum 20% previously encountered questions | Track question_history per student, verify 80% new questions |
| Question exposure tracked per student across sessions | Database: student_question_history table maintains 20-question rolling window |

| **Edge Case** | **Expected Behavior** |
| --- | --- |
| Insufficient questions in topic at student's difficulty | Draw from ±1 difficulty level, flag topic for content creation |
| Student retakes same assessment within 7 days | Serve different question set with same difficulty profile and topic mix |
| New topic added to curriculum mid-cohort | All students see new topic questions in next assessment, weighted equally |
| Question marked invalid after student submission | Exclude from scoring, provide replacement question, note in results |
| Topic removed from active curriculum | Skip gracefully, redistribute questions to remaining topics |

---

### Epic 2: Instant Evaluation & Feedback

### Story 2.1: Immediate Answer Evaluation

**User Story:**

As a student submitting an MCQ answer, I want immediate feedback on correctness so I know my result without waiting and can learn from mistakes right away.

| **Acceptance Criteria** | **Validation Method** |
| --- | --- |
| Evaluation completes in <100ms (p95 latency) | Performance monitoring: Track evaluation_duration_ms metric |
| Correct/incorrect status displayed immediately | UI test: Feedback appears within 2 seconds of submission |
| Score updated in real-time progress indicator | Verify score increments correctly in UI after each question |
| Evaluation logged with timestamp and selected option | Database audit: Verify evaluation_results table entries |
| No external API calls required for MCQ evaluation | Code review: MCQEvaluator has no external dependencies |

| **Edge Case** | **Expected Behavior** |
| --- | --- |
| Database write fails during result storage | Show feedback to student immediately, queue write retry in background (3 attempts) |
| Evaluation service temporarily unavailable | Fallback to simple correct/incorrect without detailed feedback, flag for async retry |
| Multiple rapid submissions (double-click) | Debounce submissions: Only process first, ignore duplicates within 2-second window |
| Clock skew on student device | Server timestamp used for all ordering and timing calculations |
| Simultaneous submissions from multiple devices | Latest by server timestamp wins, earlier submission marked as superseded |

---

### Story 2.2: Contextual Wrong-Answer Explanation

**User Story:**

As a student who answered incorrectly, I want to understand why my answer was wrong and why the correct answer is right, so I can learn the concept rather than just memorise it.

| **Acceptance Criteria** | **Validation Method** |
| --- | --- |
| Feedback displays: student's selection, correct answer, both explanations | UI test: Verify all 4 elements present in feedback panel |
| Explanation includes concept being tested | Content review: 100% of questions have concept tag in metadata |
| Distractor rationale explains common misconception | Content review: All incorrect options have distractor_rationale field |
| Language complexity matches question difficulty | Content guidelines: Level 1-3 uses simple language, 8-10 uses technical terms |
| 1-3 related learning resource links provided | Verify resource_links array populated in feedback |

| **Edge Case** | **Expected Behavior** |
| --- | --- |
| Explanation missing in question metadata | Generic fallback: "Review [topic] in [related lecture]", flag question for content update |
| Resource link broken (404 error) | Remove broken link from display, log for content team to fix |
| Explanation too long for mobile screen | Truncate at 300 characters with "Read more" expansion option |
| Student exits feedback before reading | Send notification: "Review your feedback for Question 5" after 24 hours |
| Multiple concepts tested in single question | Explanation addresses each concept separately in numbered list |

---

### Story 2.3: Correct Answer Reinforcement

**User Story:**

As a student who answered correctly, I want confirmation and reinforcement of the concept so I can solidify my understanding.

| **Acceptance Criteria** | **Validation Method** |
| --- | --- |
| Positive confirmation message displayed ("Correct! Well done.") | UI test: Verify celebratory message appears |
| Brief explanation of why answer is correct | Verify explanation shows reasoning, not just "You're right" |
| Related advanced resources offered for deeper learning | Check that correct answers link to next-level resources |
| Time taken displayed to encourage self-reflection | Verify time_taken_seconds shown in feedback |
| Option to proceed immediately or review explanation | UI test: "Next Question" and "Review Concept" buttons both present |

| **Edge Case** | **Expected Behavior** |
| --- | --- |
| Student answered very quickly (<5 seconds) | Prompt: "Great speed! Make sure you understood the concept" + explanation auto-displayed |
| Student spent very long time (>120 seconds) | Acknowledgment: "You thought this through carefully" + encouragement |
| Correct answer on difficult question (level 8+) | Enhanced celebration: "Excellent! This was an advanced question" |
| Student skipped reading previous feedback | Gentle reminder: "Review previous explanations to build on concepts" |

---

### Epic 3: Offline-First Experience

### Story 3.1: Reliable Answer Submission on Poor Network

**User Story:**

As a student on an unstable 2G network, I want my answers saved even if the connection drops, so I don't lose work or get penalised for network issues.

| **Acceptance Criteria** | **Validation Method** |
| --- | --- |
| Answer saved to IndexedDB immediately on selection | DevTools: Verify IndexedDB write before network request |
| Background sync attempts every 30 seconds if disconnected | Network throttle test: Verify retry logic in offline mode |
| Visual sync status indicator (synced/pending/failed) | UI test: Icon changes based on sync state |
| Manual "Retry Sync" button available after 3 failed auto-retries | Verify button appears after 90 seconds offline |
| Server deduplicates by (session_id, question_id, client_timestamp) | Backend test: Multiple submissions with same IDs only create one record |

| **Edge Case** | **Expected Behavior** |
| --- | --- |
| Multiple browser tabs open simultaneously | Sync conflict resolved by latest client_timestamp, warn user about multiple tabs |
| App crashes before sync completes | On relaunch, detect pending_sync flag in IndexedDB, resume automatic sync |
| Server rejects submission due to validation failure | Clear local pending copy, show validation error, allow student to re-answer |
| Device clock set incorrectly (past/future date) | Server timestamp overrides client timestamp, log discrepancy for monitoring |
| Student switches networks mid-assessment (2G to WiFi) | Seamless transition: Pending syncs execute immediately on better network |

---

### Story 3.2: Question Pre-Caching for Offline Use

**User Story:**

As a student in an area with intermittent connectivity, I want assessment questions pre-loaded so I can continue working even when the network drops.

| **Acceptance Criteria** | **Validation Method** |
| --- | --- |
| Next 3 questions cached when assessment starts | Network tab: Verify prefetch requests at session start |
| Cache refreshes as student progresses (rolling window) | Verify cache contains questions N+1, N+2, N+3 at any point |
| Offline indicator appears when network unavailable | UI test: Airplane mode triggers offline banner |
| Cached questions display even without network | Test: Complete 3 questions in airplane mode successfully |
| Cache cleared after assessment completion | IndexedDB: Verify assessment data removed after submission |

| **Edge Case** | **Expected Behavior** |
| --- | --- |
| Cache storage quota exceeded on device | Prioritize current assessment, clear old cached assessments first |
| Prefetch fails for next questions | Student can continue with already-cached questions, show warning before last cached question |
| Adaptive difficulty changes during offline period | Serve best-match from cache, re-sync difficulty when online |
| Student stays offline for entire assessment | All answers queued, bulk sync when reconnected, preserve timestamps |

---

### Epic 4: MCQ Session Management

### Story 5.1: Progress Preservation Across Sessions

**User Story:**

As a student who may need to pause and resume an assessment, I want my progress saved so I can continue where I left off without starting over.

| **Acceptance Criteria** | **Validation Method** |
| --- | --- |
| Session state saved after each question submission | Database: session_state updated with current_question_index |
| "Resume Assessment" option shown on student dashboard if incomplete | UI test: Incomplete session displays resume button |
| Resuming loads to next unanswered question | Verify student sees question N+1 after last answered question N |
| Time limits adjusted for time already spent | Test: 30-min assessment with 10 mins used resumes with 20 mins remaining |
| Maximum 7-day session validity before expiration | Cron job test: Sessions older than 7 days marked as abandoned |

| **Edge Case** | **Expected Behavior** |
| --- | --- |
| Student starts assessment, never answers any questions | Session auto-expires after 24 hours of inactivity |
| Student abandons mid-assessment repeatedly | After 3 abandonments, trigger mentor notification and support outreach |
| Browser storage cleared between sessions | Server-side session state used as source of truth, restores local state |
| Assessment updated (questions changed) during active session | Grandfathered: Student completes original version, new version applies to next attempt |

---

## Success Metrics & Monitoring

### Student Engagement Metrics

| **Metric** | **Baseline** | **Target** | **Timeline** |
| --- | --- | --- | --- |
| Assessment completion rate | 75% | 90% | 3 months post-launch |
| Average feedback read time | N/A | 30 seconds/question | Ongoing |
| Retry rate after failure | 30% | 60% | 3 months post-launch |
| Student satisfaction (post-assessment survey) | N/A | 4.2/5.0 | Quarterly measurement |

### Learning Outcome Metrics

| **Metric** | **Baseline** | **Target** | **Timeline** |
| --- | --- | --- | --- |
| Concept retention (7-day follow-up) | 40% | 65% | 6 months post-launch |
| Students reporting feedback helped learning | N/A | 80% | Quarterly survey |

### Technical Performance Metrics

| **Metric** | **Target** | **Alert Threshold** |
| --- | --- | --- |
| Evaluation latency (p95) | <2 seconds | >3 seconds |
| API error rate | <1% | >2% |
| Network retry success rate | >95% | <90% |
| Cache hit rate | >80% | <70% |

---

## Open Questions & Decisions Needed

| **Question** | **Options** | **Decision Maker** | **Deadline** |
| --- | --- | --- | --- |
| Should students see difficulty level explicitly? | A) Show number 1-10, B) Show tier (Basic/Intermediate/Advanced), C) Hide completely | Product + UX | Week 1 |
| Retry cooldown period optimal length? | A) 24 hours, B) 48 hours, C) Mentor-configurable | Product + Pedagogy Team | Week 2 |
| How many resources to link per question? | A) Always 3, B) 1-3 based on difficulty, C) Unlimited | Content Team | Week 1 |
| Should mentors get real-time alerts or daily digest? | A) Real-time push, B) Daily email summary, C) Both with preference | Product + Mentors | Week 2 |

---

## Project tasks

[Tasks](Auto%20and%20Predictive%20assessments%20tool%20for%20MCQs%20294a93c7c39180f595fbdda06e51279c/Tasks%20294a93c7c3918056957ec3b763daaf0c.csv)