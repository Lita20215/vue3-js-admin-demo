<template>
  <el-form :model="form" :rules="rules" ref="formRef" class="myForm" label-width="108">
    <el-row>
      <el-col :span="24">
        <el-form-item label="子产品" prop="originalSubProductId">
          <custom-select-form-item label="保司简称" placeholder="保司简称" prop="originalCompanyId"
            v-model="form.originalCompanyId" :options="enumStore.companyDict" :showFormItem="false" width="180px"
            @change="(val)=>changeCompany(val, 1)" :disabled="currentType === 'edit'" />
          <custom-select-form-item label="主产品" placeholder="主产品" prop="originalMainProductId"
            v-model="form.originalMainProductId" :options="enumStore.companyidDict" :showFormItem="false" width="180px"
            @change="changeCompanyidDict" :disabled="currentType === 'edit'" />
          <custom-select-form-item label="经代简称" placeholder="经代简称" prop="originalAgentId" v-model="form.originalAgentId"
            :options="enumStore.byproductDict" :showFormItem="false" width="180px" @change="changeSubCompanyid"
            :disabled="currentType === 'edit'" />
          <custom-select-form-item label="子产品" prop="originalSubProductId" placeholder="子产品"
            :options="enumStore.subCompanyidDict" v-model="form.originalSubProductId" :showFormItem="false"
            width="180px" @change="subProductChange" :disabled="currentType === 'edit'" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="产品关系" prop="relation">
          <el-radio-group v-model="form.relation" @change="changeRelation" v-if="currentType != 'edit'">
            <el-radio v-for="item in typeList" :value="item.value" :key="item.key" :disabled="getRadioDisabled(item)">{{
              item.label }}</el-radio>
          </el-radio-group>
          <el-radio-group v-model="form.relation" v-else>
            <el-radio v-for="item in typeList" :value="item.value" :key="item.key" :disabled="currentType === 'edit'">{{
              item.label }}</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-col>
    </el-row>
    <div v-if="form.relation === 1" v-for="(item, index) in form.relationSubProductId" :key="index"
      class="dynamic-select-item">
      <custom-select-form-item :label="`升级子产品${index + 1}`" :prop="`relationSubProductId.${index}`" placeholder="请选择"
        :options="enumStore.subCompanyidDict" v-model="form.relationSubProductId[index]"
        :disabled="index < initialCount.length" />
      <!-- 删除按钮（至少保留一个） -->
      <el-button type="danger" icon="Delete" size="small" @click="removeItem(index)"
        :disabled="form.relationSubProductId.length <= 1 || (currentType == 'edit' && index < initialCount.length)" />
      <el-button v-if="index == 0" type="primary" icon="Plus" size="small" @click="addItem" class="add-btn">
        添加
      </el-button>
    </div>
    <div v-if="form.relation === 2">
      <el-form-item label="续保子产品" prop="relationSubProductId.0">
        <custom-select-form-item label="主产品" placeholder="主产品" :options="mainCompanyPro" prop="relationMainProductId"
          v-model="form.relationMainProductId" :showFormItem="false" width="180px" @change="changeCompanyidDict1" />
        <custom-select-form-item label="经代简称" placeholder="经代简称" prop="relationAgentId" v-model="form.relationAgentId"
          :options="mainAgentPro" :showFormItem="false" width="180px" @change="changeSubCompanyid1" slot="" />
        <custom-select-form-item label="续保子产品"  placeholder="续保子产品" :options="subPro"
          :showFormItem="false" v-model="form.relationSubProductId[0]" />
      </el-form-item>
      <el-form-item label="可续保时间" prop="renewalDeadline">
        续保截至日期前 &ensp;
        <el-input v-model="form.renewalDeadline" placeholder="请输入" style="width: 80px"></el-input>
        &ensp;天（包含）
      </el-form-item>
    </div>
    <div v-for="(item, index) in form.relationSubProductIds1" :key="index" class="dynamic-form-item"
      v-if="form.relation === 3">
      <el-form-item :label="`搭售子产品${index + 1}`" :prop="`relationSubProductIds1.${index}.relationMainProductId`"
        :rules="{ required: true, message: '请选择主产品', trigger: 'change' }">
        <!-- 主产品选择 -->
        <custom-select-form-item label="主产品" placeholder="主产品" :options="newProductDict"
          :disabled="index < initialCount2.length" v-model="item.relationMainProductId" :showFormItem="false"
          width="180px" @change="(val) => getSubR3Pro(val, form.originalAgentId, index)" />
        <!-- 经代简称选择 -->
        <custom-select-form-item label="经代简称" placeholder="经代简称" :options="enumStore.agentDict"
          v-model="item.originalAgentId" :showFormItem="false" width="180px" :disabled="true" />
        <!-- 子产品选择 -->
        <custom-select-form-item label="子产品" placeholder="子产品" :options="newSubproductDict"
          v-model="item.relationSubProductId" :showFormItem="false" width="180px"
          :disabled="index < initialCount2.length" />
        <!-- 删除按钮 -->
        <el-button type="danger" icon="Delete" size="small" @click="removeItemR3(index)"
          :disabled="form.relationSubProductIds1.length <= 1 || (currentType == 'edit' && index < initialCount2.length)"
          class="delete-btn" />
        <el-button type="primary" icon="Plus" size="small" @click="addItemR3" v-if="index == 0" class="add-btn">
          添加搭售子产品
        </el-button>
      </el-form-item>
    </div>
  </el-form>
</template>

<script setup>
import { reactive, watch, computed, nextTick, onMounted } from "vue";
import {
  availableType
} from "@/api/insure/productManage";
import {
  relationInfo
} from "@/api/insure/subProduct";
import {
  getMainProductByAgent,
  getByproductDict, //获取主产品下面所有的经代 子产品关系使用(mainProductId)
  getsubCompanyidDict, //根据代理ID和主产品ID获取子产品列表  子产品关系使用（agentId，mainProductId）
} from "@/api/enums.js";
import CustomSelectFormItem from "@/components/CustomSelectFormItem";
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
const typeList = ref([
  {
    key: 1,
    label: "升级",
    value: 1,
  },
  {
    key: 2,
    label: "续保",
    value: 2,
  },
  {
    key: 3,
    label: "搭售",
    value: 3,
  },
]);
let initialCount = ref([])
let initialCount2 = ref([])
let form = reactive({
  id: undefined,
  originalCompanyId: undefined, // 保司
  originalMainProductId: undefined, // 主产品
  originalAgentId: undefined, // 经贷
  originalSubProductId: undefined, // 子产品
  relation: undefined, // 关系


  relationMainProductId: '', // R2
  relationAgentId: '', // R2
  relationSubProductId: [''], // R2
  renewalDeadline: undefined,// R2

  // 搭售
  relationSubProductIds1: [
    {
      relationMainProductId: '', // 主产品ID
      originalAgentId: '',       // 经代简称ID
      relationSubProductId: ''   // 子产品ID
    }
  ]
});
const rules = {
  renewalDeadline: [{ required: true, message: "请输入", trigger: "blur" }],
  relationMainProductId: [{ required: true, message: "请选择", trigger: "blur" }],
  relationAgentId: [{ required: true, message: "请选择", trigger: "blur" }],
  originalSubProductId: [
    { required: true, message: "请选择", trigger: "blur" },
  ],
  relationSubProductId: [
    {
      required: true, message: "请选择", trigger: "blur",
      validator: (rule, value, callback) => {
        // 检查值是否为数组且至少有一个元素
        if (!Array.isArray(value) || value.length === 0) {
          callback(new Error("请至少添加一个产品组合"));
        } else {
          callback(); // 验证通过
        }
      }
    },
  ],
  relation: [{ required: true, message: "请选择", trigger: "blur" }],
   // 添加续保子产品验证规则
  'relationSubProductId.0': [
    { required: true, message: "请选择续保子产品", trigger: "change" }
  ],
};
const companydictAgentId = ref(null);
let mainCompanyPro = ref([])
let mainAgentPro = ref([])
let subPro = ref([])
let val1 = ref(null)
let val2 = ref(null)
let newProductDict = ref([])  // 搭兽 主产品
let newSubproductDict = ref([]) // 搭收 子产品
// 监听保司
const changeCompany = (value, type) => {
  if (type == 1) { 
    form.originalMainProductId = ''
    form.originalAgentId = ''
    form.originalSubProductId = ''
    if (!value) return
  }
  enumStore.getCompanyidDicts(value);
  setTimeout(() => {
    mainCompanyPro.value = JSON.parse(JSON.stringify(enumStore.companyidDict))
  })
  // console.log(mainCompanyPro.value, '====')
};
// 监听经代-获取子产品
const changeSubCompanyid = (value) => {
  form.originalSubProductId = ''
  if (!value) return
  enumStore.getsubCompanyidDicts(value, companydictAgentId.value, form.relation || 1);
};
// 监听主产品-获取经贷
const changeCompanyidDict = (value) => {
  form.originalAgentId = ''
  form.originalSubProductId = ''
  if (!value) return
  companydictAgentId.value = value;
  enumStore.getByproductDicts(value);
  setTimeout(() => {
    mainCompanyPro.value = JSON.parse(JSON.stringify(enumStore.byproductDict))
  })
};

//  续保监听-经贷
const changeCompanyidDict1 = async (val) => {
  form.relationAgentId = ''
  form.relationSubProductId[0] = ''
  if (!val) return
  val1.value = val
  let res = await getByproductDict({ mainProductId: val });
  mainAgentPro.value = commFun(res.data, 1)
}
//  续保监听 -- 子产品
const changeSubCompanyid1 = async (val) => {
  form.relationSubProductId[0] = ''
  if (!val) return
  val2.value = val
  let res = await getsubCompanyidDict({ mainProductId: val1.value, agentId: val, insurableType: form.relation || 1});
  subPro.value = commFun(res.data, 2)
}
// 处理数据
const commFun = (list, type) => {
  let arr = []
  list.map((item) => {
    return arr.push({
      key: item.id,
      label: type == 2 ? `${item.name}(${item.id})` : item.name,
      value: item.id,
    });
  });
  return arr
}
// change改变切换状态
const changeRelation = (val) => {
  form.relationSubProductId = ['']
  if (val == 2) {
    form.relationSubProductId = []
    mainCompanyPro.value = JSON.parse(JSON.stringify(enumStore.companyidDict))
  }
  if (val == 3) {
    form.relationSubProductIds1.forEach(item => {
      item.originalAgentId = form.originalAgentId; // 注意：
    });
    getR3Pro(form.originalAgentId)
  }
}
// 通过经贷id 获取住产品
const getR3Pro = async (val) => {
  let res = await getMainProductByAgent({ agentId: val })
  newProductDict.value = commFun(res.data, 1)
}
const getSubR3Pro = async (val, val2, index) => {
  form.relationSubProductIds1[index].relationSubProductId = ''
  let res = await getsubCompanyidDict({ mainProductId: val, agentId: val2, insurableType: form.relation || 1 })
  newSubproductDict.value = commFun(res.data, 2)
}
// 产品关系-动态显示初始化--数据处理
let obj = ref({})
const subProductChange = async (val) => {
  let res = await availableType({ subProductId: val })
  obj.value = res.data
}
// 属性与列表项的映射关系（关键：建立对象属性与列表项的对应）
const propertyMap = {
  upgrade: 1,    // upgrade属性对应value为1的项
  renew: 2,      // renew属性对应value为2的项
  tyingSale: 3   // tyingSale属性对应value为3的项
};
// 计算每个选项的禁用状态
const getRadioDisabled = (item) => {
  // 找到当前项对应的对象属性名
  const propName = Object.keys(propertyMap).find(
    key => propertyMap[key] === item.value
  );
  // 找不到对应属性或属性值为false时禁用
  return propName === undefined || !obj.value[propName];
};
// 升级添加新的选择器
const addItem = () => {
  form.relationSubProductId.push('');
};
// 升级移除选择器
const removeItem = (index) => {
  form.relationSubProductId.splice(index, 1);
};
// 添加新的搭售项
const addItemR3 = () => {
  form.relationSubProductIds1.push({
    relationMainProductId: '',
    originalAgentId: form.originalAgentId,
    relationSubProductId: ''
  });
};
// 移除搭售项
const removeItemR3 = (index) => {
  form.relationSubProductIds1.splice(index, 1);
};
const dealData = () => {
  if (form.relation == 3) {
    form.relationSubProductId = form.relationSubProductIds1.map(res => res.relationSubProductId)
  }
}
// 提交
const onSubmit = () => {
  const formValue = formRef.value;
  formValue.validate((valid) => {
    if (valid) {
      dealData()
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
onMounted(() => {
  if (props.currentType === "add") {
    enumStore.companyidDict = [];
    enumStore.byproductDict = [];
    enumStore.subCompanyidDict = [];
  }
  if (props.id && props.id > 0) {
    getRelationInfo()
  }
});
const getRelationInfo = async () => {
  let res = await relationInfo(props.id)
  let { data } = res
  form.id = data.id
  form.relation = data.relation
  form.originalCompanyId = data.originalSubProduct[0]
  await changeCompany(form.originalCompanyId, 2)
  form.originalMainProductId = data.originalSubProduct[1]
  await changeCompanyidDict(form.originalMainProductId)
  form.originalAgentId = data.originalSubProduct[2]
  await changeSubCompanyid(form.originalAgentId)
  form.originalSubProductId = data.originalSubProduct[3]
  if (data.relation == 1) {
    form.relationSubProductId = data.relationSubProduct.map(item => item[item.length - 1]);
    initialCount.value = JSON.parse(JSON.stringify(form.relationSubProductId))
  }
  if (data.relation == 2) {
    const oneDArray = data.relationSubProduct.flat(1);
    await changeCompany(form.originalCompanyId, 2)
    form.relationMainProductId = oneDArray[1]
    changeCompanyidDict1(oneDArray[1])
    form.relationAgentId = oneDArray[2]
    changeSubCompanyid1(oneDArray[2])
    form.relationSubProductId = [oneDArray[3]]
    form.renewalDeadline = data.renewalDeadline
  }
  if (data.relation == 3) {
    let arr2 = []
    let arr = data.relationSubProduct
    arr.forEach((res, index) => {
      getR3Pro(res[2])
      getSubR3Pro(res[1], res[2], index)
      arr2.push({
        relationMainProductId: res[1],
        originalAgentId: res[2],
        relationSubProductId: res[3],
      })
    })
    initialCount2.value = JSON.parse(JSON.stringify(arr2))
    form.relationSubProductIds1 = arr2
  }
}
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
