<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryRef" :inline="true">
            <el-form-item label="创建时间" style="width: 330px">
                <el-date-picker v-model="dateRange" value-format="YYYY-MM-DD" type="daterange" range-separator="-"
                    start-placeholder="开始日期" end-placeholder="结束日期" :clearable="false"></el-date-picker>
            </el-form-item>
            <el-form-item label="链接组ID">
                <el-input  v-model="queryParams.id" clearable placeholder="请输入" class="input200"></el-input>
            </el-form-item>
            <el-form-item label="链接组名称">
                <el-input v-model="queryParams.name" clearable placeholder="请输入" class="input200"></el-input>
            </el-form-item>
            <el-form-item label="投放渠道:" prop="channelId">
                <el-cascader ref="cascaderRef" popper-class="custom-cascader-popper" v-model="queryParams.channelId"
                    :options="enumStore.deliveryMethodIdDict" :props="nodeIdProps" placeholder="请选择级联选择" collapse-tags
                    clearable filterable style="width: 235px"></el-cascader>
            </el-form-item>
            <custom-select-form-item label="投放方式" prop="deliveryMethodId" filterable multiple placeholder="请选择"
                :options="enumStore.deliveryMethodDict" v-model="queryParams.deliveryMethodId" />
            <custom-select-form-item label="投放版位" prop="deliveryPositionId" filterable multiple placeholder="请选择"
                :options="enumStore.deliveryPositionDict" v-model="queryParams.deliveryPositionId" />
            <custom-select-form-item label="内容类型" prop="pageTypeId" multiple placeholder="请选择"
                :options="enumStore.contentTypeDict" v-model="queryParams.pageTypeId" />
            <custom-select-form-item label="使用状态" prop="useStatus" placeholder="请选择" :options="enumStore.statusDict"
                v-model="queryParams.useStatus" />
            <el-form-item>
                <el-button type="primary" icon="Search" @click="handleQuery">查询</el-button>
                <el-button icon="Refresh" @click="resetQuery">重置</el-button>
            </el-form-item>
        </el-form>
        <el-row :gutter="10" class="mb8">
            <div class="end">
                <el-col :span="1.5">
                    <el-button type="primary" icon="Plus" plain @click="setDataAdd({}, 'add')">新增链接组</el-button>
                </el-col>
            </div>
        </el-row>
        <TablePaginations :tableData="tableData" :columns="columns" :total="total"
            :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" :currentPage="queryParams.pageNumber"
            :pageSize="queryParams.pageSize" @changeTableData="changeTableData" @selectChange="handleSelectionChange">
            <template #operator="scope">
                <el-button type="primary" link icon="Edit" @click="setDataAdd(scope.slotProps, 'edit')">编辑</el-button>
                <el-button type="primary" link icon="Edit"
                    @click="handleCancel(scope.slotProps, 'edit')">管理链接</el-button>
            </template>
            <!-- 投放渠道 -->
            <template #channelName="scope">
                <div>{{ scope.slotProps.channelName }}</div>
                <div class="subText">ID:{{ scope.slotProps.channelId }}</div>
            </template>
            <!-- 投放内容 -->
            <template #pageSourceName="scope">
                <div>{{ scope.slotProps.pageSourceName }}</div>
                <div class="subText">ID:{{ scope.slotProps.pageSourceId }}</div>
            </template>
            <template #useStatus="scope">
                <el-switch v-model="scope.slotProps.useStatus" @change="handleBnFile(scope.slotProps)"></el-switch>
                <!-- <div>{{ scope.slotProps.useStatus ? '启用' : '禁用' }}</div> -->
            </template>
        </TablePaginations>
        <CustomDialog v-if="isDialogVisible" v-model:visible="isDialogVisible" :title="title" width="800px"
            :before-close="handleDialogBeforeClose" :isConfirmBtn="false" @cancel="handleDialogCancel" confirmText="提交">
            <Link :info="messageInfo" ref="link">
            </Link>
        </CustomDialog>
    </div>
</template>
<!--短险-->
<script setup name="deliveryLinkGroup">
import { getTeamLinkList, updateTeamLink, editTeamLinkStatus } from "@/api/insure/launch";
import { copyBtn } from "@/utils/index";
import Link from "./component/Link.vue";
import CustomSelectFormItem from "@/components/CustomSelectFormItem";
import { ref, onMounted, nextTick, onActivated } from "vue";
import { useRouter } from 'vue-router';
import useEnumStore from "@/store/modules/enums.js";
const enumStore = useEnumStore();
const router = useRouter();
const { proxy } = getCurrentInstance();
const tableData = ref([]); //列表数据
const subtitle = ref("链接组"); //副标题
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
const nodeIdProps = reactive({
    multiple: true,
    emitPath: false,
    label: "name",
    value: "id",
    children: "children",
});
const data = reactive({
    queryParams: {
        pageNumber: 1,
        pageSize: 10,
        startDate: undefined,
        endDate: undefined,
        name: undefined, // 链接组名称
        id: undefined, // 链接组ID
        deliveryMethodId: undefined, // 投放方式
        deliveryPositionId: undefined, // 投放版位
        channelId: undefined, // 投放渠道id
        pageTypeId: undefined, // 内容类型
        useStatus: undefined, // 使用状态 
    },
});
const { queryParams } = toRefs(data);
const isDialogVisible = ref(false);
let title = ref('')
// 列名
let columns = ref([
    { prop: "id", label: "链接组ID", fixed: "left", align: "center" },
    { prop: "name", label: "链接组名称", width: 230 },
    { prop: "channelName", label: "投放渠道", width: 130, showOverflowTooltip: true },
    { prop: "deliveryMethodName", label: "投放方式", width: 130 },
    { prop: "deliveryPositionName", label: "投放版位", width: 130 },
    { prop: "pageTypeName", label: "内容类型" },
    { prop: "pageSourceName", label: "投放内容" },
    { prop: "linkAmount", label: "链接个数" },
    { prop: "remark", label: "备注" },
    { prop: "useStatus", label: "使用状态" },
    { prop: "createdAt", label: "创建时间" },
    { prop: "updatedAt", label: "更新时间" },
    {
        prop: "operator",
        label: "操作",
        fixed: "right",
        align: "center",
        width: 180
    },
]);

// 从缓存激活时重新加载
onActivated(() => {
    getList();
});
onMounted(() => {
    getList();
});
/** 多选框选中数据 */
const handleSelectionChange = (selection) => {
    ids.value = selection.map((item) => item.id);
};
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
    console.log(data, '----', Object.keys(data).length);
    if (data && Object.keys(data).length > 0 && data.id) {
        currentType.value = "edit";
    } else {
        currentType.value = "add";
    }
    router.push({
        name: 'linkGroupAdd',
        query: {
            currentType: currentType.value,
            id: data.id
        }
    });
};
// 重启链接组开关
const handleBnFile = async (row) => {
    console.log(row, 'rowww')
    let text = row.useStatus ? "启用" : "停用";
    proxy.$modal
        .confirm('确认要"' + text + '"该链接组吗?')
        .then(function () {
            return editTeamLinkStatus({
                id: row.id,
                useStatus: row.useStatus,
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
// 管理链接
const handleCancel = async (row) => {
    console.log(row, 'row');
    messageInfo.value = JSON.parse(JSON.stringify(row));
    title.value = `管理链接`;
    isDialogVisible.value = true;
};
/** 重置按钮操作 */
function resetQuery() {
    dateRange.value = [];
    queryParams.value = {
        pageNumber: 1,
        pageSize: 10,
        startDate: undefined,
        endDate: undefined,
        name: undefined, // 链接组名称
        id: undefined, // 链接组ID
        deliveryMethodId: undefined, // 投放方式
        deliveryPositionId: undefined, // 投放版位
        channelId: undefined, // 投放渠道id,一维数组
        pageTypeId: undefined, // 内容类型
        useStatus: undefined, // 使用状态
    }
    handleQuery();
}
// 列表查询
const getList = async () => {
    if (dateRange.value && dateRange.value.length > 0) {
        queryParams.value.startDate = proxy
            .$dayjs(dateRange.value[0])
            .format("YYYY-MM-DD");
        queryParams.value.endDate = proxy
            .$dayjs(dateRange.value[1])
            .format("YYYY-MM-DD 23:59:59");
    }


    queryParams.value.id = queryParams.value.id && Number(queryParams.value.id) ? Number(queryParams.value.id) : undefined;
    let res = await getTeamLinkList(queryParams.value);
    let { data, pageInfo } = res.data
    tableData.value = data;
    total.value = pageInfo.total;
};
const handleDialogConfirm = () => {
    addForm.value.onSubmit();
    // isDialogVisible.value = false; // 通常确认后会关闭对话框
};
const handleDialogCancel = () => {
    isDialogVisible.value = false;
};

const handleDialogBeforeClose = (done) => {
    handleDialogCancel();
    // 可以在这里添加关闭前的逻辑，比如确认
    done(); // 调用 done() 来关闭对话框
};


</script>

<style lang="scss" scoped>
.input200 {
    width: 200px;
}

.subText{
    color: #999;
}
</style>