<template>
    <div class="app-container">
        <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
            <el-tab-pane label="内部" name="inside" />
            <el-tab-pane label="外部" name="outside" />
        </el-tabs>
        <el-form :model="queryParams" ref="queryRef" :inline="true">
            <el-form-item label="创建时间" style="width: 330px">
                <el-date-picker v-model="dateRange" value-format="YYYY-MM-DD" type="daterange" range-separator="-"
                    start-placeholder="开始日期" end-placeholder="结束日期" :clearable="false"></el-date-picker>
            </el-form-item>
            <el-form-item label="投放渠道ID">
                <el-input v-model="queryParams.id" placeholder="请输入" clearable class="input200"></el-input>
            </el-form-item>
            <el-form-item label="投放渠道名称">
                <el-input v-model="queryParams.name" placeholder="请输入" clearable class="input200"></el-input>
            </el-form-item>
            <custom-select-form-item label="负责人" prop="userId" multiple filterable clearable placeholder="请选择" :options="enumStore.useSelectDict"
                v-model="queryParams.userId" v-if="activeName == 'inside'" />
            <custom-select-form-item label="渠道公司简称" prop="channelCompanyId" clearable multiple placeholder="请选择" :options="enumStore.channelCompDict"
                v-model="queryParams.channelCompanyId" v-if="activeName == 'outside'" />
            <custom-select-form-item label="所属业务" prop="businessId" clearable multiple placeholder="请选择" :options="enumStore.businessSelectDict"
                v-model="queryParams.businessId" />
            <el-form-item label="投放方式/版位" prop="deliveryMethodId">
                <el-cascader multiple :props="{ label: 'name', value: 'id', multiple: true }" style="width: 240px"
                    v-model="queryParams.deliveryMethodId" :options="enumStore.methodAndPositionSelect" />
            </el-form-item>
            <custom-select-form-item label="渠道类型" prop="deliveryChannelType" placeholder="请选择"
                :options="enumStore.channelTypeSelectDict" v-model="queryParams.deliveryChannelType" />
            <custom-select-form-item label="使用状态" prop="businessId" placeholder="请选择" :options="enumStore.statusDict"
                v-model="queryParams.useStatus" />
            <el-form-item>
                <el-button type="primary" icon="Search" @click="handleQuery">查询</el-button>
                <el-button icon="Refresh" @click="resetQuery">重置</el-button>
            </el-form-item>
        </el-form>
        <el-row :gutter="10" class="mb8">
            <div class="end">
                <el-col :span="1.5">
                    <el-button type="primary" icon="Plus" plain @click="setDataAdd({}, 'add')">新增投放渠道</el-button>
                </el-col>
            </div>
        </el-row>
        <TablePaginations :tableData="tableData" :columns="activeName == 'inside' ? columns : columns2" :total="total"
            :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" :currentPage="queryParams.pageNumber"
            :pageSize="queryParams.pageSize" @changeTableData="changeTableData" @selectChange="handleSelectionChange">
            <template #operator="scope">
                <el-button type="primary" link icon="Edit" @click="setDataAdd(scope.slotProps, 'edit')">编辑</el-button>
            </template>
            <template #useStatus="scope">
                <el-switch v-model="scope.slotProps.useStatus" @change="handleBnFile(scope.slotProps)"></el-switch>
            </template>
            <template #userName="scope">
                <div>{{ scope.slotProps.userName }}</div>
                <div style="color: #999999;">{{ scope.slotProps.userPhone }}</div>
            </template>
        </TablePaginations>
        <CustomDialog v-if="isDialogVisible" v-model:visible="isDialogVisible" :title="title" width="800px"
            :before-close="handleDialogBeforeClose" @confirm="handleDialogConfirm" @cancel="handleDialogCancel"
            confirmText="提交">
            <add-company ref="addForm"
                @formData="formDataFun" :info="messageInfo" :currentType="currentType"
                :activeType="activeName"></add-company>
        </CustomDialog>
    </div>
</template>
<!--短险-->
<script setup name="launchManage">
import { getDeliveryList, updateDelivery } from "@/api/general/launchManage";
import { getDeliveryGet, getDeliveryPlaceGet } from "@/api/general/deliveryManage";
import { copyBtn } from "@/utils/index";
import addCompany from "./component/addCompany.vue";
import CustomSelectFormItem from "@/components/CustomSelectFormItem";
import { ref, onMounted, nextTick, onActivated } from "vue";
import { useRouter } from 'vue-router';
import useEnumStore from "@/store/modules/enums.js";
const enumStore = useEnumStore();
const router = useRouter();
const { proxy } = getCurrentInstance();
const tableData = ref([]); //列表数据
const activeName = ref('inside')
const subtitle = ref("投放渠道"); //副标题
const addForm = ref("addForm");
const dateRange = ref([])
let total = ref(0);
const messageInfo = ref([]);
const props = defineProps({});
const enabledList = ref([
    {
        label: "是",
        value: "true",
    },
    {
        label: "否",
        value: "false",
    },
]);
const data = reactive({
    queryParams: {
        pageNumber: 1,
        pageSize: 10,
        startDate: undefined,
        endDate: undefined,
        channelCompanyId: undefined, // 渠道公司简称
        id: undefined, // 投放渠道id
        name: undefined, // 投放渠道名称
        userId: undefined, // 责任人
        businessId: undefined, // 业务id
        deliveryMethodId: undefined, // 投放方式
        deliveryChannelType: undefined, // 渠道类型
        isExternalChannel: false, // true外部渠道，false内部渠道
        useStatus: undefined, // 使用状态 
    },
});
const { queryParams } = toRefs(data);
const isDialogVisible = ref(false);
let title = ref('')
// 列名
let columns = ref([
    { prop: "id", label: "投放渠道ID", fixed: "left", align: "center" },
    { prop: "shortName", label: "投放渠道名称", width: 230 },
    { prop: "userName", label: "负责人", width: 130, showOverflowTooltip: true },
    { prop: "businessNameStr", label: "所属业务", width: 130 },
    { prop: "deliveryMethodStr", label: "投放方式", width: 130 },
    { prop: "deliveryChannelTypeName", label: "渠道类型" },
    { prop: "remark", label: "备注" },
    { prop: "useStatus", label: "使用状态" },
    { prop: "createdAt", label: "创建时间" },
    {
        prop: "operator",
        label: "操作",
        fixed: "right",
        align: "center",
    },
]);
let columns2 = ref([
    { prop: "id", label: "投放渠道ID", fixed: "left", align: "center"},
    { prop: "shortName", label: "投放渠道名称" },
    { prop: "channelCompanyName", label: "渠道公司简称" },
    { prop: "userName", label: "负责人", width: 130, showOverflowTooltip: true },
    { prop: "businessNameStr", label: "所属业务", width: 130 },
    { prop: "deliveryMethodStr", label: "投放方式", width: 130 },
    { prop: "deliveryChannelTypeName", label: "渠道类型" },
    { prop: "remark", label: "备注" },
    { prop: "useStatus", label: "使用状态" },
    { prop: "createdAt", label: "创建时间" },
    {
        prop: "operator",
        label: "操作",
        fixed: "right",
        align: "center",
    },
]);
// 从缓存激活时重新加载
onActivated(() => {
    getList();
});
onMounted(() => {
    getList();
});
// 切换tabs1
const handleClick = ({ props }) => {
    // resetQuery()
    activeName.value = props.name
    queryParams.value.isExternalChannel = props.name == 'inside' ? false : true
    tableData.value = [];
    getList();
}
/** 多选框选中数据 */
const handleSelectionChange = (selection) => {
    ids.value = selection.map((item) => item.id);
};
// 更改页码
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
// 设置新增  && 编辑
let currentType = ref("add");
const setDataAdd = (data, type) => {
    if (type == "add") {
        currentType.value = "add";
        title.value = `新增${subtitle.value}`;
    } else {
        title.value = `修改${subtitle.value}`;
        currentType.value = "edit";
    }
    messageInfo.value = JSON.parse(JSON.stringify(data));
    isDialogVisible.value = true;
};
/** 提交表单-按钮 */
const formDataFun = async (data) => {
    console.log(data, 'data');
    let res = await updateDelivery(data);
    if (res.success) {
        proxy.$ElMessage({ message: "成功", type: "success" });
        isDialogVisible.value = false;
        enumStore.getChannelCompSelect(); //渠道公司
        getList();
    }
};
/** 重置按钮操作 */
function resetQuery() {
    dateRange.value = [];
    queryParams.value = {
        pageNumber: 1,
        pageSize: 10,
        startDate: undefined,
        endDate: undefined,
        id: undefined, // 投放渠道id
        name: undefined, // 投放渠道名称
        userId: undefined, // 责任人
        businessId: undefined, // 业务id
        deliveryMethodId: undefined, // 投放方式
        deliveryChannelType: undefined, // 渠道类型
        useStatus: undefined, // 使用状态 
        isExternalChannel: activeName.value == 'inside' ? false : true
    },
    handleQuery();
}
// 列表查询
const getList = async () => {
    if (dateRange.value.length > 0) {
        queryParams.value.startDate = proxy
            .$dayjs(dateRange.value[0])
            .format("YYYY-MM-DD");
        queryParams.value.endDate = proxy
            .$dayjs(dateRange.value[1])
            .format("YYYY-MM-DD 23:59:59");
    }
    queryParams.value.id = queryParams.value.id && Number(queryParams.value.id) ?  Number(queryParams.value.id) : undefined;

    let res = await getDeliveryList(queryParams.value);
    let { data, pageInfo } = res.data
    tableData.value = data && data.map((item) => {
        return {
            ...item,
            deliveryMethodStr: item.deliveryMethod && item.deliveryMethod.length ? item.deliveryMethod.join(',') : '',
            businessNameStr: item.businessName && item.businessName.length ? item.businessName.join(',') : ''
        }
    })
    total.value = pageInfo.total;
};
const handleDialogConfirm = () => {
    addForm.value.onSubmit();
    // isDialogVisible.value = false; // 通常确认后会关闭对话框
};
const handleDialogCancel = () => {
    addForm.value.resetForm();
    isDialogVisible.value = false;
};

const handleDialogBeforeClose = (done) => {
    handleDialogCancel();
    // 可以在这里添加关闭前的逻辑，比如确认
    done(); // 调用 done() 来关闭对话框
};

// 重启开关
const handleBnFile = async (row) => {
    console.log(row, 'rowww')
    let text = row.useStatus ? "启用" : "停用";
    proxy.$modal
        .confirm('确认要"' + text + row.subProductName + '"使用状态吗?')
        .then(function () {
            return updateDelivery(row);
        })
        .then(() => {
            proxy.$modal.msgSuccess(text + "成功");
            getList();
        })
        .catch(function () {
            row.useStatus = !row.useStatus;
        });
};
</script>

<style lang="scss">
.input200 {
    width: 200px;
}
</style>