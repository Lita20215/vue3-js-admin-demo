<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true">
      <el-form-item label="创建时间" style="width: 308px">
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
      <el-form-item label="域名" prop="domain">
        <el-input
          v-model="queryParams.domain"
          maxlength="20"
          style="width: 240px"
          placeholder="请输入"
          clearable
        />
      </el-form-item>
      <custom-select-form-item
        label="域名类型"
        prop="domainType"
        multiple
        placeholder="请选择"
        :options="enumStore.domainTypeDict"
        v-model="queryParams.domainType"
      />
      <el-form-item label="使用状态">
        <el-select
          v-model="queryParams.useStatus"
          placeholder="请选择"
          clearable
          style="width: 240px"
        >
          <el-option
            v-for="dict in enumStore.statusDict"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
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
      <template #useStatus="scope">
        <el-switch
          v-model="scope.slotProps.useStatus"
          @change="handleBnFile(scope.slotProps)"
        ></el-switch>
      </template>
      <template #operator="scope">
        <el-button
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
      width="800px"
      @confirm="handleDialogConfirm"
      @cancel="handleDialogCancel"
      :before-close="handleDialogBeforeClose"
      confirmText="提交"
    >
      <add-company
        ref="addSendForm"
        @formData="formDataFun"
        :info="messageInfo"
        :currentType="currentType"
      ></add-company>
    </CustomDialog>
  </div>
</template>

<script setup name="domainManage">
import addCompany from "./component/addCompany.vue";
import CustomSelectFormItem from "@/components/CustomSelectFormItem";
import {
  updateDomain,
  getDomainGet,
  updateDomainStatus,
} from "@/api/general/operate";
const router = useRouter();
const { proxy } = getCurrentInstance();
import useEnumStore from "@/store/modules/enums.js";
const enumStore = useEnumStore();
const loading = ref(true);
const tableData = ref([]);
const dateRange = ref([]);

const isDialogVisible = ref(false); //新增
const title = ref(""); //标题
const subtitle = ref("域名"); //副标题
const addSendForm = ref("addSendForm");
const messageInfo = ref([]); //弹框信息
// 列名
let columns = ref([
  { prop: "id", label: "域名ID" },
  { prop: "domain", label: "域名" },
  { prop: "recordNumber", label: "备案号" },
  { prop: "domainType", label: "域名类型" },
  { prop: "useStatus", label: "使用状态" },
  { prop: "createdAt", label: "创建时间" },
  { prop: "operator", label: "操作", fixed: "right", align: "left", with: 340 },
]);
const data = reactive({
  queryParams: {
    id: undefined, // 投放版本id
    domain: undefined,
    domainType: undefined, // 域名类型
    useStatus: undefined, // 使用状态
    startDate: undefined,
    endDate: undefined,
    pageSize: 20,
    pageNumber: 1,
  },
  total: 0,
});

const { queryParams, form, total } = toRefs(data);
const changeTableData = (pageNumber, pageSize) => {
  queryParams.value.pageNumber = pageNumber;
  queryParams.value.pageSize = pageSize;
  getList();
}; /** 查询菜单列表 */
function getList() {
  loading.value = true;
  if (dateRange.value && dateRange.value.length > 0) {
    queryParams.value.startDate = proxy
      .$dayjs(dateRange.value[0])
      .format("YYYY/MM/DD");
    queryParams.value.endDate = proxy
      .$dayjs(dateRange.value[1])
      .format("YYYY/MM/DD 23:59:59");
  }
  if (!queryParams.value.id) {
    queryParams.value.id = undefined;
  }
  if (
    queryParams.value.domainType &&
    queryParams.value.domainType.length == 0
  ) {
    queryParams.value.domainType = undefined;
  }
  getDomainGet(queryParams.value).then((res) => {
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
    id: undefined, // 投放版本id
    domain: undefined,
    domainType: undefined, // 域名类型
    useStatus: undefined, // 使用状态
    startDate: undefined,
    endDate: undefined,
    pageSize: 20,
    pageNumber: 1,
  };
  dateRange.value = [];
  proxy.resetForm("queryRef");
  handleQuery();
}

getList();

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
    let res = await updateDomain(data);
    if (res.success) {
        proxy.$ElMessage({ message: "成功", type: "success" });
        enumStore.getDomainSelectList(); //域名下拉
        isDialogVisible.value = false;
        getList();
    }
};

// 重启开关
const handleBnFile = async (row) => {
  console.log(row, "rowww");
  let text = row.useStatus ? "启用" : "停用";
  proxy.$modal
    .confirm('确认要"' + text + '"该域名吗?')
    .then(function () {
      return updateDomainStatus({
        id: row.id,
        enable: row.useStatus,
      }).then(() => {
        getList();
      });
    })
    .then(() => {
      proxy.$modal.msgSuccess(text + "成功");
    })
    .catch(function () {
      row.useStatus = !row.useStatus;
    });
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
