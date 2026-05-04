import Login from "./Pages/Login.jsx";
import './Styles/main.css';
import './Styles/constant.css';
import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />
  }
])