
import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Goals from "../pages/goals/page";
import Tasks from "../pages/tasks/page";
import Progress from "../pages/progress/page";
import Insights from "../pages/insights/page";
import Settings from "../pages/settings/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/goals",
    element: <Goals />,
  },
  {
    path: "/tasks",
    element: <Tasks />,
  },
  {
    path: "/progress",
    element: <Progress />,
  },
  {
    path: "/insights",
    element: <Insights />,
  },
  {
    path: "/settings",
    element: <Settings />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
