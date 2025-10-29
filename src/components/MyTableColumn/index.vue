<template>
  <el-table-column :label="coloumnHeader.nodeName" header-align="center">
    <template v-for="(item, index) in coloumnHeader.details" :key="index">
      <MyTableColumn
        v-if="item.details && item.details.length"
        :coloumnHeader="item"
      ></MyTableColumn>
      <el-table-column
        v-else
        :label="item.nodeName"
        :prop="item.prop"
        header-align="center"
        align="center"
        :width="item.width"
      >
        <template #default="scope">
          <!-- <el-tooltip placement="bottom" effect="light">
            <template #content>
              <div>
                <div>总量：{{ scope.row[item.prop].countInfo.allCount }}</div>
                <div>移动：{{ scope.row[item.prop].countInfo.ydCount }}</div>
                <div>联通：{{ scope.row[item.prop].countInfo.ltCount }}</div>
                <div>电信：{{ scope.row[item.prop].countInfo.dxCount }}</div>
              </div>
            </template>
            <span>{{ scope.row[item.prop].countInfo.allCount }}</span>
          </el-tooltip> -->
          {{ scope.row[item.prop].countInfo.allCount }}
        </template>
      </el-table-column>
    </template>
  </el-table-column>
</template>

<script setup>
const props = defineProps(["coloumnHeader"]);
</script>
<style scoped lang="scss"></style>
