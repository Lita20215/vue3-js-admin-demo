<template>
  <el-form :model="form" :rules="rules" ref="formRef" class="myForm" label-width="118px">
    <el-form-item label="投放渠道名称" prop="shortName">
      <el-input v-model="form.shortName" maxlength="20" placeholder="请输入" style="width: 240px" clearable />
    </el-form-item>
    <el-form-item label="渠道公司简称" prop="channelCompanyId" v-if="activeType == 'outside'">
      <el-select v-model="form.channelCompanyId" placeholder="请选择" filterable clearable style="width: 240px">
        <el-option v-for="dict in enumStore.channelCompDict" :key="dict.value" :label="dict.label" :value="dict.value" />
      </el-select>
    </el-form-item>
    <el-form-item label="负责人" prop="userId">
      <el-select v-model="form.userId" placeholder="请选择" filterable clearable style="width: 240px">
        <el-option v-for="dict in enumStore.useSelectDict" :key="dict.value" :label="dict.label" :value="dict.value" />
      </el-select>
    </el-form-item>
    <el-form-item label="所属业务" prop="businessId">
      <el-select v-model="form.businessId" placeholder="请选择" clearable style="width: 240px" multiple>
        <el-option v-for="dict in enumStore.businessSelectDict" :key="dict.value" :label="dict.label" :value="dict.value" />
      </el-select>
    </el-form-item>
    <el-form-item label="渠道类型" prop="deliveryChannelType">
      <el-select v-model="form.deliveryChannelType" placeholder="请选择" clearable style="width: 240px">
        <el-option v-for="dict in enumStore.channelTypeSelectDict" :key="dict.value" :label="dict.label" :value="dict.value" />
      </el-select>
    </el-form-item>
    <el-form-item label="投放方式/版位" prop="deliveryMethodAndPositionId">
      <el-cascader multiple :props="{label:'name',value:'id',multiple:true}" style="width: 240px"
       v-model="form.deliveryMethodAndPositionId" :options="enumStore.methodAndPositionSelect" @change="handleIdChange" />
    </el-form-item>
    <el-form-item label="备注" prop="remark">
      <el-input v-model="form.remark" maxlength="50" placeholder="请输入" style="width: 240px" clearable />
    </el-form-item>
    <el-form-item label="使用状态" prop="useStatus">
      <el-switch v-model="form.useStatus" @change="handleStatus"></el-switch>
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
    default: "add",
  },
  activeType: {
    type: String,
    default: "inside",
  },
});
let form = reactive({
  id: undefined, // 修改时的id
  shortName: undefined, // 渠道简称
  userId: undefined, // 负责人
  channelCompanyId: undefined, // 渠道公司id
  businessId: undefined, // 业务id
  deliveryChannelType: undefined, // 渠道类型
  deliveryMethodAndPositionId: undefined, // 投放方式
  useStatus: true, // 使用状态
  isExternalChannel: props.activeType == 'inside' ? false : true, // 是否外部渠道: true 为外部渠道，false 为内部渠道
});
const rules = {
  userId: [{ required: true, message: "请输入", trigger: "blur" }],
  shortName: [{ required: true, message: "请选择", trigger: "blur,change" }],
  channelCompanyId: [{ required: true, message: "请选择", trigger: "blur,change" }],
  businessId: [{ required: true, message: "请选择", trigger: "blur,change" }],
  deliveryChannelType: [{ required: true, message: "请选择", trigger: "blur,change" }],
  deliveryMethodAndPositionId: [{ required: true, message: "请选择", trigger: "blur,change" }],
  useStatus: [{ required: true, message: "请选择", trigger: "blur,change" }],
};

const handleIdChange = (value) => { 
  console.log(value,'value-----');
  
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
    form.shortName = props.info.shortName;
    form.userId = props.info.userId;
    form.channelCompanyId = props.info.channelCompanyId;
    form.businessId = props.info.businessId;
    form.deliveryChannelType = props.info.deliveryChannelType;
    form.deliveryMethodAndPositionId = props.info.deliveryMethodAndPositionId;
    form.useStatus = props.info.useStatus;
    form.remark = props.info.remark;
    form.isExternalChannel = props.activeType == 'inside' ? false : true
    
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
.flex-box{
  display: flex;
}
</style>
