<template>
  <div class="app-container">
    <el-row :gutter="20">
      <el-col>
        <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
          <el-form-item label="用户名称" prop="name" >
            <el-input v-model="queryParams.name" placeholder="请输入用户名称" clearable style="width: 240px"
              @keyup.enter="handleQuery" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
            <el-button icon="Refresh" @click="resetQuery">重置</el-button>
          </el-form-item>
        </el-form>
        <el-row :gutter="10" class="mb8">
          <el-col :span="1.5">
            <el-button type="primary" plain icon="Plus" @click="handleAdd">新增</el-button>
          </el-col>
          <!-- <right-toolbar v-model:showSearch="showSearch" @queryTable="getList" :columns="columns"></right-toolbar> -->
        </el-row>
        <Table 
        :columns="columns" 
        :tableData="userList" 
        @statusChange="handleStatusChange" 
        >
          <template v-slot:operation="slotProps">
            <el-tooltip content="编辑" placement="top" >
              <el-button link type="primary" icon="Edit" @click="handleUpdate(slotProps)">编辑</el-button>
            </el-tooltip>
            <el-tooltip content="重置密码" placement="top">
              <el-button link type="primary" icon="Key" @click="handleResetPwd(slotProps)">重置密码</el-button>
            </el-tooltip>
          </template>
        </Table>
        <pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
          v-model:limit="queryParams.pageSize" @pagination="getList">
              <template #enable="scope">
                <el-switch
                  v-model="scope.slotProps.enable"
                  @change="handleDisplayStatus(scope.slotProps)"
                >
              </el-switch>
            </template>
        </pagination>
      </el-col>
    </el-row>
    

    <!-- 添加或修改菜单对话框 -->
    <Dialog ref="userRef" :roleList="roleList" :form="form" :title="title" :isEdit="isEdit"
      @cancel="cancel" @submit="submitForm">
    </Dialog>
  </div>
</template>

<script setup name="user">
import Table from "@/components/Table";
import Dialog from "./components/Dialog";
import useAppStore from '@/store/modules/app'
import { changeUserStatus, listUser, resetUserPwd, updateUser,updateEnableStatus, addUser, deptTreeSelect } from "@/api/system/user";
import { listRole } from "@/api/system/role";
import "splitpanes/dist/splitpanes.css"
import aes from "@/utils/aes";
const router = useRouter();
const appStore = useAppStore()
const { proxy } = getCurrentInstance();

const userList = ref([]);
const open = ref(false);
const loading = ref(true);
const showSearch = ref(true);
const ids = ref([]);
const single = ref(true);
const multiple = ref(true);
const total = ref(0);
const title = ref("");


const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    name: undefined,
  },
});

const { queryParams, form } = toRefs(data);
/**
 * key,visible :控制列的显隐
 * **/ 
const columns = [
  { label: '用户名', prop: 'name', },
  { label: '真实姓名', prop: 'realName', },
  { label: '手机号', prop: 'phone',  },
  { label: '是否超管', prop: 'isSuperAdmin', },
  { label: '角色名称', prop: 'roleName'},
  { label: '创建时间', prop: 'createdAt', },
  { label: '最后登录时间', prop: 'lastLoginTime', },
  { label: '状态', prop: 'enable', type: 'switch' },
  { label: '操作', slot: 'operation', fixed: 'right', width: 200, },
]

getRoleList()
const roleList = ref([])
/** 查询角色列表 */
function getRoleList() {
  listRole({ pageNum: 1, pageSize: 10, }).then(response => {
    roleList.value = response.data.data;
  });
}

/** 查询用户列表 */
function getList() {
  loading.value = true;
  listUser(queryParams.value).then(res => {
    loading.value = false;
    userList.value = res.data.data.map((item)=>{
      return {
        ...item,
        isSuperAdmin: item.roleId == 1 ? '是' : '否'
      }
    });
    total.value = res.data.total;
  });
};
// 状态改变
function handleDisplayStatus(row) {
  let text = row.enable ? "启用" : "停用";
  proxy.$modal
    .confirm('确认要"' + text + '""' + row.termName + '"使用状态吗?')
    .then(function () {
      return updateEnableStatus({
        id: row.id,
        enable: row.enable,
      });
    })
    .then(() => {
      proxy.$modal.msgSuccess(text + "成功");
    })
    .catch(function () {
      row.enable = !row.enable;
    });
}
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1;
  getList();
};

/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm("queryRef");
  handleQuery();
};


/** 用户状态修改  */
function handleStatusChange(row) {
  // console.log(row.enable, '====')
  let text = row.enable ? "启用" : "停用";
  proxy.$modal.confirm('确认要"' + text + '""' + row.realName + '"用户吗?').then(function () {
    return updateEnableStatus(row.id, row.enable);
  }).then(() => {
    proxy.$modal.msgSuccess(text + "成功");
  }).catch(function () {
    row.enable = !row.enable
  });
};

/** 重置密码按钮操作 */
function handleResetPwd(row) {
  const roleIds = {
    id: row.id,
    password: "Csb123456",
    // confirmPassword: "Csb123456",
  };
  proxy.$modal
    .confirm('是否确认重置"' + row.name + '"的密码？')
    .then(({ value }) => {
      resetUserPwd(roleIds).then(response => {
        proxy.$modal.msgSuccess("编辑成功，新密码是：" + 'Csb123456');
      });
    }).catch(() => { });
};

/** 重置操作表单 */
function reset() {
  form.value = {
    name: undefined,
    realName: undefined,
    password: undefined,
    // confirmPassword: undefined,
    phone: undefined,
    enable: false,
    roleId: undefined,
  };
  // proxy.resetForm("userRef");
};

/** 取消按钮 */
function cancel() {
  open.value = false;
  reset();
};
const isEdit = ref(false);
const userRef = ref(null);
/** 新增按钮操作 */
function handleAdd() {
  reset();
  isEdit.value = true
  title.value = "新增用户";
  proxy.$refs.userRef.openDioalog()

};

/** 修改按钮操作 */
function handleUpdate(row) {
  form.value = row
  form.value = {
    id: row.id,
    roleId: row.roleId,
    name: row.name,
    realName: row.realName,
    phone: row.phone,
    enable: row.enable,
    password: row.password
  };
  roleList.value.forEach((item) => {
    if (row.roleName == item.name) {
      form.value.roleId = item.id;
    }
  });
  isEdit.value = false
  proxy.$refs.userRef.openDioalog()
  title.value = "编辑用户";
};

/** 提交按钮 */
function submitForm() {
  if (form.value.id != undefined) {
    console.log(form.value, 'form.value++')
    updateUser({
      id: form.value.id,
      name: form.value.name,
      realName: form.value.realName,
      phone: form.value.phone,
      enable: form.value.enable,
      roleId: form.value.roleId,
      password: form.value.password || "72772727"
    }).then(response => {
      proxy.$modal.msgSuccess("编辑成功");
      proxy.$refs.userRef.closeDioalog()
      getList();
    });
  } else {
    form.value.id = 0,
    addUser(form.value).then(response => {
      proxy.$modal.msgSuccess("新增成功");
      proxy.$refs.userRef.closeDioalog()
      getList();
    });
  }
};

getList();
</script>
