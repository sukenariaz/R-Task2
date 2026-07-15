import "./Pages.css";

function Login() {
  return (
    <div className="container">
      <div className="box">

        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
        />

        <input
          type="password"
          placeholder="Password"
        />

        <button>Login</button>

      </div>
    </div>
  );
}

export default Login;