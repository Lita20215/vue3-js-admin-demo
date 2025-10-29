<template>
  <div class="app-container">
    <div class="form-container">
      <div class="form-content">
        <el-form ref="formRef0" :model="formData" :rules="rulesStep0" label-width="160px">
          <el-form-item label="产品组名称:" prop="name">
            <el-input v-model="formData.name" style="width: 240px" placeholder="请输入" :maxlength="100" />
          </el-form-item>
          <el-form-item label="经代简称:" prop="agentId">
            <el-select v-model="formData.agentId" placeholder="请选择" clearable style="width: 240px"
              :disabled="true" filterable @change="agentValueChange">
              <el-option v-for="dict in enumStore.agentDict" :key="dict.value" :label="dict.label"
                :value="dict.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="产品组合:" prop="productTeamNodes">
            <div style="width: 100%; display: flex; align-items: center" v-for="(item, Rindex) in list" :key="Rindex"
              :class="{ 'module-item-dragging': draggingIndex === Rindex, 'module-item-over': overIndex === Rindex }"
              v-if="list?.length">
              <div style="width: 100px;">模块{{ Rindex + 1 }}</div>
              <TablePaginations style="flex: 1; margin-top: 16px" :default-expand-all="true" :tableData="item"
                :columns="columns" :height="'auto'" :hasPagination="false" :tree-props="{
                  children: 'children',
                  hasChildren: 'hasChildren',
                }">
                <template #mainProductId="{ index }">
                  <el-select v-model="item[index].mainProductId" placeholder="请选择" :disabled="true"
                    @change="(val) => getSubR3Pro(val, formData.agentId, Rindex, index)">
                    <el-option v-for="dict in newProductDict" :key="dict.value" :label="dict.label"
                      :value="dict.value" />
                  </el-select>
                </template>
                <template #subProductId="{ index }">
                  <el-select v-model="item[index].subProductId" placeholder="请选择" :disabled="true"
                    @change="(val) => getRelationInfo(val, Rindex, index)">
                    <el-option v-for="dict in item[index].subProductDict" :key="dict.value" :label="dict.label"
                      :value="dict.value" />
                  </el-select>
                </template>
                <template #relation="scope">
                  <span>{{ relationTrans(scope.slotProps.relation) }}</span>
                </template>
                <template #minAge="{ index }">
                  <el-input v-model="item[index].minAge" style="width: 90px" placeholder="请输入" :disabled="true"/>
                  -
                  <el-input v-model="item[index].maxAge" style="width: 90px;" placeholder="请输入" :disabled="true"/>
                </template>
                <template #expand="scope">
                  <div v-if="scope.slotProps.subProductTeamRelations?.length > 0">
                    <el-table :data="scope.slotProps.productTeamNodes" style="margin-left: 40px; width: 100%">
                      <el-table-column prop="subProductId" label="子产品">
                        <template #default="childScope">
                          <el-select v-model="childScope.row.subProductId" placeholder="请选择"  :disabled="true" @change="
                            (val) =>
                              getTwoRelationInfo(
                                val,
                                Rindex,
                                getRowIndex(Rindex, scope.slotProps),
                                childScope.$index
                              )
                          ">
                            <el-option v-for="dict in scope.slotProps
                              .subProductTeamRelations" :key="dict.subProductId" :label="dict.subProductName"
                              :value="dict.subProductId" />
                          </el-select>
                        </template>
                      </el-table-column>
                      <el-table-column prop="minAge" label="投放被保人年龄段">
                        <template #default="childScope">
                          <el-input v-model="childScope.row.minAge" style="width: 90px" placeholder="请输入" :disabled="true"/>
                          -
                          <el-input v-model="childScope.row.maxAge" style="width: 90px" placeholder="请输入" :disabled="true"/>
                        </template>
                      </el-table-column>
                      <el-table-column prop="ageScope" label="产品被保人年龄段">
                      </el-table-column>
                      <el-table-column prop="categoryName" label="品类">
                      </el-table-column>
                    </el-table>
                  </div>
                </template>
              </TablePaginations>
            </div>
          </el-form-item>
          <el-form-item label="备注:" prop="remark">
            <el-input v-model="formData.remark" style="width: 240px" placeholder="请输入" />
          </el-form-item>
          <el-form-item label="使用状态:" prop="useStatus">
            <el-switch v-model="formData.useStatus" />
          </el-form-item>
        </el-form>
        <div style="text-align: center" v-if="currentType !== 'detail'">
          <el-button @click="submitAllForms(0)" type="primary">
            提交
          </el-button>
          <el-button @click="routeJump(0)">返回</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup name="productGroupEdit">
import { ref, reactive, computed, onMounted, watch } from "vue";
import useTagsViewStore from '@/store/modules/tagsView.js'; // 路径根据实际项目调整
import {
  getMainProductByAgent, // 经贷-获取主产品
  getsubCompanyidDict, //根据代理ID和主产品ID获取子产品列表  子产品关系使用（agentId，mainProductId）
} from "@/api/enums.js";
import useEnumStore from "@/store/modules/enums.js";
import {
  addUpdateProductTeam,
  subProductTeamInfo,
  productTeamGetId
} from "@/api/insure/inner.js";
import { useRouter } from "vue-router";
const router = useRouter();
const route = useRoute();
const enumStore = useEnumStore();
const { proxy } = getCurrentInstance();
let newProductDict = ref([]); // 搭兽 主产品
// 列名
let columns = ref([
  { type: "expand" },
  { prop: "mainProductId", label: "主产品id" },
  { prop: "subProductId", label: "子产品id" },
  { prop: "minAge", label: "投放被保人年龄段", width: 230 },
  { prop: "ageScope", label: "产品被保人年龄段" },
  { prop: "insuranceCompany", label: "保司" },
  { prop: "categoryName", label: "品类" },
  { prop: "relation", label: "关系" },
  // { prop: "operate", label: "操作" },
]);
// 表单数据
const formData = reactive({
  name: "",
  agentId: "",
  productTeamNodes: [],
  remark: "",
  useStatus: true,
});
// 初始化模块
let list = ref([
  [{
    rowIndex: 0, // 手动添加行索引（第一行）
    type: "expand",
    moduleSort: 1,
    mainProductId: "",
    subProductId: "",
    minAge: "",
    maxAge: "",
    relation: "",
    ageScope: "",
    categoryName: "",
    insuranceCompany: "",
    productTeamNodes: [],
    subProductDict: []
  }]
]);
// 新增：根据行数据和模块索引，计算一级行索引
const getRowIndex = (Ri, rowData) => {
  // 找到当前行在模块中的位置（通过数据匹配）
  return list.value[Ri].findIndex(item => item === rowData);
};
// 选择经代 关联主产品和子产品
const agentValueChange = (val) => {
  getR3Pro(val);
};
// 通过经贷id 获取住产品
const getR3Pro = async (val) => {
  let res = await getMainProductByAgent({ agentId: val });
  newProductDict.value = commFun(res.data);
};
// 根据子产品- 获取关系
let subProInfo = ref({});
const getRelationInfo = async (val, Ri, i) => {
  subProInfo.value.subProductTeamRelations = []
  let res = await subProductTeamInfo(val)
  subProInfo.value = res.data
  list.value[Ri][i] = { ...list.value[Ri][i], ...subProInfo.value }
  let strs = subProInfo.value.subProductTeamRelations
  if (strs?.length > 0) {
    list.value[Ri][i].productTeamNodes.push({
      subProductId: '',
      minAge: '',
      maxAge: '',
      ageScope: '',
      categoryName: '',
    })
  }
};
// 获取二级关系
const getTwoRelationInfo = (val, Ri, i, twoIndex) => {
  let a = list.value[Ri][i].subProductTeamRelations;
  let b = a.find((item) => item.subProductId === val);
  list.value[Ri][i].productTeamNodes[twoIndex] = {
    ...list.value[Ri][i].productTeamNodes[twoIndex],
    ...b,
  };
};
// 处理数据
const commFun = (list) => {
  let arr = [];
  list.map((item) => {
    return arr.push({
      key: item.id,
      label: item.name,
      value: item.id,
    });
  });
  return arr;
};
// 转化
const relationTrans = (val) => {
  return val == 1 ? '升级' : val == 2 ? '续保' : val == 3 ? '搭售' : '-'
}
const operate = () => {
  // resetAllForms()
  const currentRoute = router.currentRoute.value; // 当前编辑页路由信息
  const tagsViewStore = useTagsViewStore();
  tagsViewStore.delView({ path: router.currentRoute.value.path });
  // 若当前页有name（路由配置中定义的name），需单独删除cachedViews（避免缓存残留）
  if (currentRoute.name) {
    tagsViewStore.delCachedView({ name: currentRoute.name });
  }
  tagsViewStore.delCachedView({ name: 'productGroupManage' });
}
// 表单校验规则
const rulesStep0 = reactive({
  name: [{ required: true, message: "请输入", trigger: "blur" }],
  agentId: [{ required: true, message: "请选择", trigger: "change" }],
});

let formRef0 = ref(null);
// 提交所有表单数据
const submitAllForms = async (R) => {
    try {
    // 基础信息
    formRef0.value.validate(async (valid) => {
      if (valid) {
        let res = await addUpdateProductTeam(formData)
        operate()
        routeJump()
      }
    })
  } catch (error) {
    proxy.$ElMessage.error('编辑失败，请重试')
  }
}
const routeJump = () => {
  operate()
  router.push({
    name: 'productGroupManage'
  });
}
// 初始化
let currentType = ref("add");
onMounted(async () => {
    let currentId = route.query.id;
    getDetail(currentId);
});
const getDetail = async (val) => {
  let res = await productTeamGetId(val)
  Object.assign(formData, res.data)
  agentValueChange(res.data.agentId)
  groupByModuleSort(res.data.productTeamNodes)

}
// 获取子产品：更新当前行的 subProductDict
const getSubR3Pro = async (val, agentId, Ri, index) => {
  console.log(list.value[Ri])
  // 实时校验当前行的主产品是否选择（val为空时提示）
  if (!val) {
    proxy.$ElMessage.warning(`模块${Ri + 1} 行${index + 1}：请选择主产品`);
    return;
  }
  if (!val || !agentId || !list.value[Ri] || !list.value[Ri][index]) return;
  try {
    const res = await getsubCompanyidDict({ mainProductId: val, agentId: agentId, insurableType: 1 });
    const subProducts = commFun(res.data);
    // 直接更新当前行的 subProductDict
    list.value[Ri][index].subProductDict = subProducts;
  } catch (error) {
    console.error(`模块${Ri}行${index}加载子产品失败：`, error);
    list.value[Ri][index].subProductDict = [];
  }
};
// 分组逻辑（编辑回显）：生成简化的 list 结构
const groupByModuleSort = async (productTeamNodes) => {
  const moduleSortMap = new Map();
  // 1. 按 moduleSort 分组
  productTeamNodes.forEach(item => {
    // 初始化行级子产品字典
    item.subProductDict = [];
    // 处理二级数据
    item.productTeamNodes = item.productTeamNodes ?? [];
    item.subProductTeamRelations = item.productTeamNodes;
    // 按 moduleSort 分组
    const sortKey = item.moduleSort ?? 0;
    if (moduleSortMap.has(sortKey)) {
      moduleSortMap.get(sortKey).push(item);
    } else {
      moduleSortMap.set(sortKey, [item]);
    }
  });
  // 2. 转换为模块数组（去掉 items 层级）
  const sortedGroups = Array.from(moduleSortMap.entries())
    .sort(([keyA], [keyB]) => keyA - keyB)
    .map(([_, rows]) => rows); // 直接用行数据数组作为模块
  list.value = sortedGroups;
  // 3. 为每行加载子产品字典
  for (let Ri = 0; Ri < sortedGroups.length; Ri++) {
    const module = sortedGroups[Ri];
    for (let index = 0; index < module.length; index++) {
      const row = module[index];
      if (row.mainProductId && formData.agentId) {
        getSubR3Pro(row.mainProductId, formData.agentId, Ri, index);
      }
    }
  }
};
</script>

<style scoped>
.tabs {
  display: flex;
  margin-bottom: 20px;
}

.tabs button {
  padding: 10px 20px;
  margin-right: 10px;
  background-color: #f0f0f0;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.tabs button.active {
  background-color: #409eff;
  color: white;
}

.tabs button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.form-content {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
}

.summary {
  margin-bottom: 20px;
  padding: 10px;
  background-color: #f9fafc;
  border-radius: 4px;
}

.input200 {
  width: 225px;
}

.input240 {
  width: 240px;
}

.input160 {
  width: 160px;
}

.span6 {
  margin: 0px 6px;
}

.operateBtn {
  width: 100%;
  text-align: right;
  margin-bottom: 16px;
}

.downMotelter {
  margin: 0px 0px 0px 16px;
  font-size: 14px;
  color: #409eff;
}

.tips {
  color: #999;
  font-size: 14px;
  margin-top: -28px;
  margin-left: 38px;
  margin-bottom: 28px;
}

.margin22 {
  margin-left: 22px;
}
</style>
