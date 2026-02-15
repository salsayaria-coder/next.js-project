export default function DashboardPage() {
  return (
    <>
      <div className="border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 bg-white z-10">
        <nav className="flex text-sm text-gray-500">
          <span className="hover:text-gray-700 cursor-pointer">Team Tech</span>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium">Dashboard</span>
        </nav>

        <div className="flex gap-2">
          <button
            type="button"
            className="px-4 py-2 bg-[#222E60] text-white text-sm font-medium rounded shadow-sm hover:opacity-90 transition-opacity"
          >
            New Entry
          </button>
        </div>
      </div>

      <div className="p-8">
        <div className="w-full h-[65vh] border-2 border-dashed border-gray-100 rounded-3xl flex flex-col items-center justify-center bg-gray-50/30">
          <div className="w-20 h-20 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center mb-6">
            <svg className="w-10 h-10 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>
          </div>
          <h2 className="text-xl font-medium text-gray-400">Main Content Area</h2>
          <p className="text-gray-400 text-sm mt-2">Select a category from the sidebar to begin.</p>
        </div>
      </div>
    </>
  );
}
