import style from "../css/form.module.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Form({ BASE_URL }) {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [error, setError] = useState("");

  const resetForm = () => {
    setForm({ email: "", password: "", name: "" });
    setError("");
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmits = async (e) => {
    e.preventDefault();

  
    if (!form.email || !form.password || (!isLogin && !form.name)) {
      setError("Please fill in all required fields");
      return;
    }

    const url = isLogin ? `${BASE_URL}/login` : `${BASE_URL}/register`;
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await res.json();
      localStorage.setItem("token", data.token); 
      navigate("/dashboard");
      resetForm(); 
    } catch (err) {
      console.error(err);
      setError("Something went wrong, please try again");
    }
  };

  return (
    <div className={style.formcontainer}>
      <>
        <div className={style.tabs}>
          <button
            type="button"
            onClick={() => {
              setIsLogin(true);
              resetForm(); 
            }}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setIsLogin(false);
              resetForm(); 
            }}
          >
            Register
          </button>
        </div>

        <form className={style.form} onSubmit={handleSubmits}>
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <button type="submit" className={style.submitbtn}>
            {isLogin ? "Login" : "Register"}
          </button>
        </form>
      </>
    </div>
  );
}
