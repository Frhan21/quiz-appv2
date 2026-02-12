import { useLocation, useNavigate } from "react-router-dom";
import type { Category } from "../constant/category";
import { CONFIG } from "../constant/config";
import { useQuiz } from "../hooks/useQuiz";

const Quiz = () => {
  const { state } = useLocation();
  const navigation = useNavigate();
  const category = (state as { category: Category } | null)?.category;

  const quiz = useQuiz(category as Category);

  if (!category) {
    navigation("/");
    return null;
  }

  if (quiz.loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-b-blue-600 mb-4"></div>
        <p className="text-slate-500 font-medium">Menyiapkan Soal...</p>
      </div>
    );
  }

  if (quiz.error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <p className="text-slate-500 font-medium">{quiz.error}</p>
      </div>
    );
  }

  if (quiz.questions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <p className="text-slate-500 font-medium">
          Soal tidak tersedia. Coba pilih kategori lain.
        </p>
      </div>
    );
  }

  if (quiz.finished) {
    navigation("/result", {
      state: {
        score: quiz.score,
        wrong: quiz.wrong,
        total: quiz.questions.length,
        categoryName: category.name, // Pass category name to results page
      },
    });
    return null;
  }

  const q = quiz.questions[quiz.index];
  const currentIndex = quiz.index + 1;

  return (
    <div className="w-full items-center justify-center mx-auto mt-10 max-w-3xl bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
      <div className="bg-slate-100 h-1.5 w-full relative">
        <div
          className="bg-blue-500 h-full transition-all duration-1000 ease-linear"
          style={{ width: `${(quiz.timeLeft / CONFIG.TIMER_SECONDS) * 100}%` }}
        ></div>
      </div>
      <div className="p-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Pertanyaan {currentIndex} dari {quiz.questions.length}
          </span>
          <span className="text-xs font-bold text-slate-500">
            Waktu: {quiz.timeLeft}s
          </span>
        </div>
        <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-8">
          {q.question}
        </h3>
        <div className="grid gap-3">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => quiz.answer(opt.isCorrect)}
              className="p-5 text-left border-2 border-slate-100 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition font-medium text-slate-700 flex gap-4"
            >
              <span className="bg-slate-200 w-6 h-6 flex items-center justify-center rounded text-xs font-bold">
                {String.fromCharCode(65 + idx)}
              </span>
              {opt.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
