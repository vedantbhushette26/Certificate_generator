export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  image: string | null;
  createdAt: Date;
}

// In-memory user store (replace with database in production)
const users: User[] = [
  {
    id: "1",
    email: "admin@certify.com",
    password: "admin123",
    name: "Admin User",
    image: null,
    createdAt: new Date("2026-01-01"),
  },
  {
    id: "2",
    email: "user@certify.com",
    password: "user123",
    name: "Regular User",
    image: null,
    createdAt: new Date("2026-01-15"),
  },
];

export function getUsers() {
  return users;
}

export function findUserByEmail(email: string) {
  return users.find((u) => u.email === email);
}

export function createUser(userData: Omit<User, "id" | "createdAt">) {
  const newUser: User = {
    ...userData,
    id: String(users.length + 1),
    createdAt: new Date(),
  };
  users.push(newUser);
  return newUser;
}
