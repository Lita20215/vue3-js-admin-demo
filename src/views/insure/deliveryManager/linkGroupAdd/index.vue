<template>
    <div class="app-container">
        <div class="form-content">
            <el-form ref="formRef" :model="form" :rules="rules" label-width="160px">
                <h3>基本信息</h3>
                <el-row>
                    <el-col :span="9">
                        <el-form-item label="链接组名称:" prop="name">
                            <el-input v-model="form.name" style="width: 240px" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="9">
                        <custom-select-form-item label="投放方式" prop="deliveryMethodId" filterable 
                            placeholder="请选择" :options="enumStore.deliveryMethodDict" v-model="form.deliveryMethodId"
                            :disabled="currentType === 'edit'" />
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="9" style="display: flex;">
                        <custom-select-form-item label="投放版位:" prop="deliveryPositionId" filterable 
                            placeholder="请选择" :options="enumStore.deliveryPositionDict"
                            v-model="form.deliveryPositionId" :disabled="currentType === 'edit'" />
                        <el-tooltip effect="dark" content="链接必须关联版位（管理业绩归属）" placement="top-start">
                            <el-icon style="margin-top: 10px;margin-left: 10px;">
                                <QuestionFilled />
                            </el-icon>
                        </el-tooltip>
                        <el-button type="primary" link style="margin-top: -16px;margin-left: 10px;"
                            @click="setDataAdd({}, 'add')">新增版位</el-button>
                    </el-col>
                    <el-col :span="9">
                        <el-form-item label="投放渠道:" prop="channelId">
                            <el-cascader
                                ref="cascaderRef"
                                popper-class="custom-cascader-popper"
                                v-model="form.channelId"
                                :options="enumStore.deliveryMethodIdDict"
                                :props="nodeIdProps"
                                placeholder="请选择级联选择"
                                collapse-tags
                                clearable
                                filterable
                                :disabled="currentType === 'edit'"
                                style="width: 245px"
                                ></el-cascader>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="内容类型:" prop="pageType">
                            <el-radio-group v-model="form.pageType" 
                            @change="changePageType" 
                            :disabled="currentType === 'edit'">
                                <el-radio v-for="item in enumStore.contentTypeDict" :label="item.value"
                                    :key="item.key">{{
                                        item.label }}</el-radio>
                            </el-radio-group>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row >
                    <el-col :span="9" v-if="form.pageType == 1">
                        <el-form-item label="产品组页面集:" prop="pageTeamId">
                            <el-select v-model="form.pageTeamId" placeholder="请选择" filterable clearable style="width: 240px">
                                <el-option v-for="dict in enumStore.productPageTeamDict" :key="dict.value" :label="dict.label"
                                    :value="dict.value" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="9" v-if="form.pageType == 2">
                        <el-form-item label="页面版本名称:" prop="pageTeamId">
                            <el-cascader multiple :props="{ label: 'name', value: 'id', multiple: false }"
                                style="width: 240px" v-model="form.pageTeamId" filterable :options="enumStore.externalPageDict"
                                @change="handleIdChange" />
                        </el-form-item>
                    </el-col>
                
                    <el-col :span="9" v-if="form.pageType == 3">
                        <el-form-item label="链接名称:" prop="pageTeamId">
                            <el-select v-model="form.pageTeamId" placeholder="请选择" filterable clearable style="width: 240px">
                                <el-option v-for="dict in enumStore.externalLinkDict" :key="dict.value"
                                    :label="dict.label" :value="dict.value" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="9">
                        <el-form-item label="投放域名:" prop="domainOwnershipId">
                            <el-select v-model="form.domainOwnershipId" placeholder="请选择" clearable filterable
                                :disabled="currentType === 'edit'" style="width: 240px">
                                <el-option v-for="dict in enumStore.deliveryDomainDict" :key="dict.value" :label="dict.label"
                                    :value="dict.value" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row >
                    <el-col :span="9">
                        <el-form-item label="链接个数:" prop="linkAmount">
                            <el-input-number v-model="form.linkAmount" :min="1" :max="999" style="width: 240px"
                                placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="9">
                        <el-form-item label="备注:" prop="remark">
                            <el-input v-model="form.remark" style="width: 240px" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <h3>其他</h3>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="使用状态:" prop="useStatus">
                            <el-switch v-model="form.useStatus" />
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div style="text-align: center" v-if="currentType !== 'detail'">
                <el-button @click="submitForms" type="primary">提交</el-button>
                <el-button @click="touteJunmp">返回</el-button>
            </div>
        </div>
        <CustomDialog v-if="isDialogVisible" v-model:visible="isDialogVisible" :title="title" width="800px"
            @confirm="handleDialogConfirm" @cancel="handleDialogCancel" :before-close="handleDialogBeforeClose"
            confirmText="提交">
            <add-place ref="addSendForm" @formData="formDataFun" :info="messageInfo" currentType="add"></add-place>
        </CustomDialog>
    </div>
</template>
<script setup name="linkGroupAdd">
import { reactive, onMounted, computed } from "vue";
import addPlace from "@/components/AddPlace";
import useEnumStore from "@/store/modules/enums.js";
import CustomSelectFormItem from "@/components/CustomSelectFormItem";
import { getTeamInfoById, updateTeamLink, } from "@/api/insure/launch";
const { proxy } = getCurrentInstance();
const enumStore = useEnumStore();
const route = useRoute()
let form = reactive({
    id: undefined, // 修改时的id
    name: undefined, // 链接组名称
    deliveryMethodId: undefined, // 投放方式
    deliveryPositionId: undefined, // 投放板位
    channelId: undefined, // 投放渠道
    pageType: 1, // 内容类型
    pageTeamId: undefined, // 产品组页面集 id, 页面版本名称, 链接名称
    linkAmount: 1, // 链接数量
    domainOwnershipId: undefined, // 投放域名
    remark: undefined,
    useStatus: true,
});
const nodeIdProps = reactive({
    multiple: false,
    emitPath: false,
  label: "name",
  value: "id",
  children: "children",
});
const formRef = ref("formRef");
const isDialogVisible = ref(false); //新增
const title = ref(""); //标题
const subtitle = ref("投放版位"); //副标题
const addSendForm = ref("addSendForm");
const messageInfo = ref([]); //弹框信息
const currentType = route.query.currentType;
const rules = {
    name: [{ required: true, message: "请输入", trigger: "blur" }],
    deliveryMethodId: [{ required: true, message: "请选择", trigger: "blur,change" }],
    deliveryPositionId: [{ required: true, message: "请选择", trigger: "blur,change" }],
    channelId: [{ required: true, message: "请选择", trigger: "blur,change" }],
    pageType: [{ required: true, message: "请选择", trigger: "blur,change" }],
    pageTeamId: [{ required: true, message: "请选择", trigger: "blur,change" }],
    linkAmount: [{ required: true, message: "请选择", trigger: "blur,change" }],
    domainOwnershipId: [{ required: true, message: "请选择", trigger: "blur,change" }],
    useStatus: [{ required: true, message: "请选择", trigger: "blur,change" }],
};
onActivated(() => { 
    formRef.value.resetFields();
    if (route.query.id) {
        getTeamInfo();
    }
    
})
onMounted(async () => {
    if (route.query.id) {
        getTeamInfo();
    }
});
// 获取链接组详情
async function getTeamInfo() {
    let res = await getTeamInfoById(route.query.id);
    // console.log(res,'res-=====');
    form.id = res.data.id; // 修改时的id
    form.name = res.data.name; // 链接组名称
    form.deliveryMethodId = res.data.deliveryMethodId; // 投放方式
    form.deliveryPositionId = res.data.deliveryPositionId; // 投放板位
    form.channelId = res.data.channelId; // 投放渠道
    form.pageType = res.data.pageType; // 内容类型
    form.pageTeamId = res.data.pageTeamId; // 产品组页面集 id, 页面版本名称, 链接名称
    if ( form.pageType == 2) {
        form.pageTeamId = res.data.pageTeamIds;
    }
    form.linkAmount = res.data.linkAmount; // 链接数量
    form.domainOwnershipId = res.data.domainOwnershipId; // 投放域名
    form.remark = res.data.remark;
    form.useStatus = res.data.useStatus;
}



// 提交
function submitForms() {
    const formValue = formRef.value;
    console.log(form,'form=====');
    formValue.validate(async (valid) => {
        if (valid) {
            let res = await updateTeamLink({
                ...form,
                pageTeamId: form.pageType == 2 ? form.pageTeamId[1] : form.pageTeamId,
            });
            if (res.success) {
                proxy.$ElMessage({ message: "成功", type: "success" });
                touteJunmp();
            }
        } else {
            console.log("error submit!");
            return false;
        }
    });
}
// 返回
function touteJunmp() {
    const obj = { path: "/insure/deliveryManager/deliveryLinkGroup" };
    proxy.$tab.closeOpenPage(obj);
}

// 设置新增板位
const setDataAdd = (data, type) => {
    if (type == "add") {
        title.value = `新增${subtitle.value}`;
    }
    messageInfo.value = JSON.parse(JSON.stringify(data));
    isDialogVisible.value = true;
};
// 内容类型改变
const changePageType = (val) => { 
    form.pageTeamId = undefined;
}
/** 提交按钮 */
const formDataFun = async (data) => {
    isDialogVisible.value = false;
};

/**
 * 弹框内容
 * **/
const handleDialogConfirm = () => {
    addSendForm.value.onSubmit();
    // isDialogVisible.value = false; // 通常确认后会关闭对话框
};
// 取消弹框
const handleDialogCancel = () => {
    addSendForm.value.resetForm();
    isDialogVisible.value = false;
};
const handleDialogBeforeClose = (done) => {
    handleDialogCancel();
    done();
};
</script>