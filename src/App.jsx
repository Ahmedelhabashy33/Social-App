import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import Home from "./Components/Home/Home";
import Profile from "./Components/Profile/Profile";
import Login from "./Components/login/login";
import Register from "./Components/register/register";
import Notfound from "./Components/Notfound/Notfound";
import Navbar from "./Components/Navbar/Navbar";
import UserContextProvider, { UserContext } from "./Context/UserContext";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";
import { PostContext } from "./Context/postContext";
import PostContextprovider from "./Context/postContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PostDetailes from './Components/PostDetailes/PostDetailes';
import { Toaster } from "react-hot-toast";

const query=new QueryClient()

const x = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <ProtectedRoute>
            {" "}
            <Home />{" "}
          </ProtectedRoute>
        ),
      },
      {
        path: "Profile",
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        ),
      },
      { path: "Login", element: <Login /> },
      { path: "Register", element: <Register /> },
      { path: "*", element: <Notfound /> },
      {
        path: "PostDetails/:id",
        element: (
          <ProtectedRoute>
            <PostDetailes />
  
            </ProtectedRoute>
        ),
      }
    ],
  },
]);
function App() {
  return (
    <>
      <UserContextProvider>
        <PostContextprovider>
          <QueryClientProvider client={query}>
            <RouterProvider router={x}></RouterProvider>
            <Toaster />
          </QueryClientProvider>
        </PostContextprovider>
      </UserContextProvider>
    </>
  );
}

export default App;
