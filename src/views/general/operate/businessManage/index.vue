<template>
    <div class="app-container">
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
  
  <script setup name="businessManage">
  import addCompany from "./component/addCompany.vue";
  import useEnumStore from "@/store/modules/enums.js";
  import {
    updateBusiness,
    getBusinessGet,
  } from "@/api/general/operate";
  const router = useRouter();
  const { proxy } = getCurrentInstance();
  const enumStore = useEnumStore();
  const loading = ref(true);
  const tableData = ref([]);
  
  const isDialogVisible = ref(false); //新增
  const title = ref(""); //标题
  const subtitle = ref("业务"); //副标题
  const addSendForm = ref("addSendForm");
  const messageInfo = ref([]); //弹框信息
  // 列名
  let columns = ref([
    { prop: "id", label: "业务ID" },
    { prop: "businessName", label: "业务名称" },
    { prop: "createdAt", label: "创建时间" },
    { prop: "operator", label: "操作", fixed: "right", align: "left", with: 340 },
  ]);
  const data = reactive({
    queryParams: {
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
    getBusinessGet(queryParams.value).then((res) => {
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
    let res = await updateBusiness(data);
    if (res.success) {
      proxy.$ElMessage({ message: "成功", type: "success" });
      isDialogVisible.value = false;
      enumStore.getBusinessSelect();//更新业务名称
      getList();
    }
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
  