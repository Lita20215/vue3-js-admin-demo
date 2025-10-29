<template>
    <div class="app-container">
        <div class="wrap">
            <el-row :gutter="20">
                <el-col :span="24" :xs="24">
                    <el-tabs v-model="form.roleId" :tab-position="tabPosition" @tab-click="handleClick">
                        <el-tab-pane v-for="(item, index) in roleList" :key="index" :label="item.roleName"
                            :name="item.id" />
                        <el-tree class="tree-border" :data="menuOptions" :normalizer="normalizer" show-checkbox
                            ref="menu" node-key="id" :check-strictly="!menuCheckStrictly" empty-text="加载中，请稍候"
                            :default-expanded-keys="twoKeys" :default-checked-keys="checkKeys" :props="{ label: 'name', children: 'children' }"></el-tree>
                    </el-tabs>
                </el-col>
            </el-row>
        </div>
        <div class="footer">
            <el-row>
                <el-button  type="primary" @click="submitForm" >
                    <div style="width: 80px">提 交</div>
                </el-button>
                <el-button  @click="getList">
                    <div style="width: 80px">取 消</div>
                </el-button>
            </el-row>
        </div>
    </div>
</template>

<script setup name="Power">
import { getParentIds } from "@/utils/calculate";
import { rolegetall, EditRoleMenu, GetByRoleId } from "@/api/system/power";
import { onMounted, reactive } from "vue";
import { toRefs } from "vue";
const { proxy } = getCurrentInstance();
const tabPosition = "left";
let loading = ref(false);// 遮罩层
let showSearch = ref(true);// 显示搜索条件
let total = ref(0);
let activeIndex = ref('0');
let deptName = ref(undefined);
let menuExpand = ref(true);
let menuNodeAll = ref(false);
let deptExpand = ref(true);
let deptNodeAll = ref(false);
let menuCheckStrictly = ref(true);
let deptCheckStrictly = ref(true);
const renalList = ref([])
let data = reactive({
    roleList: [],
    twoKeys: [],
    checkKeys:[],
    // 菜单列表
    menuOptions: [],
    queryParams: {
        curPage: 1,
        pageSize: 10,
        KeyWord: undefined,
    },
    form: {
        roleId: undefined,
        menuId: [],
    },
})
let { roleList, twoKeys,checkKeys, menuOptions, queryParams, form } = toRefs(data)

function handleClick({ props }) {
    form.value.roleId = props.name;
    getbyMenv();
}
const returnListFun = (data) => {
    menuOptions.value = [];
        data.forEach((ele) => {
            twoKeys.value.push(ele.id);
            menuOptions.value.push({
                id: ele.id,
                name: ele.menuName,
                children: ele.children,
            });
            let reslist = getParentIds(data, undefined);
            checkKeys.value = reslist.map((v)=>{
                if(v.hasMenuAccess){
                    return v.id;
                }
            })
        });
}
// 获取选中的menu
function getbyMenv() {
    checkKeys.value = [] 
    renalList.value.forEach(res => { 
        if (res.role.id == form.value.roleId) { 
            returnListFun(res.menu)
            
        }
    })
}

// 所有菜单节点数据
function getMenuAllCheckedKeys() {
    // 目前被选中的菜单节点
    let checkedKeys = proxy.$refs.menu.getCheckedKeys();
    // 半选中的菜单节点
    let halfCheckedKeys = proxy.$refs.menu.getHalfCheckedKeys();
    checkedKeys.unshift.apply(checkedKeys, halfCheckedKeys);
    return checkedKeys;
}
function submitForm() {
    form.value.menuId = getMenuAllCheckedKeys();
    EditRoleMenu(form.value).then(() => {
        proxy.$modal.msgSuccess("权限提交完成");
        getList();
    });
}

function normalizer(node) {
    if (node.children && !node.children.length) {
        delete node.children;
    }
    return {
        id: node.id,
        label: node.name,
        children: node.children,
    };
}

/** 查询角色列表 */
function getList() {
    loading.value = true;
    rolegetall()
        .then((res) => {
            renalList.value = res.data
            let arr = []
            res.data.forEach(res => { 
                arr.push(res.role)
            })
            roleList.value = arr;
            loading.value = false;
            form.value.roleId = arr[0].id 
            if (form.value.roleId != undefined) {
                getbyMenv();
            }
        })
        .catch((err) => {
            loading.value = false;
        });
           
    
}
onMounted(()=>{
    getList();
})
</script>
<style scoped>
.app-container {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.wrap {
    margin-top: 20px;
    width: 80%;
    border: 1px dashed rgb(182, 215, 252);
    padding: 50px 30px;
    background-color: #f7f7fc;
}

.tree-border {
    height: 600px;
    margin-top: 5px;
    padding-bottom: 100px;
    border: 1px solid #e5e6e7;
    background: #fff none;
    border-radius: 4px;
    overflow-y: scroll;
}

.footer {
    margin-top: 2px;
    padding: 10px 0;
    border: 1px dashed rgb(182, 215, 252);
    background-color: #f7f7fc;
    width: 80%;
    height: 80%;
    line-height: 80%;
    text-align: center;
    display: flex;
    justify-content: center;
}

.el-tabs__item {
    font-size: 18px;
}
</style>