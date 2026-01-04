import "../style/Login.css";
import { FcGoogle } from "react-icons/fc";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
import logo from "../assets/movie-open.png";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-page">
    <div className="login-box">
    <div className="logo">
      <img src={logo} alt="logo" style={{ width: "40px" }} />
      <span>CHILL</span>
    </div>


        <h2>Masuk</h2>
        <p>Selamat datang kembali!</p>

        <form>
          <label>Username</label>
          <input type="text" placeholder="Masukkan username" />

          <label>Kata Sandi</label>
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Masukkan kata sandi"
            />
            <span className="toggle-eye" onClick={togglePassword}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <div className="links">
            <a href="/register">
              Belum punya akun? <strong>Daftar</strong>
            </a>
            <a href="/forgot">Lupa kata sandi?</a>
          </div>

          <button type="submit" className="btn-login">
            Masuk
          </button>

          <div className="divider">Atau</div>

          <button type="button" className="btn-google">
            <FcGoogle className="google-icon" />
            Masuk dengan Google
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
