<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="formRef" :inline="true" label-width="88px">
      <el-form-item label="创建时间" style="width: 308px">
        <el-date-picker v-model="dateRange" value-format="YYYY-MM-DD" type="daterange" range-separator="-"
          start-placeholder="开始日期" end-placeholder="结束日期" :clearable="false"></el-date-picker>
      </el-form-item>
      <el-form-item label="链接ID" :label-width="118">
        <el-input v-model="queryParams.id" placeholder="请输入" class="input200" type="number"></el-input>
      </el-form-item>
      <el-form-item label="链接名称" :label-width="118">
        <el-input v-model="queryParams.linkName" placeholder="请输入" class="input200"></el-input>
      </el-form-item>
      <el-form-item label="链接" :label-width="118">
        <el-input v-model="queryParams.linkUrl" placeholder="请输入" class="input200"></el-input>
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
    <TablePaginations :tableData="tableData" :columns="columns" :total="total" :currentPage="queryParams.pageNumber"
      :pageSize="queryParams.pageSize" @changeTableData="changeTableData">
      <template #operator="scope">
        <el-button type="text" icon="Edit" @click.stop="createDialog(scope.slotProps, 'edit')">编辑</el-button>
      </template>
    </TablePaginations>
    <CustomDialog v-if="isDialogVisible" v-model:visible="isDialogVisible" :title="title" width="500px"
      @confirm="handleDialogConfirm" @cancel="handleDialogCancel" :before-close="handleDialogBeforeClose"
      confirmText="提交">
      <addLink ref="addSendForm" @formData="formDataFun" :messageInfo="messageInfo.value" :currentType="currentType"
        v-if="addPageForm"></addLink>
    </CustomDialog>
  </div>
</template>

<script setup name="InnerPage">
import {
  externalLinkList,
  addUpdateExternalLink
} from "@/api/insure/inner.js";
import addLink from "./component/addLink.vue";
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
  { prop: "id", label: "ID" },
  { prop: "linkName", label: "链接名称" },
  { prop: "linkUrl", label: "链接" },
  { prop: "remark", label: "备注" },
  { prop: "createdAt", label: "创建时间" },
  { prop: "operator", label: "操作", fixed: "right", align: "left", with: 340 },
]);
const isDialogVisible = ref(false); //新增
const title = ref(""); //标题
const subtitle = ref("链接"); //副标题
const formRef = ref("formRef");
let addPageForm = ref(false)
let addversionForm = ref(false)
let messageInfo = ({})
const data = reactive({
  form: {
    id: undefined,
    // linkId: undefined,
    linkName: undefined,
    linkUrl: undefined,
  },
  queryParams: {
    pageSize: 10,
    pageNumber: 1,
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
  if (!queryParams.value.id)  queryParams.value.id = undefined
  if (dateRange.value.length > 0) {
    queryParams.value.startDate = proxy
      .$dayjs(dateRange.value[0])
      .format("YYYY-MM-DD");
    queryParams.value.endDate = proxy
      .$dayjs(dateRange.value[1])
      .format("YYYY-MM-DD 23:59:59");
  }
  externalLinkList(queryParams.value).then((res) => {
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
    title.value = `新增链接`;
  } else {
    title.value = `编辑链接`;
    currentType.value = "edit";
  }
  messageInfo.value = data;
  isDialogVisible.value = true;
  addPageForm.value = true
}

const formDataFun = async (data) => {
  let res = await addUpdateExternalLink(data)
  if (res.success) {
    proxy.$ElMessage({ message: "成功", type: "success" });
    isDialogVisible.value = false;
    addPageForm.value = false
    getList();
  }
}
/** 重置按钮操作 */
const resetQuery = () => {
  queryParams.value = {
    pageNumber: 1,
    pageSize: 10,
    pageName: undefined,
    // categoryLevel: 1,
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
