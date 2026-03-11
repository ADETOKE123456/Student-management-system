import React from "react";
import Sidebar from "./assets/Component/Sidebar";
import Header from "./assets/Component/Header";
import Hero from "./assets/Component/Hero";
import { useR } from "react-dom";
import { useRoutes } from "react-router-dom";
import DashboardPage from "./pages/Dashboard";
import StudentsPage from "./pages/Students";
import CoursesPage from "./pages/Courses";
import AttendancePage from "./pages/Attendance";
import ExamsPage from "./pages/Exams";
import SettingsPage from "./pages/Settings";
import Addstudentpage from "./pages/Addstudent"

function App() {
  const element = useRoutes([
    { path: "/", element: <DashboardPage /> },
    { path: "/students", element: <StudentsPage /> },
    { path: "/courses", element: <CoursesPage /> },
    { path: "/attendance", element: <AttendancePage /> },
    { path: "/exams", element: <ExamsPage /> },
    { path: "/settings", element: <SettingsPage /> },
    {path:"addstudent", element:<Addstudentpage/> }, 
  ]);

  return (
    <div className="min-h-sreeen ">
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <Header />
        <div className="fixed right-0 top-20 w-277 h-screen  bg-[#e6dede]">
          {element}
        </div>
        {/* <Hero /> */}
      </div>
    </div>
  );
}

export default App;
