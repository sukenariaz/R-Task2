import "./Pages.css";

function Signup() {
  return (
    <div className="container">
      <div className="box">

        <h2>Sign Up</h2>

        <input
          type="text"
          placeholder="Full Name"
        />

        <input
          type="email"
          placeholder="Email"
        />

        <input
          type="password"
          placeholder="Password"
        />

        <button>Create Account</button>

      </div>
    </div>
  );
}

export default Signup;