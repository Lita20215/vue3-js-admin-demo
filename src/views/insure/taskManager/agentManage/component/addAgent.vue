<template>
  <el-form
    :model="form"
    :rules="rules"
    ref="formRef"
    class="myForm"
    label-width="90px"
  >
    <el-form-item label="约定ID" prop="appointId">
      <el-input
        v-model="form.appointId"
        maxlength="20"
        placeholder="请输入"
        style="width: 90%"
        clearable
      />
    </el-form-item>
    <el-form-item label="经代全称" prop="fullName">
      <el-input
        v-model="form.fullName"
        maxlength="50"
        placeholder="请输入"
        style="width: 90%"
        clearable
      />
    </el-form-item>
    <el-form-item label="经代简称" prop="shortName">
      <el-input
        v-model="form.shortName"
        maxlength="20"
        placeholder="请输入"
        style="width: 90%"
        clearable
      />
    </el-form-item>
  </el-form>
</template>

<script setup>
import { reactive, onMounted, computed } from "vue";
const formRef = ref("formRef");
const emit = defineEmits(["outFetch"]);
const props = defineProps({
  info: {
    type: Object,
    default: () => {},
  },
  currentType: {
    type: String,
    default: "add",
  },
});
let form = reactive({
  id: undefined,
  appointId: undefined,
  fullName: undefined,
  shortName: undefined,
});
const rules = {
  fullName: [{ required: true, message: "请输入", trigger: "blur" }],
  shortName: [{ required: true, message: "请输入", trigger: "blur" }],
};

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
onMounted(async () => {
  if (props.info.id) {
    form.id = props.info.id;
    form.appointId = props.info.appointId;
    form.fullName = props.info.fullName;
    form.shortName = props.info.shortName;
  } else {
    resetForm();
  }
});
defineExpose({
  onSubmit,
  resetForm,
});
</script>

<style scoped></style>
