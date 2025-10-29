<template>
  <el-form :model="form" :rules="rules" ref="formRef" class="myForm" label-width="118px">
    <custom-select-form-item label="域名" prop="domainId" clearable placeholder="请选择"
    :disabled="currentType == 'edit'" :options="enumStore.domainDict" v-model="form.domainId" />
    <el-form-item label="域名名称" prop="name">
      <el-input v-model="form.name" maxlength="50" placeholder="请输入" style="width: 240px" clearable />
    </el-form-item>
    <custom-select-form-item label="域名归属" prop="domainOwners" clearable placeholder="请选择"
    :disabled="currentType == 'edit'" :options="enumStore.domainOwnerDict" v-model="form.domainOwners" />
    <custom-select-form-item label="经代简称" prop="agentId" clearable placeholder="请选择" v-if="form.domainOwners == 2"
      :options="enumStore.agentDict" v-model="form.agentId" />
      <custom-select-form-item label="保司简称" prop="companyId" multiple clearable placeholder="请选择" v-if="form.domainOwners == 2"
      :options="enumStore.companyDict" v-model="form.companyId" />
    <el-form-item label="备注" prop="remark">
      <el-input v-model="form.remark" maxlength="50" placeholder="请输入" style="width: 240px" clearable />
    </el-form-item>
  </el-form>
</template>

<script setup>
import { getDeliveryGet } from "@/api/general/deliveryManage";
import CustomSelectFormItem from "@/components/CustomSelectFormItem";
import { reactive, onMounted, computed } from "vue";
const formRef = ref("formRef");
const emit = defineEmits(["outFetch"]);
import useEnumStore from "@/store/modules/enums.js";
const enumStore = useEnumStore();
const props = defineProps({
  info: {
    type: Object,
    default: () => { },
  },
  currentType: {
    type: String,
    default: () => { },
  },
});
let form = reactive({
  id: undefined, // 修改时的id
  name: undefined, // 域名名称
  domainId: undefined, // 域名
  domainOwners: undefined, // 域名归属
  agentId: undefined, // 经代简称
  companyId: undefined, // 保司简称
  remark: undefined,
});
const rules = {
  name: [{ required: true, message: "请输入", trigger: "blur" }],
  domainId: [{ required: true, message: "请选择", trigger: "blur,change" }],
  domainOwners: [{ required: true, message: "请选择", trigger: "blur,change" }],
  agentId: [{ required: true, message: "请选择", trigger: "blur,change" }],
  companyId: [{ required: true, message: "请选择", trigger: "blur,change" }],
};

const handleIdChange = (value) => {
  console.log(value, 'value-----');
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
const handleStatus = () => { }
onMounted(async () => {
  if (props.info.id) {
    form.id = props.info.id;
    form.name = props.info.name;
    form.domainId = props.info.domainId;
    form.domainOwners = props.info.domainOwners;
    form.agentId = props.info.agentId;
    form.companyId = props.info.companyId;
    form.remark = props.info.remark;
  } else {
    resetForm();
  }
});
defineExpose({
  onSubmit,
  resetForm,
});
</script>

<style scoped>
.flex-box {
  display: flex;
}
</style>
