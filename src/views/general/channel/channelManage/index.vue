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
        <el-form-item label="渠道公司全称">
          <el-input
            v-model="queryParams.fullName"
            placeholder="请输入"
            clearable
            style="width: 240px"
          ></el-input>
        </el-form-item>
        <el-form-item label="渠道公司简称">
          <el-input
            v-model="queryParams.shortName"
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
        <template #operator="scope">
          <el-button
            type="text"
            icon="Edit"
            @click="setDataAdd(scope.slotProps, 'edit')"
            >编辑</el-button
          >
          
        </template>
        <template #enabled="scope">
          <el-switch
            v-model="scope.slotProps.enabled"
            @change="handleBnFile(scope)"
          ></el-switch>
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
  
  <script setup name="channelManage">
  import addCompany from "./component/addCompany.vue";
  import {
    updateChannel,
    getChannelList,
  } from "@/api/general/channelManage.js";
  const router = useRouter();
  const { proxy } = getCurrentInstance();
  import useEnumStore from "@/store/modules/enums.js";
  const enumStore = useEnumStore();
  const loading = ref(true);
  const tableData = ref([]);
  const dateRange = ref([]);
  
  const isDialogVisible = ref(false); //新增
  const title = ref(""); //标题
  const subtitle = ref("渠道公司"); //副标题
  const addSendForm = ref("addSendForm");
  const messageInfo = ref([]); //弹框信息
  // 列名
  let columns = ref([
    { prop: "id", label: "渠道公司ID" },
    { prop: "fullName", label: "渠道公司全称" },
    { prop: "shortName", label: "渠道公司简称" },
    { prop: "createdAt", label: "创建时间" },
    { prop: "operator", label: "操作", fixed: "right", align: "left", with: 340 },
  ]);
  const data = reactive({
    queryParams: {
      fullName: undefined,
      shortName: undefined,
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
  }; /** 查询列表 */
  function getList() {
    loading.value = true;
    if (dateRange.value.length > 0) {
      queryParams.value.startDate = proxy
        .$dayjs(dateRange.value[0])
        .format("YYYY/MM/DD");
      queryParams.value.endDate = proxy
        .$dayjs(dateRange.value[1])
        .format("YYYY/MM/DD 23:59:59");
    }
    getChannelList(queryParams.value).then((res) => {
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
    dateRange.value = [];
    queryParams.value = {
      fullName: undefined,
      shortName: undefined,
      pageSize: 20,
      pageNumber: 1,
    };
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
    
    let res = await updateChannel(data);
    if (res.success) {
      proxy.$ElMessage({ message: "成功", type: "success" });
      enumStore.getChannelCompSelect(); //渠道公司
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
  