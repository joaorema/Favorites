
export default function RegisterPage() {
  return (
    <>
      <div className="min-h-screen w-full flex items-center justify-center bg-bg1 p-4 sm:p-6 md:p-8 font-mono">
        <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-6 flex flex-col gap-6">
          <h2 className="text-2xl font-bold text-center text-gray-800">
            Register
          </h2>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700 ">
              Username
            </label>
            <input
              type="text"
              id="username"
              placeholder="Enter your username"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between gap-4 mt-2">
            <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800  font-semibold py-2 px-4 rounded-lg transition">
              Register
            </button>
          </div>
        </div>
      </div>
    </>
  );
  
}
