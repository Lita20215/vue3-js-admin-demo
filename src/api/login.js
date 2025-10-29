import request from "@/utils/request";

// 登录方法
export function login(name, password, verification, phone) {
  const data = {
    name,
    password,
    phone,
    verification,
  };
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/login/login",
    headers: {
      isToken: false,
      repeatSubmit: false,
    },
    method: "post",
    data: data,
  });
}

// 注册方法
export function register(data) {
  return request({
    url: "/register",
    headers: {
      isToken: false,
    },
    method: "post",
    data: data,
  });
}

// 获取用户详细信息
export function getInfo() {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/getInfo",
    method: "get",
  });
}

// 退出方法
export function logout() {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/api/authentication/logout",
    method: "post",
  });
}

// 获取验证码
export function getCodeImg() {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/captchaImage",
    headers: {
      isToken: false,
    },
    method: "get",
    timeout: 20000,
  });
}
