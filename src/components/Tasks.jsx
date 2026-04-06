import { useState } from "react";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const handleInput = (e) => setInput(e.target.value);

  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([...tasks, input]);
    setInput("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const moveTaskUp = (index) => {
    pass();
  };

  const moveTaskDown = (index) => {
    pass();
  };

  const taskCompleted = (index) => {
    pass();
  }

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
            placeholder="Input task"
            tabIndex="0"
            className="border-2 focus:border-slate-600 border-slate-600 p-2.5 w-80 rounded-xl"
          />
          <button
            onClick={addTask}
            className="border-2 border-slate-600 py-2.5 px-5 rounded-xl text-maintext-dark"
          >
            Add
          </button>
        </div>
      </div>
      <ul className="border-2 h-5/6 border-slate-600 rounded-2xl p-4">
        {tasks.map((task, index) => (
          <li>
            {task}
            <button onClick={() => deleteTask(index)} className="">Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
