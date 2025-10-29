<template>
    <div class="app-container">
      <el-form :model="queryParams" ref="queryRef" :inline="true" >
        <el-form-item label="投诉问题">
          <el-input clearable v-model="queryParams.titleKeyword" placeholder="请输入" class="input200"></el-input>
        </el-form-item>
        <el-form-item label="投诉人">
          <el-input clearable v-model="queryParams.contactNameKeyword" placeholder="请输入" class="input200"></el-input>
        </el-form-item>
        <!-- <el-form-item label="手机号">
          <el-input v-model="queryParams.phone" placeholder="请输入" class="input200"></el-input>
        </el-form-item> -->
        <el-form-item>
          <el-form-item label="状态">
          <el-select v-model="queryParams.isProcessed" placeholder="请选择" clearable class="input200">
            <el-option v-for="dict in StatusList" :key="dict.id" :label="dict.label" :value="dict.id" />
          </el-select>
        </el-form-item>
        <el-button type="primary" icon="Search" @click="getList">查询</el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
      </el-form>
      <TablePaginations :tableData="tableData" :columns="columns" :total="total"
        :currentPage="queryParams.pageNumber"
        :pageSize="queryParams.pageSize" @changeTableData="changeTableData">
        <template #operator="scope">
          <el-button type="primary" link icon="Edit" v-if="!scope.slotProps.isProcessed" @click="handleStatus(scope.slotProps)">处理</el-button>
        </template>
        <template #isProcessed="scope">
          <div>{{ scope.slotProps.isProcessed ? '已处理':'待处理' }}</div>
        </template>
      </TablePaginations>
    </div>
  </template>
  <script setup name="GoodManage">
  import { getComplaintsList, updateProcess } from "@/api/shopH5/complat";
  import { ref, onMounted, nextTick } from "vue";
import { useRouter } from 'vue-router';
import { GOODTAGS,GOODTSTATUS } from "@/utils/enumShop";
  const router = useRouter();
  const { proxy } = getCurrentInstance();
  const tableData = ref([]); //列表数据
  let total = ref(0);
  const props = defineProps({});
  const data = reactive({
    queryParams: {
      pageNumber: 1,
      pageSize: 10,
      titleKeyword: undefined, //投诉标题关键词
      contactNameKeyword: undefined, //联系人姓名关键词
      isProcessed: undefined, //是否已处理
      phone: undefined,
    },
  });
  const { queryParams } = toRefs(data);
  let title = ref('')
  const StatusList = [
    {
        label: "待处理",
        id: false,
    },
    {
        label: "已处理",
        id: true,
    },
  ]
  // 列名
  let columns = ref([
    { prop: "contactName", label: "投诉订单" },
    { prop: "contactPhone", label: "手机号" },
    { prop: "title", label: "投诉问题" },
    { prop: "content", label: "详细描述" },
    { prop: "isProcessed", label: "状态" },
    { prop: "complaintTime", label: "投诉时间" },
    
    {
        prop: "operator",
        label: "操作",
        fixed: "right",
        align: "center",
    },
  ]);
  onMounted(() => {
    getList();
  });
  /** 重置按钮操作 */
  function resetQuery() {
    queryParams.value = {
      pageNumber: 1,
      pageSize: 10,
      titleKeyword: undefined, //投诉标题关键词
      contactNameKeyword: undefined, //联系人姓名关键词
      isProcessed: undefined, //是否已处理
      phone: undefined,
    }
    getList();
  }
  // 列表查询
  const getList = async () => {
    let res = await getComplaintsList(queryParams.value);
    let { data, pageInfo } = res.data
    tableData.value = data
    total.value = pageInfo.total;
  };
  const changeTableData = (pageNum, pageSize) => {
    queryParams.value.pageNumber = pageNum;
    queryParams.value.pageSize = pageSize;
    getList();
};
  // 处理
  const handleStatus = (row) => {
    proxy.$ElMessageBox.confirm('确定已联系客户处理', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    updateProcess({
      processRemark: '标记处理完成',
      id: row.id,
    }).then((res) => {
      console.log(res,'res');
      setTimeout(() => {
        if (res.code === 0 && res.data) { 
          proxy.$ElMessage({
            message: '处理成功',
          });
        }
        getList();
      }, 500);
      
    })
  })
  };


  </script>
  
  <style lang="scss">
  .input200 {
    width: 200px;
  }
  </style>
  