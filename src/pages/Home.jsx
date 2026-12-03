import { Link } from "react-router";

const Home = () => {
    return (
        <div className="home-page">
            <h1>Welcome to Nunua Shopping Site</h1>
            <p>Do you want something? Just browse, select and <strong>Nunua</strong>(Buy) it!</p>
            <Link to="/shop-page"><button type="button">Go To Shopping Page</button></Link>
        </div>
    )
}

export default Home
