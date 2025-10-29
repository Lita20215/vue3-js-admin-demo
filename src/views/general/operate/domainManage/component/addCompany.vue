<template>
  <el-form :model="form" :rules="rules" ref="formRef" class="myForm" label-width="108px">
    <el-form-item label="域名" prop="domain">
      <el-input v-model="form.domain" maxlength="20" placeholder="请输入" style="width: 240px" clearable />
    </el-form-item>
    <el-form-item label="备案号" prop="recordNumber">
      <el-input v-model="form.recordNumber" maxlength="20" placeholder="请输入" style="width: 240px" clearable />
    </el-form-item>
    <el-form-item label="域名类型" prop="domainType">
      <el-select v-model="form.domainType" placeholder="请选择" clearable style="width: 240px">
        <el-option v-for="dict in enumStore.domainTypeDict" :key="dict.value" :label="dict.label" :value="dict.value" />
      </el-select>
    </el-form-item>
    <el-form-item label="备注" prop="remark">
      <el-input v-model="form.remark" placeholder="请输入" style="width: 240px" clearable />
    </el-form-item>
    <el-form-item label="使用状态" prop="useStatus">
      <el-switch v-model="form.useStatus" @change="handleStatus"></el-switch>
    </el-form-item>
  </el-form>
</template>

<script setup>
import { reactive, onMounted, computed } from "vue";
import useEnumStore from "@/store/modules/enums.js";
import {
  getDomainByid
} from "@/api/general/operate";
const enumStore = useEnumStore();
const formRef = ref("formRef");
const emit = defineEmits(["outFetch"]);
const props = defineProps({
  info: {
    type: Object,
    default: () => { },
  },
  currentType: {
    type: String,
    default: "add",
  },
});
let form = reactive({
  id: undefined,
  domain: undefined,
  recordNumber: undefined,
  domainType: undefined,
  remark: undefined,
  useStatus: true,
});
const rules = {
  domain: [{ required: true, message: "请输入", trigger: "blur" }],
  recordNumber: [{ required: true, message: "请输入", trigger: "change" }],
  domainType: [{ required: true, message: "请选择", trigger: "blur" }],
  remark: [{ required: true, message: "请输入", trigger: "change" }],
  useStatus: [{ required: true, message: "请选择", trigger: "change" }],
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

const getDomainInfoByid = async () => {
  const { data } = await getDomainByid(props.info.id);
    form.id = data.id;
    form.domain = data.domain;
    form.recordNumber = data.recordNumber;
    form.domainType = data.domainType;
    form.remark = data.remark;
    form.useStatus = data.useStatus;
};
onMounted(async () => {
  if (props.info.id) {
    getDomainInfoByid();
    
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
