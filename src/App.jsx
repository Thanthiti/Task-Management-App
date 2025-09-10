import style from "./css/App.module.css";
import Login from "./component/login";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./component/Dashborad";

function App() {
  const BASE_URL = "http://localhost:8080";

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/"; 
  };

  return (
    <div className={style.container}>
  <nav className={style.header}>
    <div className={style.logo}>
      <a href="#">Task Management</a>
    </div>

    <ul className={style.menu}>
      <li><a href="#">Home</a></li>
      <li><a href="#">About</a></li>
      <li><a href="#">Todo</a></li>
      <li className={style.logout}><a href="#" onClick={handleLogout}>Logout</a></li>
    </ul>
  </nav>

      <Routes>
        <Route path="/" element={<Login BASE_URL={BASE_URL} />} />
        <Route path="/dashboard" element={<Dashboard BASE_URL={BASE_URL} />} />
      </Routes>
    </div>
  );
}

export default App;
