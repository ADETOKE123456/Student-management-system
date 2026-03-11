import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faUsers,
  faBook,
  faGraduationCap,
  faCog,
  faChalkboardUser,
  faClipboardList,
  faFileAlt,
  faChalkboard,
} from "@fortawesome/free-solid-svg-icons";
import { useLocation, useNavigate } from "react-router-dom";

const sidebar_links = [
  {
    id: "s1",
    name: "Dashboard",
    link: "/",
    // icon: <FontAwesomeIcon icon={faHome} size="lg" />,
    icon: faHome,
  },
  {
    id: "s2",
    name: "Students",
    link: "/students",
    icon: faUsers,
  },
  {
    id: "s3",
    name: "Classes/Courses",
    link: "/courses",
    icon: faChalkboardUser,
  },
  {
    id: "s4",
    name: "Attendance",
    link: "/attendance",
    icon: faClipboardList,
  },
  {
    id: "s5",
    name: "Exams",
    link: "/exams",
    icon: faFileAlt,
  },
  {
    id: "s6",
    name: "Settings",
    link: "/settings",
    icon: faCog,
  },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  console.log("path", pathname);
  return (
    <div className="fixed left-0 top-20 w-64 h-screen bg-[#fff]  flex flex-col p-4 gap-4 border-2 border-gray-200">
      {sidebar_links.map((item) => {
        const { id, name, link, icon } = item;
        const isActive = pathname === link;
        return (
          <div
            key={id}
            onClick={() => navigate(link)}
            className={`flex mt-4 items-center gap-3 p-2 ${isActive ? "bg-blue-500 text-white" : "text-[#8f8a8a] hover:bg-gray-200 "} rounded-md cursor-pointer transition-colors duration-50`}
          >
            <FontAwesomeIcon icon={icon} size="lg" />
            <span>{name}</span>
          </div>
        );
      })}
    </div>
  );
};

export default Sidebar;
