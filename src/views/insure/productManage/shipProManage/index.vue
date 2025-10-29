<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" label-width="90px">
      <el-form-item label="创建时间" style="width: 330px">
        <el-date-picker v-model="dateRange" value-format="YYYY-MM-DD" type="daterange" range-separator="-"
          start-placeholder="开始日期" end-placeholder="结束日期" @clear="handleClear" :clearable="true"></el-date-picker>
      </el-form-item>
      <custom-select-form-item label="所属主产品" multiple clearable filterable prop="mainProductId" placeholder="请选择"
        :options="enumStore.productDict" v-model="queryParams.mainProductId" />

      <custom-select-form-item label="子产品" prop="subProductId" multiple clearable filterable placeholder="请选择"
        :options="enumStore.subproductDict" v-model="queryParams.subProductId" />
      <custom-select-form-item label="保司简称" prop="companyId" multiple clearable filterable placeholder="请选择"
        :options="enumStore.companyDict" v-model="queryParams.companyId" />
      <custom-select-form-item label="经代简称" prop="agentId" placeholder="请选择" multiple clearable filterable
        :options="enumStore.agentDict" v-model="queryParams.agentId" />
      <custom-select-form-item label="关联主产品" prop="relationMainProductId" placeholder="请选择" multiple clearable
        filterable :options="enumStore.productDict" v-model="queryParams.relationMainProductId" />
      <custom-select-form-item label="关联子产品" prop="relationSubProductId" multiple clearable filterable placeholder="请选择"
        :options="enumStore.subproductDict" v-model="queryParams.relationSubProductId" />
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery">查询</el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <div class="end">
        <el-button type="primary" icon="Plus" plain @click="setDataAdd({}, 'add')">新增{{ subtitle }}</el-button>
      </div>
    </el-row>
    <el-tabs v-model="queryParams.relation" @tab-click="handleTabsClick">
      <el-tab-pane label="升级" :name="1"></el-tab-pane>
      <el-tab-pane label="续保" :name="2"></el-tab-pane>
      <el-tab-pane label="搭售" :name="3"></el-tab-pane>

      <TablePaginations :tableData="tableData" :columns="columns" :total="total"
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" :currentPage="queryParams.pageNumber"
        :pageSize="queryParams.pageSize" @changeTableData="changeTableData">
        <template #operator="scope">
          <el-button type="text" icon="Edit" @click="setDataAdd(scope.slotProps, 'edit')">编辑</el-button>
        </template>
        <template #relationSubProductList="scope">
          <div v-if="scope.slotProps.relationSubProductList && scope.slotProps.relationSubProductList.length > 0">
            <div v-for="(item, index) in scope.slotProps.relationSubProductList" :key="index">
              <div>{{ item.relationSubProductName }}</div>
              <div>ID:{{ item.relationSubProductId }}</div>
            </div>
          </div>
        </template>
        <template #relationMainProductList="scope">
          <div v-if="scope.slotProps.relationMainProductList && scope.slotProps.relationMainProductList.length > 0">
            <div v-for="(item, index) in scope.slotProps.relationMainProductList" :key="index">
              <div>{{ item.relationMainProductName }}</div>
              <div>ID:{{ item.relationMainProductId }}</div>
            </div>
          </div>

        </template>
        <template #originalSubProductName="scope">
          <div>{{ scope.slotProps.originalSubProductName }}</div>
          <div>ID:{{ scope.slotProps.originalSubProductId }}</div>
        </template>
        <template #originalMainProductName="scope">
          <div>{{ scope.slotProps.originalSubProductName }}</div>
          <div>ID:{{ scope.slotProps.originalMainProductId }}</div>
        </template>

      </TablePaginations>
    </el-tabs>
    <CustomDialog v-if="isDialogVisible" v-model:visible="isDialogVisible" :title="title" width="900px"
      @confirm="handleDialogConfirm" @cancel="handleDialogCancel" :before-close="handleDialogBeforeClose"
      confirmText="提交">
      <addship ref="addSendForm" @formData="formDataFun" :id="messageInfoId" :currentType="currentType"></addship>
    </CustomDialog>
  </div>
</template>

<script setup name="shipProManage">
import addship from "./component/addship.vue";
import CustomSelectFormItem from "@/components/CustomSelectFormItem";
import {
  getRelationList,
  adRelation,
  updateRelation,
} from "@/api/insure/productManage";
const { proxy } = getCurrentInstance();
import { cleanParams } from "@/utils/cleanParams";
import useEnumStore from "@/store/modules/enums.js";
const enumStore = useEnumStore();
const loading = ref(true);
const tableData = ref([]); //数据列表
const dateRange = ref([]); //时间选择
const isDialogVisible = ref(false); //新增
const title = ref(""); //标题
const subtitle = ref("产品关系"); //副标题
const addSendForm = ref("addSendForm");
let messageInfoId = ref(null)
const messageInfo = ref([]); //弹框信息
const data = reactive({
  form: {
    id: undefined,
    typeName: undefined,
  },
  queryParams: {
    pageSize: 10,
    pageNumber: 1,
    startDate: undefined,
    endDate: undefined,
    mainProductId: undefined,
    subProductId: undefined,
    companyId: undefined,
    agentId: undefined,
    relationMainProductId: undefined,
    relationSubProductId: undefined,
    relation: 1,
  },
  total: 0,
  // activeName: "upgrade",
});

const { queryParams, total, activeName } = toRefs(data);
const allColumns = {
  1: [
    { prop: "id", label: "产品关系ID" },
    { prop: "originalCompany", label: "保司简称" },
    { prop: "originalAgent", label: "经代简称" },
    { prop: "originalSubProductName", label: "子产品" },
    { prop: "originalMainProductName", label: "主产品" },
    { prop: "relationAgentName", label: "关联经代" },
    { prop: "relationSubProductList", label: "关联子产品" },
    { prop: "relationMainProductList", label: "关联主产品" },
    { prop: "createdAt", label: "创建时间" },
    { prop: "operator", label: "操作", fixed: "right", align: "left", with: 340 },
  ],
  2: [
    { prop: "id", label: "产品关系ID" },
    { prop: "originalCompany", label: "保司简称" },
    { prop: "originalAgent", label: "经代简称" },
    { prop: "originalSubProductName", label: "子产品" },
    { prop: "originalMainProductName", label: "主产品" },
    { prop: "relationAgentName", label: "关联经代" },
    { prop: "relationSubProductList", label: "关联子产品" },
    { prop: "relationMainProductList", label: "关联主产品" },
    { prop: "renewablePeriod", label: "可续保时间" }, // 只在续保显示
    { prop: "createdAt", label: "创建时间" },
    { prop: "operator", label: "操作", fixed: "right", align: "left", with: 340 },
  ],
  3: [
    { prop: "id", label: "产品关系ID" },
    { prop: "originalCompany", label: "保司简称" },
    { prop: "originalAgent", label: "经代简称" },
    { prop: "originalSubProductName", label: "子产品" },
    { prop: "originalMainProductName", label: "主产品" },
    { prop: "relationAgentName", label: "关联经代" },
    { prop: "relationSubProductList", label: "关联子产品" },
    { prop: "relationMainProductList", label: "关联主产品" },
    { prop: "createdAt", label: "创建时间" },
    { prop: "operator", label: "操作", fixed: "right", align: "left", with: 340 },
  ],
};
const columns = ref([...allColumns[queryParams.value.relation]]);
const handleClear = () => {
  dateRange.value = []
}
onMounted(() => {
  getList();
});
const changeTableData = (pageNumber, pageSize) => {
  queryParams.value.pageNumber = pageNumber;
  queryParams.value.pageSize = pageSize;
  getList();
};
function handleTabsClick(tab) {
  const currentTab = tab.paneName;
  queryParams.value.relation = currentTab;
  columns.value = [...allColumns[currentTab]]; // 动态更新列
  getList();
}
/** 查询险种列表 */
function getList() {
  loading.value = true;
  const params = cleanParams({
    ...queryParams.value,
    startDate: dateRange.value?.[0]
      ? proxy.$dayjs(dateRange.value?.[0]).format("YYYY-MM-DD")
      : undefined,
    endDate: dateRange.value?.[1]
      ? proxy.$dayjs(dateRange.value?.[1]).format("YYYY-MM-DD 23:59:59")
      : undefined,
  });
  getRelationList(params).then((res) => {
    tableData.value = res.data.data;
    total.value = res.data.pageInfo.total;
    loading.value = false;
  });
}

/** 搜索按钮操作 */
function handleQuery() {
  getList();
}

/** 重置按钮操作 */
function resetQuery() {
  dateRange.value = [];
  proxy.resetForm("queryRef");
  handleQuery();
}
// 设置新增  && 编辑
let currentType = ref("add");
const setDataAdd = (data, type) => {
  if (type == "add") {
    currentType.value = "add";
    title.value = `新增${subtitle.value}`;
  } else {
    title.value = `编辑${subtitle.value}`;
    currentType.value = "edit";
  }
  messageInfoId.value = data.id;
  isDialogVisible.value = true;
};
/** 提交按钮 */
const formDataFun = async (data) => {
  let methods = currentType.value == "edit" ? updateRelation : adRelation;
  let res = await methods(data);
  if (res.success) {
    proxy.$ElMessage({ message: "成功", type: "success" });
    isDialogVisible.value = false;
    getList();
  }
};
/**
 * 弹框内容
 * **/
const handleDialogConfirm = () => {
  addSendForm.value.onSubmit();
  // isDialogVisible.value = false; // 通常确认后会关闭对话框
};
// 取消弹框
const handleDialogCancel = () => {
  addSendForm.value.resetForm();
  isDialogVisible.value = false;
};
const handleDialogBeforeClose = (done) => {
  handleDialogCancel();
  done();
};
</script>
