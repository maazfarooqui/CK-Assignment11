import { Routes, Route } from "react-router-dom";
import Login from "../components/Login";
import ProtectedRoute from "../components/ProtectedRoute";
import Layout from "../components/Layout";
import Counter from "../components/Counter";
import Watch from "../components/Watch";
import { isLoggedIn } from "./Auth.js"

function LoginButton() {
  return (
    <button onClick={() => (window.location.href = "/login")}>
      Proceed to Login
    </button>
  );
}

function App() {
  return (
    <>
      <Routes>
        
        <Route
          path="/"
          element={
            <>
              <h1>Welcome to Home Page</h1>
              <LoginButton />
            </>
          }
        />

    
        <Route path="/login" element={<Login />} />

       
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<h1>Select a page from above</h1>} />
          <Route path="counter" element={<Counter />} />
          <Route path="watch" element={<Watch />} />
        </Route>

 
        <Route
          path="*"
          element={<h2>Error 404! Page Not Found!</h2>}
        />
      </Routes>
    </>
  );
}

export default App;
