<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryRef" :inline="true">
            <el-form-item label="创建时间" style="width: 308px">
                <el-date-picker v-model="dateRange" value-format="YYYY-MM-DD" type="daterange" range-separator="-"
                    start-placeholder="开始日期" end-placeholder="结束日期" :clearable="false"></el-date-picker>
            </el-form-item>
            <el-form-item label="投放版位ID">
                <el-input v-model="queryParams.id" placeholder="请输入" clearable style="width: 240px"></el-input>
            </el-form-item>
            <el-form-item label="投放版位">
                <el-input v-model="queryParams.deliveryPositionName" placeholder="请输入" clearable style="width: 240px"></el-input>
            </el-form-item>
            <custom-select-form-item label="所属投放方式" prop="userId" multiple placeholder="请选择" :options="enumStore.deliveryMethodDict"
                v-model="queryParams.deliveryMethodId" />
            <el-form-item>
                <el-button type="primary" icon="Search" @click="handleQuery">查询</el-button>
                <el-button icon="Refresh" @click="resetQuery">重置</el-button>
            </el-form-item>
        </el-form>
        <el-row :gutter="10" class="mb8">
            <div class="end">
                <el-button type="primary" icon="Plus" plain @click="setDataAdd({}, 'add')">新增{{ subtitle }}</el-button>
            </div>
        </el-row>
        <TablePaginations :tableData="tableData" :columns="columns" :total="total"
            :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" :currentPage="queryParams.pageNumber"
            :pageSize="queryParams.pageSize" @changeTableData="changeTableData">
            <template #operator="scope">
                <el-button type="text" icon="Edit" @click="setDataAdd(scope.slotProps, 'edit')">编辑</el-button>
            </template>
        </TablePaginations>
        <CustomDialog v-if="isDialogVisible" v-model:visible="isDialogVisible" :title="title" width="800px"
            @confirm="handleDialogConfirm" @cancel="handleDialogCancel" :before-close="handleDialogBeforeClose"
            confirmText="提交">
            <add-place ref="addSendForm" @formData="formDataFun" :info="messageInfo"
                :currentType="currentType"></add-place>
        </CustomDialog>
    </div>
</template>

<script setup name="deliveryPlace">
import addPlace from "@/components/AddPlace";
import CustomSelectFormItem from "@/components/CustomSelectFormItem";
import {
    getDeliveryPlaceGet,
  } from "@/api/general/deliveryManage";
const router = useRouter();
const { proxy } = getCurrentInstance();
import useEnumStore from "@/store/modules/enums.js";
const enumStore = useEnumStore();
const loading = ref(true);
const tableData = ref([]);
const dateRange = ref([]);

const isDialogVisible = ref(false); //新增
const title = ref(""); //标题
const subtitle = ref("投放版位"); //副标题
const addSendForm = ref("addSendForm");
const messageInfo = ref([]); //弹框信息
// 列名
let columns = ref([
    { prop: "id", label: "投放版位ID" },
    { prop: "deliveryPositionName", label: "投放版位" },
    { prop: "deliveryMethodName", label: "所属投放方式" },
    { prop: "remark", label: "备注" },
    { prop: "createdAt", label: "创建时间" },
    { prop: "operator", label: "操作", fixed: "right", align: "left", with: 340 },
]);
const data = reactive({
    queryParams: {
        id: undefined, // 投放版本id
        deliveryPositionName: undefined, // 投放版位名称
        deliveryMethodId: undefined, // 投放方式id
        pageSize: 20,
        pageNumber: 1,
    },
    total: 0,
});

const { queryParams, form, total } = toRefs(data);
onActivated(() => {
    enumStore.getDeliveryMethodSelect()//投放方式
});

const changeTableData = (pageNumber, pageSize) => {
    queryParams.value.pageNumber = pageNumber;
    queryParams.value.pageSize = pageSize;
    getList();
}; /** 查询菜单列表 */
function getList() {
    loading.value = true;
    if (dateRange.value&&dateRange.value.length > 0) {
      queryParams.value.startDate = proxy
        .$dayjs(dateRange.value[0])
        .format("YYYY/MM/DD");
      queryParams.value.endDate = proxy
        .$dayjs(dateRange.value[1])
        .format("YYYY/MM/DD 23:59:59");
    }
    
    queryParams.value.id = queryParams.value.id && Number(queryParams.value.id) ?  Number(queryParams.value.id) : undefined;

    if (queryParams.value.deliveryMethodId && queryParams.value.deliveryMethodId.length == 0) {
        queryParams.value.deliveryMethodId = undefined;
    }

    getDeliveryPlaceGet(queryParams.value).then((res) => {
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
        deliveryPositionName: undefined, // 投放版位名称
        deliveryMethodId: undefined, // 投放方式id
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
    isDialogVisible.value = false;
    enumStore.getDeliveryPositionSelect(), //投放板位
    getList();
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