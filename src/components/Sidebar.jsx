import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div
      id="main"
      className="flex flex-col justify-between divide-y divide-slate-600 left-0 top-0 w-80 h-screen bg-mainbg-dark text-maintext-dark"
    >
      <div className="items-center px-5 py-7">
        <h1
          id="logo"
          className="text-4xl mb-2 font-spacegrotesk font-bold text-mainaccent-dark"
        >
          Orbit
        </h1>
        <p className="text-md font-spacegrotesk font-light">
          Your productivity, in orbit
        </p>
      </div>
      <nav className="flex flex-col gap-3 py-5 px-4 text-[20px] h-full">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "bg-mainaccent-dark font-spacegrotesk border-gray-800 px-1 rounded-xl hover:border flex items-center"
              : "px-1 rounded-xl hover:border font-spacegrotesk flex items-center"
          }
        >
          <div className="scale-50">
            <svg
              fill="#ffffff"
              width="54px"
              height="54px"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              id="dashboard"
              class="icon glyph"
            >
              <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
              <g
                id="SVGRepo_tracerCarrier"
                stroke-linecap="round"
                stroke-linejoin="round"
              ></g>
              <g id="SVGRepo_iconCarrier">
                <rect x="2" y="2" width="9" height="11" rx="2"></rect>
                <rect x="13" y="2" width="9" height="7" rx="2"></rect>
                <rect x="2" y="15" width="9" height="7" rx="2"></rect>
                <rect x="13" y="11" width="9" height="11" rx="2"></rect>
              </g>
            </svg>
          </div>
          Home
        </NavLink>
        <NavLink
          to="/tasks"
          className={({ isActive }) =>
            isActive
              ? "bg-mainaccent-dark font-spacegrotesk border-gray-800 px-1 rounded-xl hover:border flex items-center"
              : "px-1 rounded-xl hover:border font-spacegrotesk flex items-center"
          }
        >
          <div className="scale-50">
            <svg
              width="54px"
              height="54px"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
              <g
                id="SVGRepo_tracerCarrier"
                stroke-linecap="round"
                stroke-linejoin="round"
              ></g>
              <g id="SVGRepo_iconCarrier">
                {" "}
                <path
                  d="M12.37 8.87988H17.62"
                  stroke="#ffffff"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></path>{" "}
                <path
                  d="M6.38 8.87988L7.13 9.62988L9.38 7.37988"
                  stroke="#ffffff"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></path>{" "}
                <path
                  d="M12.37 15.8799H17.62"
                  stroke="#ffffff"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></path>{" "}
                <path
                  d="M6.38 15.8799L7.13 16.6299L9.38 14.3799"
                  stroke="#ffffff"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></path>{" "}
                <path
                  d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z"
                  stroke="#ffffff"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></path>{" "}
              </g>
            </svg>
          </div>
          Tasks
        </NavLink>
        <NavLink
          to="/pomo"
          className={({ isActive }) =>
            isActive
              ? "bg-mainaccent-dark font-spacegrotesk border-gray-800 px-1 rounded-xl hover:border flex items-center"
              : "px-1 rounded-xl hover:border font-spacegrotesk flex items-center"
          }
        >
          <div className="scale-50">
            <svg
              width="54px"
              height="54px"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
              <g
                id="SVGRepo_tracerCarrier"
                stroke-linecap="round"
                stroke-linejoin="round"
              ></g>
              <g id="SVGRepo_iconCarrier">
                {" "}
                <path
                  d="M17 7L18 6"
                  stroke="#ffffff"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></path>{" "}
                <path
                  d="M10 3H14"
                  stroke="#ffffff"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></path>{" "}
                <circle
                  cx="12"
                  cy="13"
                  r="7"
                  stroke="#ffffff"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></circle>{" "}
                <path
                  d="M12 13V10"
                  stroke="#ffffff"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></path>{" "}
              </g>
            </svg>
          </div>
          Pomodoro
        </NavLink>
        <NavLink
          to="/stats"
          className={({ isActive }) =>
            isActive
              ? "bg-mainaccent-dark font-spacegrotesk border-gray-800 px-1 rounded-xl hover:border flex items-center"
              : "px-1 rounded-xl hover:border font-spacegrotesk flex items-center"
          }
        >
          <div className="scale-50">
            <svg
              width="54px"
              height="54px"
              viewBox="0 0 24 24"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              fill="#ffffff"
            >
              <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
              <g
                id="SVGRepo_tracerCarrier"
                stroke-linecap="round"
                stroke-linejoin="round"
              ></g>
              <g id="SVGRepo_iconCarrier">
                {" "}
                <title>Stats</title>{" "}
                <g
                  id="Stats"
                  stroke="none"
                  stroke-width="1"
                  fill="none"
                  fill-rule="evenodd"
                >
                  {" "}
                  <rect id="Container" x="0" y="0" width="24" height="24">
                    {" "}
                  </rect>{" "}
                  <path
                    d="M6,4 L18,4 C19.1045695,4 20,4.8954305 20,6 L20,18 C20,19.1045695 19.1045695,20 18,20 L6,20 C4.8954305,20 4,19.1045695 4,18 L4,6 C4,4.8954305 4.8954305,4 6,4 Z"
                    id="shape-1"
                    stroke="#ffffff"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-dasharray="0,0"
                  >
                    {" "}
                  </path>{" "}
                  <line
                    x1="7.99991122"
                    y1="17"
                    x2="8"
                    y2="11"
                    id="shape-2"
                    stroke="#ffffff"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-dasharray="0,0"
                  >
                    {" "}
                  </line>{" "}
                  <line
                    x1="11.9999112"
                    y1="17"
                    x2="12"
                    y2="8"
                    id="shape-3"
                    stroke="#ffffff"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-dasharray="0,0"
                  >
                    {" "}
                  </line>{" "}
                  <line
                    x1="15.9999112"
                    y1="17"
                    x2="16"
                    y2="14"
                    id="shape-4"
                    stroke="#ffffff"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-dasharray="0,0"
                  >
                    {" "}
                  </line>{" "}
                </g>{" "}
              </g>
            </svg>
          </div>
          Stats
        </NavLink>
      </nav>
      <div className="h-fit text-alttext-dark font-spacegrotesk font-light p-3">
        <p>Orbit shii</p>
      </div>
    </div>
  );
}
