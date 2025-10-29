<template>
   <div class="app-container">
      <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch">
         <el-form-item label="菜单名称" prop="name">
            <el-input
               v-model="queryParams.name"
               placeholder="请输入菜单名称"
               clearable
               style="width: 200px"
               @keyup.enter="handleQuery"
            />
         </el-form-item>
         <el-form-item>
            <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
            <el-button icon="Refresh" @click="resetQuery">重置</el-button>
         </el-form-item>
      </el-form>

      <el-row :gutter="10" class="mb8">
         <el-col :span="1.5">
            <el-button
               type="primary"
               plain
               icon="Plus"
               @click="handleAdd"
            >新增</el-button>
            <!-- v-hasPermi="['system:menu:add']" -->
         </el-col>
         <el-col :span="1.5">
            <el-button 
               type="info"
               plain
               icon="Sort"
               @click="toggleExpandAll"
            >展开/折叠</el-button>
         </el-col>
         <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
      </el-row>

      <el-table
         v-if="refreshTable"
         v-loading="loading"
         :data="menuList"
         row-key="id"
         :default-expand-all="isExpandAll"
         :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
      >
         <el-table-column prop="menuName" label="菜单名称" :show-overflow-tooltip="true" ></el-table-column>
         <el-table-column prop="icon" label="图标" align="center" >
            <template #default="scope">
               <svg-icon :icon-class="scope.row.icon" />
            </template>
         </el-table-column>
         <el-table-column prop="sortOrder" label="排序" ></el-table-column>
         <el-table-column prop="url" label="组件路径" :show-overflow-tooltip="true"></el-table-column>
         <el-table-column prop="category" label="菜单类别">
         <template #default="scope">
            <div>
               <el-tag v-if="scope.row.categoryLevel == '1'" type="success"
               >模块</el-tag
               >
               <el-tag
               v-else-if="scope.row.categoryLevel == '2'"
               type="success"
               >菜单</el-tag
               >
               <el-tag
               v-else-if="scope.row.categoryLevel == '3'"
               type="danger"
               >菜单</el-tag
               >
            </div>
         </template>
         </el-table-column>
         <el-table-column label="创建时间" align="center" prop="createTime">
            <template #default="scope">
               <span>{{ parseTime(scope.row.createTime) }}</span>
            </template>
         </el-table-column>
         <el-table-column label="操作" align="center" width="210" class-name="small-padding fixed-width">
            <template #default="scope">
               <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)">编辑</el-button>
               <!-- <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" >删除</el-button> -->
               <!-- v-hasPermi="['system:menu:remove']" -->
            </template>
         </el-table-column>
      </el-table>
      <pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNumber"
         v-model:limit="queryParams.pageSize" @pagination="getList" />
      <!-- 添加或修改菜单对话框 -->
      <Dialog 
      ref="menuRef"
      :form="form"
      :showParentId="showParentId" 
      :title="title" 
      @cancel="cancel" 
      @submit="submitForm">
   </Dialog>
   </div>
</template>

<script setup name="menu">
import { addMenu, listMenu, updateMenu } from "@/api/system/menu";
import Dialog from "./components/Dialog";

const { proxy } = getCurrentInstance();

const menuList = ref([]);
const loading = ref(true);
const showSearch = ref(true);
const title = ref("");

const isExpandAll = ref(false);
const menuRef = ref(null);
const refreshTable = ref(true);

const data = reactive({
  form: {
   id: undefined,
   categoryLevel:1,
   menuName: undefined,
   parentId: 0,
   url: undefined,
   icon: undefined,
   category: '1',
   hidden: false,
   sortOrder: 0,
   enable: true,
   hasMenuAccess: true
  },
  queryParams: {
    name: undefined,
    pageSize: 20,
    pageNum: 1
  },
  total: 0,
});

const { queryParams, form, total } = toRefs(data);

/** 查询菜单列表 */
function getList() {
  loading.value = true;
  listMenu(queryParams.value).then(res => {
   menuList.value = res.data.data
   total.value = res.data.pageInfo.total
   loading.value = false;
  });
}



/** 取消按钮 */
function cancel() {
  reset();
}

/** 表单重置 */
function reset() {
  form.value = {
   id: undefined,
   categoryLevel:1,
   menuName: undefined,
   parentId: 0,
   url: undefined,
   icon: undefined,
     category: '1',
   hidden: false,
   sortOrder: 0,
   enable: true,
   hasMenuAccess: true
  };
//   proxy.resetForm("menuRef");
}

/** 搜索按钮操作 */
function handleQuery() {
  getList();
}

/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm("queryRef");
  handleQuery();
}

let showParentId = ref(false);
/** 新增按钮操作 */
function handleAdd() {
   form.value.id = 0
  reset();
  showParentId.value = true;
  proxy.$refs.menuRef.openDioalog()
  title.value = "添加菜单";
}

/** 展开/折叠操作 */
function toggleExpandAll() {
  refreshTable.value = false;
  isExpandAll.value = !isExpandAll.value;
  nextTick(() => {
    refreshTable.value = true;
  });
}

/** 修改按钮操作 */
async function handleUpdate(row) {
  reset();
  form.value = row;
  form.value.parentId = row.parentId;
   form.value.id = row.id;
      form.value.category = row.categoryLevel == 1 ? '1' : '2'
  
  showParentId.value = false;
  proxy.$refs.menuRef.openDioalog()
  title.value = "编辑菜单";
//   console.log('open');
  
}

/** 提交按钮 */
function submitForm() {
      if (form.value.id > 0) {
        updateMenu(form.value).then(response => {
          proxy.$modal.msgSuccess("编辑成功");
          proxy.$refs.menuRef.closeDioalog()
          getList();
        });
      } else {
         form.value.name = form.value.menuName
         form.value.component = ''
         if (form.value.parentId) { 
            form.value.categoryLevel++
         }
        addMenu(form.value).then(response => {
          proxy.$modal.msgSuccess("新增成功");
          proxy.$refs.menuRef.closeDioalog()
          getList();
        });
      }
}

/** 删除按钮操作 */
function handleDelete(row) {
  proxy.$modal.confirm('是否确认删除名称为"' + row.name + '"的数据项?').then(function() {
    return delMenu(row.id);
  }).then(() => {
    getList();
    proxy.$modal.msgSuccess("删除成功");
  }).catch(() => {});
}

getList();
</script>
