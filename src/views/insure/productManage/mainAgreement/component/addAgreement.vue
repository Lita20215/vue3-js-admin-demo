<template>
  <el-form :model="form" :rules="rules" ref="formRef" class="myForm">
    <el-form-item label="协议名称" prop="termName">
      <el-input
        v-model="form.termName"
        placeholder="请输入"
        style="width: 280px"
        clearable
      ></el-input>
    </el-form-item>
    <el-form-item label="协议类型" prop="termsTypeName">
      <el-input
        v-model="form.termsTypeName"
        placeholder="请输入"
        :maxlength="20"
        style="width: 280px"
        clearable
      ></el-input>
    </el-form-item>
    <el-form-item label="文本内容" prop="content"></el-form-item>
    <!-- <editor v-model="form.content" :height="562" /> -->
     <WangEditor v-model="form.content"  />
  </el-form>
</template>

<script setup>
import { reactive, watch } from "vue";
import WangEditor from '@/components/WangEditor/index.vue'; 
const formRef = ref("formRef");
const emit = defineEmits(["outFetch", "formData"]); 
const props = defineProps({
  info: {
    type: Object,
    default: () => {},
  },
  currentType: {
    type: String,
    default: "add",
  },
  routerDate: {
    type: Object,
    default: () => {},
  },
});

let form = reactive({
  id: undefined,
  relevanceId: props.routerDate.relevanceId,
  termsType: props.routerDate.termsType,
  termsTypeName: undefined,
  termName: undefined,
  content: undefined,
  displayStatus: true,
});
const rules = {
  termsTypeName: [{ required: true, message: "请输入", trigger: "blur" }],
  termName: [{ required: true, message: "请输入", trigger: "blur" }],
  content: [{ required: true, message: "请选择", trigger: "blur" }],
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
defineExpose({
  onSubmit,
  resetForm,
});
watch(
  () => props.info,
  (newVal) => {
    if (newVal?.id) {
      form.id = newVal.id;
      form.relevanceId = newVal.relevanceId;
      form.termsType = newVal.termsType;
      form.termsTypeName = newVal.termsTypeName;
      form.termName = newVal.termName;
      form.content = newVal.content;
      form.displayStatus = newVal.displayStatus;
    }
  },
  { deep: true, immediate: true }
);
</script>

<style scoped></style>
