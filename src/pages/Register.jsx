import "../style/Register.css";
import { FcGoogle } from "react-icons/fc";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
import logo from "../assets/movie-open.png";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="register-page">
      <div className="register-box">
        <div className="logo">
          <img src={logo} alt="logo" style={{ width: "40px" }} />
          <span>CHILL</span>
        </div>

        <h2>Daftar</h2>
        <p>Selamat datang!</p>

        <form>
          <label>Username</label>
          <input type="text" placeholder="Masukkan username" />

          <label>Kata Sandi</label>
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Masukkan kata sandi"
            />
            <span
              className="toggle-eye"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <label>Konfirmasi Kata Sandi</label>
          <div className="password-field">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Masukkan kata sandi"
            />
            <span
              className="toggle-eye"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <div className="links">
            <p>
              Sudah punya akun? <a href="/Login">Masuk</a>
            </p>
          </div>

          <button type="submit" className="btn-register">Daftar</button>

          <div className="divider">Atau</div>

          <button type="button" className="btn-google">
            <FcGoogle className="google-icon" />
            Daftar dengan Google
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
