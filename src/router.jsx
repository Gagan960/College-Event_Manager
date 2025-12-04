import { createBrowserRouter, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import CreateEvent from "./pages/CreateEvent";
import Clubs from "./pages/Clubs";
import ClubDetails from "./pages/ClubDetails";
import Profile from "./pages/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/events",
    element: <Events />,
  },
  {
    path: "/event/:id",
    element: <EventDetails />,
  },
  {
    path: "/create-event",
    element: <CreateEvent />,
  },
  {
    path: "/clubs",
    element: <Clubs />,
  },
  {
    path: "/club/:id",
    element: <ClubDetails />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
]);
