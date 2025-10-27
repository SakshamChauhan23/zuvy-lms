# AI Question Generation Feature

## Overview

The AI Question Generation feature enables automatic creation of adaptive assessment questions using artificial intelligence. This feature significantly reduces the time and effort required to build comprehensive question banks while maintaining quality and educational value.

## Features

### 1. **Three Generation Modes**

#### Single Question Mode
- Generate one question at a time with precise control
- Perfect for filling specific gaps in your question bank
- Customize topic, subtopic, difficulty, and question type
- Add learning objectives and reference materials

#### Bulk Generation Mode
- Generate multiple questions (1-50) at once
- Specify difficulty range for automatic distribution
- Mix question types or keep them uniform
- Ideal for quickly building topic-specific question sets

#### Curriculum-Based Mode
- Upload curriculum documents (PDF, DOCX, TXT)
- AI extracts topics and generates questions automatically
- Specify questions per topic
- Best for comprehensive curriculum coverage

### 2. **AI Provider Support**

The system supports multiple AI providers:

- **Mock (Demo)**: For testing without API costs - generates realistic mock questions
- **OpenAI GPT-4**: High-quality question generation
- **Anthropic Claude**: Advanced reasoning and educational content
- **Google Gemini**: Fast generation with good quality

*Note: Currently, the system uses mock generation. To integrate real AI providers, you'll need to:*
1. Add API keys to your environment variables
2. Implement the API integration in the generator service
3. Configure rate limiting and error handling

### 3. **Quality Control System**

Every AI-generated question goes through a review process:

- **Pending Review**: Questions await human approval
- **AI Confidence Score**: Each question shows confidence level (70-100%)
- **Accept/Reject**: Approve or decline individual questions
- **Regenerate**: Request a new version of any question
- **Batch Accept**: Accept all non-rejected questions at once
- **Edit Before Accept**: Questions can be edited in the review stage

### 4. **Customization Options**

#### Difficulty Control
- Set minimum and maximum difficulty (1-10 scale)
- AI distributes questions across the range
- Maintains adaptive learning principles

#### Question Types
- Single Answer: One correct option
- Multiple Answer: Multiple correct options
- Mixed: Combination of both types

#### Learning Context
- Add learning objectives to guide generation
- Provide reference materials for context
- Specify topics and subtopics

## How to Use

### Accessing the AI Generator

1. Navigate to **Question Bank** ([/admin/questions](http://localhost:8081/admin/questions))
2. Click the **"AI Generate"** button (sparkles icon)
3. The AI Question Generator dialog opens

### Single Question Generation

1. Select **"Single Question"** tab
2. Enter required information:
   - **Topic**: Main subject area (e.g., "React Hooks")
   - **Subtopic**: Optional specific area (e.g., "useState")
   - **Question Type**: Single/Multiple answer
   - **AI Provider**: Choose provider (currently Mock)
   - **Difficulty Range**: Adjust sliders for min/max
   - **Learning Objectives**: Optional description of learning goals
   - **Reference Material**: Optional text/documentation
3. Click **"Generate Questions"**
4. Review the generated question
5. Accept, reject, or regenerate as needed

### Bulk Generation

1. Select **"Bulk Generate"** tab
2. Enter:
   - **Topic**: Main subject (e.g., "JavaScript ES6")
   - **Number of Questions**: 1-50
   - **Question Type Distribution**: All single, all multiple, or mixed
   - **AI Provider**: Choose provider
   - **Difficulty Range**: Set range for distribution
   - **Reference Material**: Optional context
3. Click **"Generate Questions"**
4. Review all generated questions
5. Use checkmarks to accept individual questions
6. Click **"Accept Selected"** to add to question bank

### Curriculum-Based Generation

1. Select **"From Curriculum"** tab
2. Click **"Choose File"** to upload curriculum document
3. Set:
   - **Questions per Topic**: Number to generate for each topic found
   - **AI Provider**: Choose provider
4. Click **"Generate Questions"**
5. Review and accept questions

## Review Interface

### Question Cards

Each generated question displays:

- **Difficulty Badge**: Easy (1-3), Medium (4-7), Hard (8-10)
- **Question Type**: Single/Multiple answer
- **AI Confidence**: Percentage score (color-coded)
  - Green (90%+): High confidence
  - Yellow (75-90%): Medium confidence
  - Red (<75%): Low confidence
- **Question Text**: Full question
- **Options**: All answer choices (correct ones highlighted in green)
- **Explanation**: Reasoning for correct answer
- **Action Buttons**:
  - ✓ Accept
  - ✗ Reject
  - ↻ Regenerate

### Batch Operations

- **Accept Selected**: Accepts all questions not marked as rejected
- **Back to Config**: Return to configuration without saving
- **Status Summary**: Shows accepted/rejected/pending counts

### Visual Feedback

- **Accepted**: Green border and background
- **Rejected**: Red border and background (faded)
- **Pending**: Default styling

## Technical Details

### Component Structure

```
AIQuestionGenerator.tsx
├── Configuration Step
│   ├── Single Question Tab
│   ├── Bulk Generate Tab
│   └── Curriculum Upload Tab
└── Review Step
    ├── Question Cards
    ├── Accept/Reject Controls
    └── Batch Actions
```

### Data Flow

1. **User configures** generation parameters
2. **AI generates** questions based on configuration
3. **Questions enter** pending review state
4. **User reviews** each question
5. **Accepted questions** are added to question bank
6. **Question bank** updates with new questions

### Integration Points

The AI generator integrates with:
- Question Bank page ([QuestionBankPage.tsx](src/page-components/adaptive-assessment/QuestionBankPage.tsx#L143-L150))
- Question data types ([adaptive-assessment.ts](src/types/adaptive-assessment.ts))
- Mock data generation ([mock-adaptive-data.ts](src/types/mock-adaptive-data.ts))

### Future Enhancements

To integrate real AI providers, update the `handleGenerate` function in [AIQuestionGenerator.tsx](src/components/adaptive-assessment/AIQuestionGenerator.tsx):

```typescript
// Replace mock generation with actual API calls
const handleGenerate = async () => {
  setIsGenerating(true);

  try {
    const response = await fetch('/api/ai/generate-questions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        provider: config.aiProvider,
        topic: config.topic,
        subtopic: config.subtopic,
        count: config.count,
        difficultyMin: config.difficultyMin,
        difficultyMax: config.difficultyMax,
        questionType: config.questionType,
        learningObjectives: config.learningObjectives,
        referenceText: config.referenceText,
      }),
    });

    const data = await response.json();
    setGeneratedQuestions(data.questions);
  } catch (error) {
    console.error('AI generation failed:', error);
    // Handle error
  } finally {
    setIsGenerating(false);
    setCurrentStep('review');
  }
};
```

## Best Practices

### 1. **Review All AI-Generated Content**
Always review AI-generated questions before adding to your question bank. While AI is powerful, human oversight ensures quality and relevance.

### 2. **Provide Context**
Use the reference material field to give AI context about your curriculum, teaching style, and student level.

### 3. **Set Appropriate Difficulty**
Match difficulty ranges to your students' proficiency levels. Start narrow and expand as needed.

### 4. **Use Learning Objectives**
Clearly defined learning objectives help AI generate more focused, educationally valuable questions.

### 5. **Mix Question Types**
Use the "Mixed" option in bulk generation to create more diverse assessments.

### 6. **Check for Bias**
Review questions for potential bias, cultural sensitivity, and inclusivity.

### 7. **Verify Correctness**
Ensure all correct answers are truly correct and explanations are accurate.

### 8. **Tag and Organize**
After accepting questions, add appropriate tags and categorization for easy retrieval.

## Troubleshooting

### Questions Not Generating
- Check AI provider is selected
- Ensure topic field is filled
- Verify internet connection (for real AI providers)
- Check API key configuration (for real AI providers)

### Low Quality Questions
- Add more detailed reference materials
- Specify clearer learning objectives
- Try different AI providers
- Regenerate individual questions

### Slow Generation
- Reduce batch size
- Check API rate limits (for real AI providers)
- Use mock provider for testing

## Example Workflows

### Building a New Topic
1. Use **Bulk Generate** for 10-20 questions
2. Set difficulty range: 3-7 (medium coverage)
3. Choose "Mixed" question types
4. Review and accept high-confidence questions
5. Regenerate low-confidence ones
6. Edit questions for your specific context

### Filling Difficulty Gaps
1. Use **Single Question** mode
2. Set specific difficulty (e.g., 8 for hard)
3. Provide detailed reference material
4. Generate and review
5. Regenerate until satisfied

### Comprehensive Curriculum Coverage
1. Use **Curriculum-Based** mode
2. Upload syllabus document
3. Set 5 questions per topic
4. Review all generated questions
5. Accept topic-by-topic
6. Edit for consistency

## UI Elements

### Button Locations

- **AI Generate Button**: Top right of Question Bank page, next to "Create Question"
- **Sparkles Icon** (✨): Indicates AI functionality
- **Primary Color Border**: Distinguishes AI button from manual creation

### Dialog Layout

- **Max Width**: 4xl (1024px)
- **Max Height**: 90vh with scroll
- **Two-Step Process**: Configuration → Review
- **Responsive**: Works on all screen sizes

## API Integration Guide

For production use with real AI providers:

### 1. Environment Variables
```env
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
GOOGLE_API_KEY=AI...
```

### 2. Create API Route
`src/app/api/ai/generate-questions/route.ts`

### 3. Install AI SDKs
```bash
npm install openai @anthropic-ai/sdk @google/generative-ai
```

### 4. Implement Providers
Create services for each provider with consistent interfaces

### 5. Add Rate Limiting
Implement rate limiting to manage costs and API quotas

### 6. Error Handling
Add robust error handling for API failures, rate limits, and timeouts

### 7. Caching
Cache common requests to reduce API costs

## Performance Considerations

- **Mock Generation**: Instant (2-second simulated delay)
- **Real AI**: 5-30 seconds depending on batch size
- **Background Processing**: Consider job queues for large batches
- **Cost Management**: Monitor API usage and set budgets

## Accessibility

- Keyboard navigation supported
- Screen reader compatible
- Color-coded with text labels
- High contrast mode support

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Responsive design for mobile/tablet

---

**Location**: [/admin/questions](http://localhost:8081/admin/questions)
**Component**: [src/components/adaptive-assessment/AIQuestionGenerator.tsx](src/components/adaptive-assessment/AIQuestionGenerator.tsx)
**Integration**: [src/page-components/adaptive-assessment/QuestionBankPage.tsx](src/page-components/adaptive-assessment/QuestionBankPage.tsx)
