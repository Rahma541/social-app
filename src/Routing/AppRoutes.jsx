import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../LayOuts/MainLayout/MainLayout";
import Home from "../pages/Home/Home";
import Profile from "../pages/Profile/Profile";
import NotFound from "../pages/NotFound/NotFound";
import AuthLayout from "../LayOuts/AuthLayout/AuthLayout";
import Login from "../pages/Auth/Login/Login";
import Register from "../pages/Auth/Register/Register";
import ProtectedRoutes from "./ProtectedRoutes";
import ProtectedAuthRoutes from "./ProtectedAuthRoutes";
import PostDetailS from "../pages/PostDetails/PostDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "",
        element:
          <ProtectedRoutes>
            <Home />
          </ProtectedRoutes>
      },
      {
        path: "profile/:userId",
        element:
          <ProtectedRoutes>
            <Profile />
          </ProtectedRoutes>
        ,
      },
      {
        path: "post-details/:postId",
        element:
          <ProtectedRoutes>
            <PostDetailS />
          </ProtectedRoutes>
        ,
      },

      /**eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiNjk5OGZiMDMwNTZiZGI3NjI3ZmRiYWYwIiwiaWF0IjoxNzcyNTEyNTY0LCJleHAiOjE3NzMxMTczNjQsImF1ZCI6ImxpbmtlZC1wb3N0cy1jbGllbnQiLCJpc3MiOiJsaW5rZWQtcG9zdHMtYXBpIn0.zMjirFqXJcAC7nLfNmDeZzCIUL4lxD05Kl6JEKMbaJo**/
      {
        path: "*",
        element: <NotFound />,
      },
      {
        path: "auth",
        element: <AuthLayout />,
        children: [
          {
            path: "login",
            element:
              <ProtectedAuthRoutes>
                <Login />
              </ProtectedAuthRoutes>
            ,
          },
          {
            path: "register",
            element:
              <ProtectedAuthRoutes>
                <Register />
              </ProtectedAuthRoutes>
            ,
          },
        ],
      },
    ],
  },
]);
