import style from "./css/App.module.css";
import Form from "./component/Form";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./component/Dashborad";

function App() {
  const BASE_URL = "http://localhost:8080";

  return (
    <div className={style.container}>
      <Routes>
        <Route path="/" element={<Form BASE_URL={BASE_URL} />} />
        <Route path="/dashboard" element={<Dashboard BASE_URL={BASE_URL} />} />
      </Routes>
    </div>
  );
}

export default App;
