// import authRequest from "../../api/auth.api";
import { Login, Register } from "../interfaces/loginInterface";
import { useUserStore } from "../../store/usersStore";

interface User {
  name: string;
  email: string;
  password: string;
  uid?: string;
}

interface data {
  success: boolean;
  message: string;
  statusCode: number;
  token: string;
  user: User | null;
}

export const loginAction = async (
  email: string,
  password: string
): Promise<Login> => {
  // const { data } = await authRequest.post<Login>( '/auth/login', { email, password })

  let data: data = {
    success: true,
    message: "Login Successfull!",
    statusCode: 200,
    token: "12345",
    user: null,
  };

  const user = useUserStore.getState().getUser(email);

  if (user) {
    password === user.password;
    data.user = user;
    return data;
  }

  data = {
    success: false,
    message: "Login Failed!",
    statusCode: 400,
    token: "",
    user: null,
  };

  return data;
};

export const registerAction = async (
  name: string,
  email: string,
  password: string
): Promise<Register> => {
  // const { data } = await authRequest.post<Register>("/auth/register", {
  //   name,
  //   email,
  //   password,
  // });

  let data = {
    success: true,
    message: "Register Successfull!",
    statusCode: 200,
  };

  try {
    useUserStore.getState().addUser({ name, email, password });
  } catch (error) {
    data = {
      success: false,
      message: "Register Failed!",
      statusCode: 400,
    };
  }

  return data;
};
