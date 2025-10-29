<template>
  <div class="app-container">
    <el-row :gutter="10" class="mb8">
      <div class="end">
        <right-toolbar
          :search="false"
          @queryTable="handleQuery"
        ></right-toolbar>
        <el-button type="primary" icon="Plus" plain @click="createDialog"
          >新增{{ subtitle }}</el-button
        >
      </div>
    </el-row>
    <TablePaginations
      :key="tableKey"
      :tableData="tableData"
      :columns="columns"
      :total="total"
      :currentPage="queryParams.pageNumber"
      :pageSize="queryParams.pageSize"
      row-key="id"
      :tree-props="{ children: 'childCategories', hasChildren: 'hasChildren' }"
      @changeTableData="changeTableData"
      :rowClass="tableRowClassName"
    >
      <template #expand="scope">
        <div v-if="scope.slotProps.childCategories?.length > 0">
          <el-table
            :data="scope.slotProps.childCategories"
            style="margin-left: 40px; width: 100%"
          >
            <el-table-column prop="id" label="二级品类ID"></el-table-column>
            <el-table-column
              prop="categoryName"
              label="二级品类"
            ></el-table-column>
            <el-table-column
              prop="createdAt"
              label="创建时间"
            ></el-table-column>
            <el-table-column
              prop="updatedAt"
              label="更新时间"
            ></el-table-column>
            <el-table-column label="操作">
              <template #default="{ row }">
                <el-button
                  type="primary"
                  link
                  icon="Edit"
                  @click="handleUpdate(row, scope.slotProps.id)"
                  >编辑</el-button
                >
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
      <template #operator="scope">
        <el-button
          type="primary"
          link
          icon="Edit"
          @click="handleUpdate(scope.slotProps)"
          >编辑</el-button
        >
      </template>
    </TablePaginations>
    <CustomDialog
      v-if="isDialogVisible"
      v-model:visible="isDialogVisible"
      :title="title"
      width="500px"
      @confirm="submitForm"
      @cancel="handleDialogCancel"
      :before-close="handleDialogBeforeClose"
      confirmText="提交"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="品类级别" prop="categoryLevel">
          <el-radio-group
            :disabled="form.id != undefined"
            v-model="form.categoryLevel"
          >
            <el-radio
              v-for="item in categoryLevelList"
              :value="item.value"
              :key="item.key"
              >{{ item.label }}</el-radio
            >
          </el-radio-group>
        </el-form-item>
        <custom-select-form-item
          v-if="form.categoryLevel == 2"
          :disabled="form.id != undefined"
          label="一级品类"
          prop="parentId"
          placeholder="请选择"
          :options="enumStore.categoryDict"
          v-model="form.parentId"
        />
        <el-form-item label="品类名称" prop="categoryName">
          <el-input
            v-model="form.categoryName"
            placeholder="请输入名称"
            style="width: 240px"
            clearable
            :maxlength="10"
          ></el-input>
        </el-form-item>
      </el-form>
    </CustomDialog>
  </div>
</template>

<script setup name="categoryManage">
import {
  ref,
  computed,
  reactive,
  toRefs,
  getCurrentInstance,
  onMounted,
  nextTick,
} from "vue";
import {
  getCategoryList,
  addCategory,
  updateCategory,
} from "@/api/insure/productManage";
import CustomSelectFormItem from "@/components/CustomSelectFormItem";

import useEnumStore from "@/store/modules/enums.js";
const enumStore = useEnumStore();
const { proxy } = getCurrentInstance();
const loading = ref(true);

const tableData = ref([]);
const tableKey = ref(0); // 用于强制刷新
// 列名
let columns = ref([
  {
    type: "expand",
    width: "50",
  },
  { prop: "id", label: "一级品类ID" },
  { prop: "categoryName", label: "一级品类" },
  { prop: "createdAt", label: "创建时间" },
  { prop: "updatedAt", label: "更新时间" },
  { prop: "operator", label: "操作", fixed: "right", align: "left", with: 340 },
]);
const isDialogVisible = ref(false); //新增
const title = ref(""); //标题
const subtitle = ref("品类"); //副标题
const formRef = ref("formRef");
const rules = ref({
  categoryName: [{ required: true, message: "不能为空", trigger: "blur" }],
  categoryLevel: [{ required: true, message: "不能为空", trigger: "blur" }],
  parentId: [{ required: true, message: "不能为空", trigger: "blur" }],
});
const categoryLevelList = ref([
  {
    key: 1,
    label: "一级品类",
    value: 1,
  },
  {
    key: 2,
    label: "二级品类",
    value: 2,
  },
]);
const data = reactive({
  form: {
    id: undefined,
    parentId: undefined,
    categoryLevel: 1,
    categoryName: undefined,
  },
  queryParams: {
    pageSize: 20,
    pageNumber: 1,
  },
  total: 0,
});

const { queryParams, form, total } = toRefs(data);
const tableRowClassName = ({ row }) => {
  // 如果没有子分类，则添加特殊类名
  if (!row.childCategories || row.childCategories.length === 0) {
    return "no-children";
  }
  return "";
};
onMounted(() => {
  getList();
});
const changeTableData = (pageNumber, pageSize) => {
  queryParams.value.pageNumber = pageNumber;
  queryParams.value.pageSize = pageSize;
  getList();
}; /** 查询险种列表 */
function getList() {
  loading.value = true;
  getCategoryList(queryParams.value).then((res) => {
    tableData.value = res.data.data;
    total.value = res.data.pageInfo.total;
    loading.value = false;
    tableKey.value += 1;
  });
}

/** 搜索按钮操作 */
function handleQuery() {
  getList();
}

/** 新增按钮操作 */
function createDialog() {
  form.value = {
    id: undefined,
    parentId: undefined,
    categoryLevel: 1,
    categoryName: undefined,
  };
  isDialogVisible.value = true;
  title.value = `新增${subtitle.value}`;
}

/** 修改按钮操作 */
async function handleUpdate(row, id) {
  form.value = {
    id: row.id,
    categoryLevel: row.categoryLevel,
    parentId: id,
    categoryName: row.categoryName,
  };
  isDialogVisible.value = true;
  title.value = `编辑${subtitle.value}`;
}

/** 提交按钮 */
function submitForm() {
  const formValue = formRef.value;
  formValue.validate((valid) => {
    if (valid) {
      if (form.value.id != undefined) {
        updateCategory(form.value).then((response) => {
          proxy.$modal.msgSuccess("编辑成功");
          isDialogVisible.value = false;
          getList();
          enumStore.getCategoryDicts(); //品类(categoryLevel)
          enumStore.getCategoryDicts2(); //品类(categoryLevel)
        });
      } else {
        addCategory(form.value).then((response) => {
          proxy.$modal.msgSuccess("新增成功");
          isDialogVisible.value = false;
          getList();
          enumStore.getCategoryDicts(); //品类(categoryLevel)
          enumStore.getCategoryDicts2(); //品类(categoryLevel)
        });
      }
    } else {
      console.log("error submit!");
      return false;
    }
  });
}

/**
 * 弹框内容
 * **/
// 取消弹框
const handleDialogCancel = () => {
  isDialogVisible.value = false;
};
const handleDialogBeforeClose = (done) => {
  handleDialogCancel();
  done();
};
</script>
<style scoped>
:deep(.no-children) .el-table__expand-column .el-table__expand-icon {
  display: none;
}
</style>
