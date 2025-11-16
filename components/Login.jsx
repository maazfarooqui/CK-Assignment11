import { Navigate } from "react-router-dom";
import { isLoggedIn, loginUser } from "../src/Auth";


function Login() {
  if (isLoggedIn()) {
    return <Navigate to="/dashboard" replace />;
  }

  function handleLogin() {
    loginUser();
    window.location.href = "/dashboard";
  }

  return (
    <>
      <h1>Login Page</h1>
      <button onClick={handleLogin}>Login</button>
    </>
  );
}

export default Login;
