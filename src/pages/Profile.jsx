import { useEffect, useState } from "react";
import { logout } from "../features/auth/authSlice";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const id = localStorage.getItem("id");

  useEffect(() => {
    if (!id) {
      navigate("/");
      return;
    }

    fetch(`https://dummyjson.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setUser(data);
      })
      .catch((err) => console.log(err));
  }, [id, navigate]);

  if (!user) {
    return <h2 style={{ color: "white" }}>Loading...</h2>;
  }

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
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
        <div className="profile-container">
          <h1>Profile</h1>

          <img src={user.image} alt={user.firstName} className="profile-img" />

          <p>
            Full Name :{" "}
            <span>
              {user.firstName} {user.lastName}
            </span>
          </p>

          <p>
            Email : <span>{user.email}</span>
          </p>

          <p>
            Username : <span>{user.username}</span>
          </p>

          <p>
            Phone : <span>{user.phone}</span>
          </p>

          <p>
            University : <span>{user.university}</span>
          </p>

          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </>
  );
}

export default Profile;
