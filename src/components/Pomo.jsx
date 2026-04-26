import { useRef, useState } from "react";

export default function Pomo() {
  const [timeLeft, setTimeLeft] = useState(1500);
  const intervalRef = useRef(null);

  function setTimer(seconds) {
    setTimeLeft(seconds);
  }

  function startTimer() {
    if (intervalRef.current) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft((prevTimeLeft) => {
        if (prevTimeLeft <= 0) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          return 0;
        }
        return prevTimeLeft - 1;
      });
    }, 1000);
  }

  function stopTimer() {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }

  return (
    <div className="text-maintext-dark w-full m-7 flex flex-col gap-5">
      <h1 className="font-spacegrotesk text-4xl font-semibold mb-2 text-mainaccent-dark">
        Pomodoro Timer
      </h1>
      <p></p>
      <div className="border-2 h-11/12 border-slate-600 rounded-2xl p-4 flex flex-col gap-2">
        <div className="border-2 border-slate-600 rounded-2xl p-10 bg-altbg-dark flex flex-col items-center">
          <p className="text-alttext-dark">elapsed time</p>
          <div className="text-9xl font-inter font-extrabold text-mainaccent-dark">
            <span>{String(Math.floor(timeLeft / 60)).padStart(2, "0")}</span>
            <span>:</span>
            <span>{String(timeLeft % 60).padStart(2, "0")}</span>
          </div>
        </div>
        <div className="w-full py-3 flex gap-5">
          <button
            onClick={startTimer}
            className="p-3 border-2 border-transparent rounded-2xl bg-mainaccent-dark w-full font-inter text-maintext-dark text-xl font-semibold"
          >
            Start
          </button>
          <button
            onClick={stopTimer}
            className="p-3 border-2 border-transparent rounded-2xl bg-mainaccent-dark w-full font-inter text-maintext-dark text-xl font-semibold"
          >
            Stop
          </button>
        </div>
        <button
          onClick={setTimer.bind(null, 300)}
          className="p-3 border-2 border-transparent rounded-2xl bg-mainaccent-dark w-full font-inter text-maintext-dark text-xl font-semibold"
        >
          Break
        </button>
        <button
          onClick={setTimer.bind(null, 1500)}
          className="p-3 border-2 border-transparent rounded-2xl bg-mainaccent-dark w-full font-inter text-maintext-dark text-xl font-semibold"
        >
          Normal
        </button>
      </div>
    </div>
  );
}
