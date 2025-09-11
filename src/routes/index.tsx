import { createBrowserRouter, Navigate } from "react-router-dom";
import Builder from "../pages/builder";
import ErrorBoundary from "@/pages/ErrorBoundary";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/builder" />,
  },
  {
    path: "/builder",
    element: <Builder />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "*",
    element: <Navigate to="/builder" />,
  },
]);
