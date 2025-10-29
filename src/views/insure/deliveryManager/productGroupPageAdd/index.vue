<template>
  <div class="app-container">
    <div class="form-container">
      <div class="form-content">
        <el-form
          ref="formRef0"
          :model="formData"
          :rules="rulesStep0"
          label-width="160px"
        >
          <el-form-item label="产品组页面集名称:" prop="name">
            <el-input
              v-model="formData.name"
              style="width: 240px"
              placeholder="请输入"
            />
          </el-form-item>

          <el-form-item label="所属产品组:" prop="productTeamId">
            <el-select
              v-model="formData.productTeamId"
              placeholder="请选择"
              clearable
              style="width: 240px"
              :disabled="currentType == 'edit' && !currentCopyType"
              filterable
              @change="changeRelation('productTeamId', formData.productTeamId)"
            >
              <el-option
                v-for="dict in enumStore.productTeamSelect"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>

          <el-form-item
            label="用途"
            prop="purpose"
            v-if="formData.productTeamId"
          >
            <el-radio-group
              v-model="formData.purpose"
              @change="changeRelation('purpose', formData.purpose)"
            >
              <el-radio
                v-for="item in typeList"
                :value="item.value"
                :key="item.key"
              >
                {{ item.label }}
              </el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item
            label="产品组合:"
            prop="pages"
            v-if="pageList.length > 0"
          >
            <div
              style="display: flex; align-items: center"
              v-for="(moduleItems, moduleSort) in getGroupedPageList()"
              :key="moduleSort"
            >
              <div style="width: 50px">模块{{ moduleSort }}</div>
              <TablePaginations
                style="
                  flex: 1;
                  margin-top: 16px;
                "
                :tableData="moduleItems"
                :current-index="moduleSort"
                :columns="columns"
                :height="'auto'"
                :hasPagination="false"
                :tree-props="{
                  children: 'children',
                  hasChildren: 'hasChildren',
                }"
                :rowClass="tableRowClassName"
              >
                <template #mainProductName="scope">
                  <div>{{ scope.slotProps.mainProductName }}</div>
                  <div class="id_class">
                    ID:{{ scope.slotProps.mainProductId }}
                  </div>
                </template>
                <template #subProductName="scope">
                  <div>{{ scope.slotProps.subProductName }}</div>
                  <div class="id_class">
                    ID:{{ scope.slotProps.subProductId }}
                  </div>
                </template>
                <template #pageIdVersion="scope">
                  <el-select
                    v-model="scope.slotProps.pageIdVersion"
                    placeholder="请选择"
                    clearable
                    filterable
                    @change="changePageIdVersion(scope.slotProps)"
                    @visible-change="
                      (visible) =>
                        onSelectVisibleChange(visible, scope.slotProps)
                    "
                  >
                    <el-option
                      v-for="dict in productTeamList"
                      :key="dict.key"
                      :label="dict.label"
                      :value="dict.value"
                    />
                  </el-select>
                  <span class="required-star">*</span>
                </template>

                <template #enableInsureForOthers="scope">
                  <el-switch
                    v-model="scope.slotProps.enableInsureForOthers"
                    @change="
                      handleUsageStatus(
                        scope.slotProps,
                        'enableInsureForOthers'
                      )
                    "
                  />
                </template>

                <template #enableShowDetails="scope">
                  <el-switch
                    v-model="scope.slotProps.enableShowDetails"
                    @change="
                      handleUsageStatus(scope.slotProps, 'enableShowDetails')
                    "
                  />
                </template>

                <template #enableShowCoverage="scope">
                  <el-switch
                    v-model="scope.slotProps.enableShowCoverage"
                    @change="
                      handleUsageStatus(scope.slotProps, 'enableShowCoverage')
                    "
                  />
                </template>

                <template #upgradeType="scope">
                  <el-select
                    v-if="scope.slotProps.relation == 0 && currentType == 'add'"
                    v-model="scope.slotProps.relation"
                    placeholder="请选择"
                    :disabled="scope.slotProps.relation === 0 ? true : false"
                  >
                    <el-option
                      v-for="item in upgradeTypeList"
                      :key="item.key"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                  <el-select
                    v-else
                    v-model="scope.slotProps.upgradeType"
                    placeholder="请选择"
                    @change="(val) => changeUpgradeType(val, scope.slotProps)"
                  >
                    <el-option
                      v-for="item in upgradeTypeList"
                      :key="item.key"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                </template>

                <template #expand="scope">
                  <div
                    v-if="
                      scope.slotProps.children &&
                      scope.slotProps.children.length > 0
                    "
                  >
                    <el-table
                      :data="scope.slotProps.children"
                      style="margin-left: 40px; width: 100%"
                      border
                    >
                      <el-table-column prop="mainProductId" label="主产品">
                        <div>{{ scope.slotProps.mainProductName }}</div>
                        <div class="id_class">
                          ID:{{ scope.slotProps.mainProductId }}
                        </div>
                      </el-table-column>
                      <el-table-column prop="subProductId" label="子产品">
                        <template #default="scope">
                          <div>{{ scope.row.subProductName }}</div>
                          <div class="id_class">
                            ID:{{ scope.row.subProductId }}
                          </div>
                        </template>
                      </el-table-column>
                      <el-table-column prop="pageIdVersion" label="页面集版本">
                        <template #default="{ row: childRow }">
                          <el-select
                            v-model="childRow.pageIdVersion"
                            placeholder="请选择"
                            filterable
                            @change="changePageIdVersion(childRow)"
                            @visible-change="
                              (visible) =>
                                onSelectVisibleChange(visible, scope.slotProps)
                            "
                          >
                            <el-option
                              v-for="dict in productTeamList"
                              :key="dict.value"
                              :label="dict.label"
                              :value="dict.value"
                            />
                          </el-select>
                        </template>
                      </el-table-column>
                      <el-table-column prop="pageId" label="页面版本ID" />
                      <el-table-column prop="versionRoute" label="路由地址" />
                      <el-table-column prop="routeAddress" label="版本路由" />
                    </el-table>
                  </div>
                </template>
              </TablePaginations>
            </div>
          </el-form-item>
          <!-- <el-form-item label="产品组合:" prop="pages" >
            暂无产品组合
          </el-form-item> -->
          <el-form-item label="投放方式/版位:" prop="deliveryId">
            <el-cascader
              ref="cascaderRef"
              popper-class="custom-cascader-popper"
              v-model="formData.deliveryId"
              :options="enumStore.methodAndPositionSelect"
              :props="nodeIdProps"
              placeholder="请选择级联选择"
              collapse-tags
              clearable
              style="width: 240px"
            ></el-cascader>
          </el-form-item>

          <el-form-item label="备注:" prop="remark">
            <el-input
              v-model="formData.remark"
              style="width: 240px"
              placeholder="请输入"
            />
          </el-form-item>

          <el-form-item label="使用状态:" prop="useStatus">
            <el-switch v-model="formData.useStatus" />
          </el-form-item>
        </el-form>

        <div style="text-align: center" v-if="currentType !== 'detail'">
          <el-button @click="submitAllForms(0)" type="primary">
            提交
          </el-button>
          <el-button @click="touteJunmp(0)">返回</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { useRoute } from "vue-router";
import useEnumStore from "@/store/modules/enums.js";
import {
  getProductTeamInfo,
  addOrUpdateProductTeam,
  getaddQueryPage,
} from "@/api/insure/productGroupPageCollect";
import {
  productPageCollection,
  detailProductPageCollection,
} from "@/api/insure/inner";
import { useRouter } from "vue-router";

// 常量定义
const PURPOSE_TYPE = {
  AUDIT: 1,
  DELIVERY: 2,
};

const UPGRADE_TYPE = {
  PRE: 1,
  POST: 2,
  COMBINATION: 3,
  NONE: 0,
};

// 基本设置
const route = useRoute();
const router = useRouter();
const enumStore = useEnumStore();
const { proxy } = getCurrentInstance();

// 引用定义
const formRef0 = ref(null);
const routerDate = ref({});
const list = ref([]);
const pageList = ref([]);
const productTeamList = ref([]);
const originalProductTeamList = ref([]);

// 表单数据
const formData = reactive({
  id: null,
  productTeamId: null,
  name: "",
  deliveryId: [[0]],
  remark: "",
  purpose: "",
  useStatus: true,
  pages: [
    
  ],
});
const nodeIdProps = reactive({
  multiple: true,
  label: "name",
  value: "id",
  // key:'value',
  children: "children",
});
// 类型列表
const typeList = ref([
  { key: 1, label: "审核", value: PURPOSE_TYPE.AUDIT },
  { key: 2, label: "投放", value: PURPOSE_TYPE.DELIVERY },
]);

const upgradeTypeList = ref([
  { key: 1, label: "前置升级", value: UPGRADE_TYPE.PRE },
  { key: 2, label: "后置升级", value: UPGRADE_TYPE.POST },
  { key: 3, label: "组合升级", value: UPGRADE_TYPE.COMBINATION },
  { key: 0, label: "无", value: UPGRADE_TYPE.NONE },
]);
const tableRowClassName = ({ row }) => {
  // 如果没有子分类，则添加特殊类名
  if (!row.children || row.children.length === 0) {
    return "no-children";
  }
  return "";
};
// 列配置
const columns = ref([
  { type: "expand" },
  { prop: "insuranceCompany", label: "保司" },
  { prop: "mainProductName", label: "主产品",  },
  { prop: "subProductName", label: "子产品",  },
  { prop: "pageIdVersion", label: "页面集版本", width: 230 },
  { prop: "pageId", label: "页面版本ID",  },
  { prop: "versionRoute", label: "路由地址", },
  { prop: "routeAddress", label: "版本路由", },
  { prop: "enableInsureForOthers", label: "为他人投保",  },
  { prop: "enableShowDetails", label: "展示详情",  },
  { prop: "enableShowCoverage", label: "展示保障责任",  },
  { prop: "upgradeType", label: "升级类型", width: 200 },
]);

// 状态管理
const insureType = ref("2");
const currentType = ref(route.query.currentType || "add");
const currentCopyType = ref(null);
// 页面集版本和升级类型校验函数
const validatePages = (rule, value, callback) => {
  // 检查主节点的页面集版本和升级类型
  for (let i = 0; i < pageList.value.length; i++) {
    const item = pageList.value[i];

    // 检查主节点的页面集版本是否已选择
    if (!item.pageIdVersion) {
      callback(new Error(`模块${i + 1}的页面集版本不能为空`));
      return;
    }

    // 检查主节点的升级类型是否已选择
    if (item.upgradeType === undefined || item.upgradeType === null) {
      callback(new Error(`模块${i + 1}的升级类型不能为空`));
      return;
    }

    // 检查子节点的页面集版本是否已选择
    if (item.children && Array.isArray(item.children)) {
      for (let j = 0; j < item.children.length; j++) {
        const child = item.children[j];
        if (!child.pageIdVersion) {
          callback(new Error(`模块${i + 1}的子项${j + 1}的页面集版本不能为空`));
          return;
        }
      }
    }
  }

  callback();
};
// 表单校验规则
const rulesStep0 = reactive({
  name: [{ required: true, message: "请输入", trigger: "blur" }],
  productTeamId: [{ required: true, message: "请选择", trigger: "change" }],
  purpose: [{ required: true, message: "请选择", trigger: "change" }],
  useStatus: [{ required: true, message: "请选择", trigger: "change" }],
  deliveryId: [{ required: true, message: "请选择", trigger: "change" }],
  pages: [
    {
      validator: validatePages,
      trigger: "change",
    },
  ],
});
// 按 moduleSort 分组 pageList
const getGroupedPageList = () => {
  const grouped = {};
  pageList.value.forEach((item) => {
    const moduleSort = item.moduleSort || 1;
    if (!grouped[moduleSort]) {
      grouped[moduleSort] = [];
    }
    grouped[moduleSort].push(item);
  });
  return grouped;
};
// 工具函数
const commFun = (dataList) => {
  return dataList.map((item) => ({
    key: item.id,
    label: "(" + item.id + ")-" + item.versionName,
    value: item.id,
    subProductId: item.subProductId,
    purposeName: item.purposeName,
  }));
};
// 升级类型
const changeUpgradeType = (selectedValue, row) => {
  // 更新 formData.pages 中对应的数据
  for (let i = 0; i < pageList.value.length; i++) {
    const item = pageList.value[i];

    // 检查是否是主节点
    if (item === row && formData.pages[i]) {
      formData.pages[i].upgradeType = selectedValue;
      return;
    }

    // 检查是否是子节点
    if (item.children && Array.isArray(item.children)) {
      const childIndex = item.children.findIndex((child) => child === row);
      if (
        childIndex !== -1 &&
        formData.pages[i] &&
        formData.pages[i].children[childIndex]
      ) {
        formData.pages[i].children[childIndex].upgradeType = selectedValue;
        return;
      }
    }
  }
};

// API 调用函数
const getProductTeamList = async () => {
  try {
    const res = await productPageCollection({
      pageNumber: 1,
      pageSize: 100000,
    });
    productTeamList.value = commFun(res.data.data);
    originalProductTeamList.value = commFun(res.data.data);
  } catch (error) {
    console.error("获取页面集列表失败:", error);
    proxy.$message.error("页面集列表加载失败");
  }
};
// 添加下拉枚举值重置方法
const resetProductTeamList = () => {
  if (originalProductTeamList.value.length > 0) {
    productTeamList.value = [...originalProductTeamList.value];
  }
};
// 根据产品
const onSelectVisibleChange = async (visible, row) => {
  if (visible) {
    console.log(
      "下拉框已展开，当前行数据：",
      visible,
      row,
      productTeamList.value,
      formData.purpose
    );
    // 每次打开前先重置列表
    resetProductTeamList();

    // 根据 subProductId 和 purpose 进行双重筛选
    const filteredItems = productTeamList.value.filter((item) => {
      // 首先必须匹配 subProductId
      if (item.subProductId !== row.subProductId) return false;
      // 根据 purpose 类型筛选
      return formData.purpose === PURPOSE_TYPE.AUDIT
        ? item.purposeName?.includes("审核")
        : formData.purpose === PURPOSE_TYPE.DELIVERY
        ? item.purposeName?.includes("投放")
        : false;
    });

    productTeamList.value = filteredItems;
  }
};
const changePageIdVersion = async (val) => {
  if (!val.pageIdVersion) return;
  try {
    const res = await detailProductPageCollection(val.pageIdVersion);
    const pageVersion = res.data;

    if (pageVersion) {
      // 更新当前选中项的数据
      val.pageId = pageVersion.id;
      val.versionRoute = pageVersion.routeAddress;
      val.routeAddress = pageVersion.versionRoute;

      // 更新 formData.pages 中对应的数据
      updateFormDataPages(val, pageVersion);

      // 触发响应式更新
      pageList.value = [...pageList.value];
      // item.moduleSort
    }
  } catch (error) {
    console.error("获取页面详情失败:", error);
    proxy.$message.error("页面信息加载失败");
  }
};

// 数据处理函数
const convertPageListToPages = () => {
  formData.pages = pageList.value.map((item, index) => {
    console.log(item.enableInsureForOthers);
    
    // 处理 children 数组，确保结构一致
    const processedChildren = (item.children || []).map(
      (child, childIndex) => ({
        id: child.id || 0,
        mainProductId: child.mainProductId || 0,
        subProductId: child.subProductId || 0,
        pageId: child.pageId || 0,
        enableInsureForOthers: child.enableInsureForOthers || false,
        enableShowDetails: child.enableShowDetails || false,
        enableShowCoverage: child.enableShowCoverage || false,
        upgradeType: child.upgradeType || 0,
        moduleSort: child.moduleSort,
        children: child.children || [],
      })
    );

    return {
      id: item.id || 0,
      mainProductId: item.mainProductId || 0,
      subProductId: item.subProductId || 0,
      pageId: item.pageId || 0,
      enableInsureForOthers: item.enableInsureForOthers || false,
      enableShowDetails: item.enableShowDetails || false,
      enableShowCoverage: item.enableShowCoverage || false,
      upgradeType: item.upgradeType || 0,
      moduleSort: item.moduleSort,
      children: processedChildren,
    };
  });
};

// 更新 formData.pages 的逻辑
const updateFormDataPages = (val, pageVersion) => {
  let found = false;

  for (let i = 0; i < pageList.value.length; i++) {
    const item = pageList.value[i];

    // 检查是否是主节点
    if (item === val && formData.pages[i]) {
      formData.pages[i].pageId = pageVersion.id;
      found = true;
      break;
    }

    // 检查是否是子节点
    if (item.children && Array.isArray(item.children)) {
      const childIndex = item.children.findIndex((child) => child === val);
      if (
        childIndex !== -1 &&
        formData.pages[i] &&
        formData.pages[i].children[childIndex]
      ) {
        formData.pages[i].children[childIndex].pageId = pageVersion.id;
        found = true;
        break;
      }
    }
  }

  if (!found) {
    console.log("未在 formData.pages 中找到对应的项");
  }
};

// 更新使用状态的逻辑
const updateFormDataPagesUsageStatus = (row, fieldName, value) => {
  for (let i = 0; i < pageList.value.length; i++) {
    const item = pageList.value[i];

    // 检查是否是主节点
    if (item === row && formData.pages[i]) {
      formData.pages[i][fieldName] = value;
      return;
    }

    // 检查是否是子节点
    if (item.children && Array.isArray(item.children)) {
      const childIndex = item.children.findIndex((child) => child === row);
      if (
        childIndex !== -1 &&
        formData.pages[i] &&
        formData.pages[i].children[childIndex]
      ) {
        formData.pages[i].children[childIndex][fieldName] = value;
        return;
      }
    }
  }

  console.log("未在 formData.pages 中找到对应的项来更新使用状态");
};

// 事件处理函数
const changeRelation = async (type, val) => {
  if (type == "purpose") {
    await getProductTeamList();
    formData.purpose = val;
    try {
      const queryVal = {
        productTeamId: formData.productTeamId,
        purpose: val,
      };
      const res = await getaddQueryPage(queryVal);
      pageList.value = res.data;
      convertPageListToPages();
    } catch (error) {
      console.error("获取产品组合失败:", error);
      proxy.$message.error("产品组合加载失败");
    }
    if (pageList.value.length == 0) {
      proxy.$ElMessage.error("无产品组合数据信息");
    }
  } else {
    // 改变产品组
    formData.purpose = undefined;
    pageList.value = [];
  }
};

const handleUsageStatus = (row, type) => {
  const fieldMap = {
    enableInsureForOthers: {
      field: "enableInsureForOthers",
      label: "为他人投保",
    },
    enableShowDetails: { field: "enableShowDetails", label: "展示详情" },
    enableShowCoverage: { field: "enableShowCoverage", label: "展示保障责任" },
  };

  const fieldConfig = fieldMap[type];
  if (!fieldConfig) return;

  const { field: fieldName, label: fieldNameLabel } = fieldConfig;
  // const text = row[fieldName] ? "启用" : "停用";

  // proxy.$modal
  //   .confirm(`确认要"${text}""${row.mainProductName}"的${fieldNameLabel}吗?`)
  //   .then(() => {
  updateFormDataPagesUsageStatus(row, fieldName, row[fieldName]);
  //   })
  //   .catch(() => {
  //     // 恢复原来的状态
  //     row[fieldName] = !row[fieldName];
  //   });
};

// 表单操作函数
const submitAllForms = async () => {
  try {
    if (!formRef0.value) return;
    await formRef0.value.validate(async (valid) => {
      if (valid) {
        if (currentType.value == "copy") {
          delete formData.id;
          await addOrUpdateProductTeam(formData);
        } else {
          await addOrUpdateProductTeam(formData);
        }
        // 更新产品组页面集枚举值
        enumStore.getProductPageTeamSelectList();
        // 这里可以添加实际的提交逻辑
        proxy.$ElMessage.success("提交成功");
        // 返回逻辑
        router.push({
          name: "productGroupPageCollect",
        });

        proxy.$tab.closeOpenPage();
      }
    });
  } catch (error) {
    console.error("提交失败:", error);
    proxy.$ElMessage.error("提交失败，请重试");
  }
};

const touteJunmp = (index) => {
  // 返回逻辑
  router.push({
    name: "productGroupPageCollect",
  });
  proxy.$tab.closeOpenPage();
};
let currentId = ref(null);
// 生命周期钩子
onMounted(async () => {
  //复制功能 id 非0
  currentId.value = route.query.id;
  if (currentType.value == "copy") {
    formData.name = `${formData.name}_副本`;
    // 需要实现该方法
    getDetail(currentId.value);
  } else if (currentType.value == "jump") {
    /** 产品组管理-新增页面集 跳转 */
    let productId = parseInt(route.query.groupId);
    formData.productTeamId = productId;
    console.log(route.query.groupId, productId, "tiao");
  }
});
// 复制功能显现出来
const getDetail = async (val) => {
  let res = await getProductTeamInfo(val);
  Object.assign(formData, res.data);
  formData.name = `${formData.name}_副本`;
  // 特殊处理 deliveryId，确保格式正确
  if (res.data.deliveryId) {
    formData.deliveryId = res.data.deliveryId;
  }
  getProductTeamList(); //页面集list枚举值
  try {
    const queryVal = {
      productTeamId: formData.productTeamId,
      purpose: formData.purpose,
    };
    const res = await getaddQueryPage(queryVal);

    // 数据回显处理：将已保存的配置合并到新获取的数据中
    if (res.data && Array.isArray(res.data)) {
      pageList.value = res.data.map((pageItem) => {
        // 在已保存的数据中查找匹配项（根据主产品ID和子产品ID）
        const savedPage = formData.pages?.find(
          (savedItem) =>
            savedItem.mainProductId === pageItem.mainProductId &&
            savedItem.subProductId === pageItem.subProductId
        );

        // 处理主页面项
        const processedPage = {
          ...pageItem,
          // 优先使用已保存的配置
          ...(savedPage || {}),
          // 确保必要字段有默认值
          pageIdVersion: savedPage?.pageId || pageItem.pageId || null,
          pageId: savedPage?.pageId || pageItem.pageId || 0,
          versionRoute: savedPage?.versionRoute || pageItem.versionRoute || "",
          routeAddress: savedPage?.routeAddress || pageItem.routeAddress || "",
          enableInsureForOthers:
            savedPage?.enableInsureForOthers ??
            pageItem.enableInsureForOthers ??
            false,
          enableShowDetails:
            savedPage?.enableShowDetails ?? pageItem.enableShowDetails ?? false,
          enableShowCoverage:
            savedPage?.enableShowCoverage ??
            pageItem.enableShowCoverage ??
            false,
          // upgradeType:
          //   savedPage?.upgradeType !== undefined
          //     ? savedPage.upgradeType
          //     : pageItem.upgradeType !== undefined
          //     ? pageItem.upgradeType
          //     : 0,
        };

        // 处理子页面项
        if (pageItem.children && Array.isArray(pageItem.children)) {
          processedPage.children = pageItem.children.map((childItem) => {
            // 在已保存的子项中查找匹配项
            const savedChild = savedPage?.children?.find(
              (savedChildItem) =>
                savedChildItem.mainProductId === childItem.mainProductId &&
                savedChildItem.subProductId === childItem.subProductId
            );

            return {
              ...childItem,
              ...(savedChild || {}),
              // 确保子项必要字段有默认值
              pageIdVersion: savedChild?.pageId || childItem.pageId || null,
              pageId: savedChild?.pageId || childItem.pageId || 0,
              versionRoute:
                savedChild?.versionRoute || childItem.versionRoute || "",
              routeAddress:
                savedChild?.routeAddress || childItem.routeAddress || "",
            };
          });
        } else {
          processedPage.children = [];
        }

        return processedPage;
      });
    } else {
      pageList.value = [];
    }

    // 同步更新 formData.pages
    convertPageListToPages();

    // 在数据处理完成后，为所有有 pageIdVersion 的项获取详细信息
    const updatePageDetails = async () => {
      const updatePromises = [];

      // 处理主页面项
      pageList.value.forEach((pageItem) => {
        if (pageItem.pageId) {
          const promise = detailProductPageCollection(pageItem.pageId)
            .then((res) => {
              const pageVersion = res.data;
              if (pageVersion) {
                pageItem.pageId = pageVersion.id;
                pageItem.versionRoute = pageVersion.routeAddress;
                pageItem.routeAddress = pageVersion.versionRoute;
              }
            })
            .catch((error) => {
              console.error(
                `获取页面详情失败 (ID: ${pageItem.pageId}):`,
                error
              );
            });
          updatePromises.push(promise);
        }

        // 处理子页面项
        if (pageItem.children && Array.isArray(pageItem.children)) {
          pageItem.children.forEach((childItem) => {
            if (childItem.pageIdVersion) {
              const promise = detailProductPageCollection(
                childItem.pageIdVersion
              )
                .then((res) => {
                  const pageVersion = res.data;
                  if (pageVersion) {
                    childItem.pageId = pageVersion.id;
                    childItem.versionRoute = pageVersion.routeAddress;
                    childItem.routeAddress = pageVersion.versionRoute;
                  }
                })
                .catch((error) => {
                  console.error(
                    `获取子页面详情失败 (ID: ${childItem.pageIdVersion}):`,
                    error
                  );
                });
              updatePromises.push(promise);
            }
          });
        }
      });

      // 并行执行所有详情获取请求
      if (updatePromises.length > 0) {
        await Promise.all(updatePromises);
        // 更新 formData.pages 以同步更改
        convertPageListToPages();
      }
    };

    // 执行页面详情更新
    await updatePageDetails();
  } catch (error) {
    console.error("获取产品组合失败:", error);
    proxy.$message.error("产品组合加载失败");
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
:deep(.no-children) .el-table__expand-column .el-table__expand-icon {
  display: none;
}
.required-field-container {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.required-star {
  color: #f56c6c;
  margin-left: 4px;
  font-family: SimSun, sans-serif;
}

:deep(
    .el-form-item.is-required:not(.is-no-asterisk) > .el-form-item__label:before
  ) {
  content: "*";
  color: #f56c6c;
  margin-right: 4px;
}
</style>
