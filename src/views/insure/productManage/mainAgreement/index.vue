<template>
  <div class="app-container">
    <el-row :gutter="10" class="mb8">
      <div class="end">
        <right-toolbar
          :search="false"
          @queryTable="handleQuery"
        ></right-toolbar>
        <el-button type="primary" icon="Plus" plain @click="setDataAdd({}, 'add')"
          >新增{{ subtitle }}</el-button
        >
      </div>
    </el-row>
    <TablePaginations
      :tableData="tableData"
      :columns="columns"
      :total="total"
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
      :currentPage="queryParams.pageNumber"
      :pageSize="queryParams.pageSize"
      @changeTableData="changeTableData"
    >
      <template #displayStatus="scope">
        <el-switch
          v-model="scope.slotProps.displayStatus"
          @change="handleDisplayStatus(scope.slotProps)"
        ></el-switch>
      </template>
      <template #operator="scope">
        <el-button
          :disabled="!scope.slotProps.displayStatus"
          type="text"
          icon="Edit"
          @click="setDataAdd(scope.slotProps, 'edit')"
          >编辑</el-button
        >
      </template>
    </TablePaginations>
    <CustomDialog
      v-if="isDialogVisible"
      v-model:visible="isDialogVisible"
      :title="title"
      width="900px"
      @confirm="handleDialogConfirm"
      @cancel="handleDialogCancel"
      :before-close="handleDialogBeforeClose"
      confirmText="提交"
    >
      <add-agreement
        ref="addSendForm"
        @formData="formDataFun"
        :info="messageInfo"
        :routerDate="routerDate"
        :currentType="currentType"
      ></add-agreement>
    </CustomDialog>
  </div>
</template>

<script setup name="categoryManage">
import addAgreement from "./component/addAgreement.vue";

import {
  getAgreementTerms,
  addAgreementTerms,
  updateAgreementTerms,
  getAgreementEnable
} from "@/api/insure/taskManager";
const { proxy } = getCurrentInstance();
import { useRoute } from "vue-router";
const route = useRoute();
const loading = ref(true);
const tableData = ref([]);
const routerDate = ref(route.query);
// 列名
let columns = ref([
  { prop: "id", label: "协议ID" },
  { prop: "termName", label: "协议名称" },
  { prop: "termsTypeName", label: "协议类型" },
  { prop: "createdAt", label: "创建时间" },
  { prop: "updatedAt", label: "更新时间" },
  { prop: "displayStatus", label: "使用状态" },
  { prop: "operator", label: "操作", fixed: "right", align: "left", with: 340 },
]);
const isDialogVisible = ref(false); //新增
const title = ref(""); //标题
const subtitle = ref("协议"); //副标题
const addSendForm = ref("addSendForm");
const messageInfo = ref([]); //弹框信息
const data = reactive({
  queryParams: {
    pageSize: 20,
    pageNumber: 1,
    termsType: route.query.termsType,
    relevanceId: route.query.relevanceId,
  },
  total: 0,
});

const { queryParams, form, total } = toRefs(data);
getList();

const changeTableData = (pageNumber, pageSize) => {
  queryParams.value.pageNumber = pageNumber;
  queryParams.value.pageSize = pageSize;
  getList();
}; /** 查询险种列表 */
function getList() {
  loading.value = true;
  getAgreementTerms(queryParams.value).then((res) => {
    tableData.value = res.data.data;
    total.value = res.data.pageInfo.total;
    loading.value = false;
  });
}

/** 搜索按钮操作 */
function handleQuery() {
  getList();
}
// 状态改变
function handleDisplayStatus(row) {
  let text = row.displayStatus ? "启用" : "停用";
  proxy.$modal
    .confirm('确认要"' + text + '""' + row.termName + '"使用状态吗?')
    .then(function () {
      return getAgreementEnable({
        id: row.id,
        enable: row.displayStatus,
      });
    })
    .then(() => {
      proxy.$modal.msgSuccess(text + "成功");
    })
    .catch(function () {
      row.displayStatus = !row.displayStatus;
    });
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
  messageInfo.value = JSON.parse(JSON.stringify(data));
  isDialogVisible.value = true;
};
/** 提交按钮 */
const formDataFun = async (data) => {
  let methods =
    currentType.value == "edit" ? updateAgreementTerms : addAgreementTerms;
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
