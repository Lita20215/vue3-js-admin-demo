<template>
  <div style="border: 1px solid #ccc">
    <Toolbar
      style="border-bottom: 1px solid #ccc"
      :editor="editorRef"
      :defaultConfig="toolbarConfig"
      :mode="mode"
    />
    <Editor
      style="height: 500px; overflow-y: hidden"
      v-model="valueHtml"
      :defaultConfig="editorConfig"
      :mode="mode"
      @onCreated="handleCreated"
      @onChange="handleChange"
      @onFocus="handleFocus"
      @onBlur="handleBlur"
    />
  </div>
</template>

<script setup>
import { onBeforeUnmount, ref, shallowRef, onMounted } from "vue";
import { Editor, Toolbar } from "@wangeditor/editor-for-vue";
import "@wangeditor/editor/dist/css/style.css";
import { getToken } from "@/utils/auth";

const { proxy } = getCurrentInstance();

// API 地址
const uploadUrl = ref(import.meta.env.VITE_APP_BASE_API + "/common/upload");

const props = defineProps({
  modelValue: {
    type: String,
    default: "",
  },
  height: {
    type: Number,
    default: 500,
  },
  mode: {
    type: String,
    default: "default", // 或 'simple'
  },
});

const emit = defineEmits(["update:modelValue"]);

// 编辑器实例，必须用 shallowRef
const editorRef = shallowRef();

const valueHtml = ref("");

// 监听外部传入的值
watch(
  () => props.modelValue,
  (newVal) => {
    if (newVal !== valueHtml.value) {
      valueHtml.value = newVal || "<p><br></p>";
    }
  },
  { immediate: true }
);

const toolbarConfig = {
  excludeKeys: ["uploadVideo"], // 排除视频上传，只保留图片上传
};

const editorConfig = {
  placeholder: "请输入内容...",
  MENU_CONF: {
    // 图片上传配置
    uploadImage: {
      server: uploadUrl.value,
      fieldName: "file",
      headers: {
        Authorization: "Bearer " + getToken(),
      },
      maxFileSize: 5 * 1024 * 1024, // 5M
      onBeforeUpload(file) {
        console.log("before upload", file);
        return file; // 返回 false 可阻止上传
      },
      onProgress(progress) {
        console.log("progress", progress);
      },
      onSuccess(file, res) {
        console.log("upload success", file, res);
      },
      onFailed(file, res) {
        proxy.$modal.msgError("图片插入失败");
        console.log("upload failed", file, res);
      },
      onError(file, err, res) {
        proxy.$modal.msgError("图片插入失败");
        console.error("upload error", file, err, res);
      },
    },
  },
};

// 编辑器回调函数
const handleCreated = (editor) => {
  console.log("editor created", editor);
  editorRef.value = editor; // 记录 editor 实例，重要！
};

const handleChange = (editor) => {
  emit("update:modelValue", editor.getHtml());
};

const handleFocus = (editor) => {
  console.log("focus", editor);
};

const handleBlur = (editor) => {
  console.log("blur", editor);
};

// 组件销毁时，也及时销毁编辑器
onBeforeUnmount(() => {
  const editor = editorRef.value;
  if (editor == null) return;
  editor.destroy();
});

// 设置编辑器高度
onMounted(() => {
  const style = `height: ${props.height}px; overflow-y: hidden;`;
  const editorElement = document.querySelector(".w-e-text-container");
  if (editorElement) {
    editorElement.setAttribute("style", style);
  }
});
</script>

<style src="@wangeditor/editor/dist/css/style.css"></style>

<style scoped>
.w-e-text-container {
  height: v-bind('props.height + "px"') !important;
}
</style>
