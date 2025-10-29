<template>
  <div class="relation-container">
    <div class="titleDesc">{{obj.subProductName}}（ID：{{ obj.id || '' }}/方案号：{{ obj.schemeCode }}）<el-tag>{{obj.paymentMethodName}}</el-tag></div>
    <el-table :data="obj.data" v-if="obj.data?.length">
      <el-table-column prop="age" label="投保年龄" align="center" />
      <el-table-column prop="theFirstValue" :label="hashValue" align="center" />
      <el-table-column prop="theSecondValue" :label="hashValue2" v-if="obj.limitingCondition !== 0" align="center" />
    </el-table>
  </div>
</template>

<script setup>
import { rateInfo } from "@/api/insure/subProduct";
const props = defineProps({
  id: {
    type: [String, Number],
    default: 0,
  }
});
let obj = ref({})
onMounted(async () => {
  let res = await rateInfo(props.id)
  let { id, schemeCode, limitingCondition, data, subProductName, paymentMethodName } = res.data
  obj.value = {
    id,
    schemeCode,
    limitingCondition,
    data,
    subProductName,
    paymentMethodName
  }
});
const hashValue = computed(() => {
  let a = obj.value.limitingCondition
  return a == 1 ? '有社保保费' : a == 2 ? '男性保费' : '保费'
});
const hashValue2 = computed(() => {
  let a = obj.value.limitingCondition
  return a == 1 ? '无社保保费' : '女性保费'
});

</script>

<style scoped>
.titleDesc {
  margin-bottom: 16px;
}
</style>
