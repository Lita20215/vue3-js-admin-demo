<template>
  <div class="passwd-container">
    <el-dialog title="修改密码" v-model="open" width="600px" append-to-body>
      <el-form :model="form" :rules="rules" ref="editRef" label-width="80px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="原密码" prop="password">
              <el-input v-model="form.password" placeholder="请输入密码" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="新密码" prop="newPassword">
              <el-input v-model="form.newPassword" placeholder="请输入新密码" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="确认密码" prop="confirmPassword">
              <el-input v-model="form.confirmPassword" placeholder="请输入确认密码" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="open = false">取 消</el-button>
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
})
const passwordValiadte = async (rule, value, callback) => {
  if (value === form.value.newPassword) {
    callback();
  } else {
    callback(new Error("密码输入不一致"));
  }
};
const notpasswordValiadte = async (rule, value, callback) => {
  if (value !== form.value.password) {
    callback();
  } else {
    callback(new Error("原密码和新密码不能一致"));
  }
};
const data = reactive({
  form: {
    password: undefined,
    newPassword: undefined,
    confirmPassword: undefined
  },
  rules: {
    password: [
      {
        required: true,
        message: "密码不能为空",
        trigger: "blur",
      },
      {
        message: "密码长度在8~32之间",
        trigger: "blur",
        min: 4,
        max: 32,
      },
    ],
    newPassword: [
      { required: true, validator: notpasswordValiadte, trigger: "blur" },
      {
        message: "密码长度在8~32之间",
        trigger: "blur",
        min: 4,
        max: 32,
      },
    ],
    confirmPassword: [
      { required: true, validator: passwordValiadte, trigger: "blur" },
    ],
  }
});

const { form, rules } = toRefs(data);
const open = ref(false)
const editRef = ref(null);

watch(() => props.form, (val) => {
  form.value = val
}, { deep: true, immediate: true })
function openDioalog() {
  open.value = true
}
function closeDioalog() {
  open.value = false
}
function submitForm() {
  proxy.$refs["editRef"].validate(valid => {
    if (valid) {
      emit('submit')
    }
  });
}

defineExpose({
  openDioalog,
  closeDioalog
})
</script>