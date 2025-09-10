import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface User {
  id: number;
  email: string;
  pass: string;
}

export default function Register() {
  const KEY = "listUser";
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    if (!email || !pass || !confirmPass) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }
    if (pass !== confirmPass) {
      alert("Mật khẩu nhập lại không khớp!");
      return;
    }

    const oldData: User[] = JSON.parse(localStorage.getItem(KEY) || "[]");

    const existUser = oldData.find((u) => u.email === email);
    if (existUser) {
      alert("Email đã tồn tại!");
      return;
    }

    const newUser: User = {
      id: Date.now(),
      email,
      pass,
    };

    const newData = [...oldData, newUser];
    localStorage.setItem(KEY, JSON.stringify(newData));

    alert("Đăng ký thành công! Vui lòng đăng nhập.");
    navigate("/login");
  };

  return (
    <div className="login">
      <h2>Create Account</h2>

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

      <div className="label-input">
        <label>Confirm Password: </label>
        <input
          type="password"
          placeholder="****"
          value={confirmPass}
          onChange={(e) => setConfirmPass(e.target.value)}
        />
      </div>

      <button onClick={handleRegister}>Create an Account</button>

      <p className="p-register">
        Already have an account?{" "}
        <span onClick={() => navigate("/login")}>Login</span>
      </p>
    </div>
  );
}
