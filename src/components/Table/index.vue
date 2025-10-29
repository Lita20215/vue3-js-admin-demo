<template>
    <el-table 
    ref="tableRef"
    stripe 
    :cell-style="cellStyles"
    :data="tableData" 
    style="width: 100%"
     @selection-change="handleSelectionChange"
    >
    <template v-for="item in columns" :key="item.prop">
        <el-table-column
            v-if="item.type === 'index' || item.type === 'selection' || item.type === 'expand'"  :type="item.type">
        </el-table-column>
        <el-table-column v-else v-bind="item" :sortable="item.sortable" :align="item.align || 'center'"  show-overflow-tooltip>
          <template v-slot:header="scope" > <!---表头自定义--->
            <span >{{item.label}}</span>
            <el-tooltip
              class="box-item"
              effect="dark"
              :content="item.contentTip"
              placement="top-start"
            >
              <el-icon v-if="item.icon"><QuestionFilled /></el-icon>
            </el-tooltip>
          </template>
          <template v-slot:default="scope" >
                <el-switch v-if="item.type === 'switch'" v-model="scope.row[item.prop]" @change="handleStatusChange(scope.row)" />
                <el-tag v-else-if="item.type === 'tag'" type="primary">{{ scope.row[item.prop] }}</el-tag>
                <el-progress v-else-if="item.type === 'process'" :percentage="scope.row[item.prop]" />
                <slot v-else-if="item.slot" :name="item.slot" v-bind="scope.row" />
                <div v-else :style="getCellStyle(scope.row, item)"
                :class="{ tableClickable: item.clickable }"
                @click="item.clickable && navigateToDetail(scope.row)">
                  <span >{{ scope.row[item.prop] }}</span>
                </div>
          </template>
        </el-table-column>
    </template>
    </el-table>
</template>

<!-- 父组件传数据：
 const columns = [
        { type: 'selection', label: '序号',  },
        { label: '使用日期', prop: 'date', sortable: true, align:"center" },
        { label: '产品组', prop: 'name', icon:'QuestionFilled' ,contentTip:'tip' ,align:"center"  },
        { label: '地址', prop: 'address', width: 60 , align:"center" },
        { label: '策略', prop: 'celue', clickable: true},
        { label: '状态', prop: 'status', type: 'switch' },
        { label: '状态', prop: 'status1', type: 'tag', },
        { label: '进度', prop: 'process', type: 'process' },
        { label: '操作', slot: 'operation', },
      ]
 -->
<script setup name="Table">
const emit = defineEmits();
const props = defineProps({
  /* 表格数据 */
  tableData: {
    type: Array,
    default: [],
    required: true,
  },
  /* 表格列 */
  columns: {
    type: Array,
    default: [],
    required: true,
  },
  // 表格属性，方便后续扩展
  tableProps: {
    type: Array,
    default: [],
  },
  // // 操作列
  // operation: {
  //   type: Array,
  //   default: [],
  // },
  // 表格项内容的自定义展示
  cellStyles: {
    type: Object,
    default: () => ({}),
    required: false,
  },
})

function getCellStyle(row, column) {
  // 根据条件返回样式对象
  const cellStyleConfig = props.cellStyles[column.prop];
  if (cellStyleConfig) {
    return cellStyleConfig(row);
  }
  return {};
}
// 表格数据多选
function handleSelectionChange(val){
    emit("selectionChange",val);
}
// 表格项状态更改
function handleStatusChange(val){
  emit("statusChange",val);
}

// 导航到详情页
function navigateToDetail(row) {
  // 假设每行数据都有一个唯一的 id 字段
  emit("navigateToPage",row);
  
}
</script>
<style lang='scss' scoped>
  .tableClickable{
    cursor: pointer;
    text-decoration: underline;
    color: blue;
  }
</style>
