<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true">
      <el-form-item label="商品名称">
        <el-input clearable v-model="queryParams.goodsName" placeholder="请输入" class="input200"></el-input>
      </el-form-item>
      <el-form-item label="商品标签">
        <el-select multiple filterable v-model="queryParams.tagFilter" placeholder="请选择" clearable @change="handleChange"
          class="input200">
          <el-option v-for="dict in GOODTAGS" :key="dict.id" :label="dict.name" :value="dict.id" />
        </el-select>
      </el-form-item>
      <el-form-item label="长生保状态">
        <el-select v-model="queryParams.csbStatus" placeholder="请选择" clearable class="input200">
          <el-option v-for="dict in GOODTSTATUS" :key="dict.id" :label="dict.name" :value="dict.id" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="queryParams.status" placeholder="请选择" clearable class="input200">
          <el-option v-for="dict in GOODTSTATUS" :key="dict.id" :label="dict.name" :value="dict.id" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="getList">查询</el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <TablePaginations height="800px" :tableData="tableData" :columns="columns" :total="total"
      :currentPage="queryParams.pageNumber" :pageSize="queryParams.pageSize" @changeTableData="changeTableData">
      <template #operator="scope">
        <el-button type="primary" link icon="Edit" @click="handleEdit(scope.slotProps, 'edit')">编辑</el-button>
      </template>
      <!-- 封面图 -->
      <template #goodsCover="scope">
        <img style="width: 50px;height: 50px;" :src="scope.slotProps.goodsCover" alt="">
      </template>
      <!-- 长生保状态 -->
      <template #csbStatusText="scope">
        <el-switch v-model="scope.slotProps.csbStatusText" @change="handleStatus(scope.slotProps)" />
      </template>
      <!-- 滴三方状态 -->
      <template #statusText="scope">
        <el-switch disabled v-model="scope.slotProps.statusText" />
      </template>
      <!-- goodsName -->
      <!-- <template #goodsName="scope">
        <div v-if="scope.slotProps.goodsName.length > 11">
          <el-tooltip class="item" effect="dark" :content="scope.slotProps.goodsName" placement="top-start">
            <div>{{ scope.slotProps.goodsName.slice(0, 11) + '...'}}</div>
          </el-tooltip>
        </div>
        <div v-else>{{ scope.slotProps.goodsName }}</div>
      </template> -->
      <!-- attrTagsStr标签 -->
      <!-- <template #attrTagsStr="scope">
        <div v-if="scope.slotProps.attrTagsStr.length > 30">
          <el-tooltip class="item" effect="dark" :content="scope.slotProps.attrTagsStr" placement="top-start">
            <div>{{ scope.slotProps.attrTagsStr.slice(0, 30) + '...'}}</div>
          </el-tooltip>
        </div>
        <div v-else>{{ scope.slotProps.attrTagsStr }}</div>
      </template> -->
    </TablePaginations>

  </div>
</template>
<!--短险-->
<script setup name="GoodManage">
import { getGoodsList, updateGoods } from "@/api/shopH5/goods";
import { ref, onMounted, nextTick } from "vue";
import { useRouter } from 'vue-router';
import { GOODTAGS, GOODTSTATUS } from "@/utils/enumShop";
import { parseFlagToTags, composeTagsToFlag } from "@/utils/flagToTags";
const router = useRouter();
const { proxy } = getCurrentInstance();
const tableData = ref([]); //列表数据
let total = ref(0);
const props = defineProps({});
const data = reactive({
  queryParams: {
    pageNumber: 1,
    pageSize: 10,
    goodsName: undefined, //商品名称
    tagFilter: undefined, //标签
    csbStatus: undefined,//长生保状态
    status: undefined,//状态
  },
});
const { queryParams } = toRefs(data);
let title = ref('')
// 列名
let columns = ref([
  { prop: "goodsId", label: "商品编码" },
  { prop: "goodsName", label: "商品名称" },
  { prop: "goodsCover", label: "封面图" },
  { prop: "sort", label: "排序" },
  { prop: "attrTagsStr", label: "商品标签",width:'220' },
  { prop: "csbStatusText", label: "长生保状态" },
  { prop: "statusText", label: "状态" },
  { prop: "createdTime", label: "创建时间" },
  {
    prop: "operator",
    label: "操作",
    fixed: "right",
    align: "center",
  },
]);
onMounted(() => {
  getList();
});
/** 重置按钮操作 */
function resetQuery() {
  queryParams.value = {
    pageNumber: 1,
    pageSize: 10,
    goodsName: undefined, //商品名称
    tagFilter: undefined, //标签
    csbStatus: undefined,//状态
    status: undefined,
  }
  getList();
}
// 详情/编辑
function handleEdit(row, type) {
  router.push({
    name: "goodDetail",
    query: { goodsId: row.goodsId, type },
  });
}

const changeTableData = (pageNum, pageSize) => {
  queryParams.value.pageNumber = pageNum;
  queryParams.value.pageSize = pageSize;
  getList();
};
// 列表查询
const getList = async () => {
  console.log(queryParams.value.tagFilter, 'queryParams');
  console.log();
  let tagFilter = queryParams.value.tagFilter ? composeTagsToFlag(queryParams.value.tagFilter) : undefined;
  console.log(tagFilter,'tagFilter');
  console.log(queryParams.value.tagFilter,'tagFilter---');
  
  let res = await getGoodsList({
    ...queryParams.value,
    tagFilter: queryParams.value.tagFilter&&queryParams.value.tagFilter.length == 0 ?  '' : tagFilter, // 商品标签
  });
  let { data, pageInfo } = res.data
  if (data && data.length) {
    tableData.value = data.map((item) => {
      let tags = parseFlagToTags(item.attrTags)
      return {
        ...item,
        attrTagsStr: tags && tags.length > 0 ? tags.map((item) => {
          return item.name
        }).join(',') : "",
        csbStatusText: item.csbStatus ? true : false, // 长生保上下架状态
        statusText: item.status ? true : false, // 上下架状态
      };
    })
  } else {
    tableData.value = [];
  }
  // console.log(tableData.value, 'tableData.value');

  total.value = pageInfo.total;
};
const handleDialogCancel = () => {
  isDialogVisible.value = false;
  isDialogRelationVisible.value = false
  isDialogRateVisible.value = false
};

// 重启开关
const handleStatus = (row) => {
  console.log(row, 'row');
  if (!row.statusText&&!row.csbStatus) {
    proxy.$ElMessage.info('第三方产品为下架状态，不可更改状态！')
    getList();
    return;
  }
  proxy.$ElMessageBox.confirm(`确定要${row.csbStatus == 0 ? '上架' : '下架'}该商品吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    updateGoods({
      goodsId: row.goodsId,
      attrTags: row.attrTags,
      sort: row.sort,
      csbStatus: row.csbStatus == 1 ? 0 : 1
    }).then((res) => {
      getList();
    })
  }).catch(() => { 
    getList();
  });


};
</script>

<style lang="scss">
.input200 {
  width: 200px;
}
</style>