<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryRef"
      :inline="true"
      label-width="125px"
    >
      <el-form-item label="创建时间" style="width: 370px">
        <el-date-picker
          v-model="dateRange"
          value-format="YYYY-MM-DD"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          clearable
        ></el-date-picker>
      </el-form-item>
      <el-form-item label="产品组页面集ID">
        <el-input
          v-model="queryParams.id"
          placeholder="请输入"
          class="input200"
          style="width: 240px"
          clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="产品组页面集名称">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入"
          class="input200"
          style="width: 240px"
          clearable
        ></el-input>
      </el-form-item>
      <custom-select-form-item
        label="用途"
        multiple
        clearable
        filterable
        prop="purpose"
        placeholder="请选择"
        :options="useList"
        v-model="queryParams.purpose"
      />
      <el-form-item label="投放方式/版位:" prop="delivery">
        <el-cascader
          ref="cascaderRef"
          popper-class="custom-cascader-popper"
          v-model="queryParams.delivery"
          :options="enumStore.methodAndPositionSelect"
          :props="nodeIdProps"
          placeholder="请选择级联选择"
          collapse-tags
          clearable
          style="width: 245px"
        ></el-cascader>
      </el-form-item>
      <custom-select-form-item
        label="所属产品组"
        multiple
        clearable
        filterable
        prop="productTeamId"
        placeholder="请选择"
        :options="enumStore.productTeamSelect"
        v-model="queryParams.productTeamId"
      />
      <custom-select-form-item
        label="使用状态"
        clearable
        prop="useStatus"
        placeholder="请选择"
        :options="enabledList"
        v-model="queryParams.useStatus"
      />
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery"
          >查询</el-button
        >
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <div class="end">
        <el-col :span="1.5">
          <el-button
            type="primary"
            icon="Plus"
            plain
            @click="setDataAdd({}, 'add')"
            >新增页面集</el-button
          >
        </el-col>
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
      <template #useStatus="scope">
        <el-switch
          v-model="scope.slotProps.useStatus"
          @change="handleUsageStatus(scope.slotProps)"
        />
      </template>
      <template #name1="scope">
        <span @click="viewsGroupPages(scope.slotProps)" class="viewsColor"
          >查看</span
        >
      </template>
      <template #operator="scope">
        <el-button
          :disabled="!scope.slotProps.useStatus"
          type="primary"
          link
          icon="Edit"
          @click="setDataEdit(scope.slotProps)"
          >编辑</el-button
        >
        <el-button
          type="primary"
          link
          icon="DocumentCopy"
          @click="setDataCopy(scope.slotProps, '1')"
          >复制</el-button
        >
        <!-- <el-button
          type="primary"
          link
          icon="DocumentCopy"
          @click="setDataCopy(scope.slotProps, '1')"
          >新增页面集</el-button
        > -->
      </template>
    </TablePaginations>
    <CustomDialog
      v-if="isDialogVisible"
      v-model:visible="isDialogVisible"
      :title="customTitle"
      width="1600px"
      :before-close="handleDialogBeforeClose"
      @cancel="handleDialogCancel"
    >
      <resultDetaill
        ref="resultDetaillForm"
        :info="messageInfo"
      ></resultDetaill>
    </CustomDialog>
  </div>
</template>
<!--产品组页面集-->
<script setup name="productGroupPageCollect">
import CustomSelectFormItem from "@/components/CustomSelectFormItem";
import resultDetaill from "./component/resultDetaill";
import {
  getProductTeamList,
  getProductTeamInfo,
  getProductTeamPageStatus,
} from "@/api/insure/productGroupPageCollect.js";
import { ref, onMounted, onActivated } from "vue";
import { arrayToString } from "@/utils/ruoyi";
import { useRouter } from "vue-router";
import { useRoute } from "vue-router";
import useEnumStore from "@/store/modules/enums.js";
const enumStore = useEnumStore();
const router = useRouter();
const route = useRoute();
const { proxy } = getCurrentInstance();
const tableData = ref([]); //列表数据
const dateRange = ref([]);
const isDialogVisible = ref(false); //详情
const customTitle = ref("组合详情"); //标题
const messageInfo = ref({}); //详情数据
const resultDetaillForm = ref("resultDetaillForm");
let total = ref(0);
const props = defineProps({});
const data = reactive({
  queryParams: {
    pageNumber: 1,
    pageSize: 10,
    id: undefined,
    name: undefined,
    useStatus: undefined,
    purpose: undefined,
    delivery: undefined,
    productTeamId: undefined,
    startDate: undefined,
    endDate: undefined,
  },
});
const { queryParams } = toRefs(data);
const nodeIdProps = reactive({
  multiple: true,
  label: "name",
  value: "id",
  // key:'value',
  children: "children",
});
const useList = ref([
  {
    key: 1,
    label: "审核",
    value: 1,
  },
  {
    key: 2,
    label: "投放",
    value: 2,
  },
]);
const enabledList = ref([
  {
    label: "开启",
    value: true,
  },
  {
    label: "关闭",
    value: false,
  },
]);

// 列名
let columns = ref([
  {
    prop: "id",
    label: "产品组页面集ID",
    fixed: "left",
    align: "center",
  },
  { prop: "name", label: "产品组页面集名称" },
  { prop: "purposeName", label: "用途" },
  { prop: "deliveryMethod", label: "投放方式" },
  { prop: "deliveryPosition", label: "投放版位" },
  { prop: "name1", label: "组合详情" },
  { prop: "productTeamName", label: "所属产品组" },
  { prop: "remark", label: "备注" },
  { prop: "useStatus", label: "使用状态" },
  { prop: "createdAt", label: "创建时间" },
  {
    prop: "operator",
    label: "操作",
    fixed: "right",
    align: "center",
    width: 260,
  },
]);
// 从缓存激活时重新加载
onActivated(() => {
  getList();
});
onMounted(() => {
  getList();
});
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
let queryType = ref(route.query || undefined);
if (queryType.value.currentType == "jump") {
  /** 产品组管理-产品组合页面集（查看） 跳转 */
  let groupId = [parseInt(queryType.value.groupId)];
  /** 赋值所属产品组-进行搜索*/ 
  queryParams.value.productTeamId = groupId;
}

const setDataAdd = (data, type) => {
  router.push({
    name: "productGroupPageAdd",
    query: {
      currentType: type,
      id: 0,
    },
  });
};
// 编辑
const setDataEdit = (row) => {
  router.push({
    name: "productGroupPageEdit",
    query: {
      id: row.id,
    },
  });
};
// 复制功能
const setDataCopy = (data, type) => {
  let text = type == "1" ? "复制功能" : "";
  proxy.$modal
    .confirm(`确认要使用${text}吗?`)
    .then(async () => {
      router.push({
        name: "productGroupPageAdd",
        query: {
          currentType: "copy",
          id: data.id,
        },
      });
    })
    .catch(function () {
      proxy.$modal.msg("已取消复制功能");
    });
};
/**状态*/
const handleUsageStatus = (row) => {
  const text = row.useStatus ? "启用" : "停用";
  proxy.$modal
    .confirm('确认要"' + text + '""' + row.name + '"使用状态吗?')
    .then(function () {
      return getProductTeamPageStatus({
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
/** 重置按钮操作 */
const resetQuery = () => {
  dateRange.value = [];
  (queryParams.value = {
    pageNumber: 1,
    pageSize: 10,
    id: undefined,
    name: undefined,
    useStatus: undefined,
    purpose: undefined,
    delivery: undefined,
    productTeamId: undefined,
    startDate: undefined,
    endDate: undefined,
  }),
    handleQuery();
};
// 查看组合详情
const viewsGroupPages = async (data) => {
  try {
    let res = await getProductTeamInfo(data.id);
    messageInfo.value = res.data.pages;
    isDialogVisible.value = true;
  } catch (error) {
    console.log(error);
  }
};
// 列表查询
const getList = async () => {
  if (dateRange.value && dateRange.value.length > 0) {
    queryParams.value.startDate = proxy
      .$dayjs(dateRange.value[0])
      .format("YYYY-MM-DD");
    queryParams.value.endDate = proxy
      .$dayjs(dateRange.value[1])
      .format("YYYY/MM/DD 23:59:59");
  }

  // 创建一个新对象用于发送请求，避免修改原始 queryParams
  const params = { ...queryParams.value };
  // 只有当数组不为空时才传递这些参数
  if (
    !Array.isArray(params.productTeamId) ||
    params.productTeamId.length === 0
  ) {
    delete params.productTeamId;
  }

  if (!Array.isArray(params.purpose) || params.purpose.length === 0) {
    delete params.purpose;
  }

  // if (!Array.isArray(params.useStatus) || params.useStatus.length === 0) {
  //   delete params.useStatus;
  // }
  let res = await getProductTeamList(params);
  let { data, pageInfo } = res.data;
  // tableData.value = data;
  tableData.value =
    data &&
    data.map((item) => {
      return {
        ...item,
        deliveryMethod: arrayToString(item.deliveryMethod),
        deliveryPosition: arrayToString(item.deliveryPosition),
      };
    });

  total.value = pageInfo.total;
};

// 取消弹框
const handleDialogCancel = () => {
  isDialogVisible.value = false;
};
const handleDialogBeforeClose = (done) => {
  handleDialogCancel();
  done();
};
</script>
<style lang="scss">
.input200 {
  width: 200px;
}
</style>
