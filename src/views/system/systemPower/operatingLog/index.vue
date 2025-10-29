<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" label-width="68px">
      <el-form-item label="创建时间" style="width: 380px">
        <el-date-picker v-model="dateRange" value-format="YYYY-MM-DD" type="daterange" range-separator="-"
          start-placeholder="开始日期" end-placeholder="结束日期" :clearable="false"></el-date-picker>
      </el-form-item>
      <el-form-item label="用户ID">
        <el-select v-model="queryParams.userId" placeholder="请选择" clearable style="width: 240px">
          <el-option v-for="dict in enumStore.useSelectDict" :key="dict.value" :label="dict.label"
            :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="接口">
        <el-input v-model="queryParams.path" placeholder="请输入" class="input200"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery">查询</el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <TablePaginations :tableData="tableData" :columns="columns" :total="total" :currentPage="queryParams.pageNumber"
      :pageSize="queryParams.pageSize" @changeTableData="changeTableData">
      <template #executionTimeMs="scope">
          <div>{{ scope.slotProps.executionTimeMs }}毫秒</div>
        </template>
    </TablePaginations>
  </div>
</template>

<script setup name="operatingLog">
import { serOperation } from "@/api/system/log";
import useEnumStore from "@/store/modules/enums.js";
const { proxy } = getCurrentInstance();
const loading = ref(true);
const tableData = ref([]);
const dateRange = ref([]); //时间选择
const enumStore = useEnumStore();
// 列名
let columns = ref([
  { prop: "userName", label: "用户id" },
  { prop: "userAgent", label: "用户代理",width: '350', },
  { prop: "path", label: "接口" },
  { prop: "requestBody", label: "请求Body",width: '350', },
  { prop: "responseBody", label: "响应体，包含从服务端返回的数据", width: '300', showOverflowTooltip: true },
  { prop: "ipAddress", label: "用户的IP地址" },
  { prop: "executionTimeMs", label: "耗时" },
  { prop: "createdAt", label: "创建时间" },
]);
const data = reactive({
  queryParams: {
    pageSize: 10,
    pageNumber: 1,
    path: undefined,
    userId: undefined,
  },
  total: 0,
});
const { queryParams, total } = toRefs(data);
const changeTableData = (pageNum, pageSize) => {
  queryParams.value.pageNumber = pageNum;
  queryParams.value.pageSize = pageSize;
  getList();
}; /** 查询险种列表 */
function getList() {
  loading.value = true;
  queryParams.value.startDate = dateRange.value[0]
  queryParams.value.endDate = dateRange.value[1]
  serOperation(queryParams.value).then((res) => {
    tableData.value = res.data.data;
    total.value = res.data.pageInfo.total;
    loading.value = false;
  }).catch(err => {
    loading.value = false;
  })
}

/** 搜索按钮操作 */
const handleQuery = () => {
  getList();
}
onMounted(() => {
  dateRange.value = [
    proxy.$dayjs(new Date()).format("YYYY-MM-DD "),
    proxy.$dayjs(new Date()).format("YYYY-MM-DD  23:59:59"),
  ];

  getList();
});
/** 重置按钮操作 */
function resetQuery() {
  queryParams.value = {
    pageNum: 1,
    pageSize: 10,
    userId: undefined,
    path: undefined,
  },
    handleQuery();
}
</script>
