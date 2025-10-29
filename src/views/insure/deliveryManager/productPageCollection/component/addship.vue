<template>
  <el-form :model="form" :rules="rules" ref="formRef" class="myForm" label-width="108">
    <el-row>
      <el-col :span="24">
        <el-form-item label="子产品" prop="subProductId">
          <custom-select-form-item label="保司简称" placeholder="保司简称" prop="insurerId"
            v-model="form.insurerId" :options="enumStore.companyDict" :showFormItem="false" width="180px"
            @change="changeCompany" :disabled="currentType === 'edit'" />
          <custom-select-form-item label="主产品" placeholder="主产品" prop="mainProductId"
            v-model="form.mainProductId" :options="enumStore.companyidDict" :showFormItem="false" width="180px"
            @change="changeCompanyidDict" :disabled="currentType === 'edit'" />
          <custom-select-form-item label="经代简称" placeholder="经代简称" prop="agentId" v-model="form.agentId"
            :options="enumStore.byproductDict" :showFormItem="false" width="180px" @change="changeSubCompanyid"
            :disabled="currentType === 'edit'" />
          <custom-select-form-item label="子产品" prop="subProductId" placeholder="子产品"
            :options="enumStore.subCompanyidDict" v-model="form.subProductId" :showFormItem="false"
            width="180px" @change="subProductChange" :disabled="currentType === 'edit'" />
        </el-form-item>
      </el-col>
    </el-row>
    <el-form-item label="版本名称" prop="versionName">
      <el-input v-model="form.versionName" placeholder="请输入" style="width: 60%"></el-input>
    </el-form-item>
    <el-form-item label="路由地址" prop="routeAddress">
      <el-input v-model="form.routeAddress" placeholder="请输入" style="width: 60%"></el-input>
    </el-form-item>
    <el-form-item label="版本路由" prop="versionRoute">
      <el-input v-model="form.versionRoute" placeholder="请输入" style="width: 60%"></el-input>
    </el-form-item>
    <el-form-item label="用途" prop="purpose">
      <el-checkbox-group v-model="form.purpose">
        <el-checkbox v-for="(item, index) in useList" :key="index" :label="item.value">{{ item.label
        }}</el-checkbox>
      </el-checkbox-group>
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
  id: {
    type: [String, Number],
    default: '',
  },
  currentType: {
    type: String,
    default: "add",
  },
});
const useList = ref([
  {
    key: 1,
    label: "审核",
    value: 1,
  },
  {
    key: 2,
    label: "投放",
    value: 2,
  }
]);
const companydictAgentId = ref(null);
let form = reactive({
  id: undefined,
  useStatus: true,
  insurerId: undefined, // 保司
  mainProductId: undefined, // 主产品
  agentId: undefined, // 经贷
  subProductId: undefined, // 子产品
  purpose: undefined, // 用途
  remark: undefined,
  versionName: undefined,
  routeAddress: undefined,
  versionRoute: undefined,
});
const rules = {
  versionName: [{ required: true, message: "请输入", trigger: "blur" }],
  routeAddress: [{ required: true, message: "请输入", trigger: "blur" }],
  renewalDeadline: [{ required: true, message: "请输入", trigger: "blur" }],
  versionRoute: [{ required: true, message: "请输入", trigger: "blur" }],
  subProductId: [
    { required: true, message: "请选择", trigger: "blur" },
  ],
  mainProductId: [
    { required: true, message: "请选择", trigger: "blur" },
  ],
  insurerId: [{ required: true, message: "请选择", trigger: "blur" }],
  agentId: [{ required: true, message: "请选择", trigger: "blur" }],
  purpose: [{ required: true, message: "请选择", trigger: "blur" }],
};

// 监听保司
const changeCompany = (value) => {
  form.mainProductId = ''
  form.agentId = ''
  form.subProductId = ''
  if(!value)  return
  enumStore.getCompanyidDicts(value);
};
// 监听经代-获取子产品
const changeSubCompanyid = (value) => {
  form.subProductId = ''
  if(!value)  return
  enumStore.getsubCompanyidDicts(value, companydictAgentId.value, 1);
};
// 监听主产品-获取经贷
const changeCompanyidDict = (value) => {
  form.agentId = ''
  form.subProductId = ''
  if(!value)  return
  companydictAgentId.value = value;
  enumStore.getByproductDicts(value);
};
// 处理数据
const commFun = (list) => {
  let arr = []
  list.map((item) => {
    return arr.push({
      key: item.id,
      label: item.name,
      value: item.id,
    });
  });
  return arr
}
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
onMounted(async() => {
  if (props.currentType === "add") {
    enumStore.companyidDict = [];
    enumStore.byproductDict = [];
    enumStore.subCompanyidDict = [];
  } else { 
    let res = await detailProductPageCollection(props.id)
    if (props.currentType == 'copy') { 
      res.data.id = undefined
    }
    let {insurerId, mainProductId, agentId, subProductId } = res.data
    changeCompany(insurerId)
    changeCompanyidDict(mainProductId)
    changeSubCompanyid(agentId)
    Object.assign(form, res.data);

  }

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
