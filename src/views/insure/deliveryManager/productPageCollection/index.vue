<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryRef"
      :inline="true"
      label-width="88px"
    >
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
      <el-form-item label="页面集版本ID" :label-width="118">
        <el-input
          v-model="queryParams.id"
          placeholder="请输入"
          class="input200"
          type="number"
        ></el-input>
      </el-form-item>
      <el-form-item label="页面集版本名称" :label-width="118">
        <el-input
          v-model="queryParams.versionName"
          placeholder="请输入"
          class="input200"
        ></el-input>
      </el-form-item>
      <el-form-item label="保司简称">
        <el-select
          v-model="queryParams.insurerId"
          placeholder="请选择"
          clearable
          class="input200"
          multiple
        >
          <el-option
            v-for="dict in enumStore.companyDict"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="用途">
        <el-select
          v-model="queryParams.purpose"
          placeholder="请选择"
          clearable
          class="input200"
          multiple
        >
          <el-option
            v-for="dict in useList"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="经代简称">
        <el-select
          v-model="queryParams.agentId"
          placeholder="请选择"
          clearable
          class="input200"
          multiple
        >
          <el-option
            v-for="dict in enumStore.agentDict"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="所属主产品">
        <el-select
          v-model="queryParams.mainProductId"
          placeholder="请选择"
          clearable
          filterable
          class="input200"
          multiple
        >
          <el-option
            v-for="dict in enumStore.productDict"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="子产品">
        <el-select
          v-model="queryParams.subProductId"
          placeholder="请选择"
          clearable
          filterable
          class="input200"
          multiple
        >
          <el-option
            v-for="dict in enumStore.subproductDict"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="路由地址">
        <el-input
          v-model="queryParams.routeAddress"
          placeholder="请输入"
          class="input200"
        ></el-input>
      </el-form-item>
      <el-form-item label="版本路由">
        <el-input
          v-model="queryParams.versionRoute"
          placeholder="请输入"
          class="input200"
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
        <el-col :span="1.5">
          <el-button
            type="primary"
            icon="Plus"
            plain
            @click="setDataAdd({}, 'add')"
            >新增页面集版本</el-button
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
      @selectChange="handleSelectionChange"
    >
      <template #operator="scope">
        <el-button
          type="primary"
          link
          icon="Edit"
          @click="setDataAdd(scope.slotProps, 'edit')"
          >编辑</el-button
        >
        <el-button
          type="primary"
          link
          icon="DocumentCopy"
          @click="setDataCopy(scope.slotProps, '1')"
          >复制</el-button
        >
      </template>
      <template #subProductName="scope">
        <div>{{ scope.slotProps.subProductName }}</div>
        <div>
          ID：{{ scope.slotProps.subProductId }}
          <el-icon
            v-if="scope.slotProps.subProductId"
            @click="copyBtnES(scope.slotProps.subProductId)"
            style="margin-left: 4px; cursor: pointer; color: #5b9bd5"
          >
            <CopyDocument />
          </el-icon>
        </div>
      </template>
      <template #mainProductName="scope">
        <div>code:{{ scope.slotProps.mainProductName }}</div>
        <div>
          ID：{{ scope.slotProps.mainProductId }}
          <el-icon
            v-if="scope.slotProps.mainProductId"
            @click="copyBtnES(scope.slotProps.mainProductId)"
            style="margin-left: 4px; cursor: pointer; color: #5b9bd5"
          >
            <CopyDocument />
          </el-icon>
        </div>
      </template>
      <!-- <template #id="scope">
        <span
          style="color: #409eff; cursor: pointer"
          @click="setDataDetail(scope.slotProps, 'detail')"
          >{{ scope.slotProps.id }}</span
        >
      </template> -->
    </TablePaginations>
    <CustomDialog
      v-if="isDialogVisible"
      v-model:visible="isDialogVisible"
      :title="title"
      width="900px"
      @confirm="handleDialogConfirm"
      @cancel="handleDialogCancel"
      :before-close="handleDialogBeforeClose"
      confirmText="提交"
    >
      <addship
        ref="addSendForm"
        @formData="formDataFun"
        :id="messageInfoId"
        :currentType="currentType"
      ></addship>
    </CustomDialog>
  </div>
</template>
<!--短险-->
<script setup name="productPageCollection">
import {
  productPageCollection,
  addProductPageCollection,
} from "@/api/insure/inner.js";
import { copyBtn } from "@/utils/index";
import addship from "./component/addship.vue";
import { ref, onMounted, nextTick } from "vue";
import { useRouter } from "vue-router";
import useEnumStore from "@/store/modules/enums.js";
import { arrayToString } from "@/utils/ruoyi";
const enumStore = useEnumStore();
const router = useRouter();
const { proxy } = getCurrentInstance();
const tableData = ref([]); //列表数据
const dateRange = ref([]);
const addSendForm = ref("addSendForm");
let total = ref(0);
const props = defineProps({});
const data = reactive({
  queryParams: {
    pageNumber: 1,
    pageSize: 10,
    subProductId: undefined,
    subProductCode: undefined,
    subProductSchemeCode: undefined,
    subProductName: undefined,
    policyName: undefined,
    mainProductId: undefined,
    insurerId: undefined,
    purpose: undefined,
  },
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
const { queryParams } = toRefs(data);
const isDialogVisible = ref(false);
let messageInfoId = ref(null);
const subtitle = ref("页面集版本"); //副标题
let title = ref("");
// 列名
let columns = ref([
  {
    prop: "id",
    label: "页面集版本ID",
    fixed: "left",
    align: "center",
    width: "110",
  },
  { prop: "versionName", label: "页面集版本名称" },
  {
    prop: "insurerName",
    label: "保司简称",
    showOverflowTooltip: true,
  },
  { prop: "agentName", label: "经代简称" },
  { prop: "subProductName", label: "子产品" },
  { prop: "mainProductName", label: "所属主产品" },
  { prop: "purposeName", label: "用途" },
  { prop: "routeAddress", label: "路由地址" },
  { prop: "versionRoute", label: "版本路由" },
  { prop: "remark", label: "备注" },
  { prop: "createdAt", label: "创建时间" },
  {
    prop: "operator",
    label: "操作",
    fixed: "right",
    align: "center",
    width: 180,
  },
]);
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
    title.value = `新增${subtitle.value}`;
  } else {
    title.value = `编辑${subtitle.value}`;
    currentType.value = "edit";
  }
  messageInfoId.value = data.id;
  isDialogVisible.value = true;
};
/** 重置按钮操作 */
function resetQuery() {
  (queryParams.value = {
    pageNumber: 1,
    pageSize: 10,
    subProductId: undefined,
    subProductCode: undefined,
    subProductSchemeCode: undefined,
    subProductName: undefined,
    policyName: undefined,
    mainProductId: undefined,
    insurerId: undefined,
    purpose: undefined,
    startDate: undefined,
    endDate: undefined,
  }),
    (dateRange.value = []);
  handleQuery();
}
// 列表查询
const getList = async () => {
  if(!queryParams.value.id)  queryParams.value.id = undefined
  if (dateRange.value.length > 0) {
    queryParams.value.startDate = proxy
      .$dayjs(dateRange.value[0])
      .format("YYYY-MM-DD");
    queryParams.value.endDate = proxy
      .$dayjs(dateRange.value[1])
      .format("YYYY-MM-DD 23:59:59");
  }
  let res = await productPageCollection(queryParams.value);
  let { data, pageInfo } = res.data;
  tableData.value =
    data &&
    data.map((item) => {
      return {
        ...item,
        purposeName: arrayToString(item.purposeName),
      };
    });
  total.value = pageInfo.total;
};
// 复制功能
const setDataCopy = (data, type) => {
  proxy.$modal
    .confirm(`确认要使用复制功能吗?`)
    .then(async () => {
      title.value = `新增${subtitle.value}`;
      currentType.value = "copy";
      messageInfoId.value = data.id;
      isDialogVisible.value = true;
    })
    .catch(function () {
      proxy.$modal.msgInfo("已取消复制功能");
    });
};
const copyBtnES = (val) => {
  proxy.$modal.msgSuccess("复制成功");
  return copyBtn(val);
};

const formDataFun = async (data) => {
  console.log(data, "---===");
  let res = await addProductPageCollection(data);
  console.log(res);
  if (res.success) {
    proxy.$ElMessage({ message: "成功", type: "success" });
    isDialogVisible.value = false;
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

<style lang="scss">
.input200 {
  width: 200px;
}
</style>
