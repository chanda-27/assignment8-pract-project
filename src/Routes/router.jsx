import React from "react";
import { createBrowserRouter } from "react-router";
import MainLayout from "../MainLayout/MainLayout";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import HomePage from "../Pages/HomePage/HomePage";
import Apps from "../Pages/Apps/Apps";
import Installation from "../Pages/Installation/Installation";
import AppDetails from "../Pages/AppDetails/AppDetails";

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage></ErrorPage>,
    element: <MainLayout></MainLayout>,
    children: [
      {
        index: "true",
        element: <HomePage></HomePage>,
        loader: () => fetch("/apps.json"),
      },
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/apps",
        element: <Apps></Apps>,
        loader: () => fetch("/apps.json"),
      },
      {
        path: "/installation",
        element: <Installation></Installation>,
      },
      {
        path: "/app-details/:id",
        element: <AppDetails></AppDetails>,
        loader: () => fetch("/apps.json"),
      },
    ],
  },
]);

export default router;
