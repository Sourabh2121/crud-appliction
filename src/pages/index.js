import { useToDo } from "@/component/mixin/toDoFunction";
import {
  selectConPassword,
  selectError,
  selectName,
  selectPassword,
  setConPassword,
  setPassword,
  setUserName,
} from "@/component/store/slice/firstSlice";
import Image from "next/image";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const AuthTabs = () => {
  const [activeTab, setActiveTab] = useState(true);
  const dispatch = useDispatch();
  const userName = useSelector(selectName);
  const password = useSelector(selectPassword);
  const conPassword = useSelector(selectConPassword);
  const error = useSelector(selectError);
  const { login, auth } = useToDo();
  const [showPassword, setShowPassword] = useState(false);
  const [showConPassword, setShowConPassword] = useState(false);

  return (
    <div className="container-fluid">
      <div className="row justify-content-center">
        <div className="col-md-7 p-xxl-0">
          <img src="login.png" alt="login" className="w-100 h-100" />
        </div>
        <div className="col-md-5 p-xxl-0">
          <div className="auth-page d-flex align-items-center justify-content-center shadow-sm">
            {activeTab ? (
              <div className="login-page">
                <div className="text-center">
                  <Image
                    src="/demo-user.png"
                    width={106}
                    height={106}
                    alt="demo-user"
                    className="profile mx-auto"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="username" className="form-label">
                    Username
                  </label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    className="form-control"
                    placeholder="Enter username"
                    value={userName}
                    onChange={(e) => dispatch(setUserName(e.target.value))}
                  />

                  <label htmlFor="password" className="form-label">
                    Password
                  </label>
                  <div className="input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      className="form-control"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => dispatch(setPassword(e.target.value))}
                    />
                    <span
                      className="eye-icon"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <FaEye /> : <FaEyeSlash />}
                    </span>
                  </div>
                  <div className="form-check mt-3 mb-4">
                    <input
                      type="checkbox"
                      id="showPass"
                      className="form-check-input"
                      onChange={(e) => {
                        const field = document.getElementById("password");
                        field.type = e.target.checked ? "text" : "password";
                      }}
                    />
                    <label
                      htmlFor="showPass"
                      className="form-check-label form-label"
                    >
                      Show Password
                    </label>
                  </div>
                </div>
                <button
                  className={`login-signup mb-2 `}
                  onClick={() => {
                    login();
                  }}
                >
                  Login
                </button>
                <p
                  className="label text-center"
                  onClick={() => setActiveTab(false)}
                >
                  Don't have an account?{" "}
                  <span className="cursor-pointer fw-semibold txt-blue">
                    Create one
                  </span>
                </p>
              </div>
            ) : (
              <div className="login-page">
                <div className="text-center">
                  <Image
                    src="/demo-user.png"
                    width={106}
                    height={106}
                    alt="demo-user"
                    className="profile mx-auto"
                  />
                </div>
                <div className="form-group">
                  {/* Username */}
                  <label htmlFor="username" className="form-label">
                    Username
                  </label>
                  <input
                    type="text"
                    id="username"
                    className="form-control"
                    placeholder="Enter username"
                    value={userName}
                    onChange={(e) => dispatch(setUserName(e.target.value))}
                  />

                  {/* Password */}
                  <label htmlFor="authPassword" className="form-label">
                    Password
                  </label>
                  <div className="input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="authPassword"
                      className="form-control"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => dispatch(setPassword(e.target.value))}
                    />
                    <span
                      className="eye-icon"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <FaEye /> : <FaEyeSlash />}
                    </span>
                  </div>

                  {/* Confirm Password */}
                  <label htmlFor="confirmPassword" className="form-label">
                    Confirm Password
                  </label>
                  <div className="input-wrapper">
                    <input
                      type={showConPassword ? "text" : "password"}
                      id="confirmPassword"
                      className="form-control"
                      placeholder="Enter confirm password"
                      value={conPassword}
                      onChange={(e) => dispatch(setConPassword(e.target.value))}
                    />
                    <span
                      className="eye-icon"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <FaEye /> : <FaEyeSlash />}
                    </span>
                  </div>
                </div>

                <button
                  className={`login-signup mb-3 `}
                  onClick={() => {
                    auth();
                  }}
                >
                  Sign Up
                </button>
                <p
                  className="label text-center"
                  onClick={() => setActiveTab(true)}
                >
                  Already have an account?{" "}
                  <span className="cursor-pointer fw-semibold txt-blue">
                    Login
                  </span>
                </p>
              </div>
            )}
            {/* <div className="d-flex">
              <button
                className={`login-signup login ${
                  activeTab === "login" ? "active" : ""
                }`}
                onClick={() => setActiveTab("login")}
              >
                Login
              </button>

              <button
                className={`login-signup signup ${
                  activeTab === "signup" ? "active" : ""
                }`}
                onClick={() => setActiveTab("signup")}
              >
                Sign Up
              </button>
            </div>
            <div className="p-3">
              {error && <p className="text-danger">{error}</p>}

              {activeTab === "login" ? (
                <div>
                  <div className="form-group">
                    <label htmlFor="username">Username</label>
                    <input
                      type="text"
                      id="username"
                      name="username"
                      className="form-control"
                      placeholder="Enter username"
                      value={userName}
                      onChange={(e) => dispatch(setUserName(e.target.value))}
                    />

                    <label htmlFor="password" className="mt-3">
                      Password
                    </label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      className="form-control"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => dispatch(setPassword(e.target.value))}
                    />

                    <div className="form-check mt-3">
                      <input
                        type="checkbox"
                        id="showPass"
                        className="form-check-input"
                        onChange={(e) => {
                          const field = document.getElementById("password");
                          field.type = e.target.checked ? "text" : "password";
                        }}
                      />
                      <label htmlFor="showPass" className="form-check-label">
                        Show Password
                      </label>
                    </div>
                  </div>

                  <button
                    className="btn btn-success mt-3 w-100"
                    onClick={login}
                  >
                    Login
                  </button>
                </div>
              ) : (
                <div>
                  <div className="form-group">
                    <label htmlFor="username">Username</label>
                    <input
                      type="text"
                      id="username"
                      name="username"
                      className="form-control"
                      placeholder="Enter username"
                      value={userName}
                      onChange={(e) => dispatch(setUserName(e.target.value))}
                    />

                    <label htmlFor="password" className="mt-3">
                      Password
                    </label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      className="form-control"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => dispatch(setPassword(e.target.value))}
                    />

                    <label htmlFor="password" className="mt-3">
                      confirm Password
                    </label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="password"
                      className="form-control"
                      placeholder="Enter password"
                      value={conPassword}
                      onChange={(e) => dispatch(setConPassword(e.target.value))}
                    />
                  </div>

                  <button className="btn btn-success mt-3 w-100" onClick={auth}>
                    Create Account
                  </button>
                </div>
              )}
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthTabs;
