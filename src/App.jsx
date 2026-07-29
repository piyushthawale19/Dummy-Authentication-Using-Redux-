import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

function App() {
  const token = useSelector((state) => state.auth.token);

  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/profile"
        element={token ? <Profile /> : <Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default App;