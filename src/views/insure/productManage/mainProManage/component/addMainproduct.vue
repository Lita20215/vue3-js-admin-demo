<template>
  <el-form :model="form" :rules="rules" ref="formRef" class="myForm">
    <!-- 基本信息 -->
     <div v-if="currentType=='edit'" class="ml" >主产品ID：{{ props.info.id }}</div>
    <div class="formTitle">基本信息</div>
    <el-row>
      <el-col :span="12">
        <el-form-item label="产品名称" prop="name">
          <el-input
            v-model="form.name"
            maxlength="50"
            placeholder="请输入"
            style="width: 240px"
          />
        </el-form-item>
        <custom-select-form-item
          label="保司简称"
          prop="insuranceCompaniesId"
          placeholder="请选择"
          :options="enumStore.companyDict"
          v-model="form.insuranceCompaniesId"
        />
      </el-col>
      <el-col :span="12">
        <custom-select-form-item
          label="险种名称"
          prop="insuranceTypesId"
          placeholder="请选择"
          :options="enumStore.typeinfoDict"
          v-model="form.insuranceTypesId"
        />
        <custom-select-form-item
          label="产品类型"
          prop="productType"
          placeholder="请选择"
          :options="enumStore.productTypeDict"
          v-model="form.productType"
        />
      </el-col>
      <custom-select-form-item
        label="一级品类"
        prop="insuranceCategoryId"
        placeholder="请选择"
        :options="enumStore.categoryDict"
        v-model="form.insuranceCategoryId"
      />
    </el-row>
    <div class="formTitle">其它</div>
    <el-form-item label="使用状态" prop="usageStatus">
      <el-switch v-model="form.usageStatus"></el-switch>
    </el-form-item>
  </el-form>
</template>

<script setup>
import { reactive, watch, computed, nextTick } from "vue";
import CustomSelectFormItem from "@/components/CustomSelectFormItem";
import useEnumStore from "@/store/modules/enums.js";
const enumStore = useEnumStore();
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
  name: undefined,
  insuranceCompaniesId: undefined,
  insuranceTypesId: undefined,
  productType: undefined,
  insuranceCategoryId: undefined,
  usageStatus: true,
});
const rules = {
  name: [{ required: true, message: "请输入", trigger: "blur" }],
  insuranceCompaniesId: [
    { required: true, message: "请选择", trigger: "blur" },
  ],
  insuranceTypesId: [{ required: true, message: "请选择", trigger: "blur" }],
  productType: [{ required: true, message: "请选择", trigger: "blur" }],
  insuranceCategoryId: [{ required: true, message: "请选择", trigger: "blur" }],
  usageStatus: [{ required: true, message: "请选择", trigger: "blur" }],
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
onMounted(async () => {
  // enumStore.getCategoryDicts(1); //品类(categoryLevel)
  //   await nextTick();
  //   if (props.info.id) {
  //     setTimeout(() => {
  //       form.id = props.info.id;
  //       form.name = props.info.name;
  //       form.insuranceCompaniesId = Number(props.info.insuranceCompaniesId);
  //       form.insuranceTypesId = Number(props.info.insuranceTypesId);
  //       form.productType = Number(props.info.productType);
  //       form.insuranceCategoryId = Number(props.info.insuranceCategoryId);
  //       form.usageStatus = props.info.usageStatus;
  //     }, 50); // 延迟 50ms 确保组件渲染完成
  //   } else {
  //     resetForm();
  //   }
});
watch(
  () => props.info,
  (newVal) => {
    if (newVal?.id) {
      form.id = newVal.id;
      form.name = newVal.name;
      form.insuranceCompaniesId = Number(newVal.insuranceCompaniesId);
      form.insuranceTypesId = Number(newVal.insuranceTypesId);
      form.productType = Number(newVal.productType);
      form.insuranceCategoryId = Number(newVal.insuranceCategoryId);
      form.usageStatus = newVal.usageStatus;
    }
  },
  { deep: true, immediate: true }
);
</script>

<style scoped>
.ml{
  line-height: 30px;
}
</style>
