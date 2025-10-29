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
              :disabled="currentType == 'edit' && !currentCopyType" filterable @change="agentValueChange">
              <el-option v-for="dict in enumStore.agentDict" :key="dict.value" :label="dict.label"
                :value="dict.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="产品组合:" prop="productTeamNodes">
            <div style="width: 100%;margin-bottom: 16px;">
              <el-button @click="addGroupModel">新增组合模块</el-button>
            </div>
            <div style="width: 100%; display: flex; align-items: center" v-for="(item, Rindex) in list" :key="Rindex"
              class="module-item" draggable="true" @dragstart="handleDragStart(Rindex)"
              @dragover.prevent="handleDragOver($event, Rindex)" @dragenter.prevent="handleDragEnter($event, Rindex)"
              @dragend="handleDragEnd"
              :class="{ 'module-item-dragging': draggingIndex === Rindex, 'module-item-over': overIndex === Rindex }"
              v-if="list?.length">
              <div style="width: 60px; text-align: center;"><el-icon>
                  <Sort />
                </el-icon></div>
              <div style="width: 100px;">模块{{ Rindex + 1 }}</div>
              <TablePaginations style="flex: 1; margin-top: 16px" :default-expand-all="true" :tableData="item"
                :columns="columns" :height="'auto'" :hasPagination="false" :tree-props="{
                  children: 'children',
                  hasChildren: 'hasChildren',
                }">
                <template #mainProductId="{ index }">
                  <el-select v-model="item[index].mainProductId" placeholder="请选择" filterable
                    @change="(val) => getSubR3Pro(val, formData.agentId, Rindex, index)">
                    <el-option v-for="dict in newProductDict" :key="dict.value" :label="dict.label"
                      :value="dict.value" />
                  </el-select>
                </template>
                <template #subProductId="{ index }">
                  <el-select v-model="item[index].subProductId" placeholder="请选择" filterable
                    @change="(val) => getRelationInfo(val, Rindex, index)">
                    <el-option v-for="dict in item[index].subProductDict" :key="dict.value" :label="dict.label"
                      :value="dict.value" />
                  </el-select>
                </template>
                <template #relation="scope">
                  <span>{{ relationTrans(scope.slotProps.relation) }}</span>
                </template>
                <template #minAge="{ index }">
                  <el-input v-model="item[index].minAge" style="width: 90px" placeholder="请输入"
                    @blur="(e) => validateAgeBlur(e, item[index], Rindex, index, 'min')" />
                  -
                  <el-input v-model="item[index].maxAge" style="width: 90px;" placeholder="请输入"
                    @blur="(e) => validateAgeBlur(e, item[index], Rindex, index, 'max')" />
                </template>
                <template #expand="scope">
                  <div v-if="scope.slotProps.subProductTeamRelations?.length > 0">
                    <el-table :data="scope.slotProps.productTeamNodes" style="margin-left: 40px; width: 100%">
                      <el-table-column prop="subProductId" label="子产品">
                        <template #default="childScope">
                          <el-select v-model="childScope.row.subProductId" placeholder="请选择" filterable @change="
                            (val) =>
                              getTwoRelationInfo(
                                val,
                                Rindex,
                                getRowIndex(Rindex, scope.slotProps),
                                childScope.$index
                              )
                          ">
                            <el-option v-for="dict in scope.slotProps
                              .subProductTeamRelations" :key="dict.subProductId" :label="`${dict.subProductName}(${dict.subProductId})`"
                              :value="dict.subProductId" />
                          </el-select>
                        </template>
                      </el-table-column>
                      <el-table-column prop="minAge" label="投放被保人年龄段">
                        <template #default="childScope">
                          <el-input v-model="childScope.row.minAge" style="width: 90px" placeholder="请输入" />
                          -
                          <el-input v-model="childScope.row.maxAge" style="width: 90px" placeholder="请输入" />
                        </template>
                      </el-table-column>
                      <el-table-column prop="ageScope" label="产品被保人年龄段">
                      </el-table-column>
                      <el-table-column prop="categoryName" label="品类">
                      </el-table-column>
                      <el-table-column prop="operate" label="操作">
                        <template #default="childScope">
                          <el-button type="danger" icon="Delete" size="small" @click="
                            removeItemTwoLevel(
                              Rindex,
                              getRowIndex(Rindex, scope.slotProps),
                              childScope.$index
                            )
                            " />
                          <el-button v-if="childScope.$index == 0" type="primary" icon="Plus" size="small" :disabled="scope.slotProps.productTeamNodes?.length ==
                            scope.slotProps.subProductTeamRelations?.length && currentType !== 'copy'
                            " @click="
                              addItemTwoLevel(
                                Rindex,
                                getRowIndex(Rindex, scope.slotProps),
                                childScope.$index
                              )
                              " class="add-btn"></el-button>
                        </template>
                      </el-table-column>
                    </el-table>
                  </div>
                </template>
                <template #operate="{ index }">
                  <el-button type="danger" icon="Delete" size="small" @click="removeItemOneLevel(Rindex, index)" />
                  <el-button v-if="index == 0" type="primary" icon="Plus" size="small"
                    @click="addItemOneLevel(Rindex, index)" class="add-btn"></el-button>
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

<script setup name="productGroupAdd">
import { ref, reactive, computed, onMounted, watch } from "vue";
import useTagsViewStore from '@/store/modules/tagsView.js'; // 路径根据实际项目调整
import {
  getMainProductByAgent, // 经贷-获取主产品
  getsubCompanyidDict, //根据代理ID和主产品ID获取子产品列表  子产品关系使用（agentId，mainProductId）
} from "@/api/enums.js";
import useEnumStore from "@/store/modules/enums.js";
import {
  addUpdateProductTeam,
  checkDuplicateMainProductIds,
  subProductTeamInfo,
  productTeamGetId
} from "@/api/insure/inner.js";
import { useRouter } from "vue-router";
const router = useRouter();
const route = useRoute();
const enumStore = useEnumStore();
const { proxy } = getCurrentInstance();
let newProductDict = ref([]); // 搭兽 主产品
// script 中新增：行级字段校验函数（判断单个行的所有必填项是否填写）
const validateRowFields = (row, moduleIndex, rowIndex) => {
  const errors = [];
  const moduleNum = moduleIndex + 1; // 模块序号（从1开始，用户易理解）
  const rowNum = rowIndex + 1;       // 行序号（从1开始）

  // 1. 校验“主产品”下拉（必填）
  if (!row.mainProductId || row.mainProductId === "") {
    errors.push(`模块${moduleNum} 行${rowNum}：请选择主产品`);
  }

  // 2. 校验“子产品”下拉（必填，需在主产品选择后校验）
  if (row.mainProductId && (!row.subProductId || row.subProductId === "")) {
    errors.push(`模块${moduleNum} 行${rowNum}：请选择子产品`);
  }

  // 3. 校验“投放被保人年龄段”（minAge 和 maxAge 均为必填，且为有效数字）
  // 校验 minAge
  row.minAge = String(row.minAge)
  if (!row.minAge || row.minAge === "") {
    errors.push(`模块${moduleNum} 行${rowNum}：请输入最小年龄`);
  } else if (!/^[-+]?\d+(\.\d+)?$/.test(row.minAge)) {
    errors.push(`模块${moduleNum} 行${rowNum}：最小年龄需为有效数字`);
  } else if (Number(row.minAge) < 0) {
    errors.push(`模块${moduleNum} 行${rowNum}：最小年龄不能为负数`);
  }
  // 校验 maxAge
  if (!row.maxAge || row.maxAge === "") {
    errors.push(`模块${moduleNum} 行${rowNum}：请输入最大年龄`);
  } else if (!/^[-+]?\d+(\.\d+)?$/.test(row.maxAge)) {
    errors.push(`模块${moduleNum} 行${rowNum}：最大年龄需为有效数字`);
  } else if (Number(row.maxAge) < 0) {
    errors.push(`模块${moduleNum} 行${rowNum}：最大年龄不能为负数`);
  }

  // 4. 额外校验：最大年龄 >= 最小年龄（业务合理性校验）
  if (row.minAge && row.maxAge && Number(row.maxAge) < Number(row.minAge)) {
    errors.push(`模块${moduleNum} 行${rowNum}：最大年龄不能小于最小年龄`);
  }

  // 5. 校验“二级子产品”（若一级行展开，二级表格的子产品和年龄也需必填）
  if (row.productTeamNodes && row.productTeamNodes.length > 0) {
    let reg = '/^[-+]?\d+(\.\d+)?$/.'
    row.productTeamNodes.forEach((twoRow, twoIndex) => {
      twoRow.minAge = String(twoRow.minAge)
      const twoRowNum = twoIndex + 1; // 二级行序号
      // 二级子产品下拉必填
      if (!twoRow.subProductId || twoRow.subProductId === "") {
        errors.push(`模块${moduleNum} 行${rowNum} 二级行${twoRowNum}：请选择子产品`);
      }
      // 二级最小年龄必填
      if (!twoRow.minAge || twoRow.minAge === "") {
        errors.push(`模块${moduleNum} 行${rowNum} 二级行${twoRowNum}：请输入最小年龄`);
      }
      // 二级最大年龄必填
      if (!twoRow.maxAge || twoRow.maxAge === "") {
        errors.push(`模块${moduleNum} 行${rowNum} 二级行${twoRowNum}：请输入最大年龄`);
      }
      // 二级最大年龄必填
      if (!/^[-+]?\d+(\.\d+)?$/.test(twoRow.minAge) || !/^[-+]?\d+(\.\d+)?$/.test(twoRow.maxAge)) {
        errors.push(`模块${moduleNum} 行${rowNum} 二级行${twoRowNum}：请输入正确的数字`);
      }
      // 二级最大年龄必填
      if (!twoRow.minAge >= twoRow.maxAge) {
        errors.push(`模块${moduleNum} 行${rowNum} 二级行${twoRowNum}：请输入正确的最小和最大年龄`);
      }
    });
  }
  return errors;
};
// 校验// script 中新增：年龄输入框失焦校验
const validateAgeBlur = (e, row, moduleIndex, rowIndex, ageType) => {
  const value = e.target.value;
  const moduleNum = moduleIndex + 1;
  const rowNum = rowIndex + 1;
  const ageName = ageType === "min" ? "最小年龄" : "最大年龄";

  // 校验空值
  if (!value || value === "") {
    proxy.$ElMessage.warning(`模块${moduleNum} 行${rowNum}：请输入${ageName}`);
    return;
  }
  // 校验数字格式
  if (!/^[-+]?\d+(\.\d+)?$/.test(value)) {
    proxy.$ElMessage.warning(`模块${moduleNum} 行${rowNum}：${ageName}需为有效数字`);
    return;
  }
  // 校验非负
  if (Number(value) < 0) {
    proxy.$ElMessage.warning(`模块${moduleNum} 行${rowNum}：${ageName}不能为负数`);
    return;
  }
  // 校验最大年龄 >= 最小年龄（需两个值都存在时）
  if (ageType === "min" && row.maxAge) {
    if (Number(value) > Number(row.maxAge)) {
      proxy.$ElMessage.warning(`模块${moduleNum} 行${rowNum}：最小年龄不能大于最大年龄`);
    }
  }
  if (ageType === "max" && row.minAge) {
    if (Number(value) < Number(row.minAge)) {
      proxy.$ElMessage.warning(`模块${moduleNum} 行${rowNum}：最大年龄不能小于最小年龄`);
    }
  }
};
// 拖拽结束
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
  { prop: "operate", label: "操作" },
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
    minAge: '',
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
// 共用验证函数
const validateNonNegative = (rule, value, callback) => {
  // 正则表达式：匹配大于等于0的整数或小数（支持可选的正负号，但最终会验证是否非负）
  // 允许：0, 123, 0.123, 123.45, .45（不推荐）, 123.（不推荐）
  const reg = /^[-+]?\d+(\.\d+)?$/;
  if (value === null || value === undefined || value === "") {
    callback(new Error("请输入数值"));
  } else if (!reg.test(value.toString())) {
    callback(new Error("请输入有效的数字"));
  } else if (Number(value) < 0) {
    callback(new Error("请输入大于等于0的数值"));
  } else {
    callback();
  }
};
// 选择经代 关联主产品和子产品
const agentValueChange = (val) => {
  list.value = [
  [{
    rowIndex: 0, // 手动添加行索引（第一行）
    type: "expand",
    moduleSort: 1,
    mainProductId: "",
    subProductId: "",
    minAge: '',
    maxAge: "",
    relation: "",
    ageScope: "",
    categoryName: "",
    insuranceCompany: "",
    productTeamNodes: [],
    subProductDict: []
  }]
];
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
      label: `${item.name}(${item.id})`,
      value: item.id,
    });
  });
  return arr;
};
// 转化
const relationTrans = (val) => {
  return val == 1 ? '升级' : val == 2 ? '续保' : val == 3 ? '搭售' : '-'
}
// add  模块
const addGroupModel = () => {
  formData.productTeamNodes = [];
  let newModule = {
    // rowIndex: list.value.length+1, // 手动添加行索引（第一行）
    type: "expand",
    moduleSort: list.value.length + 1,
    mainProductId: "",
    subProductId: "",
    minAge: '',
    maxAge: "",
    relation: "",
    ageScope: "",
    categoryName: "",
    insuranceCompany: "",
    productTeamNodes: [],
    subProductDict: []
  };
  formData.productTeamNodes.push(newModule);
  list.value.push([...formData.productTeamNodes]);
};
// 升级添加新的选择器 --一级数据
const addItemOneLevel = (Ri, i) => {
  let obj = {
    // rowIndex: i + 1, // 手动记录索引
    subProductId: "",
    moduleSort: Ri + 1,
    minAge: '',
    maxAge: "",
    relation: "",
    ageScope: "",
    categoryName: "",
    insuranceCompany: "",
    productTeamNodes: [],
  };
  list.value[Ri].push(obj);
};
// 删除一级和模块
const removeItemOneLevel = (Ri, i) => {
  list.value[Ri].splice(i, 1);
  if (list.value[Ri].length == 0) {
    list.value.splice(Ri, 1)
  }
  getMethods();
}
// 修复后的重新排序方法
const getMethods = () => {
  // 遍历每个模块（一级数组）
  list.value.forEach((module, moduleIndex) => {
    // 为当前模块设置正确的模块序号（从1开始）
    module.forEach((item, itemIndex) => {
      // 模块内的每个项都继承当前模块的序号
      item.moduleSort = moduleIndex + 1;
      // 如果需要项本身的序号，可以添加：
      // item.itemSort = itemIndex + 1;
    });
  });
};
// 升级添加新的选择器 --二级数据
const addItemTwoLevel = (Ri, i, twoIndex) => {
  let obj = {
    subProductId: "",
    minAge: '',
    maxAge: "",
    ageScope: "",
    categoryName: "",
  };
  list.value[Ri][i].productTeamNodes.push(obj);
};
const operate = () => {
  resetAllForms()
  const tagsViewStore = useTagsViewStore();
  tagsViewStore.delView({ path: router.currentRoute.value.path });
  tagsViewStore.delCachedView({ name: 'productGroupManage' });
}
// 删除二级和模块
const removeItemTwoLevel = (Ri, i, twoIndex) => {
  list.value[Ri][i].productTeamNodes.splice(twoIndex, 1);
};
// 表单校验规则
const rulesStep0 = reactive({
  name: [{ required: true, message: "请输入", trigger: "blur" }],
  agentId: [{ required: true, message: "请选择", trigger: "change" }],
  productTeamNodes: [{
    required: true,
    message: "请至少添加一个产品组合",
    trigger: "change",
    // 自定义验证器：确保数组存在且至少有一个元素
    // validator: (rule, value, callback) => {
    //   // 检查值是否为数组且至少有一个元素
    //   if (!Array.isArray(value) || list.value.length === 0) {
    //     callback(new Error("请至少添加一个产品组合"));
    //   } else {
    //     callback(); // 验证通过
    //   }
    // }
    validator: (rule, value, callback) => {
      if (!Array.isArray(list.value) || list.value.length === 0) {
        callback(new Error("请至少添加一个产品组合模块"));
      } else {
        callback();
      }
    }
  }],
});

let formRef0 = ref(null);
// 提交所有表单数据
const submitAllForms = async (R) => {
  try {
    // 基础信息
    // formRef0.value.validate(async (valid) => {
    //   if (valid) {
    //     formData.productTeamNodes = list.value.flat(1)
    //     let res = await addUpdateProductTeam(formData)
    //     operate()
    //     getDealJump(res)
    //   }
    // });
    // 1. 先校验基础表单（产品组名称、经代简称等）
    const basicValid = await new Promise((resolve) => {
      formRef0.value.validate((valid) => {
        resolve(valid);
      });
    });

    if (!basicValid) return; // 基础表单校验不通过，直接返回
    // 2. 校验产品组合模块（所有行的必填字段）
    const allErrors = [];
    list.value.forEach((module, moduleIndex) => {
      // 遍历模块内所有行
      module.forEach((row, rowIndex) => {
        const rowErrors = validateRowFields(row, moduleIndex, rowIndex);
        if (rowErrors.length > 0) {
          allErrors.push(...rowErrors);
        }
      });
    });
    // 3. 若有校验错误，提示用户并返回
    if (allErrors.length > 0) {
      // 显示所有错误（用换行分隔，清晰定位）
      proxy.$ElMessage.error({
        message: `产品组合校验不通过：\n${allErrors.join("\n")}`,
        dangerouslyUseHTMLString: true, // 允许换行符生效
        duration: 5000, // 延长提示时间，方便用户查看
      });
      return;
    }

    // 4. 所有校验通过，提交接口
    formData.productTeamNodes = list.value.flat(1); // 扁平化数据
    let res = await checkDuplicateMainProductIds(formData)
    if (res.data) {
      getCheckDuplicateMainProductIds(formData)
    } else {
      getFunction(formData)
    }
  } catch (error) {
    console.error("提交失败:", error);
    proxy.$ElMessage.error("提交失败，请重试");
  }
}
// 核查方法
const getCheckDuplicateMainProductIds = (row) => {
  proxy.$modal
    .confirm('系统内已存在相同主产品的产品组，是否继续提交？')
    .then(function() {
      getFunction(row)
    })
    .catch(function() {
      console.log('取消')
    });
}
// 执行对应的方法
const getFunction = async (formData) => {
  const res = await addUpdateProductTeam(formData);
  operate(); // 重置表单+删除标签缓存
  getDealJump(res); // 提交成功后的跳转逻辑
}
const routeJump = () => {
  operate()
  router.push({
    name: 'productGroupManage'
  });
}
// 重置所有表单
const resetAllForms = () => {
  list.value = [
    [{
      rowIndex: 0, // 手动添加行索引（第一行）
      type: "expand",
      moduleSort: 1,
      mainProductId: "",
      subProductId: "",
      minAge: '',
      maxAge: "",
      relation: "",
      ageScope: "",
      categoryName: "",
      insuranceCompany: "",
      productTeamNodes: [],
      subProductDict: []
    }]
  ]
  formRef0.value.resetFields();
};
const getDealJump = (info) => {
  enumStore.getProductTeamSelects(); //产品组更新
  proxy.$modal
    .confirm1(
      "新增产品组成功",
      "立即编辑该产品组页面集",
      {
        confirmButtonText: "确定",
        cancelButtonText: "暂不编辑",
        type: "success"  // 此处建议改为success，因为是成功场景
      })
    .then((res) => {
      router.push({
        name: 'productGroupPageAdd',
        query: {
          currentType: 'jump',
          id: info.data,
          groupId: info.data
        }
      });
    })
    .catch((err) => {
      console.log(err)
      routeJump();  // 注意函数名拼写是否正确（推测应为routeJump）
    });
}
// 初始化
let currentType = ref("add");
onMounted(async () => {
  if (route.query.currentType !== "add") {
    let currentId = route.query.id;
    currentType.value = route.query.currentType
    getDetail(currentId);
  }
});
const getDetail = async (val) => {
  let res = await productTeamGetId(val)
  res.data.id = undefined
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
  // 赋值给 list

};
// 新增拖拽相关变量
const draggingIndex = ref(-1); // 正在拖拽的模块索引
const overIndex = ref(-1); // 拖拽经过的模块索引
const dragEnabled = ref(true); // 是否允许拖拽
// 拖拽开始
const handleDragStart = (index) => {
  draggingIndex.value = index;
  // 稍微延迟添加拖拽类，确保动画效果正常
  setTimeout(() => {
    dragEnabled.value = false;
  }, 0);
};

// 拖拽经过
const handleDragOver = (e, index) => {
  // 防止自己拖到自己的位置
  if (draggingIndex.value !== index) {
    overIndex.value = index;
  }
};

// 拖拽进入
const handleDragEnter = (e, index) => {
  e.preventDefault();
  // 防止自己拖到自己的位置
  if (draggingIndex.value !== index) {
    // 执行交换操作
    const newList = [...list.value];
    const temp = newList[draggingIndex.value];
    newList.splice(draggingIndex.value, 1);
    newList.splice(index, 0, temp);

    // 更新列表
    list.value = newList;

    // 更新拖拽索引，因为数组已经变化
    draggingIndex.value = index;
  }
};

// 拖拽结束
const handleDragEnd = () => {
  draggingIndex.value = -1;
  overIndex.value = -1;
  dragEnabled.value = true;

  // 重新排序后更新模块序号
  getMethods();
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

/* 原有样式保持不变 */

/* 新增拖拽相关样式 */
.modules-container {
  min-height: 100px;
  padding: 10px;
}

.module-item {
  padding: 15px;
  margin-bottom: 15px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: white;
  transition: all 0.3s ease;
  cursor: move;
}

.module-item-dragging {
  opacity: 0.7;
  background-color: #f5f7fa;
  border-color: #c0c4cc;
  transform: scale(1.01);
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.module-item-over {
  border-color: #409eff;
  background-color: #ecf5ff;
}

/* 拖拽时禁用按钮交互 */
.module-item-dragging .el-button {
  pointer-events: none;
  opacity: 0.6;
}
</style>
