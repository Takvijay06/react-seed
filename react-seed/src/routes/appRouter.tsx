import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/home";
import About from "../pages/about";
import UserProfile from "../pages/userProfile";
import NotFound from "../pages/notFound";
import BaseLayout from "../pages/baseLayout";

export const AppRouter = createBrowserRouter([
  {
    path: "/",
    element: <BaseLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "user/:id", element: <UserProfile /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
