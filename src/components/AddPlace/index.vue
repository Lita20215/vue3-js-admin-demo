<template>
    <el-form :model="form" :rules="rules" ref="formRef" class="myForm" label-width="108px">
      <el-form-item label="投放版位" prop="deliveryPositionName">
        <el-input v-model="form.deliveryPositionName" maxlength="20" placeholder="请输入" style="width: 240px" clearable />
      </el-form-item>
      <el-form-item label="所属投放方式" prop="deliveryMethodId">
        <el-select v-model="form.deliveryMethodId" placeholder="请选择" clearable style="width: 240px" :disabled="currentType === 'edit'">
          <el-option v-for="dict in enumStore.deliveryMethodDict" :key="dict.value" :label="dict.label" :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="备注" >
        <el-input v-model="form.remark" placeholder="请输入" style="width: 240px" clearable />
      </el-form-item>
    </el-form>
  </template>
  
  <script setup>
  import { reactive, onMounted, computed } from "vue";
import useEnumStore from "@/store/modules/enums.js";
const { proxy } = getCurrentInstance();
import {
    updateDliveryPosition,
  } from "@/api/general/deliveryManage";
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
  console.log(props.currentType,'currentType');
  let form = reactive({
    id: undefined,
    deliveryPositionName: undefined,
    deliveryMethodId: undefined,
    remark: undefined,
  });
  const rules = {
    deliveryPositionName: [{ required: true, message: "请输入", trigger: "blur" }],
    deliveryMethodId: [{ required: true, message: "请输入", trigger: "change" }],
  };
  
  const onSubmit = () => {
    const formValue = formRef.value;
    formValue.validate( async (valid) => {
      if (valid) {
          let res = await updateDliveryPosition(form);
          console.log(res,'res');
            if (res.success) {
                proxy.$ElMessage({ message: "成功", type: "success" });
                enumStore.getMethodAndPositionSelectList()
                    emit("formData", form);
            }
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
      form.deliveryPositionName = props.info.deliveryPositionName;
      form.deliveryMethodId = props.info.deliveryMethodId;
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
  
  <style scoped></style>
  