<template>
    <div class="app-container">
        <el-dialog :title="title" v-model="open" width="500px" append-to-body>
         <el-form ref="roleRef" :model="form" :rules="rules" label-width="100px">
            <el-form-item label="角色名称" prop="roleName">
               <el-input v-model="form.roleName" placeholder="请输入角色名称" />
            </el-form-item>
            <el-form-item label="角色描述" prop="description">
               <el-input v-model="form.description" placeholder="请输入角色描述" />
            </el-form-item>
            <el-form-item label="是否脱敏">
               <el-radio-group v-model="form.sensitive">
                  <el-radio
                     v-for="dict in isSensitiveList"
                     :key="dict.value"
                     :value="dict.value"
                  >{{ dict.label }}</el-radio>
               </el-radio-group>
            </el-form-item>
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
 import { listMenu } from "@/api/system/menu";
 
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
 })
 const isSensitiveList = reactive([
        {
          key: 1,
          label: "是",
          value: true,
        },
        {
          key: 2,
          label: "否",
          value: false,
        },
      ])
 const data = reactive({
    form: {},
    rules: {
        roleName: [{ required: true, message: "角色名称不能为空", trigger: "blur" }],
        sensitive: [{ required: true, message: "角色顺序不能为空", trigger: "blur" }]
    },
 });
 
 const { form, rules } = toRefs(data);
 
 const open = ref(false)
 const roleRef = ref(null);
 const menuOptions = ref([]);
 const title = ref(props.title)
 const showParentId = ref(false)
 
 watch(() => props.form, (val) => {
    form.value = val
    if(val.id){
       showParentId.value = false
    }else{
       showParentId.value = true
       getTreeselect()
    }
    
 },() => props.title, (val) => {
    title.value = val
 }, {deep: true, immediate: true })
 
 /** 查询菜单下拉树结构 */
 function getTreeselect() {
   menuOptions.value = [];
   listMenu().then(response => {
     const menu = { id: 0, name: "主类目", children: [] };
     console.log(response.data.items,'ityems');
     
     menu.children = response.data.items
     menuOptions.value.push(menu);
     console.log(menuOptions.value,'menuOptions');
     
   });
 }
 function openDioalog() {
    open.value = true
 }
 function closeDioalog() {
    open.value = false
 }
 function submitForm() {
    proxy.$refs["roleRef"].validate(valid => {
       if (valid) {
          emit('submit')
       }
    });
 }
 function cancel() {
    closeDioalog()
    emit('cancel')
 }
 const iconSelectRef = ref(null);
 /** 展示下拉图标 */
 function showSelectIcon() {
    iconSelectRef.value.reset();
 }
 
 /** 选择图标 */
 function selected(name) {
    form.value.icon = name;
 }
 
 defineExpose({
    openDioalog,
    closeDioalog
 })
 </script>