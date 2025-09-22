import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./Components/MainLayout";
import AuthLayout from "./Components/AuthLayout";
import FeedPage from "./Pages/FeedPage";
import Profile from "./Pages/Profile";
import PostDetails from "./Pages/PostDetails";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import NotFound from "./Pages/NotFound";
import ProtectPage from "./Pages/ProtectPage";
import ProtectAuth from "./Pages/ProtectAuth";

const router = createBrowserRouter([
  {
    path: "",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: (
          <ProtectPage>
            <FeedPage />
          </ProtectPage>
        ),
      },
      {
        path: "profile",
        element: (
          <ProtectPage>
            <Profile />
          </ProtectPage>
        ),
      },
      {
        path: "post-details/:id",
        element: (
          <ProtectPage>
            <PostDetails />
          </ProtectPage>
        ),
      },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    path: "",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: (
          <ProtectAuth>
            <Login />
          </ProtectAuth>
        ),
      },
      {
        path: "register",
        element: (
          <ProtectAuth>
            <Register />
          </ProtectAuth>
        ),
      },
    ],
  },
]);

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}
