<template>
  <div class="resultDetaill">
    <div
      style="width: 100%; display: flex; align-items: center"
      v-for="(group, Rindex) in groupedList"
      :key="Rindex"
    >
      <div class="module">模块{{ Rindex + 1 }}</div>
      <TablePaginations
        style="flex: 1; margin-top: 16px"
        :default-expand-all="true"
        :tableData="group"
        :current-index="Rindex"
        :columns="columns"
        :height="'auto'"
        :hasPagination="false"
        width="100%"
        :tree-props="{
          children: 'productTeamNodes',
          hasChildren: 'hasChildren',
        }"
        ><template #minAge="scope">
          {{ scope.slotProps.minAge }} -{{ scope.slotProps.maxAge }}岁
        </template>
        <template #expand="scope">
          <div
            v-if="
              scope.slotProps.productTeamNodes && scope.slotProps.productTeamNodes.length > 0
            "
          >
            <el-table
              :data="scope.slotProps.productTeamNodes"
              style="margin-left: 40px"
            >
              <el-table-column prop="subProductName" label="子产品" />
              <el-table-column prop="minAge" label="投放被保人年龄">
                <template #default="scope">
                    {{ scope.row.minAge }} -{{ scope.row.maxAge }}岁
                  </template>
              </el-table-column>
              <el-table-column prop="ageScope" label="产品被保人年龄" />
              <el-table-column prop="insuranceCompany" label="保司" />
              <el-table-column prop="categoryName" label="品类" />
              <el-table-column prop="relationName" label="产品关系" />
            </el-table>
          </div>
        </template>
      </TablePaginations>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch, onMounted } from "vue";
import {
  productTeamGetId
} from '@/api/insure/inner.js'
const props = defineProps({
  infoId: {
    type: [String, Number],
    default: '',
  },
});

let pageList = ref([])
let groupedList = ref([])  // 分组后的列表
const columns = ref([
  { type: "expand" },
  { prop: "mainProductName", label: "主产品" },
  { prop: "subProductName", label: "子产品" },
  { prop: "minAge", label: "投保人年龄", width: 230 },
  { prop: "ageScope", label: "被保人年龄" },
  { prop: "insuranceCompany", label: "保司" },
  { prop: "categoryName", label: "品类" },
  { prop: "relationName", label: "产品关系" },
]);
// 按moduleSort分组处理数据
const groupByModuleSort = (data) => {
  // 创建一个Map用于分组，key为moduleSort，value为对应的数据数组
  const groupMap = new Map()
  data.forEach(item => {
    // 处理moduleSort为0的情况，默认归为最后一组
    const sortKey = item.moduleSort || Infinity
    if (!groupMap.has(sortKey)) {
      groupMap.set(sortKey, [])
    }
    groupMap.get(sortKey).push(item)
  })
  
  // 将Map转换为数组并按moduleSort排序
  return Array.from(groupMap.entries())
    .sort(([keyA], [keyB]) => keyA - keyB)  // 按moduleSort升序排列
    .map(([_, items]) => items)  // 只保留分组数据，去掉排序键
}

const getInfo = async () => {
  try {
    const res = await productTeamGetId(props.infoId)
    pageList.value = res.data?.productTeamNodes || []
    // 对数据进行分组
    groupedList.value = groupByModuleSort(pageList.value)
  } catch (error) {
    console.error("获取产品组详情失败:", error)
  }
}
onMounted(() => {
  getInfo();
});
</script>

<style>
.module{
  width: 100px;
  text-align: center;
}
</style>
