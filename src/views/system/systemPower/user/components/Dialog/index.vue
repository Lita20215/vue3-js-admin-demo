<template>
    <div class="app-container">
       <!-- 添加或修改用户配置对话框 -->
    <el-dialog :title="title" v-model="open" width="600px" append-to-body>
      <el-form :model="form" :rules="rules" ref="userRef" label-width="80px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="用户名" prop="name">
              <el-input v-model="form.name" placeholder="请输入用户名" maxlength="30" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="角色名" prop="roleId">
              <el-select v-model="form.roleId" placeholder="请选择">
                <el-option v-for="item in roleList" :key="item.id" :label="item.roleName" :value="item.id"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="手机号码" prop="phone">
              <el-input v-model="form.phone" placeholder="请输入手机号码" maxlength="11" />
            </el-form-item>
          </el-col>
        </el-row>
        <!-- <el-row>
          <el-col :span="24">
            <el-form-item label="密码" prop="password" v-if="isEdit">
              <el-input v-model="form.password" placeholder="请输入密码" maxlength="11" />
            </el-form-item>
          </el-col>
        </el-row> -->
        <!-- <el-row>
          <el-col :span="24">
            <el-form-item label="确认密码" prop="confirmPassword" v-if="isEdit">
              <el-input v-model="form.confirmPassword" placeholder="请输入确认密码" maxlength="11" />
            </el-form-item>
          </el-col>
        </el-row> -->
        <el-row>
          <el-col :span="24">
            <el-form-item label="真实姓名" prop="realName">
              <el-input v-model="form.realName" placeholder="请输入真实姓名" maxlength="30" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="状态">
              <el-switch v-model="form.enable"></el-switch>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
    </div>
 </template>
 
 <script setup name="Dialog">
const { proxy } = getCurrentInstance()
const emit = defineEmits(['cancel', 'submit'])
const props = defineProps({
   form: {
      type: Object,
      default: () => { },
   },
   title: {
      type: String,
      default: '新增菜单'
   },
   roleList: {
      type: Array,
      default: []
   },
   isEdit: {
      type: Boolean,
      default: true
   }
})
const reppasswordValiadte = async (rule, value, callback) => {
      if (value === form.value.password) {
        callback();
      } else {
        callback(new Error("密码输入不一致"));
      }
};

// console.log(props.form, '====')
const data = reactive({
   form: {},
   rules: {
    name: [{ required: true, message: "用户名不能为空", trigger: "blur" }, { min: 2, max: 20, message: "用户名称长度必须介于 2 和 20 之间", trigger: "blur" }],
    realName: [{ required: true, message: "真实姓名不能为空", trigger: "blur" }],
    password: [{ required: true, message: "用户密码不能为空", trigger: "blur" }, { min: 5, max: 20, message: "用户密码长度必须介于 5 和 20 之间", trigger: "blur" }, { pattern: /^[^<>"'|\\]+$/, message: "不能包含非法字符：< > \" ' \\\ |", trigger: "blur" }],
    // confirmPassword: [
    //       { required: true, validator: reppasswordValiadte, trigger: "blur" },
    //     ],
    phone: [{ required: true, message: "手机号不能为空", trigger: "blur" },{ pattern: /^1[3|4|5|6|7|8|9][0-9]\d{8}$/, message: "请输入正确的手机号码", trigger: "blur" }],
    roleId: [{ required: true, message: "角色名不能为空", trigger: "blur" }],
  }
});

const { form, rules } = toRefs(data);
const open = ref(false)
const userRef = ref(null);
const title = ref(props.title)
const isEdit = ref(false)
watch(() => props.form, (val) => {
   form.value = val
   if(val.id){
    isEdit.value = true
   }else{
    isEdit.value = true
   }
},() => props.title, (val) => {
   title.value = val
}, {deep: true, immediate: true })
 function openDioalog() {
    open.value = true
 }
 function closeDioalog() {
    open.value = false
 }
 function submitForm() {
    proxy.$refs["userRef"].validate(valid => {
       if (valid) {
          emit('submit')
       }
    });
 }
 function cancel() {
    closeDioalog()
    emit('cancel')
 }
 
 defineExpose({
    openDioalog,
    closeDioalog
 })
 </script>