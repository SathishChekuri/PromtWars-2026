import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Play,
  Sparkles,
  ExternalLink,
  HelpCircle,
  Loader2,
} from 'lucide-react';
import { useCareerOS } from '../context/CareerOSContext';
import { useToast } from '../context/ToastContext';

const CATEGORIES = ['All', 'Core Java', 'Spring Boot', 'React & TS', 'Databases', 'System Design'] as const;

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const DEMO_QUIZ_BY_CATEGORY: Record<string, QuizQuestion[]> = {
  'Core Java': [
    {
      question: 'Which Java collection guarantees thread-safe atomic per-bucket updates without locking the entire map?',
      options: ['HashMap', 'Collections.synchronizedMap', 'ConcurrentHashMap', 'TreeMap'],
      correctIndex: 2,
      explanation: 'ConcurrentHashMap uses lock striping / CAS per bucket instead of a single map-wide monitor.',
    },
    {
      question: 'What does `Stream.collect(Collectors.groupingBy(...))` return by default?',
      options: ['List<T>', 'Map<K, List<T>>', 'Set<K>', 'Optional<T>'],
      correctIndex: 1,
      explanation: 'groupingBy classifies elements by a key function and collects values into a Map<K, List<T>>.',
    },
  ],
  'Spring Boot': [
    {
      question: 'Why is constructor injection preferred over `@Autowired` field injection in Spring Boot services?',
      options: [
        'It disables bean lifecycle hooks',
        'It allows `final` dependencies and straightforward unit testing without reflection',
        'It makes beans prototype-scoped automatically',
        'It bypasses Spring Security filters',
      ],
      correctIndex: 1,
      explanation: 'Constructor injection enforces explicit required dependencies, immutability, and clean unit tests.',
    },
    {
      question: 'Which annotation rolls back a database transaction when a checked or unchecked exception occurs if configured?',
      options: ['@RestControllerAdvice', '@Transactional', '@ComponentScan', '@EnableCaching'],
      correctIndex: 1,
      explanation: '@Transactional wraps method execution in a Spring transaction proxy.',
    },
  ],
  'React & TS': [
    {
      question: 'Why must a `useEffect` timer return a cleanup function calling `clearTimeout`?',
      options: [
        'To force React to re-render synchronously',
        'To prevent stale callbacks from firing after dependency changes or unmount',
        'To convert the hook into a memoized selector',
        'To bypass TypeScript strict null checks',
      ],
      correctIndex: 1,
      explanation: 'Cleaning up timers avoids memory leaks and stale state updates on unmounted components.',
    },
    {
      question: 'Which TypeScript pattern lets the compiler narrow union payloads cleanly by a shared tag field?',
      options: ['Discriminated unions', 'Type assertions (`as any`)', 'Declaration merging', 'Ambient namespaces'],
      correctIndex: 0,
      explanation: 'Discriminated unions narrow fields safely via a literal tag property like `status` or `type`.',
    },
  ],
};

export function LearnPage() {
  const { state, aiConfigured, toggleLearningResource, markChallengeSolved } = useCareerOS();
  const { showToast } = useToast();

  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedChallengeId, setSelectedChallengeId] = useState(
    state.codingChallenges[0]?.id ?? 'cc-1'
  );
  const [codeInput, setCodeInput] = useState(state.codingChallenges[0]?.starterCode ?? '');
  const [explanation, setExplanation] = useState('');
  const [explanationMode, setExplanationMode] = useState<'gemini' | 'demo' | null>(null);
  const [explainLoading, setExplainLoading] = useState(false);

  const [quizCategory, setQuizCategory] = useState<'Core Java' | 'Spring Boot' | 'React & TS'>('Spring Boot');
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizProvider, setQuizProvider] = useState<'gemini' | 'demo' | null>(null);

  const filteredResources = state.learningResources.filter(
    (r) => activeCategory === 'All' || r.category === activeCategory
  );

  const activeChallenge =
    state.codingChallenges.find((c) => c.id === selectedChallengeId) ?? state.codingChallenges[0];

  const handleSelectChallenge = (id: string) => {
    const found = state.codingChallenges.find((c) => c.id === id);
    setSelectedChallengeId(id);
    if (found) setCodeInput(found.starterCode);
    setExplanation('');
    setExplanationMode(null);
  };

  const handleVerifyCode = () => {
    if (!activeChallenge) return;
    const normalized = codeInput.toLowerCase();
    const matched = activeChallenge.expectedKeywords.filter((kw) =>
      normalized.includes(kw.toLowerCase())
    );
    if (matched.length >= 2) {
      markChallengeSolved(activeChallenge.id);
      showToast('Challenge verified', `Passed checks for ${activeChallenge.title}. Skill score updated.`);
    } else {
      showToast(
        'Needs refinement',
        `Try incorporating key concepts: ${activeChallenge.expectedKeywords.join(', ')}.`,
        'info'
      );
    }
  };

  const handleExplain = async () => {
    if (!activeChallenge) return;
    setExplainLoading(true);
    setExplanation('');
    try {
      if (aiConfigured) {
        const res = await fetch('/api/ai/explain', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            topic: activeChallenge.title,
            code: codeInput,
            targetRole: state.profile.targetRole,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Failed to generate AI explanation.');
        }
        setExplanation(data.explanation);
        setExplanationMode('gemini');
      } else {
        await new Promise((r) => setTimeout(r, 350));
        setExplanation(
          `${activeChallenge.solutionExplanation}\n\nPractice tip: Walk through thread safety / edge cases aloud as if explaining to an interviewer.`
        );
        setExplanationMode('demo');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to fetch explanation.';
      showToast('AI explanation error', msg, 'error');
    } finally {
      setExplainLoading(false);
    }
  };

  const handleGenerateQuiz = async () => {
    setQuizLoading(true);
    setQuizSubmitted(false);
    setQuizAnswers({});
    try {
      if (aiConfigured) {
        const res = await fetch('/api/ai/quiz', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ category: quizCategory, difficulty: 'Intermediate' }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Quiz generation failed.');
        }
        setQuizQuestions(data.questions || []);
        setQuizProvider('gemini');
      } else {
        await new Promise((r) => setTimeout(r, 300));
        setQuizQuestions(DEMO_QUIZ_BY_CATEGORY[quizCategory] || DEMO_QUIZ_BY_CATEGORY['Spring Boot']);
        setQuizProvider('demo');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to generate quiz.';
      showToast('Quiz generation error', msg, 'error');
    } finally {
      setQuizLoading(false);
    }
  };

  const quizScore = quizQuestions.reduce(
    (acc, q, idx) => (quizAnswers[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <p className="text-xs font-medium text-[#22D3EE]">Learn & Upskill Studio</p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Curated tracks, coding drills, and interview quizzes
          </h1>
        </div>
        <div className="text-xs text-slate-400">
          {aiConfigured ? 'Gemini AI Explanations Active' : 'Demo Explanations & Curated Quizzes Active'}
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#111827] border border-white/[0.08] w-fit">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              activeCategory === cat
                ? 'bg-[#8B5CF6] text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Learning Resources */}
      <section className="rounded-xl border border-white/[0.08] bg-[#111827] p-6">
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
          <h2 className="font-display text-lg font-semibold text-white">Learning Resources</h2>
          <span className="font-mono tabular-nums text-xs text-slate-400">
            {state.learningResources.filter((r) => r.completed).length}/{state.learningResources.length} completed
          </span>
        </div>

        <div className="mt-4 divide-y divide-white/[0.06]">
          {filteredResources.length === 0 ? (
            <p className="py-6 text-sm text-slate-400">No resources in this category yet.</p>
          ) : (
            filteredResources.map((res) => (
              <div
                key={res.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      toggleLearningResource(res.id);
                      showToast(
                        res.completed ? 'Marked unread' : 'Resource completed',
                        `${res.title} synced to weekly activity.`
                      );
                    }}
                    className="mt-0.5 shrink-0"
                    aria-label={`Toggle ${res.title}`}
                  >
                    {res.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    ) : (
                      <Circle className="h-5 w-5 text-slate-500 hover:text-[#8B5CF6]" />
                    )}
                  </button>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-medium ${
                        res.completed ? 'text-slate-400 line-through' : 'text-white'
                      }`}
                    >
                      {res.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{res.summary}</p>
                    <p className="mt-1.5 text-xs text-slate-500">
                      {res.category} · {res.provider} · {res.level} · {res.duration}
                    </p>
                  </div>
                </div>

                <a
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C4B5FD] hover:text-white whitespace-nowrap shrink-0"
                >
                  Open Guide
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Coding Practice + AI Explanation */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl border border-white/[0.08] bg-[#111827] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-semibold text-white">Coding Practice</h2>
            <div className="flex flex-wrap gap-1.5">
              {state.codingChallenges.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSelectChallenge(ch.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    ch.id === activeChallenge?.id
                      ? 'bg-[#8B5CF6] text-white'
                      : 'bg-[#080B14] border border-white/10 text-slate-300 hover:text-white'
                  }`}
                >
                  Drill {idx + 1} {ch.solved ? '· Solved' : ''}
                </button>
              ))}
            </div>
          </div>

          {activeChallenge && (
            <>
              <div className="border-t border-white/[0.07] pt-4">
                <p className="text-xs text-[#22D3EE]">
                  {activeChallenge.category} · {activeChallenge.difficulty}
                </p>
                <h3 className="mt-1 font-display text-base font-semibold text-white">
                  {activeChallenge.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                  {activeChallenge.prompt}
                </p>
              </div>

              <textarea
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                rows={8}
                spellCheck={false}
                aria-label="Code editor"
                className="w-full rounded-xl border border-white/10 bg-[#080B14] p-4 font-mono text-xs leading-relaxed text-slate-100 focus:border-[#8B5CF6] focus:outline-none"
              />

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleVerifyCode}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2 text-xs font-medium text-white hover:bg-[#7C3AED] transition-colors whitespace-nowrap"
                >
                  <Play className="h-3.5 w-3.5" />
                  Verify Solution
                </button>
                <button
                  type="button"
                  onClick={handleExplain}
                  disabled={explainLoading}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#080B14] px-4 py-2 text-xs font-medium text-slate-100 hover:bg-white/[0.06] disabled:opacity-50 transition-colors whitespace-nowrap"
                >
                  {explainLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5 text-[#22D3EE]" />
                  )}
                  Explain Concept
                </button>
              </div>

              {explanation && (
                <div className="rounded-xl border border-white/[0.08] bg-[#080B14] p-4 text-xs leading-relaxed text-slate-200 whitespace-pre-wrap">
                  <p className="mb-2 font-medium text-[#22D3EE]">
                    {explanationMode === 'gemini'
                      ? 'Gemini AI Mentor Explanation'
                      : 'Demo Assistant Explanation (No API Key Configured)'}
                  </p>
                  {explanation}
                </div>
              )}
            </>
          )}
        </div>

        {/* Quiz Generator */}
        <div className="lg:col-span-5 rounded-xl border border-white/[0.08] bg-[#111827] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-semibold text-white">Quiz Generator</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Test technical readiness before interviews
              </p>
            </div>
            <HelpCircle className="h-4 w-4 text-[#8B5CF6]" />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={quizCategory}
              onChange={(e) =>
                setQuizCategory(e.target.value as 'Core Java' | 'Spring Boot' | 'React & TS')
              }
              aria-label="Quiz topic"
              className="flex-1 rounded-lg border border-white/10 bg-[#080B14] px-3 py-2 text-xs text-slate-100 focus:border-[#8B5CF6] focus:outline-none"
            >
              <option value="Spring Boot">Spring Boot & Security</option>
              <option value="Core Java">Core Java 21 & Concurrency</option>
              <option value="React & TS">React & TypeScript</option>
            </select>
            <button
              type="button"
              onClick={handleGenerateQuiz}
              disabled={quizLoading}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B5CF6] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#7C3AED] disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              {quizLoading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Generate Quiz
            </button>
          </div>

          {quizQuestions.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/10 bg-[#080B14]/60 p-6 text-center text-xs text-slate-400">
              Select a topic and click Generate Quiz to start a quick diagnostic drill.
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-xs text-[#22D3EE]">
                {quizProvider === 'gemini'
                  ? 'Generated via Gemini'
                  : 'Demo Quiz Bank (Curated Questions)'}
              </p>

              {quizQuestions.map((q, qIdx) => (
                <div key={qIdx} className="rounded-xl border border-white/[0.07] bg-[#080B14] p-4 space-y-2.5">
                  <p className="text-xs font-medium text-white leading-relaxed">
                    {qIdx + 1}. {q.question}
                  </p>
                  <div className="space-y-1.5">
                    {q.options.map((opt, oIdx) => {
                      const chosen = quizAnswers[qIdx] === oIdx;
                      const isCorrect = q.correctIndex === oIdx;
                      let stateStyle = 'border-white/10 text-slate-300 hover:border-white/25';
                      if (quizSubmitted) {
                        if (isCorrect) stateStyle = 'border-emerald-500/60 bg-emerald-500/10 text-emerald-200';
                        else if (chosen) stateStyle = 'border-rose-500/60 bg-rose-500/10 text-rose-200';
                      } else if (chosen) {
                        stateStyle = 'border-[#8B5CF6] bg-[#8B5CF6]/15 text-white';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                          className={`w-full text-left rounded-lg border px-3 py-2 text-xs transition-colors ${stateStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <p className="text-xs text-slate-400 pt-1">{q.explanation}</p>
                  )}
                </div>
              ))}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setQuizSubmitted(true)}
                  disabled={quizSubmitted}
                  className="rounded-lg bg-[#8B5CF6] px-4 py-2 text-xs font-medium text-white hover:bg-[#7C3AED] disabled:opacity-50"
                >
                  Submit Answers
                </button>
                {quizSubmitted && (
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#22D3EE]">
                    Score: {quizScore}/{quizQuestions.length}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
