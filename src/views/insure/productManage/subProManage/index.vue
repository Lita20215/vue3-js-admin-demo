<template>
  <div class="app-container">
    <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
      <el-tab-pane label="短险" name="shortTerm" />
      <el-tab-pane label="赠险" name="complimentary" />
    </el-tabs>
    <el-form :model="queryParams" ref="queryRef" :inline="true" label-width="108px">
      <el-form-item label="创建时间" style="width: 308px">
        <el-date-picker v-model="dateRange" value-format="YYYY-MM-DD" type="daterange" range-separator="-" @clear="handleClear"
          start-placeholder="开始日期" end-placeholder="结束日期" clearable></el-date-picker>
      </el-form-item>
      <el-form-item label="子产品ID">
        <el-input v-model="queryParams.subProductId" placeholder="请输入" class="input200" type="number"></el-input>
      </el-form-item>
      <el-form-item label="产品code">
        <el-input v-model="queryParams.subProductCode" placeholder="请输入" class="input200"></el-input>
      </el-form-item>
      <el-form-item label="产品方案号">
        <el-input v-model="queryParams.subProductSchemeCode" placeholder="请输入" class="input200"></el-input>
      </el-form-item>
      <el-form-item label="子产品名称">
        <el-input v-model="queryParams.subProductName" placeholder="请输入" class="input200"></el-input>
      </el-form-item>
      <el-form-item label="电子保单名称">
        <el-input v-model="queryParams.policyName" placeholder="请输入" class="input200"></el-input>
      </el-form-item>
      <el-form-item label="所属主产品">
        <el-select v-model="queryParams.mainProductId" placeholder="请选择" clearable class="input200" multiple>
          <el-option v-for="dict in enumStore.productDict" :key="dict.value" :label="dict.label" :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="保司简称">
        <el-select v-model="queryParams.insuranceCompanyId" placeholder="请选择" clearable class="input200" multiple>
          <el-option v-for="dict in enumStore.companyDict" :key="dict.value" :label="dict.label" :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="经代简称">
        <el-select v-model="queryParams.insuranceAgentId" placeholder="请选择" clearable class="input200" multiple>
          <el-option v-for="dict in enumStore.agentDict" :key="dict.value" :label="dict.label" :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="二级品类" v-if="activeName == 'shortTerm'">
        <el-select v-model="queryParams.insuranceCategoryId" placeholder="请选择" clearable class="input200" multiple>
          <el-option v-for="dict in enumStore.categoryDict2" :key="dict.value" :label="dict.label" :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="可保类型" v-if="activeName == 'shortTerm'">
        <el-select v-model="queryParams.insurableType" placeholder="请选择" clearable class="input200" multiple>
          <el-option v-for="dict in enumStore.typeDict" :key="dict.value" :label="dict.label" :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="缴费方式" v-if="activeName == 'shortTerm'">
        <el-select v-model="queryParams.paymentMethod" placeholder="请选择" clearable class="input200" multiple>
          <el-option v-for="dict in enumStore.paymentDict" :key="dict.value" :label="dict.label" :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="使用状态">
        <el-select v-model="queryParams.useStatus" placeholder="请选择" clearable class="input200">
          <el-option v-for="dict in enumStore.statusDict" :key="dict.value" :label="dict.label" :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery">查询</el-button>
        <el-button icon="Refresh" @click="resetQuery(1)">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <div class="end">
        <el-col :span="1.5">
          <el-button type="primary" icon="Plus" plain @click="setDataAdd({}, 'add')">新增子产品</el-button>
        </el-col>
      </div>
    </el-row>
    <el-tabs v-model="activeName1" class="demo-tabs" @tab-click="handleClick1" v-if="activeName == 'shortTerm'">
      <el-tab-pane label="全部" name="1" />
      <el-tab-pane label="保司提供" name="2" />
      <el-tab-pane label="运营创建" name="3" />
    </el-tabs>
    <TablePaginations :tableData="tableData" :columns="activeName == 'shortTerm' ? columns : columns2" :total="total"
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" :currentPage="queryParams.pageNumber"
      :pageSize="queryParams.pageSize" @changeTableData="changeTableData" @selectChange="handleSelectionChange">
      <template #operator="scope">
        <el-button type="primary" link icon="Edit" @click="setDataEdit(scope.slotProps, 'edit')">编辑</el-button>
        <el-button type="primary" link icon="View" @click="setDataRate(scope.slotProps)">费率表</el-button>
        <el-button type="primary" link icon="DocumentCopy" @click="setDataCopy(scope.slotProps, '1')">复制</el-button>
        <el-button type="primary" link icon="DocumentCopy"
          v-if="activeName == 'shortTerm' && !queryParams.isOperationalCreated"
          @click="setDataCopy(scope.slotProps, '2')">创建运营产品</el-button>
      </template>
      <template #useStatus="scope">
        <el-switch v-model="scope.slotProps.useStatus" @change="handleBnFile(scope.slotProps)"></el-switch>
      </template>
      <template #productCode="scope">
        <div>code:{{ scope.slotProps.productCode }}
          <el-icon v-if="scope.slotProps.productCode" @click="copyBtnES(scope.slotProps.productCode)"
            style="margin-left: 4px; cursor: pointer; color: #5b9bd5">
            <CopyDocument />
          </el-icon>
        </div>
        <div>方案号：{{ scope.slotProps.schemeCode }}
          <el-icon v-if="scope.slotProps.schemeCode" @click="copyBtnES(scope.slotProps.schemeCode)"
            style="margin-left: 4px; cursor: pointer; color: #5b9bd5">
            <CopyDocument />
          </el-icon>
        </div>
      </template>
      <template #relation="scope">
        <span style="color:#409EFF;cursor: pointer;" @click="handRelation(scope.slotProps)">查看</span>
      </template>
      <template #id="scope">
        <span style="color:#409EFF;cursor: pointer;" @click="setDataDetail(scope.slotProps, 'detail')">{{
          scope.slotProps.id
          }}</span>
      </template>
    </TablePaginations>
    <CustomDialog v-if="isDialogVisible" v-model:visible="isDialogVisible" :title="title" width="800px"
      :isCancelBtn="false" :isConfirmBtn="false" @cancel="handleDialogCancel" :before-close="handleDialogBeforeClose">
      <relation-list ref="relation" :id="messageInfo.id" v-if="isDialogRelationVisible" />
      <rate-list ref="rate" :id="messageInfo.id" v-if="isDialogRateVisible" />
    </CustomDialog>
  </div>
</template>
<!--短险-->
<script setup name="subProManage">
import { subProductsList, updateEnable, getDataCopy } from "@/api/insure/subProduct";
import { copyBtn } from "@/utils/index";
import relationList from "./component/relation.vue";
import rateList from "./component/rate.vue";
import { ref, onMounted, nextTick, onActivated } from "vue";
import { useRouter } from 'vue-router';
import useEnumStore from "@/store/modules/enums.js";
const enumStore = useEnumStore();
const router = useRouter();
const { proxy } = getCurrentInstance();
const tableData = ref([]); //列表数据
const activeName1 = ref('1')
const activeName = ref('shortTerm')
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
    subProductId: undefined,
    subProductCode: undefined,
    subProductSchemeCode: undefined,
    subProductName: undefined,
    policyName: undefined,
    mainProductId: undefined,
    insuranceCompanyId: undefined,
    insuranceAgentId: undefined,
    insuranceCategoryId: undefined,
    insurableType: undefined,
    paymentMethod: undefined,
    useStatus: undefined,
    subProductType: 2,
  },
});
const { queryParams } = toRefs(data);
const isDialogVisible = ref(false);
const isDialogRelationVisible = ref(false);
const isDialogRateVisible = ref(false);
// const isDialogDetailVisible = ref(false);
let title = ref('')
// 列名
let columns = ref([
  {
    prop: "id", label: "子产品ID", fixed: "left",
    align: "center"
  },
  { prop: "productCode", label: "子产品编号", width: 230 },
  { prop: "subProductName", label: "子产品名称", width: 130, showOverflowTooltip: true },
  { prop: "policyName", label: "电子保单名称", width: 130 },
  { prop: "mainProductName", label: "所属主产品", width: 130 },
  { prop: "insuranceCompany", label: "保司简称" },
  { prop: "insuranceAgentName", label: "经代简称" },
  { prop: "relation", label: "产品关系" },
  { prop: "paymentMethodName", label: "缴费方式" },
  { prop: "insuranceCategoryName", label: "二级品类" },
  { prop: "insurableTypeName", label: "可保类型" },
  { prop: "useStatus", label: "使用状态" },
  { prop: "createdAt", label: "创建时间" },
  {
    prop: "operator",
    label: "操作",
    fixed: "right",
    align: "center",
    width: 380,
  },
]);
let columns2 = ref([
  {
    prop: "id", label: "子产品ID", fixed: "left",
    align: "center"
  },
  { prop: "schemeCode", label: "子产品编号" },
  { prop: "subProductName", label: "子产品名称" },
  { prop: "policyName", label: "电子保单名称" },
  { prop: "mainProductName", label: "所属主产品" },
  { prop: "insuranceCompany", label: "保司简称" },
  { prop: "insuranceAgentName", label: "经代简称" },
  { prop: "paymentMethodName", label: "缴费方式" },
  { prop: "useStatus", label: "使用状态" },
  { prop: "createdAt", label: "创建时间" },
  {
    prop: "operator",
    label: "操作",
    fixed: "right",
    align: "center",
    width: 380,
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
  resetQuery(2)
  activeName.value = props.name
  queryParams.value.subProductType = props.name == 'shortTerm' ? 2 : 1
  if (props.name == 'complimentary') {
    queryParams.value.isOperationalCreated = undefined
  } else {
    activeName1.value = '1'
  }
  getList()
}
// 切换tabs2
const handleClick1 = ({ props }) => {
  activeName1.value = props.name
  queryParams.value.isOperationalCreated = (activeName.value == 'shortTerm' && activeName1.value == '1') ? undefined : (activeName.value == 'shortTerm' && activeName1.value == '3') ? true : false
  getList()
}
/** 多选框选中数据 */
const handleSelectionChange = (selection) => {
  ids.value = selection.map((item) => item.id);
};
const changeTableData = (pageNumber, pageSize) => {
  queryParams.value.pageNumber = pageNumber;
  queryParams.value.pageSize = pageSize;
  getList();
};
// 处理关系
const handRelation = (data) => {
  isDialogRateVisible.value = false;
  messageInfo.value = data
  title.value = '产品关系'
  isDialogRelationVisible.value = true;
  isDialogVisible.value = true;
}
// 查看费率
const setDataRate = (data) => {
  isDialogRelationVisible.value = false;
  messageInfo.value = data
  title.value = '费率'
  isDialogVisible.value = true;
  isDialogRateVisible.value = true;
}
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNumber = 1;
  getList();
}
// 设置新增  && 编辑
let currentType = ref("add");
const setDataAdd = (data, type) => {
  router.push({
    name: 'productAdd',
    query: {
      insureType: activeName.value == 'shortTerm' ? '2' : '1',
      currentType: type,
      subProductId: 0
    }
  });
};
const setDataEdit = (data, type) => {
  router.push({
    name: 'productEdit',
    query: {
      insureType: activeName.value == 'shortTerm' ? '2' : '1',
      currentType: type,
      subProductId: data.id
    }
  });
};
const setDataDetail = (data, type) => {
  router.push({
    name: 'productDetail',
    query: {
      insureType: activeName.value == 'shortTerm' ? '2' : '1',
      currentType: type,
      subProductId: data.id
    }
  });
};
/** 重置按钮操作 */
function resetQuery(type) {
  queryParams.value = {
    pageNumber: 1,
    pageSize: 10,
    startDate: undefined,
    endDate: undefined,
    subProductId: undefined,
    subProductCode: undefined,
    subProductSchemeCode: undefined,
    subProductName: undefined,
    policyName: undefined,
    mainProductId: undefined,
    insuranceCompanyId: undefined,
    insuranceAgentId: undefined,
    insuranceCategoryId: undefined,
    insurableType: undefined,
    paymentMethod: undefined,
    useStatus: undefined,
    subProductType: 2,
    isOperationalCreated:queryParams.value.isOperationalCreated
  },
  dateRange.value = [];
  activeName.value = 'shortTerm'
  if (type == 1) {
    handleQuery();
  }

}
// 列表查询
const getList = async () => {
  if(!queryParams.value.subProductId) queryParams.value.subProductId = undefined
  if (dateRange.value?.length > 0) {
    queryParams.value.startDate = proxy
      .$dayjs(dateRange.value?.[0])
      .format("YYYY-MM-DD");
    queryParams.value.endDate = proxy
      .$dayjs(dateRange.value?.[1])
      .format("YYYY-MM-DD 23:59:59");
  } else { 
    queryParams.value.startDate = undefined
    queryParams.value.endDate = undefined
  }
  let res = await subProductsList(queryParams.value);
  let { data, pageInfo } = res.data
  tableData.value = data
  total.value = pageInfo.total;
};
const handleDialogCancel = () => {
  isDialogVisible.value = false;
  isDialogRelationVisible.value = false
  isDialogRateVisible.value = false
};

const handleDialogBeforeClose = (done) => {
  handleDialogCancel();
  // 可以在这里添加关闭前的逻辑，比如确认
  done(); // 调用 done() 来关闭对话框
};
// 复制功能
const setDataCopy = (data, type) => {
  let text = type == '1' ? '复制功能' : '运营创建'
  proxy.$modal
    .confirm(`确认要使用${text}吗?`)
    .then(async () => {
      if (type == '1' && activeName1.value == '3') { 
        type = 2
      }
      if (activeName1.value == '1') { 
        if (type == '2') {
          type = 2
        } else { 
          type = 0
        }
        
      }
  

      let res = await getDataCopy(data.id, type)
      router.push({
        name: 'productAdd',
        query: {
          insureType: activeName.value == 'shortTerm' ? '2' : '1',
          currentType: 'edit',
          subProductId: res.data.id,
          currentCopyType: type
        }
      });
    })
    .catch(function() {
      proxy.$modal.msgInfo("已取消复制功能");
    });
}
// 重启开关
const handleBnFile = async (row) => {
  console.log(row, 'rowww')
  let text = row.useStatus ? "启用" : "停用";
  proxy.$modal
    .confirm('确认要"' + text + row.subProductName + '"使用状态吗?')
    .then(function() {
      return updateEnable({
        id: row.id,
        enable: row.useStatus,
      });
    })
    .then(() => {
      proxy.$modal.msgSuccess(text + "成功");
    })
    .catch(function() {
      row.useStatus = !row.useStatus;
    });
};
const copyBtnES = (val) => {
  proxy.$modal.msgSuccess("复制成功");
  return copyBtn(val);
}
const handleClear = () => { 
  dateRange.value = []
  getList();
}
</script>

<style lang="scss">
.input200 {
  width: 200px;
}
</style>
