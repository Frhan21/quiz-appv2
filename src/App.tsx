import { SignedIn, SignedOut, SignIn, SignUp } from "@clerk/clerk-react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/home";
import Quiz from "./pages/quiz";
import Results from "./pages/results";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <SignedIn>
                <Home />
              </SignedIn>
              <SignedOut>
                <div className="flex h-screen w-screen items-center justify-center">
                  <SignIn signUpUrl="/sign-up" signInUrl="/sign-in" />
                </div>
              </SignedOut>
            </>
          }
        />

        <Route
          path="/sign-in"
          element={
            <>
              <div className="flex h-screen w-screen items-center justify-center">
                <SignIn signUpUrl="/sign-up" signInUrl="/sign-in" />
              </div>
            </>
          }
        />

        <Route path="/quiz" element={<Quiz />} />

        <Route
          path="/sign-up"
          element={
            <>
              <div className="flex h-screen max-w-screen items-center justify-center">
                <SignUp signInUrl="/sign-in" />
              </div>
            </>
          }
        />

        <Route path="/result" element={<Results />} />
      </Routes>
    </>
  );
}

export default App;
