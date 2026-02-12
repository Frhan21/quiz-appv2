import { useUser } from "@clerk/clerk-react";
import { RotateCcw, Trophy } from "lucide-react";
import { useLocation } from "react-router-dom";
import type { QuizResult } from "../lib/types";

const Results = () => {
  const { user } = useUser();
  const { state } = useLocation() as { state: QuizResult };
  const percentage = Math.round((state.score / state.total) * 100);
  const isPass = percentage >= 70;

  const onBackToDashboard = () => {
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200 text-center">
        <div
          className={`p-10 ${
            isPass ? "bg-green-600" : "bg-red-600"
          } text-white`}
        >
          <Trophy className="w-16 h-16 mx-auto mb-4 opacity-80" />
          <h2 className="text-3xl font-bold mb-2">
            {isPass ? "Hebat!" : "Coba Lagi!"}
          </h2>
          <p className="opacity-90">Halo {user?.fullName}, hasil kuis kamu untuk kategori <span className="font-semibold">{state.categoryName}</span>:</p>
          <div className="text-5xl font-bold mt-4">{percentage}</div>
        </div>
        <div className="p-8">
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-green-50 p-4 rounded-xl border border-green-100">
              <div className="text-2xl font-bold text-green-700">
                {state.score}
              </div>
              <div className="text-xs text-green-600 uppercase font-bold">
                Benar
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-xl border border-red-100">
              <div className="text-2xl font-bold text-red-700">
                {state.wrong}
              </div>
              <div className="text-xs text-red-600 uppercase font-bold">
                Salah
              </div>
            </div>
          </div>
          <button
            onClick={onBackToDashboard}
            className="w-full bg-slate-800 text-white py-4 rounded-xl font-bold hover:bg-slate-900 transition flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Main Lagi
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;
