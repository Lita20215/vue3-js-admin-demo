<template>
  <el-form :model="form" :rules="rules" ref="formRef" class="myForm" label-width="108">
    <el-form-item label="版本名称" prop="versionName">
      <el-input v-model="form.versionName" placeholder="请输入" style="width: 60%"></el-input>
    </el-form-item>
    <el-form-item label="版本路由" prop="versionRoute">
      <el-input v-model="form.versionRoute" placeholder="请输入" style="width: 60%"></el-input>
    </el-form-item>
    <el-form-item label="拓展参数" prop="extendParams">
      <el-input v-model="form.extendParams" placeholder="请输入" style="width: 60%"></el-input>
    </el-form-item>
    <el-form-item label="备注" prop="remark">
      <el-input v-model="form.remark" placeholder="请输入" style="width: 60%"></el-input>
    </el-form-item>
  </el-form>
</template>

<script setup>
import { reactive, watch, computed, nextTick, onMounted } from "vue";
import { addUpdateExternalVersion } from "@/api/insure/inner.js";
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
const companydictAgentId = ref(null);
let form = reactive({
  id: undefined,
  pageId: undefined,
  remark: undefined,
  versionName: undefined,
  extendParams: undefined,
  versionRoute: undefined,
});
const rules = {
  versionName: [{ required: true, message: "请输入", trigger: "blur" }],
  // extendParams: [{ required: true, message: "请输入", trigger: "blur" }],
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
onMounted(async () => {
  console.log(props.messageInfo, '=++++++')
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
