import { useState } from "react";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [completed, setCompleted] = useState(0);

  const handleInput = (e) => setInput(e.target.value);

  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([...tasks, {text: input, order: tasks.length}]);
    setInput("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const moveTaskUp = (index) => {
    if (index <= 0) return; // Only move if not the first item
    const updatedList = [...tasks];
    [updatedList[index - 1], updatedList[index]] = [
      updatedList[index],
      updatedList[index - 1]
    ];
    updatedList.forEach((task, i) => task.order = i);
    setTasks(updatedList);
  };
  
  const moveTaskDown = (index) => {
    if (index >= tasks.length - 1) return; // Only move if not the last item
    const updatedList = [...tasks];
    [updatedList[index], updatedList[index + 1]] = [
      updatedList[index + 1],
      updatedList[index]
    ];
    updatedList.forEach((task, i) => task.order = i);
    setTasks(updatedList);
  };

  const taskCompleted = (index) => {
    pass();
  };

  return (
    <div className="text-maintext-dark w-full m-7 flex flex-col gap-5">
      <div>
        <h1 className="font-spacegrotesk text-4xl font-semibold mb-2 text-mainaccent-dark">
          Tasks
        </h1>
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={handleInput}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Input task"
            tabIndex="0"
            className="border-2 focus:border-slate-600 border-slate-600 p-2.5 w-80 rounded-xl font-inter"
          />
          <button
            onClick={addTask}
            className="border-2 border-slate-600 py-2.5 px-5 rounded-xl text-maintext-dark font-inter"
          >
            Add
          </button>
        </div>
      </div>
      <ul className="border-2 h-5/6 border-slate-600 rounded-2xl p-4 flex flex-col gap-2">
        {tasks.length === 0 ? (
          <li className="font-inter text-alttext-dark">
            No missions yet. Add one and get moving.
          </li>
        ) : (
          [...tasks].sort((a, b) => a.order - b.order).map((task, index) => (
            <li
              key={index}
              className="font-inter text-maintext-dark border-2 text-lg items-center border-slate-600 p-4 flex justify-between rounded-2xl"
            >
              {task.text}
              <div className="flex gap-2">
                <button
                  onClick={() => deleteTask(index)}
                  className="text-maintext-dark border-2 cursor-pointer bg-mainaccent-dark border-transparent py-2 px-3 rounded-2xl"
                >
                  <svg
                    width="22px"
                    height="22px"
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
                        d="M20.5001 6H3.5"
                        stroke="#ffffff"
                        stroke-width="1.5"
                        stroke-linecap="round"
                      ></path>{" "}
                      <path
                        d="M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5"
                        stroke="#ffffff"
                        stroke-width="1.5"
                        stroke-linecap="round"
                      ></path>{" "}
                      <path
                        d="M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571C8.65431 4.03708 8.69575 3.91276 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697C15.5433 4.62992 15.5522 4.65651 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6"
                        stroke="#ffffff"
                        stroke-width="1.5"
                      ></path>{" "}
                    </g>
                  </svg>
                </button>
                <div className="flex flex-col justify-center">
                  <button
                    className="cursor-pointer"
                    onClick={() => moveTaskUp(index)}
                  >
                    <svg
                      width="17px"
                      height="17px"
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
                          d="M18.2929 15.2893C18.6834 14.8988 18.6834 14.2656 18.2929 13.8751L13.4007 8.98766C12.6195 8.20726 11.3537 8.20757 10.5729 8.98835L5.68257 13.8787C5.29205 14.2692 5.29205 14.9024 5.68257 15.2929C6.0731 15.6835 6.70626 15.6835 7.09679 15.2929L11.2824 11.1073C11.673 10.7168 12.3061 10.7168 12.6966 11.1073L16.8787 15.2893C17.2692 15.6798 17.9024 15.6798 18.2929 15.2893Z"
                          fill="#ffffff"
                        ></path>{" "}
                      </g>
                    </svg>
                  </button>
                  <button
                    className="cursor-pointer"
                    onClick={() => moveTaskDown(index)}
                  >
                    <svg
                      width="17px"
                      height="17px"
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
                          d="M5.70711 9.71069C5.31658 10.1012 5.31658 10.7344 5.70711 11.1249L10.5993 16.0123C11.3805 16.7927 12.6463 16.7924 13.4271 16.0117L18.3174 11.1213C18.708 10.7308 18.708 10.0976 18.3174 9.70708C17.9269 9.31655 17.2937 9.31655 16.9032 9.70708L12.7176 13.8927C12.3271 14.2833 11.6939 14.2832 11.3034 13.8927L7.12132 9.71069C6.7308 9.32016 6.09763 9.32016 5.70711 9.71069Z"
                          fill="#ffffff"
                        ></path>{" "}
                      </g>
                    </svg>
                  </button>
                </div>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
