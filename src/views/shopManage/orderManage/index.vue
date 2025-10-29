<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryRef" :inline="true">
            <el-form-item label="订单号">
                <el-input clearable v-model="queryParams.orderNo" placeholder="请输入" class="input200"></el-input>
            </el-form-item>
            <el-form-item label="创建时间" style="width: 308px">
                <el-date-picker v-model="dateRange" value-format="YYYY-MM-DD" type="daterange" range-separator="-" :disabled-date="handleDisabledDate"
                    start-placeholder="开始日期" end-placeholder="结束日期" :clearable="false" ></el-date-picker>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" icon="Search" @click="getList">查询</el-button>
                <el-button icon="Refresh" @click="resetQuery">重置</el-button>
            </el-form-item>
        </el-form>
        <el-row align="center" justify="space-between">
            <el-radio-group v-model="tabValue" style="margin-bottom: 30px" @change="tabChange">
                <el-radio-button :label="item.id" v-for="(item, index) in statusList" :key="index">{{ item.name
                }}</el-radio-button>
            </el-radio-group>
            <el-button class="export-btn" type="primary" icon="Edit" v-if="tabValue == 2"
                @click="handleExport">发货导出</el-button>
        </el-row>
        <TablePaginations :tableData="tableData" :columns="columns" :total="total" :currentPage="queryParams.pageNumber"
            :pageSize="queryParams.pageSize" @changeTableData="changeTableData">
            <template #operator="scope">
                <el-button type="primary" link icon="Edit" @click="Refause(scope.slotProps)"
                    v-if="scope.slotProps.status == 2 || scope.slotProps.status == 3 || scope.slotProps.status == 4">退款</el-button>
                <el-button type="primary" link icon="Edit" @click="Details(scope.slotProps)">详情</el-button>
            </template>
            <template #status="scope">
                <div class="customeBtn" :class="{
                    'orangaStyle1': scope.slotProps.status == 0 || scope.slotProps.status == 1,
                    'orangaStyle': scope.slotProps.status == 2,
                    'primaryPlainStyle': scope.slotProps.status == 3 || scope.slotProps.status == 4, 'dangerStyle': scope.slotProps.status == 5
                }">
                    {{ getOrderStatus(scope.slotProps.status) }}
                </div>
            </template>
            <!-- 收货人 -->
            <template #receiverName="scope">
                <div>{{ scope.slotProps.address?.receiverName }}</div>
            </template>
            <template #phoneNumber="scope">
                <div>{{ scope.slotProps.address?.phoneNumber }}</div>
            </template>
            <template #addressStr="scope">
                <div>{{ scope.slotProps.address?.province + scope.slotProps.address?.city + scope.slotProps.address?.district + scope.slotProps.address?.detailedAddress }}</div>
            </template>

        </TablePaginations>

    </div>
</template>
<!--短险-->
<script setup name="OrderManage">
import { getOrderList, refundOrder, ExportOrderList } from "@/api/shopH5/order";
import { ORDERSTATUS } from "@/utils/enumShop";
import { ref, onMounted, nextTick } from "vue";
import { useRouter } from 'vue-router';
const router = useRouter();
const { proxy } = getCurrentInstance();
const tableData = ref([]); //列表数据
let total = ref(0);
const props = defineProps({});
let tabValue = ref('')
const statusList = ref([
    {
        name: "全部",
        value: "",
        id: '',
    },
    {
		name: "待支付",
		value: "PendingPayment",
		id: 0,
	},
	{
		name: "已支付",
		value: "Paid",
		id: 2,
	},
	{
		name: "已发货",
		value: "Shipped",
		id: 3,
	},
	{
		name: "已完成",
		value: "Completed",
		id: 4,
	},
	{
		name: "已退款",
		value: "Refunded",
		id: 5,
	},
]);

const data = reactive({
    queryParams: {
        pageNumber: 1,
        pageSize: 10,
        orderNo: undefined,
        userId: undefined, // 用户ID
        status: undefined,
        startTime: undefined,
        endTime: undefined,
    },
});
const { queryParams } = toRefs(data);
let title = ref('')
const dateRange = ref([]); //时间选择
// 列名
let columns = ref([
    {
        prop: "id", label: "订单ID", fixed: "left",
        align: "center"
    },
    { prop: "orderNo", label: "订单号" },
    { prop: "userId", label: "下单人" },
    // { prop: "subProductName", label: "手机号" },
    { prop: "receiverName", label: "收货人" },
    { prop: "phoneNumber", label: "收货人手机号" },
    { prop: "addressStr", label: "收货地址" },
    // { prop: "status", label: "商品名称" },
    // { prop: "relation", label: "封面图" },
    // { prop: "status", label: "SKU名称" },
    { prop: "totalAmount", label: "售价" },
    // { prop: "status", label: "数量" },
    { prop: "totalAmount", label: "订单金额" },
    { prop: "status", label: "状态" },
    { prop: "createdTime", label: "创建时间" },
    {
        prop: "operator",
        label: "操作",
        fixed: "right",
        align: "center",
        width: "150px"
    },
]);
// 动态禁用日期
const handleDisabledDate = (date) => {
    // 如果日期在当天之后，禁用
    const isAfterToday = proxy.$dayjs(date).isAfter(proxy.$dayjs(), "day");
    if (isAfterToday) {
        return true;
    }
}
onMounted(() => {
    dateRange.value = [
        proxy.$dayjs(new Date()).add(-30, "day").format("YYYY/MM/DD "),
        proxy.$dayjs(new Date()).format("YYYY/MM/DD  23:59:59"),
    ];
    getList();
});
/** 重置按钮操作 */
function resetQuery() {
    queryParams.value = {
        pageNumber: 1,
        pageSize: 10,
        orderNo: undefined,
        userId: undefined, // 用户ID
        status: undefined,
        startTime: undefined,
        endTime: undefined,
    }
    dateRange.value = [
        proxy.$dayjs(new Date()).add(-30, "day").format("YYYY/MM/DD "),
        proxy.$dayjs(new Date()).format("YYYY/MM/DD  23:59:59"),
    ];
    getList();
}
const changeTableData = (pageNum, pageSize) => {
    queryParams.value.pageNumber = pageNum;
    queryParams.value.pageSize = pageSize;
    getList();
};
// 列表查询
const getList = async () => {
    queryParams.value.status = tabValue.value;
    queryParams.value.startTime = proxy.$dayjs(dateRange.value[0]).format("YYYY/MM/DD");
    queryParams.value.endTime = proxy.$dayjs(dateRange.value[1]).format("YYYY/MM/DD 23:59:59");
    let res = await getOrderList(queryParams.value);
    let { data, pageInfo } = res.data
    tableData.value = data;
    total.value = pageInfo.total;
};
const handleDialogCancel = () => {
    isDialogVisible.value = false;
    isDialogRelationVisible.value = false
    isDialogRateVisible.value = false
};

function tabChange(val) {
    getList();
}
// 导出
function handleExport() {
    ExportOrderList({
        startTime: proxy.$dayjs(dateRange.value[0]).format("YYYY/MM/DD"),
        endTime: proxy.$dayjs(dateRange.value[1]).format("YYYY/MM/DD 23:59:59"),
    }).then((res) => {
        let blob = new Blob([res], {
            type: "application/vnd.ms-excel",
        });
        let filename =
            "待发货订单" + proxy.$dayjs(new Date()).format("YYYY-MM-DD") + ".xlsx";
        const elink = document.createElement("a");
        elink.download = filename;
        elink.style.display = "none";
        elink.href = URL.createObjectURL(blob);
        document.body.appendChild(elink);
        elink.click();
        URL.revokeObjectURL(elink.href); // 释放URL 对象
        document.body.removeChild(elink);
    })
}

// 订单状态
function getOrderStatus(status) {
    let statusText = ORDERSTATUS.filter((item) => item.id == status)
    return statusText && statusText.length ? statusText[0].name :''
}

// 退款
const Refause = async (row) => {
    proxy.$ElMessageBox.confirm('确定退款后，支付金额原路退还', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(() => {
        refundOrder({
            outTradeNo: row.orderNo,
            refundAmount: row.actualAmount,
        }).then((res) => {
            console.log(res,'res');
            proxy.$ElMessage({
                message: res.data,
            });
            getList();
        })
    }).catch(() => { });
};
// 详情
const Details = async (row) => {
    router.push({
        name: "orderDetail",
        query: { id: row.id, orderNo: row.orderNo },
    });
}
</script>

<style lang="scss" scoped>
.input200 {
    width: 200px;
}

.el-radio-group {
    margin-bottom: 10px !important;
    margin-top: 20px !important;
}

.export-btn {
    margin-top: 20px;
}

.customeBtn {
    color: #333;
}

.orangaStyle {
    color: #f56c6c;

}

.primaryPlainStyle {
    color: #409eff;
}

.orangaStyle1 {
    color: #ad6717;
}

.dangerStyle {
    color: #ff0000;
}
</style>