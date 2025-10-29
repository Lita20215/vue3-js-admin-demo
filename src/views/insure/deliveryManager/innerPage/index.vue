<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="formRef" :inline="true" label-width="88px">
      <el-form-item label="创建时间" style="width: 308px">
        <el-date-picker v-model="dateRange" value-format="YYYY-MM-DD" type="daterange" range-separator="-"
          start-placeholder="开始日期" end-placeholder="结束日期" :clearable="false"></el-date-picker>
      </el-form-item>
      <el-form-item label="页面名称" :label-width="118">
        <el-input v-model="queryParams.pageName" placeholder="请输入" class="input200"></el-input>
      </el-form-item>
      <el-form-item label="路由地址" :label-width="118">
        <el-input v-model="queryParams.routeAddress" placeholder="请输入" class="input200"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery">查询</el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <div class="end">
        <right-toolbar :search="false" @queryTable="handleQuery"></right-toolbar>
        <el-button type="primary" icon="Plus" plain @click.stop="createDialog({}, 'add')">新增{{ subtitle }}</el-button>
      </div>
    </el-row>
    <TablePaginations :default-expand-all="true" :tableData="tableData" :columns="columns" :total="total"
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" :currentPage="queryParams.pageNumber"
      :pageSize="queryParams.pageSize" @changeTableData="changeTableData">
      <template #expand="scope">
        <div v-if="scope.slotProps.versions?.length > 0">
          <el-table :data="scope.slotProps.versions" style="margin-left: 40px; width: 100%">
            <el-table-column prop="id" label="页面版本ID"></el-table-column>
            <el-table-column prop="versionName" label="页面版本名称"></el-table-column>
            <el-table-column prop="versionRoute" label="版本路由"></el-table-column>
            <el-table-column prop="extendParams" label="拓展参数"></el-table-column>
            <el-table-column prop="remark" label="备注"></el-table-column>
            <el-table-column prop="createdAt" label="创建时间"></el-table-column>
            <el-table-column label="操作">
              <template #default="{ row }">
                <el-button type="text" icon="Edit" @click.stop="handleUpdate(row, 'edit')">编辑</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
      <template #operator="scope">
        <el-button type="text" icon="Edit" @click.stop="createDialog(scope.slotProps, 'edit')">编辑</el-button>
        <el-button type="text" icon="Edit" @click.stop="handleUpdate(scope.slotProps, 'add')">新增版本</el-button>
      </template>
    </TablePaginations>
    <CustomDialog v-if="isDialogVisible" v-model:visible="isDialogVisible" :title="title" width="500px"
      @confirm="handleDialogConfirm" @cancel="handleDialogCancel" :before-close="handleDialogBeforeClose"
      confirmText="提交">
      <addPage ref="addSendForm" @formData="formDataFun" :messageInfo="messageInfo.value" :currentType="currentType"
        v-if="addPageForm"></addPage>
      <addversion ref="addSendForm" @formData="formDataFun2" :messageInfo="messageInfo.value"
        :currentType="currentVersionType" v-if="addversionForm"></addversion>
    </CustomDialog>
  </div>
</template>

<script setup name="InnerPage">
import {
  externalPageList,
  addUpdateExternalPage,
  addUpdateExternalVersion
} from "@/api/insure/inner.js";
import addPage from "./component/addPage.vue";
import addversion from "./component/addVersion.vue";
import CustomSelectFormItem from "@/components/CustomSelectFormItem";
import useEnumStore from "@/store/modules/enums.js";
const addSendForm = ref("addSendForm");
const enumStore = useEnumStore();
const { proxy } = getCurrentInstance();
const loading = ref(true);
const dateRange = ref([])
const tableData = ref([]);
let versionTitle = ref('新增')
// 列名
let columns = ref([
  { type: "expand" },
  { prop: "id", label: "页面ID" },
  { prop: "pageName", label: "页面名称" },
  { prop: "routeAddress", label: "路由地址" },
  { prop: "remark", label: "备注" },
  { prop: "createdAt", label: "创建时间" },
  { prop: "operator", label: "操作", fixed: "right", align: "left", with: 340 },
]);
const isDialogVisible = ref(false); //新增
const title = ref(""); //标题
const subtitle = ref("页面"); //副标题
const formRef = ref("formRef");
let addPageForm = ref(false)
let addversionForm = ref(false)
let messageInfo = ({})
const data = reactive({
  form: {
    id: undefined,
    pageName: undefined,
    categoryLevel: 1,
    routeAddress: undefined,
  },
  queryParams: {
    pageSize: 10,
    pageNumber: 1,
  },
  total: 0,
});
const { queryParams, form, total } = toRefs(data);
getList();

onMounted(() => {

});
const changeTableData = (pageNumber, pageSize) => {
  queryParams.value.pageNumber = pageNumber;
  queryParams.value.pageSize = pageSize;
  getList();
}; /** 查询险种列表 */
function getList() {
  loading.value = true;
  if (dateRange.value.length > 0) {
    queryParams.value.startDate = proxy
      .$dayjs(dateRange.value[0])
      .format("YYYY-MM-DD");
    queryParams.value.endDate = proxy
      .$dayjs(dateRange.value[1])
      .format("YYYY-MM-DD 23:59:59");
  }
  externalPageList(queryParams.value).then((res) => {
    tableData.value = res.data.data;
    total.value = res.data.pageInfo.total;
    loading.value = false;
  });
}
/** 搜索按钮操作 */
function handleQuery() {
  getList();
}
// 设置新增  && 编辑
let currentType = ref("add");
let currentVersionType = ref('add')
/** 新增按钮操作 */
const createDialog = (data, type) => {
  addversionForm.value = false
  if (type == "add") {
    currentType.value = "add";
    title.value = `新增页面`;
  } else {
    title.value = `编辑页面`;
    currentType.value = "edit";
  }
  messageInfo.value = data;
  isDialogVisible.value = true;
  addPageForm.value = true
}

/** 修改按钮操作 */
const handleUpdate = (data, type) => {
  addPageForm.value = false
  if (type == "add") {
    currentVersionType.value = "add";
    title.value = `新增版本`;
    messageInfo.value = {
      pageId: data.id
    }
  } else {
    title.value = `编辑版本`;
    currentVersionType.value = "edit";
    messageInfo.value = data;
  }
  isDialogVisible.value = true;
  addversionForm.value = true
}
const formDataFun = async (data) => {
  let res = await addUpdateExternalPage(data)
  console.log(res)
  if (res.success) {
    proxy.$ElMessage({ message: "成功", type: "success" });
    isDialogVisible.value = false;
    addPageForm.value = false
    getList();
  }
}
const formDataFun2 = async (data) => {
  let res = await addUpdateExternalVersion(data)
  console.log(res)
  if (res.success) {
    proxy.$ElMessage({ message: "成功", type: "success" });
    isDialogVisible.value = false;
    addversionForm.value = false
    getList();
  }
}
/** 重置按钮操作 */
const resetQuery = () =>{
  queryParams.value = {
    pageNumber: 1,
    pageSize: 10,
    pageName: undefined,
    categoryLevel: 1,
    routeAddress: undefined,
    startDate: undefined,
    endDate: undefined
  },
  dateRange.value = []
  handleQuery();
}
/**
 * 弹框内容
 * **/
const handleDialogConfirm = () => {
  addSendForm.value.onSubmit();
  // isDialogVisible.value = false; // 通常确认后会关闭对话框
};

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
