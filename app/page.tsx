export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="max-w-5xl w-full p-10">

        <h1 className="text-5xl font-bold text-blue-700">
          BusinessHub
        </h1>

        <p className="mt-3 text-gray-600 text-lg">
          Your All-in-One Business Management Platform
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-semibold">
              📄 GST Manager
            </h2>
            <p className="mt-2 text-gray-600">
              File returns, manage GST clients and track due dates.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-semibold">
              👥 Client Manager
            </h2>
            <p className="mt-2 text-gray-600">
              Store and manage all your clients in one place.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-semibold">
              📊 Reports
            </h2>
            <p className="mt-2 text-gray-600">
              View filing history and business reports.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-semibold">
              🤖 AI Assistant
            </h2>
            <p className="mt-2 text-gray-600">
              AI helps you manage your daily business tasks.
            </p>
          </div>

        </div>

        <button className="mt-10 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">
          Get Started
        </button>

      </div>
    </main>
  );
}