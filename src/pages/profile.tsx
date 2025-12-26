export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <div className="max-w-5xl mx-auto px-4 py-8 md:px-8">
        {/* --- HEADER SECTION (Unchanged) --- */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-10">
          <div className="relative group">
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-bg1 p-1">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                alt="User Avatar"
                className="w-full h-full rounded-full bg-slate-900 object-cover border-4 border-slate-950"
              />
            </div>
            <button className="absolute bottom-1 right-1 bg-slate-800 p-2 rounded-full border border-slate-700 hover:bg-slate-700 transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-slate-300"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </button>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold text-white">MovieBuff_99</h1>
            <p className="text-slate-400 mt-1">
              Sci-Fi enthusiast. Tracking the best series since 2015.
            </p>

            <div className="flex justify-center md:justify-start gap-6 mt-4">
              <div className="text-center md:text-left">
                <span className="block text-xl font-bold text-indigo-400">
                  0
                </span>
                <span className="text-xs text-slate-500 uppercase tracking-wide">
                  Movies
                </span>
              </div>
              <div className="text-center md:text-left">
                <span className="block text-xl font-bold text-purple-400">
                  0
                </span>
                <span className="text-xs text-slate-500 uppercase tracking-wide">
                  Series
                </span>
              </div>
              <div className="text-center md:text-left">
                <span className="block text-xl font-bold text-emerald-400">
                  0h
                </span>
                <span className="text-xs text-slate-500 uppercase tracking-wide">
                  Watched
                </span>
              </div>
            </div>
          </div>

          <button className="w-full md:w-auto mt-4 md:mt-2 px-6 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-sm font-medium transition">
            Edit Profile
          </button>
        </div>

        <hr className="border-slate-800 mb-8" />

        {/* --- SECTION: FAVORITE MOVIES --- */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
            Favorite Movies
          </h2>
            
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Empty State / Placeholder */}
            <div className="col-span-2 md:col-span-4 py-8 border-2 border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center text-slate-500">
              <p className="text-sm font-medium mb-2">No favorite series yet</p>
              <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs rounded-lg transition">
                Browse Series
              </button>
            </div>
          </div>
          </div>

        {/* --- SECTION: FAVORITE SERIES (Empty) --- */}
        <div>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-pink-500 rounded-full"></span>
            Favorite Series
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Empty State / Placeholder */}
            <div className="col-span-2 md:col-span-4 py-8 border-2 border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center text-slate-500">
              <p className="text-sm font-medium mb-2">No favorite series yet</p>
              <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs rounded-lg transition">
                Browse Series
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
