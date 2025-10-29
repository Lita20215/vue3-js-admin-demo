<!--MyTable-->
<template>
  <div>
    <el-table
      border
      :style="{ width: '100%', heigth: '100%' }"
      ref="elTableRef"
      :data="tableData"
      :height="height"
      :max-height="maxHeight"
      :stripe="stripe"
      :row-key="rowKey"
      :expand-row-keys="expandRowKeys"
      :tree-props="treeProps"
      :header-cell-style="headerCellStyle"
      :highlight-current-row="highlightCurrentRow"
      @row-click="handleRowClick"
      @expand-change="expandChange"
      @selection-change="handleSelectionChange"
      :show-summary="showSummary"
      :summary-method="summaryMethod"
      :row-class-name="rowClass"
    >
      <!-- :show-overflow-tooltip="item.showOverflowTooltip" -->
      <el-table-column
        v-for="item in columns"
        :key="item.prop"
        :prop="item.prop"
        :label="item.label"
        :show-overflow-tooltip="
          (item.showOverflowTooltip || true) && item.prop !== 'operator'
        "
        :width="item.width"
        :fixed="item.fixed"
        :type="item.type"
        :sortable="item.sortable"
        :align="item.align"
      >
        <!-- type 对应列的类型。 如果设置了selection则显示多选框； -->
        <!-- 如果设置了 index 则显示该行的索引（从 1 开始计算）； -->
        <!-- 如果设置了 expand 则显示为一个可展开的按钮-->
        <template #default="{ row }" v-if="item.type === 'expand'">
          <slot name="expand" :slotProps="row"></slot>
        </template>
        <template #header v-if="item.headerSlot">
          <slot :name="`${item.prop}_header`" :slotProps="item">
            <span>{{ item.label }}</span>
          </slot>
        </template>
        <template
          #default="{ row, column, $index }"
          v-if="item.type === 'index'"
        >
          {{ getIndex($index) }}
        </template>
        <template #default="{ row, column, $index }" v-if="!item.type">
          <!-- 具名作用域插槽 -->
          <slot :name="item.prop" :slotProps="row" :index="$index">
            <!-- 默认内容,当父组件不传内容时默认显示该内容 -->
            <span v-if="item.formatter">
              {{ item.formatter(row[item.prop]) }}
            </span>
            <span v-else>
              {{ row[item.prop] }}
            </span>
          </slot>
        </template>
      </el-table-column>
    </el-table>
    <div class="pagination-container" v-if="hasPagination">
      <el-pagination
        :current-page="currentPage"
        :page-size="pageSize"
        :page-sizes="pageSizes"
        :small="small"
        :background="true"
        :layout="layout"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>

<script setup>
import { toRefs } from "vue";
const props = defineProps({
  // 表格相关传值
  tableData: {
    type: Array,
    default: [],
  },
  columns: {
    type: Array,
    default: [],
  },
  height: {
    type: String,
    default: "600px",
  },
  maxHeight: {
    type: String,
    default: "800px",
  },
  stripe: {
    type: Boolean,
    default: true,
  },
  showLable: {
    type: Boolean,
    default: true,
  },
  rowKey: {
    type: String,
    default: "id",
  },
  expandRowKeys: {
    type: Array,
    default: [],
  },
  highlightCurrentRow: {
    type: Boolean,
    default: true,
  },
  showSummary: {
    type: Boolean,
    default: false,
  },
  treeProps: {
    type: Object,
    default: {},
  },
  //  分页相关
  hasPagination: {
    type: Boolean,
    default: true,
  },
  total: {
    type: Number,
    default: 0,
  },
  currentPage: {
    type: Number,
    default: 1,
  },
  pageSize: {
    type: Number,
    default: 10,
  },
  pageSizes: {
    type: Array,
    default: [10, 20, 30, 50, 100, 200, 300, 400, 500, 2000],
  },
  layout: {
    type: String,
    default: "total, sizes, prev, pager, next, jumper",
  },
  small: {
    type: Boolean,
    default: false,
  },
  // 表头的样式
  headerCellStyle: {
    type: Function,
    default: null,
  },
  rowClass: {
    type: Function,
    default: () => "",
  },
  // 添加 defaultExpandAll 属性
  defaultExpandAll: {
    type: Boolean,
    default: false,
  },
});
let {
  tableData,
  columns,
  height,
  showLable,
  maxHeight,
  stripe,
  rowKey,
  highlightCurrentRow,
  hasPagination,
  total,
  currentPage,
  pageSize,
  pageSizes,
  layout,
  small,
  headerCellStyle,
  rowClass,
} = toRefs(props);

const emit = defineEmits([
  "rowClick",
  "selectChange",
  "changeTableData",
  "update:currentPage",
  "update:pageSize",
  "expand-change",
]);
// 当某一行被点击时会触发该事件
const handleRowClick = (row, column, event) => {
  emit("rowClick", { row, column, event });
};
// 原 el-table 的 expand-change 事件

const expandChange = (row, expandedRows) => {
  emit("expand-change", row, expandedRows);
};
// 当选择项发生变化时会触发该事件
const handleSelectionChange = (selection) => {
  emit("selectChange", selection);
};

// 每页条数变化的事件
const handleSizeChange = (val) => {
  emit("update:pageSize", val);
  emit("changeTableData", currentPage.value, val);
};
// 当前页码变化的事件
const handleCurrentChange = (val) => {
  emit("update:currentPage", val);
  emit("changeTableData", val, pageSize.value);
};

const getIndex = (index) => {
  return index + 1 + (currentPage.value - 1) * pageSize.value;
};
// 合计方法

const summaryMethod = ({ columns, data }) => {
  const sums = [];
  columns.forEach((column, index) => {
    if (index === 0) {
      sums[index] = "合计";
      return;
    }
    const values = data.map((item) => Number(item[column.property]));
    if (!values.every((value) => isNaN(value))) {
      sums[index] = values
        .reduce((prev, curr) => {
          const value = Number(curr);
          if (!isNaN(value)) {
            return prev + curr;
          } else {
            return prev;
          }
        }, 0)
        .toFixed(3);
    } else {
      sums[index] = "";
    }
  });

  return sums;
};
// 默认全部展开子集
const expandRowKeys = computed(() => {
  if (
    !props.defaultExpandAll ||
    !props.tableData ||
    !Array.isArray(props.tableData)
  ) {
    return [];
  }
  const keys = [];
  const collectKeys = (items) => {
    items.forEach((item) => {
      const key = item[props.rowKey || "id"];
      if (key && item.children && item.children.length > 0) {
        keys.push(key);
        collectKeys(item.children);
      }
    });
  };

  collectKeys(props.tableData);
  return keys;
});
</script>

<style scoped>
.pagination-container {
  background: #fff;
  padding: 32px 16px;
}
.pagination-container.hidden {
  display: none;
}

.cellActive1 {
  background: #fffdff !important;
}
.cellActive2 {
  background: burlywood !important;
}
</style>
