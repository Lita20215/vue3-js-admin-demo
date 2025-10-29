<template>
  <div class="resultDetaill">
    <!-- 组合详情 -->
    <div
      style="width: 100%; display: flex; align-items: center"
      v-for="(moduleItems, moduleSort) in getGroupedPageList()"
      :key="moduleSort"
    >
      <div style="width: 50px">模块{{ moduleSort }}</div>
      <TablePaginations
        style="flex: 1; margin-top: 16px;"
        :default-expand-all="true"
        :tableData="moduleItems"
        :current-index="Rindex"
        :columns="columns"
        :height="'auto'"
        :hasPagination="false"
        :tree-props="{
          children: 'children',
          hasChildren: 'hasChildren',
        }"
        :rowClass="tableRowClassName"
        row-key="id"
      >
        <template #mainProductName="scope">
          <div>{{ scope.slotProps.mainProductName }}</div>
          <div class="id_class">
            ID:{{ scope.slotProps.mainProductId }}
            <el-icon
              v-if="scope.slotProps.mainProductId"
              @click="copyBtnES(scope.slotProps.mainProductId)"
              style="margin-left: 4px; cursor: pointer; color: #5b9bd5"
            >
              <CopyDocument />
            </el-icon>
          </div>
        </template>
        <template #subProductName="scope">
          <div>{{ scope.slotProps.subProductName }}</div>
          <div class="id_class">
            ID:{{ scope.slotProps.subProductId }}
            <el-icon
              v-if="scope.slotProps.subProductId"
              @click="copyBtnES(scope.slotProps.subProductId)"
              style="margin-left: 4px; cursor: pointer; color: #5b9bd5"
            >
              <CopyDocument />
            </el-icon>
          </div>
        </template>
        <template #enableInsureForOthers="scope">
          {{ scope.slotProps.enableInsureForOthers ? "开启" : "关闭" }}
        </template>
        <template #enableShowDetails="scope">
          {{ scope.slotProps.enableShowDetails ? "开启" : "关闭" }}
        </template>
        <template #enableShowCoverage="scope">
          {{ scope.slotProps.enableShowCoverage ? "开启" : "关闭" }}
        </template>
        <template #upgradeType="scope">
          <!-- {{ scope.slotProps.upgradeType }} -->
          {{ upgradeTypeValue(scope.slotProps.upgradeType) }}
        </template>
        <template #expand="scope">
          <div
            v-if="
              scope.slotProps.children && scope.slotProps.children.length > 0
            "
          >
            <el-table
              :data="scope.slotProps.children"
              style="margin-left: 40px"
            >
              <el-table-column prop="mainProductId" label="主产品">
                <div>{{ scope.slotProps.mainProductName }}</div>
                <div class="id_class">
                  ID:{{ scope.slotProps.mainProductId }}
                  <el-icon
                    v-if="scope.slotProps.mainProductId"
                    @click="copyBtnES(scope.slotProps.mainProductId)"
                    style="margin-left: 4px; cursor: pointer; color: #5b9bd5"
                  >
                    <CopyDocument />
                  </el-icon>
                </div>
              </el-table-column>
              <el-table-column prop="subProductId" label="子产品">
                <template #default="scope">
                  <div>{{ scope.row.subProductName }}</div>
                  <div class="id_class">
                    ID:{{ scope.row.subProductId }}
                    <el-icon
                      v-if="scope.row.subProductId"
                      @click="copyBtnES(scope.row.subProductId)"
                      style="margin-left: 4px; cursor: pointer; color: #5b9bd5"
                    >
                      <CopyDocument />
                    </el-icon>
                  </div>
                </template>
              </el-table-column>
              <el-table-column prop="versionName" label="页面集版本" />
              <el-table-column prop="pageId" label="页面版本ID" />
              <el-table-column prop="routeAddress" label="版本路由" />
              <el-table-column prop="versionRoute" label="路由地址" />
            </el-table>
          </div>
        </template>
      </TablePaginations>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch, ref } from "vue";
const { proxy } = getCurrentInstance();
import { copyBtn } from "@/utils/index";
const emit = defineEmits(["outFetch"]);
const props = defineProps({
  info: {
    type: Array,
    default: () => [],
  },
});
const pageList = ref(props.info);
const Rindex = ref(0); // 添加这行来定义 Rindex
const columns = ref([
  { type: "expand" },
  { prop: "companiesName", label: "保司" },
  { prop: "mainProductName", label: "主产品" },
  { prop: "subProductName", label: "子产品" },
  { prop: "versionName", label: "页面集版本", width: 230 },
  { prop: "pageId", label: "页面版本ID" },
  { prop: "versionRoute", label: "路由地址" },
  { prop: "routeAddress", label: "版本路由" },
  { prop: "enableInsureForOthers", label: "为他人投保" },
  { prop: "enableShowDetails", label: "展示详情" },
  { prop: "enableShowCoverage", label: "展示保障责任" },
  { prop: "upgradeType", label: "升级类型", width: 200 },
]);
// 按 moduleSort 分组 pageList
const getGroupedPageList = () => {
  const grouped = {};
  pageList.value.forEach((item) => {
    const moduleSort = item.moduleSort || 1;
    if (!grouped[moduleSort]) {
      grouped[moduleSort] = [];
    }
    grouped[moduleSort].push(item);
  });
  return grouped;
};
const tableRowClassName = ({ row }) => {
  // 如果没有子分类，则添加特殊类名
  if (!row.children || row.children.length === 0) {
    return "no-children";
  }
  return "";
};
const copyBtnES = (val) => {
  proxy.$modal.msgSuccess("复制成功");
  return copyBtn(val);
};
const upgradeTypeValue = (val) => {
  return val === 1
    ? "前置升级"
    : val === 2
    ? "后置升级"
    : val === 3
    ? "组合升级"
    : "无";
};
</script>

<style scoped>
:deep(.no-children) .el-table__expand-column .el-table__expand-icon {
  display: none;
}
</style>
