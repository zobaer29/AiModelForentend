import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";

import Root from "./Root/Root.jsx";
import Home from "./Page/Home.jsx";
import AddModel from "./Page/AddModel.jsx";
import AllModel from "./Page/AllModel.jsx";
import Login from "./Page/Login.jsx";
import Register from "./Page/Register.jsx";
import AuthProvider from "./Provider/AuthProvider.jsx";
import Forgetpass from "./Page/Forgetpass.jsx";
import PrivateRoute from "./Provider/PrivateRoute.jsx";
import Profile from "./Page/Profile.jsx";
import ViewMore from "./Page/ViewMore.jsx";
import AboutAiModel from "./Component/AboutAiModel.jsx";
import Mymodel from "./Page/Mymodel.jsx";
import UpdateModel from "./Page/UpdateModel.jsx";
import Dashboard from "./Page/Dashboard.jsx";
import Myorder from "./Page/Myorder.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/about",
        element: <AboutAiModel></AboutAiModel>,
      },

      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/signup",
        element: <Register />,
      },
      {
        path: "/forget/:email",
        element: <Forgetpass></Forgetpass>,
      },
      {
        path: "/addmodel",
        element: (
          <PrivateRoute>
            <AddModel></AddModel>
          </PrivateRoute>
        ),
      },
      {
        path: "/allmodel",
        element: <AllModel></AllModel>,
      },
      {
        path: "/dashboard",
        element: <Dashboard></Dashboard>,
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile></Profile>
          </PrivateRoute>
        ),
      },
      {
        path: "/viewmore/:id",
        element: (
          <PrivateRoute>
            <ViewMore></ViewMore>
          </PrivateRoute>
        ),
      },
      {
        path: "/mymodel",
        element: (
          <PrivateRoute>
            <Mymodel></Mymodel>
          </PrivateRoute>
        ),
      },
      {
        path: "/update/:id",
        element: (
          <PrivateRoute>
            <UpdateModel></UpdateModel>
          </PrivateRoute>
        ),
      },
      {
        path: "/myorder",
        element: (
          <PrivateRoute>
            <Myorder></Myorder>
          </PrivateRoute>
        ),
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
