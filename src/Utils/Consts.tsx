import Dashboard from "../Pages/Dashboard";
import Home from "../Pages/Home";
import Settings from "../Pages/Settings";

const ServerUrl = window.location.hostname.includes("localhost")
  ? "http://localhsot:3000"
  : "";

export const routes = [
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/settings",
    element: <Settings />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
];
