<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryRef"
      :inline="true"
      label-width="90px"
    >
      <el-form-item label="创建时间" style="width: 330px">
        <el-date-picker
          v-model="dateRange"
          value-format="YYYY-MM-DD"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :clearable="false"
        ></el-date-picker>
      </el-form-item>
      <el-form-item label="主产品ID" prop="mainId">
        <el-input
          v-model="queryParams.mainId"
          placeholder="请输入"
          style="width: 240px"
        ></el-input>
      </el-form-item>
      <el-form-item label="主产品名称" prop="mainName">
        <el-input
          v-model="queryParams.mainName"
          placeholder="请输入"
          style="width: 240px"
        ></el-input>
      </el-form-item>
      <!-- <custom-select-form-item
        label="险种名称"
        prop="insuranceTypesId"
        placeholder="请选择"
        :options="enumStore.typeDict"
        v-model="queryParams.insuranceTypesId"
      /> -->
      <!--<el-form-item label="险种名称" prop="dataSources">
         <el-select
          v-model="queryParams.dataSources"
          placeholder="数据来源"
          clearable
          multiple
          reserve-keyword
          filterable
          collapse-tags
          style="width: 240px"
        >
          <el-option
            v-for="dict in selectList"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select> 
      </el-form-item>-->
      <custom-select-form-item
        label="产品类型"
        prop="productType"
        placeholder="请选择"
        :options="enumStore.productTypeDict"
        v-model="queryParams.productType"
      />
      <custom-select-form-item
        label="一级品类"
        prop="insuranceCategoryId"
        placeholder="请选择"
        multiple
        clearable
        filterable
        :options="enumStore.categoryDict"
        v-model="queryParams.insuranceCategoryId"
      />
      <custom-select-form-item
        label="保司简称"
        prop="insuranceCompaniesId"
        placeholder="请选择"
        multiple
        clearable
        filterable
        :options="enumStore.companyDict"
        v-model="queryParams.insuranceCompaniesId"
      />
      <custom-select-form-item
        label="使用状态"
        prop="usageStatus"
        placeholder="请选择"
        :options="enumStore.statusDict"
        v-model="queryParams.usageStatus"
      />
      <custom-select-form-item
        label="险种名称"
        multiple
        clearable
        filterable
        prop="insuranceTypesId"
        placeholder="请选择"
        :options="enumStore.typeinfoDict"
        v-model="queryParams.insuranceTypesId"
      />
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery"
          >查询</el-button
        >
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <div class="end">
        <el-button
          type="primary"
          icon="Plus"
          plain
          @click="setDataAdd({}, 'add')"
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
      <template #usageStatus="scope">
        <el-switch
          v-model="scope.slotProps.usageStatus"
          @change="handleUsageStatus(scope.slotProps)"
        ></el-switch>
      </template>
      <template #operator="scope">
        <el-button
          type="text"
          icon="Edit"
          :disabled="!scope.slotProps.usageStatus"
          @click="setDataAdd(scope.slotProps, 'edit')"
          >编辑</el-button
        >
        <el-button
          type="text"
          icon="Edit"
          :disabled="!scope.slotProps.usageStatus"
          @click="setDataAgreement(scope.slotProps, 'mainProManage-zhubaoxian')"
          >协议条款</el-button
        >
      </template>
    </TablePaginations>
    <CustomDialog
      v-if="isDialogVisible"
      v-model:visible="isDialogVisible"
      :title="title"
      width="800px"
      @confirm="handleDialogConfirm"
      @cancel="handleDialogCancel"
      :before-close="handleDialogBeforeClose"
      confirmText="提交"
    >
      <add-mainproduct
        ref="addSendForm"
        @formData="formDataFun"
        :info="messageInfo"
        :currentType="currentType"
      ></add-mainproduct>
    </CustomDialog>
  </div>
</template>

<script setup name="InsuranceManage">
import addMainproduct from "./component/addMainproduct.vue";
import CustomSelectFormItem from "@/components/CustomSelectFormItem";
import {
  getProductList,
  addProduct,
  updateProduct,
  updateEnable,
} from "@/api/insure/productManage";

import { useRouter } from "vue-router";
const router = useRouter();
const { proxy } = getCurrentInstance();
import { cleanParams } from "@/utils/cleanParams";
import useEnumStore from "@/store/modules/enums.js";
const enumStore = useEnumStore();
const loading = ref(true);
const tableData = ref([]); //数据列表
const dateRange = ref([]); //时间选择

// 列名
let columns = ref([
  { prop: "id", label: "主产品ID" },
  { prop: "name", label: "主产品名称" },
  { prop: "insuranceCompaniesName", label: "保司简称" },
  { prop: "insuranceTypesName", label: "险种名称" },
  { prop: "productTypeName", label: "产品类型" },
  { prop: "insuranceCategoryName", label: "一级品类" },
  { prop: "usageStatus", label: "使用状态" },
  { prop: "createdAt", label: "创建时间" },
  { prop: "operator", label: "操作", fixed: "right", align: "left", with: 340 },
]);
const isDialogVisible = ref(false); //新增
const title = ref(""); //标题
const subtitle = ref("主产品"); //副标题
const addSendForm = ref("addSendForm");
const messageInfo = ref([]); //弹框信息
const data = reactive({
  form: {
    id: undefined,
    typeName: undefined,
  },
  queryParams: {
    pageSize: 20,
    pageNumber: 1,
    startDate: undefined,
    endDate: undefined,
    mainId: undefined,
    mainName: undefined,
    insuranceCompaniesId: undefined,
    insuranceCategoryId: undefined,
    productType: undefined,
    usageStatus: undefined,
    insuranceTypesId: undefined,
  },
  total: 0,
});

const { queryParams, form, total } = toRefs(data);
onMounted(() => {
  getList();
});
const changeTableData = (pageNumber, pageSize) => {
  queryParams.value.pageNumber = pageNumber;
  queryParams.value.pageSize = pageSize;
  getList();
}; /** 查询险种列表 */
function getList() {
  loading.value = true;
  const params = cleanParams({
    ...queryParams.value,
    startDate: dateRange.value[0]
      ? proxy.$dayjs(dateRange.value[0]).format("YYYY-MM-DD")
      : undefined,
    endDate: dateRange.value[1]
      ? proxy.$dayjs(dateRange.value[1]) .format("YYYY/MM/DD 23:59:59")
      : undefined,
  });
  getProductList(params).then((res) => {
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
  dateRange.value = [
    // proxy.$dayjs(new Date()).add(-1, "day").format("YYYY-MM-DD "),
    // proxy.$dayjs(new Date()).format("YYYY-MM-DD  23:59:59"),
  ];
  proxy.resetForm("queryRef");
  handleQuery();
}
// 状态改变
function handleUsageStatus(row) {
  let text = row.usageStatus ? "启用" : "停用";
  proxy.$modal
    .confirm('确认要"' + text + '""' + row.name + '"使用状态吗?')
    .then(function () {
      return updateEnable({
        mainProductId: row.id,
        enabled: row.usageStatus,
      });
    })
    .then(() => {
      proxy.$modal.msgSuccess(text + "成功");
    })
    .catch(function () {
      row.usageStatus = !row.usageStatus;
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
  let methods = currentType.value == "edit" ? updateProduct : addProduct;
  let res = await methods(data);
  if (res.success) {
    proxy.$ElMessage({ message: "成功", type: "success" });
    isDialogVisible.value = false;
    getList();
    enumStore.getProductDicts(); //更新主产品
  }
};
/** 协议跳转*/
const setDataAgreement = (data, type) => {
  router.push({
    name: "mainAgreement",
    query: { relevanceId: data.id, termsType: 3, type },
  });
  // router.push("/insure/productManage/mainAgreement");
  // location.href ='/insure/mainAgreement'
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
