<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true">
      <el-form-item label="险种名称">
        <el-input
          v-model="queryParams.typeName"
          placeholder="请输入"
          clearable
          style="width: 240px"
        ></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery"
          >查询</el-button
        >
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <div class="end">
        <el-button type="primary" icon="Plus" plain @click="createDialog"
          >新增险种</el-button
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
      <template #operator="scope">
        <el-button
          type="text"
          icon="Edit"
          @click="handleUpdate(scope.slotProps)"
          >编辑</el-button
        >
      </template>
    </TablePaginations>
    <CustomDialog
      v-if="isDialogVisible"
      v-model:visible="isDialogVisible"
      :title="title"
      width="500px"
      @confirm="submitForm"
      @cancel="handleDialogCancel"
      :before-close="handleDialogBeforeClose"
      confirmText="提交"
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="80px"
        class="myForm"
      >
        <el-form-item label="险种名称" prop="typeName">
          <el-input
            v-model="form.typeName"
            placeholder="请输入名称"
            clearable
            style="width: 240px"
            maxlength="10"
          ></el-input>
        </el-form-item>
      </el-form>
    </CustomDialog>
  </div>
</template>

<script setup name="InsuranceManage">
import { getTypeList, addType, updateType } from "@/api/insure/productManage";
const { proxy } = getCurrentInstance();
import useEnumStore from "@/store/modules/enums.js";
const enumStore = useEnumStore();
const loading = ref(true);
const tableData = ref([]);
// 列名
let columns = ref([
  { prop: "id", label: "险种ID" },
  { prop: "typeName", label: "险种名称" },
  { prop: "createdAt", label: "创建时间" },
  { prop: "updatedAt", label: "更新时间" },
  { prop: "operator", label: "操作", fixed: "right", align: "left", with: 340 },
]);
const isDialogVisible = ref(false); //新增
const title = ref(""); //标题
const subtitle = ref("险种"); //副标题
const formRef = ref("formRef");
const rules = ref({
  typeName: [
    { required: true, message: "不能为空", trigger: "blur" },
  ],
});
const data = reactive({
  form: {
    id: undefined,
    typeName: undefined,
  },
  queryParams: {
    name: undefined,
    pageSize: 20,
    pageNumber: 1,
    typeName: undefined,
  },
  total: 0,
});

const { queryParams, form, total } = toRefs(data);

const changeTableData = (pageNumber, pageSize) => {
  queryParams.value.pageNumber = pageNumber;
  queryParams.value.pageSize = pageSize;
  getList();
}; /** 查询险种列表 */
function getList() {
  loading.value = true;
  getTypeList(queryParams.value).then((res) => {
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
  queryParams.value = {
    typeName: undefined,
  };
  proxy.resetForm("queryRef");
  handleQuery();
}

/** 新增按钮操作 */
function createDialog() {
  form.value.typeName = undefined;
  form.value.id = undefined;
  isDialogVisible.value = true;
  title.value = `新增${subtitle.value}`;
}

/** 修改按钮操作 */
async function handleUpdate(row) {
  form.value.typeName = row.typeName;
  form.value.id = row.id;
  isDialogVisible.value = true;
  title.value = `编辑${subtitle.value}`;
}

/** 提交按钮 */
function submitForm() {
  const formValue = formRef.value;
  formValue.validate((valid) => {
    if (valid) {
      if (form.value.id != undefined) {
        updateType(form.value).then((response) => {
          proxy.$modal.msgSuccess("编辑成功");
          isDialogVisible.value = false;
          getList();
          enumStore.getTypeinfoDicts(); //更新险种(投保类型)
        });
      } else {
        addType(form.value).then((response) => {
          proxy.$modal.msgSuccess("新增成功");
          isDialogVisible.value = false;
          getList();
          enumStore.getTypeinfoDicts(); //更新险种(投保类型)
        });
      }
    } else {
      console.log("error submit!");
      return false;
    }
  });
}

getList();

/**
 * 弹框内容
 * **/
// 取消弹框
const handleDialogCancel = () => {
  isDialogVisible.value = false;
};
const handleDialogBeforeClose = (done) => {
  handleDialogCancel();
  done();
};
</script>
