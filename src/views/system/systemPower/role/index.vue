<template>
   <div class="app-container">
      <el-form :model="queryParams" ref="queryRef" v-show="showSearch" :inline="true" label-width="68px">
         <el-form-item label="角色名称" prop="roleName">
            <el-input
               v-model="queryParams.roleName"
               placeholder="请输入角色名称"
               clearable
               style="width: 240px"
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
               
            >新增</el-button><!--v-hasPermi="['system:role:add']"-->
         </el-col>
         <!-- <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar> -->
      </el-row>
      <Table 
        :columns="columns" 
        :tableData="roleList" 
        @statusChange="handleStatusChange" 
        >
          <template v-slot:operation="slotProps">
            <el-tooltip content="编辑" placement="top">
              <el-button link type="primary" icon="Edit" @click="handleUpdate(slotProps)" >编辑</el-button> <!---v-hasPermi="['system:role:edit']"-->
            </el-tooltip>
          </template>
        </Table>
      <pagination
         v-show="total > 0"
         :total="total"
         v-model:page="queryParams.pageNumber"
         v-model:limit="queryParams.pageSize"
         @pagination="getList"
      />

      <!-- 添加或修改角色配置对话框 -->
      <Dialog 
        ref="roleRef"
        :form="form"
        :title="title" 
        @cancel="cancel" 
        @submit="submitForm">
      </Dialog>
   </div>
</template>

<script setup name="Role">
import Table from "@/components/Table";
import { addRole, listRole, updateRole, updateEnable } from "@/api/system/role";
import Dialog from "./components/Dialog";
const { proxy } = getCurrentInstance();

const roleList = ref([]);
const open = ref(false);
const loading = ref(true);
const showSearch = ref(true);
const total = ref(0);
const title = ref("");
const roleRef = ref(null);


const data = reactive({
  form: {},
  queryParams: {
    pageNumber: 1,
    pageSize: 10,
    roleName: undefined,
    // roleKey: undefined,
    // sensitive: undefined
  },
  
});
const { queryParams, form } = toRefs(data);
/**
 * key,visible :控制列的显隐
 * **/ 
 const columns = [
  {  label: '角色名称', prop: 'roleName', },
  {  label: '创建时间', prop: 'createdAt', },
  {  label: '描述', prop: 'description', },
  { label: '脱敏状态', prop: 'sensitive',type: 'switch'  },
  {  label: '操作', slot: 'operation', fixed: 'right', width: 200,},
]

/** 查询角色列表 */
function getList() {
  loading.value = true;
  listRole(queryParams.value).then(response => {
    roleList.value = response.data.data;
    total.value = response.data.total;
    loading.value = false;
  });
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNumber = 1;
  getList();
}

/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm("queryRef");
  handleQuery();
}

/** 删除按钮操作 */
function handleDelete(row) {
  const roleIds = row.id 
  proxy.$modal.confirm('是否确认删除角色编号为"' + roleIds + '"的数据项?').then(function () {
    return delRole(roleIds);
  }).then(() => {
    getList();
    proxy.$modal.msgSuccess("删除成功");
  }).catch(() => {});
}

/** 角色状态修改 */
function handleStatusChange(row) {
  let text = row.sensitive
  proxy.$modal.confirm(`确认要${text?'启用':'禁用'}${row.roleName}脱敏吗?`).then(function () {
    return updateEnable(row.id, row.sensitive);
  }).then(() => {
    proxy.$modal.msgSuccess("操作成功");
  }).catch(function () {
    row.sensitive = !row.sensitive
  });
}

/** 重置新增的表单以及其他数据  */
function reset() {
  form.value = {
    id: undefined,
    roleName: undefined,
    sensitive: undefined,
  };
}

/** 添加角色 */
function handleAdd() {
  reset();
  proxy.$refs.roleRef.openDioalog()
  title.value = "添加角色";
}

/** 修改角色 */
function handleUpdate(row) {
  reset();
  form.value = row;
  proxy.$refs.roleRef.openDioalog()
  title.value = "编辑角色";
}

/** 提交按钮 */
function submitForm() {
      if (form.value.id != undefined ) {
        updateRole(form.value).then(response => {
          proxy.$modal.msgSuccess("编辑成功");
          proxy.$refs.roleRef.closeDioalog()
          getList();
        });
      } else {
        form.value.id = 0
        form.value.description = ''
        addRole(form.value).then(response => {
          proxy.$modal.msgSuccess("新增成功");
          proxy.$refs.roleRef.closeDioalog()
          getList();
        });
      }
}

/** 取消按钮 */
function cancel() {
  proxy.$refs.roleRef.closeDioalog()
  reset();
}

getList();
</script>
