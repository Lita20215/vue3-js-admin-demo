<template>
  <div class="relation-container">
    <div>{{ obj.subProductName }}（ID：{{obj.subProductId}}/方案号：{{obj.schemeCode}}）</div>
    <div v-if="hasData">
      <!-- <div v-if="1 == 1"> -->
      
      <h4>升级关系</h4>
      <el-table :data="upgradeTableData">
        <el-table-column prop="relationSubProductName	" label="关联子产品">
          <template #default="scope">
            <div>{{ scope.row.relationSubProductName	 }}</div>
            <div>ID:{{ scope.row.relationSubProductId }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="relationMainProductName" label="关联主产品">
          <template #default="scope">
            <div>{{ scope.row.relationMainProductName }}</div>
            <div>ID:{{ scope.row.relationMainProductId }}</div>
          </template>
        </el-table-column>
      </el-table>
      <h4>续保关系</h4>
      <el-table :data="renewalTableData">
        <el-table-column prop="relationAgentName" label="关联经代" />
        <el-table-column prop="relationSubProductName" label="关联子产品">
          <template #default="scope">
            <div>{{ scope.row.relationSubProductName }}</div>
            <div>ID:{{ scope.row.relationSubProductId }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="relationMainProductName" label="关联主产品">
          <template #default="scope">
            <div>{{ scope.row.relationMainProductName }}</div>
            <div>ID:{{ scope.row.relationMainProductId }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="renewablePeriod" label="可续保时间" />
      </el-table>
      <h4>搭售关系</h4>
      <el-table :data="tyingSaleTableData">
        <el-table-column prop="relationSubProductName" label="关联子产品">
          <template #default="scope">
            <div>{{ scope.row.relationSubProductName }}</div>
            <div>ID:{{ scope.row.relationSubProductId }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="relationMainProductName" label="关联主产品">
          <template #default="scope">
            <div>{{ scope.row.relationMainProductName }}</div>
            <div>ID:{{ scope.row.relationMainProductId }}</div>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div v-else class="errprPage">
      暂无关系，请前往<span @click="spanRelationmange" class="relationColor">产品关系管理</span>内添加
    </div>
  </div>
</template>

<script setup>
import { getRelation } from "@/api/insure/subProduct";
import { useRouter } from 'vue-router';
import { ref, onMounted, computed, onUnmounted } from "vue";
const router = useRouter();
const props = defineProps({
  id: {
    type: [String, Number],
    default: 0,
  },
  schems: {
    type: [String, Number],
    default: '',
  }
});
let upgradeTableData = ref([])
let renewalTableData = ref([])
let tyingSaleTableData = ref([])
// 计算属性：判断是否有数据
const hasData = computed(() => {
  return upgradeTableData.value.length > 0 ||
    renewalTableData.value.length > 0 ||
    tyingSaleTableData.value.length > 0;
});
let obj = ref({})
onMounted(async () => {
  let res = await getRelation(props.id)
  let { upgrade, renewal, tyingSale, schemeCode, subProductId, subProductName } = res.data
  obj.value = {
    schemeCode, subProductId, subProductName 
  }
  if (upgrade) {
    upgradeTableData.value = upgrade
  }
  if (renewal) {
    renewalTableData.value = [
      {
        relationAgentName: renewal.relationAgentName,
        relationMainProductId: renewal.relationMainProductId,
        relationMainProductName: renewal.relationMainProductName,
        relationSubProductId: renewal.relationSubProductId,
        relationSubProductName: renewal.relationSubProductName,
        renewablePeriod: renewal.renewablePeriod
      }
    ]
  }
  if (tyingSale) {
    tyingSaleTableData.value = tyingSale
  }
});

const spanRelationmange = () => {
  router.push({
    name: 'shipProManage',
    query: {}
  });
}
</script>

<style scoped>
.relationColor {
  color: #409EFF;
  cursor: pointer;
}
.errprPage{
  height: 200px;
  line-height: 200px;
  text-align: center;
}
</style>
