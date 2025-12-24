import { useState } from "react";
import "./LoginStatus.css";

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="login-status">
      <h2>
        {isLoggedIn ? "Welcome User" : "Please Login"}
      </h2>

      <button
        className={isLoggedIn ? "logout" : "login"}
        onClick={() => setIsLoggedIn(!isLoggedIn)}
      >
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}

export default LoginStatus;
