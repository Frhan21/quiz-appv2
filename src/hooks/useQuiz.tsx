import { useEffect, useRef, useState } from "react";
import type { Category } from "../constant/category";
import { CONFIG, OPEN_TB_URL } from "../constant/config";
import type { QuizQuestion, QuizSessions } from "../lib/types";
import { decodeHTML, quizStorage } from "../lib/utils";

interface UseQuizReturn {
  loading: boolean;
  questions: QuizQuestion[];
  index: number;
  score: number;
  wrong: number;
  error: string | null;
  timeLeft: number;
  answer: (correct: boolean) => void;
  finished: boolean;
}

export const useQuiz = (category: Category): UseQuizReturn => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(CONFIG.TIMER_SECONDS);
  const timerRef = useRef<number | null>(null);
  const finished = index >= questions.length || timeLeft <= 0;

  useEffect(() => {
    const controller = new AbortController();

    const fetchQuest = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `${OPEN_TB_URL}?amount=${CONFIG.QUESTION_AMOUNT}&category=${category.id}&type=multiple`,
          { signal: controller.signal }
        );
        const data = await res.json();

        if (!res.ok || !Array.isArray(data?.results)) {
          setError(
            res.status === 429
              ? "Terlalu banyak permintaan. Coba lagi sebentar."
              : "Gagal memuat soal."
          );
          setQuestions([]);
          setLoading(false);
          return;
        }

        const decoded: QuizQuestion[] = data.results.map((q: any) => {
          const correct = decodeHTML(q.correct_answer);
          const incorrect = (q.incorrect_answers ?? []).map((a: string) =>
            decodeHTML(a)
          );

          return {
            question: decodeHTML(q.question),
            options: [...incorrect, correct].map((text) => ({
              text,
              isCorrect: text === correct,
            })),
          };
        });

        setQuestions(decoded);
        quizStorage.save({
          categoryId: category.id,
          questions: decoded,
          index: 0,
          score: 0,
          wrong: 0,
          timeLeft: CONFIG.TIMER_SECONDS,
          startedAt: Date.now(),
        });
      } catch (err: any) {
        if (err.name !== "AbortError") {
          setError("Gagal memuat soal. Silakan coba lagi.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    const saved = quizStorage.load();

    if (saved && saved.categoryId === category.id) {
      setQuestions(saved.questions!);
      setIndex(saved.index);
      setScore(saved.score);
      setWrong(saved.wrong);
      setTimeLeft(saved.timeLeft ?? CONFIG.TIMER_SECONDS);
      setError(null);
      setLoading(false);
    } else {
      fetchQuest();
    }
    return () => {
      controller.abort();
    };
  }, [category.id]);

  useEffect(() => {
    if (loading) return;

    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current!);
  }, [loading]);

  useEffect(() => {
    if (loading) return;
    if (index >= questions.length) return;
    if (timeLeft > 0) return;
  }, [timeLeft, loading, index, questions.length]);

  // 4. Auto-save
  useEffect(() => {
    if (loading || finished) return;

    const session: QuizSessions = {
      categoryId: category.id,
      questions,
      index,
      score,
      wrong,
      timeLeft,
      startedAt: Date.now(),
    };

    quizStorage.save(session);
  }, [index, score, wrong, timeLeft, category.id, loading, questions, finished]);

  useEffect(() => {
    if (loading || !finished) return;
    quizStorage.clear();
  }, [finished, loading]);

  const answer = (correct: boolean) => {
    if (correct) {
      setScore((s) => s + 1);
    } else {
      setWrong((w) => w + 1);
    }
    setIndex((i) => i + 1);
  };

  return {
    loading,
    questions,
    index,
    score,
    wrong,
    error,
    timeLeft,
    answer,
    finished,
  };
};
