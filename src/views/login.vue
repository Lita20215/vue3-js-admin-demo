<template>
  <div class="login">
    <el-form
      ref="loginRef"
      :model="loginForm"
      :rules="loginRules"
      class="login-form"
    >
      <h3 class="title">产品侧后台管理投放系统</h3>
      <el-form-item prop="name">
        <el-input
          v-model="loginForm.name"
          type="text"
          size="large"
          auto-complete="off"
          placeholder="账号"
        >
          <template #prefix
            ><svg-icon icon-class="user" class="el-input__icon input-icon"
          /></template>
        </el-input>
      </el-form-item>
      <el-form-item prop="password">
        <el-input
          class="input-custom-style"
          ref="password"
          v-model="loginForm.password"
          :type="passwordType"
          size="large"
          auto-complete="off"
          placeholder="密码"
          @keyup.enter.native="handleLogin"
        >
          <template #prefix
            ><svg-icon icon-class="password" class="el-input__icon input-icon"
          /></template>
          <template #suffix>
            <svg-icon
              :icon-class="iconType"
              class="el-input__icon input-icon"
              @click="showPasswordVisibility"
            />
          </template>
        </el-input>
      </el-form-item>
      <el-form-item prop="phone">
        <el-input
          class="input-custom-style"
          ref="phone"
          v-model="loginForm.phone"
          name="phone"
          type="text"
          size="large"
          auto-complete="off"
          placeholder="手机号"
          @keyup.enter.native="next"
        >
          <template #prefix
            ><svg-icon icon-class="phone" class="el-input__icon input-icon"
          /></template>
        </el-input>
      </el-form-item>
      <el-form-item prop="verification" v-if="captchaEnabled">
        <el-input
          class="input-custom-style"
          v-model="loginForm.verification"
          size="large"
          auto-complete="off"
          placeholder="验证码"
          style="width: 63%"
          @keyup.enter="handleLogin"
        >
          <template #prefix
            ><svg-icon icon-class="validCode" class="el-input__icon input-icon"
          /></template>
        </el-input>
        <div class="login-code" @click="getVerification">
          {{ codeText }}
        </div>
      </el-form-item>
      <el-checkbox
        v-model="loginForm.rememberMe"
        style="margin: 0px 0px 25px 0px"
        >记住密码</el-checkbox
      >
      <el-form-item style="width: 100%">
        <el-button
          :loading="loading"
          size="large"
          type="primary"
          style="width: 100%"
          @click.prevent="handleLogin"
        >
          <span v-if="!loading">登 录</span>
          <span v-else>登 录 中...</span>
        </el-button>
        <div style="float: right" v-if="register">
          <router-link class="link-type" :to="'/register'"
            >立即注册</router-link
          >
        </div>
      </el-form-item>
    </el-form>
    <!--  底部  -->
    <!-- <div class="el-login-footer">
      <span>Copyright © 2018-2024 ruoyi.vip All Rights Reserved.</span>
    </div> -->
  </div>
</template>

<script setup>
import { validPhone } from "@/utils/validate.js";
import { getCodeImg } from "@/api/login";
import Cookies from "js-cookie";
import { encrypt, decrypt } from "@/utils/jsencrypt";
import useUserStore from "@/store/modules/user";
import { reactive } from "vue";

const userStore = useUserStore();
const route = useRoute();
const router = useRouter();
const { proxy } = getCurrentInstance();

const loginForm = ref({
  // name: "zzr",
  // password: "123456qwe.",
  // phone: "13221071329",
  // verifyCode: "123qwe",
  name: "",
  password: "",
  phone: "", // 13260365751
  verification: "",
  rememberMe: false,
});

const loginRules = {
  name: [{ required: true, trigger: "blur", message: "请输入您的账号" }],
  password: [{ required: true, trigger: "blur", message: "请输入您的密码" }],
  phone: [
    { required: true, message: "手机号不能为空", trigger: "blur" },
    {
      validator: validPhone,
      trigger: "blur",
    },
  ],
  verifyCode: [{ required: true, trigger: "change", message: "请输入验证码" }],
};
const loading = ref(false);
// 验证码开关
const captchaEnabled = ref(true);
// 注册开关
const register = ref(false);
const redirect = ref(undefined);
const codeText = ref("获取验证码");
const codeCountDown = ref(60);
watch(
  route,
  (newRoute) => {
    redirect.value = newRoute.query && newRoute.query.redirect;
  },
  { immediate: true }
);
function next() {
  proxy.$refs.password.focus();
}

// 获取验证码
function getVerification() {
  proxy.$refs.loginRef.validate((valid) => {
    if (valid) {
      if (codeCountDown.value == 60) {
        getCode({ phone: loginForm.value.phone, messageCategory: "Account" })
          .then((res) => {
            // 验证码的请求
            verifyTimer();
          })
          .catch((err) => {
            loading.value = false;
            // console.log(err);
            // Message({
            //   message: err.errorMsg,
            //   type: "error",
            //   duration: 5 * 1000,
            // });
          });
      }
    }
  });
}
let timerVer = reactive(null);
//验证码倒计时
function verifyTimer() {
  clearInterval(timerVer);
  codeText.value = "60s";
  codeCountDown.value = 60;
  timerVer = setInterval(() => {
    codeCountDown.value--;
    if (codeCountDown.value < 0) {
      clearInterval(timerVer);
      codeText.value = "获取验证码";
      codeCountDown.value = 60;
      return;
    }
    codeText.value = codeCountDown.value + "s后重发";
  }, 1000);
}
const passwordType = ref("password");
const iconType = ref("eye-open");
function showPasswordVisibility() {
  if (passwordType.value === "password") {
    passwordType.value = "text";
    iconType.value = "eye-open";
  } else {
    passwordType.value = "password";
    iconType.value = "eye";
  }
}
function handleLogin() {
  proxy.$refs.loginRef.validate((valid) => {
    if (valid) {
      if (loginForm.value.rememberMe) {
        Cookies.set("name", loginForm.value.name, { expires: 30 });
        Cookies.set("password", encrypt(loginForm.value.password), {
          expires: 30,
        });
        Cookies.set("phone", encrypt(loginForm.value.phone), { expires: 30 });
        Cookies.set("rememberMe", loginForm.value.rememberMe, { expires: 30 });
      } else {
        // 否则移除
        Cookies.remove("name");
        Cookies.remove("password");
        Cookies.remove("phone");
        Cookies.remove("rememberMe");
      }
      console.log(loginForm.value, "loginForm.value");
      if (loginForm.value.verification != "") {
        loading.value = true;
        //调用action的登录方法
        userStore
          .login(loginForm.value)
          .then((res) => {
            router.push({ path: redirect.value || "/" });
            loading.value = false;
          })
          .catch((err) => {
            loading.value = false;
          });
      } else {
        Message({
          message: "验证码不能为空",
          type: "error",
          duration: 5 * 1000,
        });
      }
    }
  });
}
function getCookie() {
  const name = Cookies.get("name");
  const password = Cookies.get("password");
  const phone = Cookies.get("phone");
  const rememberMe = Cookies.get("rememberMe");
  loginForm.value = {
    name: name === undefined ? loginForm.value.name : name,
    password:
      password === undefined ? loginForm.value.password : decrypt(password),
    phone: phone === undefined ? loginForm.value.phone : decrypt(phone),
    rememberMe: rememberMe === undefined ? false : Boolean(rememberMe),
  };
}
getCookie();
</script>
<style lang="scss" scoped>
.login-code {
  flex: 1;
  height: 40px;
  line-height: 40px;
  color: rgba(10, 122, 255, 0.8);
  float: right;
  border: 1px solid #dcdfe6;
  text-align: center;
  margin-left: 10px;
  img {
    cursor: pointer;
    vertical-align: middle;
  }
}
.login {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  background-image: url("../assets/images/login-background.jpg");
  background-size: cover;
}
.title {
  margin: 0px auto 30px auto;
  text-align: center;
  color: #707070;
}

.login-form {
  border-radius: 6px;
  background: #ffffff;
  width: 400px;
  padding: 25px 25px 5px 25px;
  .el-input {
    height: 40px;
    input {
      height: 40px;
    }
  }
  .input-icon {
    height: 39px;
    width: 14px;
    margin-left: 0px;
  }
}
.login-tip {
  font-size: 13px;
  text-align: center;
  color: #bfbfbf;
}
// .login-code {
//   width: 33%;
//   height: 40px;
//   float: right;
//   img {
//     cursor: pointer;
//     vertical-align: middle;
//   }
// }
.el-login-footer {
  height: 40px;
  line-height: 40px;
  position: fixed;
  bottom: 0;
  width: 100%;
  text-align: center;
  color: #fff;
  font-family: Arial;
  font-size: 12px;
  letter-spacing: 1px;
}
.login-code-img {
  height: 40px;
  padding-left: 12px;
}
:deep(.el-input__inner) {
  color: #303133;
}
</style>
