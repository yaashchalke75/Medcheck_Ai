const USERS_KEY = "sc_users";

export function getUsers() {
  const u = localStorage.getItem(USERS_KEY);
  return u ? JSON.parse(u) : [];
}

export function registerUser(name, email, password) {
  const users = getUsers();
  if (users.find((u) => u.email === email)) {
    throw new Error("An account with this email already exists.");
  }
  const newUser = { id: Date.now(), name, email, password };
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return { id: newUser.id, name: newUser.name, email: newUser.email };
}

export function loginUser(email, password) {
  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) throw new Error("Invalid email or password.");
  return { id: user.id, name: user.name, email: user.email };
}
