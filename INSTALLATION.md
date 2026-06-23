import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import Login from "./components/Login";
import Home from "./components/Home";
import AboutMentalHealth from "./components/AboutMentalHealth";
import MoodTracking from "./components/MoodTracking";
import StressTest from "./components/StressTest";
import StudentDashboard from "./components/StudentDashboard";
import CounselorDashboard from "./components/CounselorDashboard";
import ContactSupport from "./components/ContactSupport";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: AboutMentalHealth },
      { path: "mood-tracking", Component: MoodTracking },
      { path: "stress-test", Component: StressTest },
      { path: "student-dashboard", Component: StudentDashboard },
      { path: "counselor-dashboard", Component: CounselorDashboard },
      { path: "contact", Component: ContactSupport },
    ],
  },
]);
