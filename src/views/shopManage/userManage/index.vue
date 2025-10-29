<template>
    <div class="app-container">
      <el-form :model="queryParams" ref="queryRef" :inline="true">
        <el-form-item label="设备号">
          <el-input clearable v-model="queryParams.deviceId" placeholder="请输入" class="input200"></el-input>
        </el-form-item>
        <el-form-item label="手机号">
          <el-input clearable v-model="queryParams.phoneNumber" placeholder="请输入" class="input200"></el-input>
        </el-form-item>
        <el-form-item>
        <el-button type="primary" icon="Search" @click="getList">查询</el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
      </el-form>
      <TablePaginations :tableData="tableData" :columns="columns" :total="total"
        :currentPage="queryParams.pageNumber" 
        :pageSize="queryParams.pageSize"  @changeTableData="changeTableData">
      </TablePaginations>
    </div>
  </template>
  <script setup name="UserManage">
  import { getUsersList } from "@/api/shopH5/user";
  import { ref, onMounted, nextTick } from "vue";
import { useRouter } from 'vue-router';
  const router = useRouter();
  const { proxy } = getCurrentInstance();
  const tableData = ref([]); //列表数据
  let total = ref(0);
  const props = defineProps({});
  const data = reactive({
    queryParams: {
      pageNumber: 1,
      pageSize: 10,
      deviceId: undefined,
      phoneNumber: undefined,
    },
  });
  const { queryParams } = toRefs(data);
  let title = ref('')
  // 列名
  let columns = ref([
    { prop: "deviceId", label: "设备号" },
    { prop: "phoneNumber", label: "手机号" },
    // { prop: "policyName", label: "积分" },
    { prop: "createdAt", label: "注册时间" },
  ]);
  onMounted(() => {
    getList();
  });
  /** 重置按钮操作 */
  function resetQuery() {
    queryParams.value = {
      pageNumber: 1,
      pageSize: 10,
      deviceId: undefined,
      phoneNumber: undefined,
    }
    getList();
  }
  // 列表查询
  const getList = async () => {
    let res = await getUsersList(queryParams.value);
    let { data, pageInfo } = res.data
    tableData.value = data
    total.value = pageInfo.total;
  };
  const changeTableData = (pageNum, pageSize) => {
    queryParams.value.pageNumber = pageNum;
    queryParams.value.pageSize = pageSize;
    getList();
};

  </script>
  
  <style lang="scss">
  .input200 {
    width: 200px;
  }
  </style>
  