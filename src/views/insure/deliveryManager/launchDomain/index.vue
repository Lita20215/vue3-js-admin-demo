<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryRef" :inline="true">
            <el-form-item label="创建时间" style="width: 330px">
                <el-date-picker v-model="dateRange" value-format="YYYY-MM-DD" type="daterange" range-separator="-"
                    start-placeholder="开始日期" end-placeholder="结束日期" :clearable="false"></el-date-picker>
            </el-form-item>
            <el-form-item label="域名名称">
                <el-input v-model="queryParams.name" placeholder="请输入" clearable class="input200"></el-input>
            </el-form-item>
            <el-form-item label="域名">
                <el-input v-model="queryParams.domain" placeholder="请输入" clearable class="input200"></el-input>
            </el-form-item>
            <custom-select-form-item label="域名归属" prop="domainOwners" clearable placeholder="请选择" :options="enumStore.domainOwnerDict"
                v-model="queryParams.domainOwners" />
            <custom-select-form-item label="保司简称" prop="companyId" clearable multiple placeholder="请选择" :options="enumStore.companyDict"
                v-model="queryParams.companyId" />
            <custom-select-form-item label="经代简称" prop="agentId" clearable multiple placeholder="请选择" :options="enumStore.agentDict"
                v-model="queryParams.agentId" />
            <custom-select-form-item label="使用状态" prop="useStatus" clearable placeholder="请选择" :options="enumStore.statusDict"
                v-model="queryParams.useStatus" />
            <el-form-item>
                <el-button type="primary" icon="Search" @click="handleQuery">查询</el-button>
                <el-button icon="Refresh" @click="resetQuery">重置</el-button>
            </el-form-item>
        </el-form>
        <el-row :gutter="10" class="mb8">
            <div class="end">
                <el-col :span="1.5">
                    <el-button type="primary" icon="Plus" plain @click="setDataAdd({}, 'add')">关联投放域名</el-button>
                </el-col>
            </div>
        </el-row>
        <TablePaginations :tableData="tableData" :columns="columns" :total="total"
            :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" :currentPage="queryParams.pageNumber"
            :pageSize="queryParams.pageSize" @changeTableData="changeTableData" @selectChange="handleSelectionChange">
            <template #operator="scope">
                <el-button type="primary" link icon="Edit" @click="setDataAdd(scope.slotProps, 'edit')">编辑</el-button>
                <!-- <el-button type="primary" link icon="Edit" @click="handleCancel(scope.slotProps, 'edit')">取消关联</el-button> -->
            </template>
            <template #useStatus="scope">
                <div>{{ scope.slotProps.useStatus?'启用':'禁用' }}</div>
            </template>
        </TablePaginations>
        <CustomDialog v-if="isDialogVisible" v-model:visible="isDialogVisible" :title="title" width="800px"
            :before-close="handleDialogBeforeClose" @confirm="handleDialogConfirm" @cancel="handleDialogCancel"
            confirmText="提交">
            <add-company ref="addForm" :businessOptions="businessOptions" :channelOptions="channelOptions"
                @formData="formDataFun" :info="messageInfo" :currentType="currentType"
                ></add-company>
        </CustomDialog>
    </div>
</template>
<script setup name="launchDomain">
import { getOwnership, updateOwnership, getDomainDetailById } from "@/api/insure/launch";
import { copyBtn } from "@/utils/index";
import addCompany from "./component/addCompany.vue";
import CustomSelectFormItem from "@/components/CustomSelectFormItem";
import { ref, onMounted, nextTick, onActivated } from "vue";
import { useRouter } from 'vue-router';
import useEnumStore from "@/store/modules/enums.js";
import { arrayToString } from '@/utils/ruoyi';
const enumStore = useEnumStore();
const router = useRouter();
const { proxy } = getCurrentInstance();
const tableData = ref([]); //列表数据
const subtitle = ref("投放域名"); //副标题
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
        name: undefined, // 域名名称
        domain: undefined, // 域名
        domainOwners: undefined, // 域名归属
        agentId: undefined, // 经代
        companyId: undefined, // 保司id
        useStatus: undefined, // 使用状态 
    },
});
const { queryParams } = toRefs(data);
const isDialogVisible = ref(false);
let title = ref('')
// 列名
let columns = ref([
    { prop: "id", label: "域名ID", fixed: "left", align: "center" },
    { prop: "name", label: "域名名称", width: 230 },
    { prop: "domain", label: "域名", width: 130, showOverflowTooltip: true },
    { prop: "recordNumber", label: "备案号", width: 130 },
    { prop: "domainOwnersName", label: "域名归属", width: 130 },
    { prop: "agentName", label: "经代简称" },
    { prop: "companyNameStr", label: "保司简称" },
    { prop: "remark", label: "备注" },
    { prop: "useStatus", label: "使用状态" },
    { prop: "createdAt", label: "创建时间" },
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
    if (type == "add") {
        currentType.value = "add";
        title.value = `关联${subtitle.value}`;
        messageInfo.value = {};
        isDialogVisible.value = true;
    } else {
        title.value = `修改${subtitle.value}`;
        currentType.value = "edit";
        getDomainDetailById(data.id).then((res) => {
            messageInfo.value = JSON.parse(JSON.stringify(res.data));
            isDialogVisible.value = true;
        })
    }
};
/** 提交表单-按钮 */
const formDataFun = async (data) => {
    console.log(data, 'data');
    let res = await updateOwnership(data);
    if (res.success) {
        proxy.$ElMessage({ message: "成功", type: "success" });
        isDialogVisible.value = false;
        enumStore.getDeliveryDomainSelectList() //投放域名下拉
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
        name: undefined, // 域名名称
        domain: undefined, // 域名
        domainOwners: undefined, // 域名归属
        agentId: undefined, // 经代
        companyId: undefined, // 保司id
        useStatus: undefined, // 使用状态 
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
    
    if (queryParams.value.agentId && queryParams.value.agentId.length == 0) {
        queryParams.value.agentId = undefined;
    }
    if (queryParams.value.companyId && queryParams.value.companyId.length == 0) {
        queryParams.value.companyId = undefined;
    }
    let res = await getOwnership(queryParams.value);
    let { data, pageInfo } = res.data
    tableData.value = data && data.map((item) => {
        return {
            ...item,
            companyNameStr: arrayToString(item.companyName),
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
// 取消关联
const handleCancel = async (row) => {
    console.log(row, 'rowww')
    let text = row.useStatus ? "启用" : "停用";
    proxy.$modal
        .confirm('取消投放域名关联，不影响已创建链接')
        .then(function () {
            return updateDelivery(row);
        })
        .then(() => {
            proxy.$modal.msgSuccess(text + "成功");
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