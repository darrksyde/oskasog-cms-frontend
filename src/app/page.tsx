'use client';
import { useState, useEffect } from 'react';
import ProgrammesScreen from './components/screens/ProgrammesScreen';
import AdmissionScreen from './components/screens/AdmissionScreen';
import GalleryScreen from './components/screens/GalleryScreen';
import PeopleScreen from './components/screens/PeopleScreen';
import NewsScreen from './components/screens/NewsScreen';
import SupportScreen from './components/screens/SupportScreen';
import SettingsScreen from './components/screens/SettingsScreen';

const MenuIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
);

export default function Home() {
  const [page, setPage] = useState("Programmes");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const NavItem: React.FC<{ name: string; icon: string }> = ({ name, icon }) => (
    <button
      onClick={() => {
        setPage(name);
        if (window.innerWidth < 768) {
          setIsSidebarOpen(false);
        }
      }}
      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
        page === name
          ? "bg-slate-900 text-white"
          : "text-slate-700 hover:bg-slate-100"
      }`}
    >
      {icon} {name}
    </button>
  );

  const renderPage = () => {
    switch (page) {
      case "Programmes":
        return <ProgrammesScreen />;
      case "Admission":
        return <AdmissionScreen />;
      case "Media Gallery":
        return <GalleryScreen />;
      case "People":
        return <PeopleScreen />;
      case "News & Blog":
        return <NewsScreen />;
      case "Support":
        return <SupportScreen />;
      case "Settings":
        return <SettingsScreen />;
      default:
        return <div>Select a page</div>;
    }
  };

  const Sidebar = () => (
    <>
      <div className="text-lg font-bold">OSKASOGS CMS</div>
      <nav className="flex flex-col gap-1">
        <NavItem name="Programmes" icon="📚" />
        <NavItem name="Admission" icon="🎓" />
        <NavItem name="Media Gallery" icon="🖼️" />
        <NavItem name="People" icon="👥" />
        <NavItem name="News & Blog" icon="📰" />
        <NavItem name="Support" icon="💬" />
        <hr className="my-2" />
        <NavItem name="Settings" icon="⚙️" />
      </nav>
      <div className="mt-auto">
        <div className="rounded-xl bg-slate-100 p-3 text-sm">
          <p className="font-semibold">Logged In User</p>
          <p className="text-slate-700 text-xs break-all">
            Authenticating...
          </p>
        </div>
      </div>
    </>
  );

  return (
    <div className="flex h-screen w-full bg-slate-50 font-sans">
      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-40 flex transition-transform duration-300 md:hidden ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <aside className="flex w-64 flex-col gap-6 border-r bg-white p-4">
          <Sidebar />
        </aside>
        <div className="flex-1 bg-black/50" onClick={() => setIsSidebarOpen(false)}></div>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden w-64 flex-col gap-6 border-r bg-white p-4 md:flex">
        <Sidebar />
      </aside>

      <main className="flex-1 overflow-auto">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-white px-4 md:hidden">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2">
            <MenuIcon className="h-6 w-6" />
          </button>
          <h1 className="text-lg font-semibold">{page}</h1>
        </header>
        <div className="p-4 sm:p-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
