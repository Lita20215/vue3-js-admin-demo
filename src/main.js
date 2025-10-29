import { createApp } from "vue";

import App from "./App";
//全局枚举
const app = createApp(App);
import Cookies from "js-cookie";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import "element-plus/theme-chalk/dark/css-vars.css";
import locale from "element-plus/es/locale/lang/zh-cn";
import "@/assets/styles/index.scss"; // global css

import store from "./store";
import router from "./router";
import directive from "./directive"; // directive
// 注册指令
import plugins from "./plugins"; // plugins
import { download } from "@/utils/request";
// svg图标
import "virtual:svg-icons-register";
import SvgIcon from "@/components/SvgIcon";
import elementIcons from "@/components/SvgIcon/svgicon";
import { ElMessage, ElMessageBox } from "element-plus";
import dayjs from "dayjs"; // 全局挂载dayjs
import "./permission"; // permission control
import { useDict } from "@/utils/dict";

// loading
import { openFullScreen } from "@/utils/userSeconds";
import {
  parseTime,
  resetForm,
  addDateRange,
  handleTree,
  selectDictLabel,
  selectDictLabels,
} from "@/utils/ruoyi";
import { encryptFeedbackAes } from "@/utils/methods.js";
// 分页组件
import Pagination from "@/components/Pagination";
// 自定义表格工具组件
import RightToolbar from "@/components/RightToolbar";
// 富文本组件
import Editor from "@/components/Editor";
// 文件上传组件
import FileUpload from "@/components/FileUpload";
// 图片上传组件
import ImageUpload from "@/components/ImageUpload";
// 图片预览组件
import ImagePreview from "@/components/ImagePreview";
// 字典标签组件
import DictTag from "@/components/DictTag";
// dialog 组件
import CustomDialog from "@/components/CustomDialog/index";
// table分页组件
import TablePaginations from "@/components/TablePaginations";
// 抽屉组件
import Drawer from "@/components/Drawer/index";
// 开关
import BaseSwitch from "@/components/BaseSwitch/index";

// 全局方法挂载

app.config.globalProperties.useDict = useDict;
app.config.globalProperties.download = download;
app.config.globalProperties.parseTime = parseTime;
app.config.globalProperties.resetForm = resetForm;
app.config.globalProperties.handleTree = handleTree;
app.config.globalProperties.addDateRange = addDateRange;
app.config.globalProperties.selectDictLabel = selectDictLabel;
app.config.globalProperties.selectDictLabels = selectDictLabels;
app.config.globalProperties.$openFullScreen = openFullScreen;
app.config.globalProperties.encryptFeedbackAes = encryptFeedbackAes;
app.config.globalProperties.$dayjs = dayjs;
app.config.globalProperties.$ElMessage = ElMessage;
app.config.globalProperties.$ElMessageBox = ElMessageBox;
// import { createPinia } from "pinia";

// const pinia = createPinia();

// app.use(pinia);
// // ✅ 此时再调用 useEnumStore()
// import { useEnumStore } from "@/store/modules/enums";
// const enumStore = useEnumStore()
// app.config.globalProperties.$enumStore = enumStore;

// 全局组件挂载
app.component("DictTag", DictTag);
app.component("Pagination", Pagination);
app.component("FileUpload", FileUpload);
app.component("ImageUpload", ImageUpload);
app.component("ImagePreview", ImagePreview);
app.component("RightToolbar", RightToolbar);
app.component("Editor", Editor);
app.component("CustomDialog", CustomDialog);
app.component("TablePaginations", TablePaginations);
app.component("Drawer", Drawer);
app.component("BaseSwitch", BaseSwitch);

app.use(router);
app.use(store);
app.use(plugins);

app.use(elementIcons);
app.component("svg-icon", SvgIcon);

directive(app);

// 使用element-plus 并且设置全局的大小
app.use(ElementPlus, {
  locale: locale,
  // 支持 large、default、small
  size: sessionStorage.getItem("size") || "default",
});

app.mount("#app");
