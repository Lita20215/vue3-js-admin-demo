<template>
  <el-dialog
    v-model="innerVisible"
    :title="title"
    :width="width"
    position="right"
    :close-on-click-modal="closeOnClickFlag"
    :close-on-press-escape="closeOnPressFlag"
    :before-close="handleBeforeClose"
  >
    <slot></slot>
    <template #footer>
      <span class="dialog-footer">
        <!--v-throttle-->
        <el-button type="primary" v-if="isConfirmBtn" @click="handleConfirm">{{
          confirmText
        }}</el-button>
        <el-button :debounce="500" @click="handleCancel" v-if="isCancelBtn">{{
          cancelText
        }}</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, watch } from "vue";
import { ElDialog, ElButton } from "element-plus";
// import { debounce } from "lodash";

const props = defineProps({
  title: {
    type: String,
    default: "新增",
  },
  visible: {
    type: Boolean,
    default: false,
  },
  width: {
    type: String,
    default: "50%",
  },
  beforeClose: {
    type: Function,
    default: null,
  },
  isConfirmBtn: {
    type: Boolean,
    default: true,
  },
  isCancelBtn: {
    type: Boolean,
    default: true,
  },
  cancelText: {
    type: String,
    default: "返 回",
  },
  confirmText: {
    type: String,
    default: "确 认",
  },
  closeOnClickFlag: {
    type: Boolean,
    default: false,
  },
  closeOnPressFlag: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:visible", "confirm", "cancel"]);

const innerVisible = ref(props.visible);

watch(
  () => props.visible,
  (newValue) => {
    innerVisible.value = newValue;
  }
);

const handleBeforeClose = (done) => {
  emit("update:visible", false);
};

const handleCancel = () => {
  emit("update:visible", false);
  emit("cancel");
};

const handleConfirm = () => {
  emit("confirm");
  // 根据需要决定是否在这里关闭对话框
  // emit('update:visible', false);
};
// 注册 debounce 指令
// const vDebounce = {
//   mounted: (el, binding) => {
//     const delay = binding.value || 300;
//     const originalHandler = el.oninput;
//     el.oninput = debounce((event) => {
//       originalHandler(event);
//     }, delay);
//   },
// };
</script>

<style>
.dialog-footer {
  text-align: right;
}
</style>
