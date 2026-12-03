import { Outlet } from "react-router";
import Navbar from "./components/Navbar.jsx";
import CartProvider from "./context/CartProvider.jsx";
import './App.css'
import './Styles/Cart.css'

function App() {
  return (
    <CartProvider>
      <div>
        <Navbar />
        <main>
          {/* Pages wrapped in this layout render here */}
          <Outlet />
        </main>
      </div>
    </CartProvider>
  );
}

export default App;