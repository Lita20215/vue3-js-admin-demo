<template>
   <div class="app-container">
      <el-dialog :title="title" v-model="open" width="680px" append-to-body>
         <el-form ref="menuRef" :model="form" :rules="rules" label-width="100px">
            <el-row>
               <el-col :span="24">
                  <el-form-item label="菜单类型" prop="category">
                     <el-radio-group v-model="form.category" :disabled="form.id > 0 ">
                        <el-radio v-for="dict in MENVLIST" :key="dict.key" :label="dict.label" :value="dict.value" />
                     </el-radio-group>
                  </el-form-item>
               </el-col>
               <el-col :span="24" >
                  <el-form-item label="上级菜单" v-if="form.category == '2' && !form.id">
                     <el-tree-select :disable="showParentId" v-model="form.parentId" :data="menuOptions"
                        :props="{ value: 'id', label: 'name', children: 'children' }" value-key="id"
                        @node-click="handleNodeClick"
                        placeholder="选择上级菜单" check-strictly />
                  </el-form-item>
                  <el-form-item label="上级菜单" prop="parentId" v-else>
                     <el-input disabled v-model="form.parentId" placeholder="请输入菜单名称" />
                  </el-form-item>
               </el-col>
               <el-col :span="12">
                  <el-form-item label="菜单名称" prop="menuName">
                     <el-input v-model="form.menuName" placeholder="请输入菜单名称" />
                  </el-form-item>
               </el-col>
               
               <el-col :span="12">
                  <el-form-item label="菜单图标" prop="icon">
                     <el-popover placement="bottom-start" :width="540" trigger="click">
                        <template #reference>
                           <el-input v-model="form.icon" placeholder="点击选择图标" @blur="showSelectIcon" readonly>
                              <template #prefix>
                                 <svg-icon v-if="form.icon" :icon-class="form.icon" class="el-input__icon"
                                    style="height: 32px;width: 16px;" />
                                 <el-icon v-else style="height: 32px;width: 16px;">
                                    <search />
                                 </el-icon>
                              </template>
                           </el-input>
                        </template>
                        <icon-select ref="iconSelectRef" @selected="selected" :active-icon="form.icon" />
                     </el-popover>
                  </el-form-item>
               </el-col>
               <el-col :span="12">
                  <el-form-item label="显示排序" prop="sortOrder">
                     <el-input-number v-model="form.sortOrder" controls-position="right" :min="0" />
                  </el-form-item>
               </el-col>
               <el-col :span="12">
                  <el-form-item prop="url">
                     <template #label>
                        <span>
                           <el-tooltip content="访问的路由地址，如：`user`" placement="top">
                              <el-icon><question-filled /></el-icon>
                           </el-tooltip>
                           跳转路径
                        </span>
                     </template>
                     <el-input v-model="form.url" placeholder="请输入路由地址" />
                  </el-form-item>
               </el-col>
               <el-col :span="12">
                  <el-form-item prop="hidden" label="菜单是否隐藏">
                     <el-radio-group v-model="form.hidden">
                        <el-radio v-for="dict in listShow" :key="dict.key" :label="dict.label" :value="dict.value" />
                     </el-radio-group>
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
import { listMenu } from "@/api/system/menu";
import SvgIcon from "@/components/SvgIcon";
import IconSelect from "@/components/IconSelect";
import { MENVLIST } from "@/utils/const";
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
   showParentId: {
      type: Boolean,
      default: true
   }
})
const listShow = [
   {
      key: 1,
      label: '隐藏',
      value: true,
   },
   {
      key: 2,
      label: '显示',
      value: false,
   }
]
const data = reactive({
   form: {
      id: 0,
      categoryLevel:undefined,
      menuName: undefined,
      parentId: undefined,
      url: undefined,
      hidden: false,
      icon: undefined,
      category: '1',
      sortOrder: 0,
      enable: true,
      hasMenuAccess: true
   },
   rules: {
      name: [{ required: true, message: "菜单名称不能为空", trigger: "blur" }],
      sortOrder: [{ required: true, message: "菜单顺序不能为空", trigger: "blur" }],
      url: [{ required: true, message: "路由地址不能为空", trigger: "blur" }]
   },
});

const { form, rules } = toRefs(data);
const open = ref(false)
const menuRef = ref(null);
const menuOptions = ref([]);
const title = ref(props.title)
const showParentId = ref(false)
// 监听信息获取
watch(() => props.form, (val) => {
   form.value = val
   if (val.id) {
      showParentId.value = false
   } else {
      showParentId.value = true
      getTreeselect()
   }
   
},() => props.title, (val) => {
   title.value = val
}, { deep: true, immediate: true })
// 通过节点获取当前节点信息
const handleNodeClick = (data, node) => { 
   // console.log(data, node)
   form.value.categoryLevel = data.categoryLevel
}
/** 查询菜单下拉树结构 */
function getTreeselect() {
  menuOptions.value = [];
  listMenu({
    pageSize:1000,
    pageNum:1
  }).then(response => {
    const menu = { id: 0, name: "主类目", children: [] };
    menu.children = response.data.data
    menuOptions.value.push(menu);
   //  console.log(menuOptions.value,'menuOptions');
    
  });
}
function openDioalog() {
   open.value = true
}
function closeDioalog() {
   open.value = false
}
function submitForm() {
   proxy.$refs["menuRef"].validate(valid => {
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