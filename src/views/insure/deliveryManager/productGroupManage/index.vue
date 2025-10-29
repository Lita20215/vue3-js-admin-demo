<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryRef"
      :inline="true"
      label-width="88px"
    >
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
      <el-form-item label="产品组ID" :label-width="118">
        <el-input
          v-model="queryParams.id"
          placeholder="请输入"
          type="number"
          class="input200"
        ></el-input>
      </el-form-item>
      <el-form-item label="产品组名称" :label-width="118">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入"
          class="input200"
        ></el-input>
      </el-form-item>
      <el-form-item label="经贷简称">
        <el-select v-model="queryParams.agentId" placeholder="请选择" clearable class="input200" multiple>
          <el-option v-for="dict in enumStore.agentDict" :key="dict.value" :label="dict.label" :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="使用状态">
        <el-select
          v-model="queryParams.useStatus"
          placeholder="请选择"
          clearable
          class="input200"
        >
          <el-option
            v-for="dict in enabledList"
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
        <el-col :span="1.5">
          <el-button
            type="primary"
            icon="Plus"
            plain
            @click="setDataAdd({}, 'add')"
            >新增产品组</el-button
          >
        </el-col>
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
          type="primary"
          link
          icon="Edit"
          @click="setDataEdit(scope.slotProps)"
          >编辑</el-button
        >
        <el-button
          type="primary"
          link
          icon="DocumentCopy"
          @click="setDataCopy(scope.slotProps, 'copy')"
          >复制</el-button
        >
        <el-button
          type="primary"
          link
          icon="DocumentCopy"
          @click="viewsGroupPages(3, scope.slotProps)"
          v-if="scope.slotProps.useStatus"
          >新增页面集</el-button
        >
      </template>
      <template #name1="scope">
        <span @click="viewsGroupPages(1, scope.slotProps)" class="viewsColor"
          >查看</span
        >
      </template>
      <template #name2="scope">
        <span
          @click="viewsGroupPages(2, scope.slotProps)"
          class="viewsColor"
          v-if="scope.slotProps.useStatus"
          >查看</span
        >
      </template>
      <template #useStatus="scope">
        <el-switch
          v-model="scope.slotProps.useStatus"
          @change="handleBnFile(scope.slotProps)"
        ></el-switch>
      </template>
    </TablePaginations>
    <CustomDialog
      v-if="isDialogVisible"
      v-model:visible="isDialogVisible"
      :title="customTitle"
      width="1600px"
      :isConfirmBtn="false"
      :before-close="handleDialogBeforeClose"
      @cancel="handleDialogCancel"
    >
      <productGroupDetaill
        ref="productGroupDetaillForm"
        :infoId="infoId"
      ></productGroupDetaill>
    </CustomDialog>
  </div>
</template>
<!--短险-->
<script setup name="productGroupManage">
import { productTeamList, productUpdateStatus } from "@/api/insure/inner.js";
import { ref, onMounted, nextTick } from "vue";
import productGroupDetaill from "./component/productGroupDetaill";
import { useRouter } from "vue-router";
import useEnumStore from "@/store/modules/enums.js";
const enumStore = useEnumStore();
const router = useRouter();
const { proxy } = getCurrentInstance();
const tableData = ref([]); //列表数据
const dateRange = ref([]);
const isDialogVisible = ref(false); //详情
const customTitle = ref("组合详情"); //标题
const infoId = ref(null); //详情数据
let total = ref(0);
const props = defineProps({});
const data = reactive({
  queryParams: {
    pageNumber: 1,
    pageSize: 10,
    id: undefined,
    name: undefined,
    agentId: undefined,
    useStatus: undefined,
  },
});
const enabledList = ref([
  {
    label: "开启",
    value: true,
  },
  {
    label: "关闭",
    value: false,
  },
]);
const { queryParams } = toRefs(data);
// 列名
let columns = ref([
  {
    prop: "id",
    label: "产品组ID",
    fixed: "left",
    align: "center",
  },
  { prop: "name", label: "产品组名称" },
  { prop: "name1", label: "组合详情", align: "center" },
  { prop: "name2", label: "产品组合页面集", align: "center" },
  { prop: "agentName", label: "经代简称" },
  { prop: "remark", label: "备注" },
  { prop: "useStatus", label: "使用状态" },
  { prop: "createdAt", label: "创建时间" },
  {
    prop: "operator",
    label: "操作",
    fixed: "right",
    align: "left",
    width: 380,
  },
]);
onMounted(() => {
  getList();
});
const changeTableData = (pageNumber, pageSize) => {
  queryParams.value.pageNumber = pageNumber;
  queryParams.value.pageSize = pageSize;
  getList();
};
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNumber = 1;
  getList();
}
/** 重置按钮操作 */
const resetQuery = () => {
  (queryParams.value = {
    pageNumber: 1,
    pageSize: 10,
    id: undefined,
    name: undefined,
    agentId: undefined,
    useStatus: undefined,
    startDate: undefined,
    endDate: undefined,
  }),
    (dateRange.value = []);
  handleQuery();
};
// 列表查询
const getList = async () => {
  if (!queryParams.value.id) { 
    queryParams.value.id = undefined
  }
  if (dateRange.value.length > 0) {
    queryParams.value.startDate = proxy
      .$dayjs(dateRange.value[0])
      .format("YYYY-MM-DD");
    queryParams.value.endDate = proxy
      .$dayjs(dateRange.value[1])
      .format("YYYY-MM-DD 23:59:59");
  }
  let res = await productTeamList(queryParams.value);
  let { data, pageInfo } = res.data;
  tableData.value = data;
  total.value = pageInfo.total;
};
// 重启开关
const handleBnFile = async (row) => {
  let text = row.useStatus ? "启用" : "停用";
  proxy.$modal
    .confirm('确认要"' + text + row.name + '"使用状态吗?')
    .then(function () {
      return productUpdateStatus(row.id, row.useStatus);
    })
    .then(() => {
      proxy.$modal.msgSuccess(text + "成功");
    })
    .catch(function () {
      row.useStatus = !row.useStatus;
    });
};
// 复制功能
const setDataCopy = (data, type) => {
  proxy.$modal
    .confirm(`确认要使用复制功能吗?`)
    .then(async () => {
      router.push({
        name: "productGroupAdd",
        query: {
          currentType: type,
          id: data.id,
        },
      });
    })
    .catch(function () {
      proxy.$modal.msgInfo("已取消复制功能");
    });
};
// 查看页面集合和产品组详情
const viewsGroupPages = async (type, data) => {
  enumStore.getProductTeamSelects(); //产品组更新
  if (type == 1) {
    infoId.value = data.id;
    isDialogVisible.value = true;
  } else if (type == 2) {
    router.push({
      name: "productGroupPageCollect",
      query: {
        currentType: "jump",
        groupId: data.id,
      },
    });
  } else {
    router.push({
      name: "productGroupPageAdd",
      query: {
        currentType: "jump",
        id: 0,
        groupId: data.id,
      },
    });
  }
};
// 设置新增  && 编辑
const setDataAdd = (data, type) => {
  router.push({
    name: "productGroupAdd",
    query: {
      currentType: type,
      id: 0,
    },
  });
};
// 编辑
const setDataEdit = (row) => {
  router.push({
    name: "productGroupEdit",
    query: {
      id: row.id,
    },
  });
};
// 取消弹框
const handleDialogCancel = () => {
  isDialogVisible.value = false;
};
const handleDialogBeforeClose = (done) => {
  handleDialogCancel();
  done();
};
</script>
<style lang="scss">
.input200 {
  width: 200px;
}
</style>
