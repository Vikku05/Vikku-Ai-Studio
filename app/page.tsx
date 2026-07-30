export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="w-full max-w-2xl bg-slate-900 rounded-2xl p-8 shadow-2xl border border-slate-800">

        <h1 className="text-5xl font-extrabold text-center">
          VIKKU AI STUDIO
        </h1>

        <p className="text-center text-slate-400 mt-3 text-lg">
          AI Video Generator
        </p>

        <div className="mt-10 space-y-6">

          <div>
            <label className="block mb-2 font-semibold">
              Topic
            </label>

            <input
              type="text"
              placeholder="Enter your video topic..."
              className="w-full rounded-lg bg-slate-800 border border-slate-700 p-4 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Language
            </label>

            <select className="w-full rounded-lg bg-slate-800 border border-slate-700 p-4">
              <option>Hindi</option>
              <option>English</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Duration
            </label>

            <select className="w-full rounded-lg bg-slate-800 border border-slate-700 p-4">
              <option>8 Minutes</option>
              <option>5 Minutes</option>
              <option>10 Minutes</option>
              <option>15 Minutes</option>
            </select>
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-lg py-4 text-lg font-bold">
            🚀 Generate Video
          </button>

        </div>

      </div>
    </main>
  );
}