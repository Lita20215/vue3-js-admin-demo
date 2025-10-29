<template>
  <el-form :model="form" :rules="rules" ref="formRef" class="myForm">
    <el-form-item label="投放方式" prop="deliveryMethodName">
      <el-input
        v-model="form.deliveryMethodName"
        maxlength="10"
        placeholder="请输入"
        style="width: 240px"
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
  deliveryMethodName: undefined,
});
const rules = {
  deliveryMethodName: [{ required: true, message: "请输入", trigger: "blur" }],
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
    form.deliveryMethodName = props.info.deliveryMethodName;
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
