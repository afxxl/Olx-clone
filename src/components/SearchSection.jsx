import { useState } from "react";

const SearchSection = ({ isMobile = false }) => {
  const [location, setLocation] = useState("India");
  const [searchTerm, setSearchTerm] = useState("");

  if (isMobile) {
    return (
      <div className="flex gap-2">
        <div className="flex items-center border-2 border-gray-800 bg-white min-w-[120px] h-10">
          <div className="flex items-center px-3 flex-1 cursor-pointer">
            <svg
              className="w-4 h-4 mr-1 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <span className="text-sm text-gray-800 font-medium truncate">
              {location}
            </span>
          </div>
        </div>

        <div className="flex flex-1 h-10 border-2 border-gray-800">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-3 py-2 text-sm text-gray-800 placeholder-gray-500 focus:outline-none border-0"
          />
          <button className="bg-gray-800 hover:bg-gray-900 px-4 flex items-center justify-center">
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="hidden md:flex items-center flex-1 mx-6 gap-4">
      <div className="flex items-center border-2 border-gray-800 bg-white w-[280px] h-12 flex-shrink-0">
        <div className="flex items-center px-4 flex-1 cursor-pointer ">
          <svg
            className="w-5 h-5 mr-2 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <span className="text-gray-800 font-medium">{location}</span>
          <svg
            className="w-4 h-4 ml-2 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>

      <div className="flex flex-1 h-12 border-2 border-gray-800">
        <input
          type="text"
          placeholder="Find Cars, Mobile Phones and more..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none border-0"
        />
        <button className="bg-gray-800 hover:bg-gray-900 px-6 flex items-center justify-center">
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default SearchSection;
