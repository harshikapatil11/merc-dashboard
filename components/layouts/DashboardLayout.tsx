import Sidebar from "./sidebar/Sidebar";
import Header from "./Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen bg-white text-slate-900 overflow-hidden">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 h-16">
        <Header />
      </div>

      <div className="flex h-[calc(100vh-64px)]">
        {/* Sticky Sidebar */}
        <aside className="sticky top-16 h-[calc(100vh-64px)]">
          <Sidebar />
        </aside>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto bg-white">
          <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 xl:px-10 xl:py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}