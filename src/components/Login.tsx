import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface User {
  id: number;
  email: string;
  pass: string;
}

export default function Login() {
  const KEY = "listUser";
  const CURRENT_USER = "currentUser"; // ✅ để lưu user đăng nhập hiện tại
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const listUser: User[] = JSON.parse(localStorage.getItem(KEY) || "[]");
    const found = listUser.find((u) => u.email === email && u.pass === pass);

    if (found) {
      localStorage.setItem(CURRENT_USER, JSON.stringify(found));
      alert("Đăng nhập thành công!");
      navigate("/home");
    } else {
      alert("Sai email hoặc mật khẩu!");
    }
  };

  return (
    <div className="login">
      <h2>Login</h2>

      <div className="label-input">
        <label>Your email: </label>
        <input
          type="email"
          placeholder="name@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="label-input">
        <label>Password: </label>
        <input
          type="password"
          placeholder="****"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />
      </div>

      <button onClick={handleLogin}>Login an account</button>

      <p className="p-register">
        Already have an account?{" "}
        <span
          onClick={() => {
            navigate("/register");
          }}
        >
          Register here
        </span>
      </p>
    </div>
  );
}
