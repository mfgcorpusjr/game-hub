import { createBrowserRouter } from "react-router";

import RootLayout from "@/pages/RootLayout";
import ErrorPage from "@/pages/ErrorPage";
import HomePage from "@/pages/HomePage";
import GameDetailsPage from "@/pages/GameDetailsPage";

const router = createBrowserRouter([
  {
    Component: RootLayout,
    ErrorBoundary: ErrorPage,
    children: [
      { path: "/", Component: HomePage },
      { path: "/games/:slug", Component: GameDetailsPage },
    ],
  },
]);

export default router;
