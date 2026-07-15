import { Link } from "react-router-dom";
import "./Pages.css";

function Home() {
  return (
    <div className="container">
      <div className="box">
        <h2>Welcome</h2>

        <Link to="/login">
          <button>Login</button>
        </Link>

        <Link to="/signup">
          <button>Sign Up</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;