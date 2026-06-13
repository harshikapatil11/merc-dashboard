import Sidebar from "./sidebar/Sidebar";
import Header from "./Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen bg-white text-slate-900 overflow-hidden">
      {/* Fixed Header */}
      <div className="fixed top-0 left-0 right-0 z-50 h-16 bg-white">
        <Header />
      </div>

      {/* Content starts below header */}
      <div className="flex h-screen pt-16">
        {/* Sidebar */}
        <aside className="sticky top-16 h-[calc(100vh-64px)]">
          <Sidebar />
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-white">
          <div className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-4 lg:px-6 xl:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}