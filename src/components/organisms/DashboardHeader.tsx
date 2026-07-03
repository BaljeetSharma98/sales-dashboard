export default function DashboardHeader() {
  return (
    <header className="border-b bg-white shadow">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        <div>
          <h1 className="text-3xl font-bold">
            📊 Sales Dashboard
          </h1>

          <p className="text-black-500">
            Next.js 15 Analytics
          </p>
        </div>

        <div className="text-right">
          <p className="text-gray-500">
            Welcome Back
          </p>

          <h2 className="text-lg font-bold text-slate-900">
            Admin
          </h2>
        </div>
      </div>
    </header>
  );
}