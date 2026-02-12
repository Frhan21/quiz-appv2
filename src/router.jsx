import { SignIn } from "@clerk/clerk-react";
import { Home } from "lucide-react";
import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  { path: "/sign-in", element: <SignIn signUpUrl="/sign-up" /> },
  { path: "/", element: <Home /> },
  { path: "/quiz", element: <Quiz /> },
]);
