export function isLoggedIn() {
  return localStorage.getItem("loggedIn") === "true";
}

export function loginUser() {
  localStorage.setItem("loggedIn", "true");
}

export function logoutUser() {
  localStorage.removeItem("loggedIn");
}
