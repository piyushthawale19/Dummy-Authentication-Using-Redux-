import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../features/auth/authSlice";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = async (e) => {
    e.preventDefault();

    setError("");

    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
          expiresInMins: 30,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        dispatch(
          loginSuccess({
            token: data.accessToken,
            id: data.id,
          }),
        );

        console.log("Stored Token:", data.accessToken);
        console.log("Stored Id:", data.id);

        navigate("/profile", { replace: true });
      } else {
        setError(data.message);
      }
    } catch (err) {
      console.log(err);
      setError("Something went wrong");
    }
  };

  return (
    <>
      <nav>
        <h3>Header</h3>

        <ul>
          <li>
            <Link to="/">Signup</Link>
          </li>

          <li>
            <Link to="/profile">Profile</Link>
          </li>
        </ul>
      </nav>

      <div className="container">
        <div className="form-container">
          <h1>Login</h1>

          <form onSubmit={login}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p className="error">{error}</p>}

            <button type="submit">Login</button>

            <p className="success">Dummy Login</p>

            <p>Username : emilys</p>

            <p>Password : emilyspass</p>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;
