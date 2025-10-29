<template>
  <el-form :model="form" :rules="rules" ref="formRef" class="myForm" label-width="108">
    <el-form-item label="页面名称" prop="pageName">
      <el-input v-model="form.pageName" placeholder="请输入" style="width: 60%"></el-input>
    </el-form-item>
    <el-form-item label="路由地址" prop="routeAddress">
      <el-input v-model="form.routeAddress" placeholder="请输入" style="width: 60%"></el-input>
    </el-form-item>
    <el-form-item label="备注" prop="remark">
      <el-input v-model="form.remark" placeholder="请输入" style="width: 60%"></el-input>
    </el-form-item>
  </el-form>
</template>

<script setup>
import { reactive, watch, computed, nextTick, onMounted } from "vue";
import CustomSelectFormItem from "@/components/CustomSelectFormItem";
import { detailProductPageCollection } from "@/api/insure/inner.js";
import useEnumStore from "@/store/modules/enums.js";
const enumStore = useEnumStore();
const formRef = ref("formRef");
const emit = defineEmits(["outFetch"]);
const props = defineProps({
  messageInfo: {
    type: Object,
    default: (()=>{}),
  },
  currentType: {
    type: String,
    default: "add",
  },
});
let form = reactive({
  id: undefined,
  remark: undefined,
  pageName: undefined,
  routeAddress: undefined,
});
const rules = {
  pageName: [{ required: true, message: "请输入", trigger: "blur" }],
  routeAddress: [{ required: true, message: "请输入", trigger: "blur" }],
  versionRoute: [{ required: true, message: "请输入", trigger: "blur" }],
};

// 提交
const onSubmit = () => {
  const formValue = formRef.value;
  formValue.validate((valid) => {
    if (valid) {
      emit("formData", form);
    } else {
      console.log("error submit!");
      return false;
    }
  });
};
const resetForm = () => {
  const form = formRef.value;
  form.resetFields();
};
defineExpose({
  onSubmit,
  resetForm,
});
onMounted(() => {
  console.log(props.messageInfo)
  Object.assign(form, props.messageInfo);
});
</script>
<style scoped lang="scss">
.dynamic-select-item {
  display: flex;
  align-content: center;

  >button {
    margin: 0px 6px;
  }
}

.dynamic-form-item {
  display: flex;
  align-content: center;

  >button {
    margin: 0px 6px;
  }
}
</style>
