export default function Pomo() {
  return (
    <div className="text-maintext-dark w-full m-7 flex flex-col gap-5">
      <h1 className="font-spacegrotesk text-4xl font-semibold mb-2 text-mainaccent-dark">
        Pomodoro Timer
      </h1>
      <p></p>
      <div className="border-2 h-11/12 border-slate-600 rounded-2xl p-4 flex flex-col gap-2">
        <div className="border-2 border-slate-600 rounded-2xl p-8 text-6xl font-inter bg-altbg-dark font-extrabold flex justify-center">
          <span>25</span>
          <span>:</span>
          <span>00</span>
        </div>
      </div>
    </div>
  );
}
