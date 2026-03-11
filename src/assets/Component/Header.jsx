import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faSearch,
  faUser,
  faUserPlus,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import studentcap from "./studentcap.jpeg";
import Addstudentpage from "../../pages/Addstudent";
import { faUserPen } from "@fortawesome/free-solid-svg-icons/faUserPen";
const Header = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    alert(`Searching for: ${query}`);
  };

  return (
    <div className="w-full top-0">
      <div className=" fixed flex justify-between items-center gap-4 p-4 border-2 border-gray-300 w-full h-20 bg-[#F8F8F8]">
        <div className="w-15 h-15">
          <img src={studentcap} alt="logo" />
        </div>
        <div className="text-2xl font-bold">
          <h1>Student Management System</h1>
        </div>
        <div className="flex items-center gap-2 flex-1 ml-120">
          <input
            className="p-2 w-50 h-10 outline-none"
            type="text"
            placeholder="search....."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            onClick={handleSearch}
            className="outline-none p-1 cursor-pointer bg-[#F0F0F0] text-gray-800 border-none  rounded-full w-10 h-10"
          >
            <FontAwesomeIcon
              icon={faSearch}
              size="sm"
              style={{ color: "#424242" }}
            />
          </button>
          <div>
            <button
              onClick={() => navigate("/addstudent")}
              className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-md"
              title="Add Student"
            >
              <FontAwesomeIcon icon={faUserPlus} />
            </button>
          </div>
        </div>
        <div className="mr-4">
          <FontAwesomeIcon
            icon={faBell}
            size="lg"
            style={{ color: "#4871f8" }}
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
