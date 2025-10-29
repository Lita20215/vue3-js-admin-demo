<template>
  <el-drawer
    size="500px"
    v-model="innerVisible"
    :direction="direction"
    @close="handleBeforeClose"
    :title="title"
  >
    <template #header>
      <h4>{{ title }}</h4>
    </template>
    <slot></slot>
    <template #footer>
      <div style="flex: auto" class="drawer_footer">
        <el-button class="drawer_btn" @click="handleCancel">{{
          cancelText
        }}</el-button>
        <el-button type="primary" v-if="isConfirmBtn" @click="handleConfirm"
          >确 认</el-button
        >
      </div>
    </template>
  </el-drawer>
</template>
<script setup>
import { ref, watch } from "vue";
import { ElButton } from "element-plus";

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
    default: "10%",
  },
  direction: {
    type: String,
    default: "rtl",
  },
  isConfirmBtn: {
    type: Boolean,
    default: true,
  },
  cancelText: {
    type: String,
    default: "取 消",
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
  // if (props.beforeClose) {
  //   props.beforeClose(done);
  // } else {
  //   done();
  // }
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
</script>
<style>
.el-drawer__footer {
  padding: 0 !important;
}
.el-drawer__header {
  background-color: #f8f8f9 !important;
  padding: 0 !important;
  border-bottom: 1px solid #eee;
  box-shadow: 0px 4px 10px 0px rgba(233, 233, 234, 0.4);
  margin-bottom: 0;
}
</style>
<style scoped>
h4 {
  line-height: 60px;
  color: #565666;
  font-weight: 500;
  margin: 0 20px;
}
.dialog-footer {
  text-align: right;
}
.drawer_footer {
  box-shadow: 0px 4px 10px 0px rgba(118, 118, 120, 0.4);
  line-height: 60px;
  border-top: 1px solid #eee;
}
.drawer_btn {
  margin: 0 20px;
}
/* ::deep .el-dialog__header.show-close{
    border-bottom: 1px solid #eeee;
    margin-bottom: 20px;
  } */
</style>
