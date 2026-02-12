import { STORAGE_KEY } from "../constant/config";
import type { QuizSessions } from "./types";

// Utility Decode HTML
export const decodeHTML = (html: string) => {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
};

export const quizStorage = {
  save(data: QuizSessions) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },
  load(): QuizSessions | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  },
  clear() {
    localStorage.removeItem(STORAGE_KEY);
  },
};
