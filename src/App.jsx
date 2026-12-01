import { Outlet } from "react-router";
import Navbar from "./components/Navbar.jsx";
import './App.css'

function App() {
  return (
    <div>
      <Navbar />
      <main>
        {/* Pages wrapped in this layout render here */}
        <Outlet />
      </main>
    </div>
  );
}

export default App;