import App from "./App.jsx";
import ErrorPage from "./components/ErrorPage";
import Cart from "./pages/Cart";
import Home from "./pages/Home";
import Shop from "./pages/Shop";

const shopLoader = () => {}

const routes = [
    {
        path: '/',
        element: <App />,
        errorElement: <ErrorPage />,
        children: [
            { index: true, element: <Home  /> },
            {
                path: "shop-page",
                element: <Shop />,
                loader: shopLoader,
            },
            {
                path: "cart-page",
                element: <Cart />
            }
        ]
    },
    { path: "*", element: <ErrorPage /> },
]

export default routes;