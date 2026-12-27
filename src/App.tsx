
import { useState } from 'react';
import './App.css'
import Dashboard from './components/Dashboard';

import Header from "./components/Header";
import Sidebar from './components/Sidebar';

function App() {
const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
const toggleSidebar = () => {
  setIsSidebarOpen(prev => !prev);
};

const closeSidebar = () => {
  setIsSidebarOpen(false);
};
  return (
    <div  className="  flex h-dvh w-full  flex-col overflow-hidden  bg-app text-heading ">

      {/* Header */}

      <div className="relative z-40 shrink-0"> <Header  isSidebarOpen={isSidebarOpen} onToggleSidebar={toggleSidebar}/> </div>

      {/* Application body */}

      <div className="flex flex-1 min-h-0 min-w-0">

        {/* Sidebar */}
        {isSidebarOpen && (
          <div
            className="
              fixed inset-0 z-40
              bg-black/60 backdrop-blur-sm
              md:hidden
            "
            onClick={closeSidebar}
          />
        )}
        <div
          className={`
            fixed inset-y-0 left-0 z-[60]
            flex shrink-0
            w-[min(300px,85vw)]
            overflow-y-auto overflow-x-hidden
            bg-sidebar shadow-2xl
            transition-transform duration-300 ease-in-out
            motion-reduce:transition-none
            ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
            md:static md:translate-x-0
            md:w-(--sidebar-width)
            md:shadow-none
          `}
        >
          <Sidebar  onToggleSidebar={closeSidebar} />
        </div>
        {/* Main content */}
        <main className="flex-1 min-w-0 min-h-0   overflow-y-auto overflow-x-hidden   bg-app" >
          <Dashboard />
        </main>

      </div>

    </div>
  );
}

export default App;
