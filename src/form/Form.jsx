import React, { useEffect, useState } from "react";
import scss from "./Form.module.scss";
import { FaGoogle, FaFacebook } from "react-icons/fa";
import { useAuth } from "../store/useAuthentication";
import { useNavigate } from "react-router-dom";

const Form = ({ isRegister }) => {
  const { user, signInWithGoogle, signInWithFaceBook, checkUser, register } =
    useAuth();
  useEffect(() => {
    checkUser();
  }, []);

  const navigate = useNavigate();
  console.log(user);

  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className={scss.form}>
      <img
        className={scss.backImg}
        src="https://t4.ftcdn.net/jpg/02/71/50/69/360_F_271506927_WWFfd92jDIIDx6DgMflakU14o5jRPgBm.jpg"
        alt=""
      />
      <div className={scss.formBox}>
        <div className={scss.formBlock}>
          {isRegister ? <h2>Register</h2> : <h2>Login</h2>}
          <div className={scss.icons}>
            <div
              className={scss.icon}
              onClick={() => {
                signInWithGoogle();
                navigate("/");
              }}
            >
              <FaGoogle />
              Google
            </div>
            <div
              className={scss.icon}
              onClick={() => {
                signInWithFaceBook();
                navigate("/");
              }}
            >
              <FaFacebook />
              FaceBook
            </div>
          </div>
          <form>
            <input
              type="email"
              placeholder="Enter your Email"
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            {isRegister ? (
              <>
                <input
                  type="text"
                  placeholder="Name"
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  onChange={(e) => setLastName(e.target.value)}
                />
                <button
                  type="submit"
                  onClick={() => {
                    register(email, password, name, lastName);
                    navigate("/");
                  }}
                >
                  Create new Account
                </button>
              </>
            ) : (
              <button type="submit">Log in</button>
            )}
          </form>
          <p className={scss.formFooter}>
            {isRegister ? (
              <>
                Do you have an account?
                <a href="/login" className={scss.registerLink}>
                  Login
                </a>
              </>
            ) : (
              <>
                Don't have an account?
                <a href="/register" className={scss.registerLink}>
                  Register
                </a>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Form;
