import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  name: string;
  email: string;
  password: string;
  uid?: string;
}

interface UserState {
  users: User[];
  setUsers: (users: any[]) => void;
  addUser: (user: User) => void;
  getUser: (email: string) => User | undefined;
}

export const useUserStore = create(
  persist<UserState>(
    (set, get) => ({
      users: [],
      setUsers: (users) => set({ users }),
      addUser: (user: User) => {
        const state = get();
        const users = state.users;
        users.push(user);
        set({ users });
      },
      getUser: (email) => {
        const state = get();
        const user = state.users.find((user) => user.email === email);
        return user ? user : undefined;
      },
    }),
    {
      name: "users",
    }
  )
);
