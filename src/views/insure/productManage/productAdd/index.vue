<template>
  <div class="app-container">
    <div class="form-container">
      <!-- Tab 导航 -->
      <div class="tabs">
        <button :class="{ active: currentTab === 0 }" @click="currentTab = 0" :disabled="currentType == 'add'">
          基本信息
          <el-icon v-if="subProductId && subProductId > 0">
            <CircleCheck />
          </el-icon>
        </button>
        <button :class="{ active: currentTab === 1 }" @click="currentTab = 1" :disabled="currentType == 'add'">
          责任条款
          <el-icon v-if="tableData.length > 0">
            <CircleCheck />
          </el-icon>
        </button>
        <button :class="{ active: currentTab === 2 }" @click="currentTab = 2" :disabled="currentType == 'add'">
          产品协议
          <el-icon v-if="tableData1.length > 0">
            <CircleCheck />
          </el-icon>
        </button>
        <button :class="{ active: currentTab === 3 }" @click="currentTab = 3" :disabled="currentType == 'add'">
          功能管理
          <el-icon v-if="subProductId && subProductId > 0">
            <CircleCheck />
          </el-icon>
        </button>
      </div>
      <!-- 表单内容区域 -->
      <div class="form-content">
        <!-- 步骤1：基本信息 -->
        <div v-if="currentTab === 0">
          <el-form ref="formRef0" :model="formDataStep0" :rules="rulesStep0" label-width="160px">
            <h3>基本信息</h3>
            <el-row>
              <el-col :span="6">
                <el-form-item label="所属主产品:" prop="mainProductId">
                  <el-select v-model="formDataStep0.mainProductId" placeholder="请选择" clearable style="width: 240px"
                    :disabled="currentType == 'edit' && !currentCopyType" filterable>
                    <el-option v-for="dict in enumStore.productDict" :key="dict.value" :label="dict.label"
                      :value="dict.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="经代简称:" prop="insuranceAgentId">
                  <el-select v-model="formDataStep0.insuranceAgentId" placeholder="请选择" clearable style="width: 240px"
                    :disabled="currentType == 'edit' && !currentCopyType" filterable>
                    <el-option v-for="dict in enumStore.agentDict" :key="dict.value" :label="dict.label"
                      :value="dict.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="子产品名称:" prop="subProductName">
                  <el-input v-model="formDataStep0.subProductName" style="width: 240px" placeholder="请输入"
                    maxlength="50" />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="电子保单名称:" prop="policyName">
                  <el-input v-model="formDataStep0.policyName" style="width: 240px" placeholder="请输入" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="产品code:" prop="productCode">
                  <el-input v-model="formDataStep0.productCode" style="width: 240px" placeholder="请输入" />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="产品方案号:" prop="schemeCode">
                  <el-input v-model="formDataStep0.schemeCode" style="width: 240px" placeholder="请输入" />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="缴费方式:" prop="paymentMethod">
                  <el-select v-model="formDataStep0.paymentMethod" placeholder="请选择" clearable style="width: 240px">
                    <el-option v-for="dict in enumStore.paymentDict" :key="dict.value" :label="dict.label"
                      :value="dict.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="二级品类:" prop="insuranceCategoryId">
                  <el-select v-model="formDataStep0.insuranceCategoryId" placeholder="请选择" clearable
                    style="width: 240px">
                    <el-option v-for="dict in enumStore.categoryDict2" :key="dict.value" :label="dict.label"
                      :value="dict.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <h3>保障信息</h3>
            <el-row>
              <el-col :span="12">
                <el-form-item label="保障期限:" prop="coveragePeriod">
                  <el-input v-model="formDataStep0.coveragePeriod" class="input240" placeholder="请输入" />
                  <el-select v-model="formDataStep0.coveragePeriodUnit" placeholder="请选择" clearable
                    style="width: 140px">
                    <el-option v-for="dict in timeList" :key="dict.value" :label="dict.label" :value="dict.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="生效时间:" prop="effectiveDelayDays" style="display: flex">
                  <span class="span6">投保日后</span>
                  <el-input v-model="formDataStep0.effectiveDelayDays" style="width:170px;" placeholder="请输入" />
                  <span class="span6">天（包含）0点生效</span>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="犹豫期:" prop="coolingOffPeriod">
                  <el-input v-model="formDataStep0.coolingOffPeriod" class="input240" style="display: flex"
                    placeholder="请输入" />
                  <span class="span6">天（包含）</span>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="等待期:" prop="waitingPeriod" style="display: flex">
                  <el-input v-model="formDataStep0.waitingPeriod" class="input240" placeholder="请输入" />
                  <span class="span6">天（包含）</span>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="投保人年龄最小:" prop="insuredAgeMin">
                  <span class="span6">最小</span>
                  <el-input v-model="formDataStep0.insuredAgeMin" style="display: flex;width: 200px"
                    placeholder="请输入" />
                  <span class="span6">周岁（包含）</span>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="投保人年龄最大:" prop="insuredAgeMax" style="display: flex">
                  <span class="span6">最大</span>
                  <el-input v-model="formDataStep0.insuredAgeMax" style="display: flex;width: 200px;"
                    placeholder="请输入" />
                  <span class="span6">周岁（包含）</span>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="24">
                <el-form-item label="投、被保人关系:" prop="relation">
                  <el-checkbox-group v-model="formDataStep0.relation">
                    <el-checkbox v-for="(item, index) in relationList" :key="index" :label="item.value">{{ item.label
                      }}</el-checkbox>
                  </el-checkbox-group>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="24">
                <el-form-item label="可保类型:" prop="insurableType">
                  <el-radio-group v-model="formDataStep0.insurableType" v-if="insureType == 2">
                    <el-radio v-for="(item, index) in enumStore.typeDict" :key="index" :label="item.value">{{ item.label
                      }}</el-radio>
                  </el-radio-group>
                  <el-radio-group v-model="formDataStep0.insurableType" v-else>
                    <el-radio v-for="(item, index) in typeList" :key="index" :label="item.value">{{ item.label
                      }}</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12" v-if="formDataStep0.insurableType == 1 || formDataStep0.insurableType == 3">
                <el-form-item label="被保人新保年龄:" prop="insuredNewAgeMin">
                  <span class="span6">最小</span>
                  <el-input v-model="formDataStep0.insuredNewAgeMin" style="display: flex;width: 200px" />
                  <!-- <span class="span6">天（包含）</span> -->
                  <el-select v-model="formDataStep0.insuredNewAgeMinUnit" placeholder="请选择" clearable
                    style="width: 140px">
                    <el-option v-for="dict in time2List" :key="dict.value" :label="dict.label" :value="dict.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="formDataStep0.insurableType == 1 || formDataStep0.insurableType == 3">
                <el-form-item label="被保人新保年龄最大:" prop="insuredNewAgeMax" style="display: flex">
                  <span class="span6">最大</span>
                  <el-input v-model="formDataStep0.insuredNewAgeMax" style="display: flex;width: 200px;" />
                  <span class="span6">周岁（包含）</span>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="8"
                v-if="insureType == 2 && (formDataStep0.insurableType == 2 || formDataStep0.insurableType == 3)">
                <el-form-item label="被保人续保年龄:" prop="insuredRenewalAgeMax" style="display: flex">
                  <span class="span6">最大</span>
                  <el-input v-model="formDataStep0.insuredRenewalAgeMax" style="display: flex;width: 200px;" />
                  <span class="span6">周岁（包含）</span>
                </el-form-item>
              </el-col>
            </el-row>
            <h3>限售信息</h3>
            <el-row>
              <el-col :span="24">
                <el-form-item label="保司限售:" prop="restrictedRegions">
                  <el-cascader :options="areaLevel" :props="props" v-model="formDataStep0.restrictedRegions"
                    collapse-tags style="width: 380px;" />
                </el-form-item>
              </el-col>
            </el-row>
            <h3>其他</h3>
            <el-row>
              <el-col :span="24">
                <el-form-item label="使用状态:" prop="useStatus">
                  <el-switch v-model="formDataStep0.useStatus" />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
          <div style="text-align: center" v-if="currentType !== 'detail'">
            <el-button @click="submitAllForms(0)" type="primary">提交并继续下一项</el-button>
            <el-button @click="touteJunmp(0)">返回</el-button>
          </div>
        </div>
        <!-- 步骤2：责任条款 -->
        <div v-if="currentTab === 1">
          <h3>责任条款</h3>
          <el-form ref="formRef1" :model="formDataStep1" :rules="rulesStep2" label-width="120px">
            <el-row>
              <el-col :span="24">
                <el-form-item label="上传费率表">
                  <el-upload class="upload-demo" :action="uploadUrl" :auto-upload="false" :show-file-list="true"
                    :file-list="fileList" :on-success="handleSuccess" :on-error="handleError"
                    :on-change="handleFileChange" accept=".xlsx,.xls" ref="uploadRef" :on-exceed="handleExceed"
                    v-if="currentType !== 'detail'">
                    <el-button size="small" type="primary">{{ uploadButtonText }}</el-button>
                    <span @click="downloadExcelFile('/kone.xlsx', '费率模版.xlsx')" class="downMotelter">下载模板</span>
                    <span class="downMotelter" v-if="downloadUrls"><a :href="downloadUrls">下载文件</a></span>
                  </el-upload>
                  <div v-else>
                    <span @click="downloadExcelFile('/kone.xlsx', '费率模版.xlsx')" class="downMotelter">下载模板</span>
                    <span class="downMotelter" v-if="downloadUrls"><a :href="downloadUrls">下载文件</a></span>
                  </div>
                </el-form-item>
                <div class="tips">
                  支持扩展名：.xlsx
                </div>
              </el-col>
            </el-row>
            <h4>承保责任列表</h4>
            <TablePaginations :tableData="tableData" :columns="columns" :hasPagination="false" :height="'auto'">
              <template #includeInTotal="scope">
                <span>{{ scope.slotProps.includeInTotal ? '是' : '否' }}</span>
              </template>
              <template #optionalCoverage="scope">
                <span>{{ scope.slotProps.optionalCoverage ? '是' : '否' }}</span>
              </template>
            </TablePaginations>
            <h4>保险责任列表</h4>
            <TablePaginations :tableData="liabilitiesTableData" :columns="liabilitiesColumns" :hasPagination="false"
              :height="'auto'" />
          </el-form>
          <div style="text-align: center;margin-top: 18px;" v-if="currentType !== 'detail'">
            <el-button @click="submitAllForms(1)" type="primary">提交并继续下一项</el-button>
            <el-button @click="prevStep(1)">上一步</el-button>
            <el-button @click="touteJunmp(1)">返回</el-button>
          </div>
        </div>
        <!-- 步骤3：产品协议-->
        <div v-if="currentTab === 2">
          <div class="operateBtn">
            <el-button type="primary" @click="setDataAdd({}, 'add')" v-if="currentType !== 'detail'">新增条款</el-button>
          </div>
          <TablePaginations :tableData="tableData1" :columns="columnsAgreement" :total="total1" :hasPagination="false">
            <template #operator="scope">
              <el-button type="primary" link icon="Edit" @click="setDataAdd(scope.slotProps, 'edit')">编辑</el-button>
              <el-button type="danger" link icon="Delete" @click="setDataDelete(scope.slotProps)">删除</el-button>
            </template>
            <template #displayStatus="scope">
              <el-switch v-model="scope.slotProps.displayStatus"
                @change="handleDisplayStatus(scope.slotProps)"></el-switch>
            </template>
          </TablePaginations>
          <div style="text-align: center" v-if="currentType !== 'detail'">
            <el-button @click="submitAllForms(2)" type="primary">提交并继续下一项</el-button>
            <el-button @click="prevStep(2)">上一步</el-button>
            <el-button @click="touteJunmp(2)">返回</el-button>
          </div>
          <CustomDialog v-if="isDialogVisible" v-model:visible="isDialogVisible" :title="title" width="900px"
            @confirm="handleDialogConfirm" @cancel="handleDialogCancel" :before-close="handleDialogBeforeClose"
            confirmText="提交">
            <add-agreement ref="addSendForm" @formData="formDataFun" :info="messageInfo" :routerDate="routerDate"
              :currentType="currentTypeTerms"></add-agreement>
          </CustomDialog>
        </div>
        <!-- 步骤3：确认信息 -->
        <div v-if="currentTab === 3">
          <el-form ref="formRef3" :model="formDataStep3" :rules="rulesStep3" label-width="160px">
            <h3 v-if="insureType == 2">基本信息</h3>
            <el-row v-if="insureType == 2">
              <el-col :span="24">
                <el-form-item label="首次签约&支付:" prop="relation1">
                  <el-checkbox-group v-model="formDataStep3.relation1">
                    <el-checkbox v-for="(item, index) in relation1List" :key="index" :label="item.value">{{ item.label
                      }}</el-checkbox>
                  </el-checkbox-group>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row v-if="insureType == 2">
              <el-col :span="24">
                <el-form-item label="续期签约&支付:" prop="relation2">
                  <el-checkbox-group v-model="formDataStep3.relation2">
                    <el-checkbox v-for="(item, index) in relation2List" :key="index" :label="item.value">{{ item.label
                      }}</el-checkbox>
                  </el-checkbox-group>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row v-if="insureType == 2">
              <el-col :span="24">
                <el-form-item label="二次纯签约:" prop="relation3">
                  <el-checkbox-group v-model="formDataStep3.relation3">
                    <el-checkbox v-for="(item, index) in relation3List" :key="index" :label="item.value">{{ item.label
                      }}</el-checkbox>
                  </el-checkbox-group>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row v-if="insureType == 2">
              <el-col :span="24">
                <el-form-item label="主动续期:" prop="activeRenew">
                  <el-switch v-model="formDataStep3.activeRenew"></el-switch>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row v-if="insureType == 2">
              <el-col :span="24" v-if="formDataStep3.activeRenew">
                <el-form-item label="支付期数:" prop="relation7">
                  <el-checkbox-group v-model="formDataStep3.relation7">
                    <el-checkbox v-for="(item, index) in relation7List" :key="index" :label="item.value">{{ item.label
                      }}</el-checkbox>
                  </el-checkbox-group>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row v-if="insureType == 2">
              <el-col :span="24" v-if="formDataStep3.activeRenew">
                <el-form-item label="其他功能:" prop="relation8">
                  <el-checkbox-group v-model="formDataStep3.relation8">
                    <el-checkbox v-for="(item, index) in relation8List" :key="index" :label="item.value">{{ item.label
                      }}</el-checkbox>
                  </el-checkbox-group>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row v-if="insureType == 2 && !formDataStep3.activeRenew">
              <el-col :span="24">
                <el-form-item label="其他功能:" prop="relation4">
                  <el-checkbox-group v-model="formDataStep3.relation4">
                    <el-checkbox v-for="(item, index) in relation4List" :key="index" :label="item.value">{{ item.label
                      }}</el-checkbox>
                  </el-checkbox-group>
                </el-form-item>
              </el-col>
            </el-row>
            <h3>退保功能</h3>
            <el-row>
              <el-col :span="24">
                <el-form-item label="保司退保:" prop="relation1">
                  <el-checkbox-group v-model="formDataStep3.relation5">
                    <el-checkbox v-for="(item, index) in relation5List" :key="index" :label="item.value">{{ item.label
                      }}</el-checkbox>
                  </el-checkbox-group>
                </el-form-item>
              </el-col>
            </el-row>
            <h3 v-if="insureType == 2">其他功能</h3>
            <el-row v-if="insureType == 2">
              <el-col :span="24">
                <el-form-item label="保单批改:" prop="relation6">
                  <el-checkbox-group v-model="formDataStep3.relation6">
                    <el-checkbox v-for="(item, index) in relation6List" :key="index" :label="item.value">{{ item.label
                      }}</el-checkbox>
                  </el-checkbox-group>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
          <div style="text-align: center" v-if="currentType !== 'detail'">
            <el-button type="primary" @click="submitAllForms(3)">提交并返回</el-button>
            <el-button @click="prevStep(3)">上一步</el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
const route = useRoute();
import useEnumStore from "@/store/modules/enums.js";
import { addSubProducts, updateSubProducts, getSubProducts, rateManage, uploadRate, getFeatures, updateFeatures } from "@/api/insure/subProduct";
import { addAgreementTerms, updateAgreementTerms, getAgreementTerms, getAgreementEnable, delAgreementTerms } from "@/api/insure/taskManager";
import addAgreement from "./component/addAgreement.vue";
import useTagsViewStore from '@/store/modules/tagsView.js'; // 路径根据实际项目调整
import { useRouter } from 'vue-router';
import { areaLevel } from '@/utils/areaUtil';
const router = useRouter();
const enumStore = useEnumStore();
const { proxy } = getCurrentInstance();
const props = { multiple: true }
let routerDate = ref({})
let currentTypeTerms = ref('add')
let title = ref('新增协议')
const subtitle = ref("协议"); //副标题
let downloadUrls = ref(null)
// 文件上传相关
const uploadUrl = ''; // 实际上不需要，因为我们会手动处理上传
const uploadRef = ref(null);
const selectedFile = ref(null); // 保存选中的文件
// 表单引用
const formRef0 = ref(null)
const formRef1 = ref(null)
const formRef2 = ref(null)
const formRef3 = ref(null)
const addSendForm = ref("addSendForm");
const isDialogVisible = ref(false); //新增
const messageInfo = ref([]); //弹框信息
const uploadButtonText = ref('上传文件');
let total = ref(0)
let total1 = ref(0)
let tableData1 = ref([])
let liabilitiesTableData = ref([])
let tableData = ref([])
let timeList = ref([
  {
    label: '天（包含）',
    value: '天',
  },
  {
    label: '自然月（包含）',
    value: '月',
  },
  {
    label: '年（包含）',
    value: '年',
  }
])
let time2List = ref([
  {
    label: '天（包含）',
    value: '天',
  },
  {
    label: '周岁（包含）',
    value: '周岁',
  }
])
// 承保责任列名
let columns = ref([
  { prop: 'clauseCode', label: '条款code' },
  { prop: 'coverageCode', label: '承保责任code' },
  { prop: 'name', label: '承保责任名称' },
  { prop: 'sumInsured', label: '保险责任保额' },
  { prop: 'limitingCondition', label: '限制条件' },
  { prop: 'includeInTotal', label: '*是否计入总保额' },
  { prop: 'optionalCoverage', label: '*是否可选责任' },
])
// 保险责任列名
let liabilitiesColumns = ref([
  { prop: 'clauseCode', label: '保险责任code' },
  { prop: 'liabilityName', label: '保险责任名称' },
  { prop: 'sumInsured', label: '保险责任保额' },
])
// 协议列名
let columnsAgreement = ref([
  { prop: 'id', label: '条款ID' },
  { prop: 'termName', label: '条款名称' },
  { prop: 'termsTypeName', label: '协议类型' },
  { prop: 'createdAt', label: '创建时间' },
  { prop: 'updatedAt', label: '更新时间' },
  { prop: 'displayStatus', label: '使用状态' },
  {
    prop: "operator",
    label: "操作",
    fixed: "right",
    align: "left",
    width: 220,
  },
])
const relationList = [
  { label: '本人', value: 'relationSelf' },
  { label: '配偶', value: 'relationSpouse' },
  { label: '子女', value: 'relationChildren' },
  { label: '父母', value: 'relationParents' },
  { label: '其他', value: 'relationOther' },
]
const typeList = [
  { label: '新保', value: 1 }
]
const relation1List = [
  { label: '微信支付并签约/签约扣费', value: 'firstSignWechat' },
  { label: '支付宝支付并签约/签约扣费', value: 'firstSignAlipay' },
  { label: '银行卡支付并签约/签约扣费', value: 'firstSignBank' },
]
const relation2List = [
  { label: '微信支付并签约', value: 'renewSignWechat' },
  { label: '微信纯支付', value: 'renewPayWechat' },
  { label: '支付宝支付并签约', value: 'renewSignAlipay' },
  { label: '支付宝纯支付', value: 'renewPayAlipay' },
  { label: '银行卡支付并签约', value: 'renewSignBank' },
  { label: '银行卡纯支付', value: 'renewPayBank' },
]
const relation3List = [
  { label: '微信纯签约', value: 'secondSignWechat' }
]
const relation4List = [
  { label: '银行卡活跃度', value: 'bankActivity' }
]
const relation5List = [
  { label: '主动退保', value: 'companyRefundActive' },
  { label: '二次退保', value: 'companyRefundSecond' }
]
const relation6List = [
  { label: '批增被保人', value: 'batchAddInsured' }
]

const relation7List = [
  { label: '单期支付', value: 'renewTermSingle' },
  { label: '两期支付', value: 'renewTermTwo' },
  { label: '全年付清', value: 'renewTermFull' },
]
const relation8List = [
  { label: '月转年', value: 'renewOtherMonthly' },
  { label: '银行卡活跃度', value: 'bankActivity' }
]
let relation = ref(['relationSelf', 'relationSpouse', 'relationChildren', 'relationParents'])
let subProductId = ref(null)
// 表单数据
const formDataStep0 = reactive({
  mainProductId: '',
  productCode: '',
  paymentMethod: '',
  insuranceCategoryId: '',
  coveragePeriod: '',
  coveragePeriodUnit: '天',
  effectiveDelayDays: '',
  coolingOffPeriod: '',
  relation: ['relationSelf', 'relationSpouse', 'relationChildren', 'relationParents'],
  schemeCode: '',
  policyName: '',
  waitingPeriod: '',
  insuredAgeMin: '',
  insuredAgeMax: '',
  insurableType: 1,
  insuredNewAgeMin: '',
  insuredNewAgeMinUnit: '天',
  insuredNewAgeMax: '',
  insuredRenewalAgeMax: '',
  restrictedRegions: [],
  useStatus: true,
  subProductType: '2',
  isOperationalCreated: false
})
// 表单数据
const formDataStep1 = reactive({
  file: null
})

const formDataStep2 = reactive()
const formDataStep3 = reactive({
  activeRenew: false,
})
let fileList = ref([])
// 上传成功处理
const handleSuccess = (response, file, fileList) => {
  // console.log(file, fileList, '0000')
  // 上传成功后修改文案
  // uploadButtonText.value = '重新上传';
  // 更新文件列表状态
  // fileList.value = [file];
  uploadButtonText.value = '重新上传';
  proxy.$ElMessage.success('文件上传成功');
};
// 上传失败处理
const handleError = (error, file, fileList) => {
  // console.log(error, 'error+++')
  // fileList.value = [file];
  uploadButtonText.value = '重新上传';
};
// 共用验证函数
const validateNonNegative = (rule, value, callback) => {
  // 正则表达式：匹配大于等于0的整数或小数（支持可选的正负号，但最终会验证是否非负）
  // 允许：0, 123, 0.123, 123.45, .45（不推荐）, 123.（不推荐）
  const reg = /^[-+]?\d+(\.\d+)?$/;

  if (value === null || value === undefined || value === '') {
    callback(new Error('请输入数值'));
  } else if (!reg.test(value.toString())) {
    callback(new Error('请输入有效的数字'));
  } else if (Number(value) < 0 || Number(value) > 30000) {
    callback(new Error('请输入大于等于0且小于30000的数值'));
  } else {
    callback();
  }
};
// 表单校验规则
const rulesStep0 = reactive({
  mainProductId: [{ required: true, message: '请输入', trigger: 'blur' }],
  insuranceAgentId: [
    { required: true, message: '请选择', trigger: 'change' },
  ],
  subProductName: [
    { required: true, message: '请输入', trigger: ['change', 'blur'] },
  ],
  policyName: [
    { required: true, message: '请输入', trigger: ['change', 'blur'] },
  ],
  productCode: [
    { required: true, message: '请输入', trigger: ['change', 'blur'] },
  ],
  schemeCode: [
    { required: true, message: '请输入', trigger: ['change', 'blur'] },
  ],
  paymentMethod: [
    { required: true, message: '请选择', trigger: ['change', 'blur'] },
  ],
  insuranceCategoryId: [
    { required: true, message: '请选择', trigger: ['change', 'blur'] },
  ],
  coveragePeriod: [
    { required: true, trigger: ['change', 'blur'], validator: validateNonNegative },
  ],
  coolingOffPeriod: [
    { required: true, trigger: ['change', 'blur'], validator: validateNonNegative },
  ],
  coveragePeriodUnit: [
    { required: true, message: '请选择', trigger: ['change', 'blur'] },
  ],
  effectiveDelayDays: [
    { required: true, trigger: ['change', 'blur'], validator: validateNonNegative },
  ],
  waitingPeriod: [
    { required: true, trigger: ['change', 'blur'], validator: validateNonNegative },
  ],
  insuredAgeMin: [
    { required: true, trigger: ['change', 'blur'], validator: validateNonNegative },
  ],
  insuredAgeMax: [
    { required: true, trigger: ['change', 'blur'], validator: validateNonNegative },
  ],
  relation: [
    { required: true, message: '请选择', trigger: ['change', 'blur'] },
  ],
  insurableType: [
    { required: true, message: '请选择', trigger: ['change', 'blur'] },
  ],
  insuredNewAgeMin: [
    { required: true, trigger: ['change', 'blur'], validator: validateNonNegative },
  ],
  insuredNewAgeMax: [
    { required: true, trigger: ['change', 'blur'], validator: validateNonNegative },
  ],
  insuredRenewalAgeMax: [
    { required: true, trigger: ['change', 'blur'], validator: validateNonNegative },
  ],
})

// 当前步骤
const currentTab = ref(0)
// 上一步
const prevStep = (step) => {
  currentTab.value = step - 1
}
// 第二步-费率展示
const getRateManage = async () => {
  let res = await rateManage({ id: subProductId.value })
  if (res.data) {
    let { rateInfos, downloadUrl, liabilities } = res.data
    tableData.value = rateInfos || []
    liabilitiesTableData.value = liabilities || []
    downloadUrls.value = downloadUrl
  }
}
// 提交所有表单数据
const submitAllForms = async (R) => {
  try {
    // 基础信息
    if (R == 0) {
      formRef0.value.validate(async (valid) => {
        if (valid) {
          let finalData = formDataStep0
          let relations = finalData.relation
          finalData.relationSelf = relations.includes('relationSelf')
          finalData.relationSpouse = relations.includes('relationSpouse')
          finalData.relationChildren = relations.includes('relationChildren')
          finalData.relationParents = relations.includes('relationParents')
          finalData.relationOther = relations.includes('relationOther')
          if (currentCopyType.value && currentCopyType.value !== '1') {
            finalData.subProductType = `${insureType.value}` == '2' ? 2 : 1
          }
          finalData.coolingOffPeriod = Number(finalData.coolingOffPeriod)
          finalData.waitingPeriod = Number(finalData.waitingPeriod)
          finalData.insuredAgeMin = Number(finalData.insuredAgeMin)
          finalData.effectiveDelayDays = Number(finalData.effectiveDelayDays)
          finalData.insuredAgeMax = Number(finalData.insuredAgeMax)
          finalData.insuredNewAgeMin = Number(finalData.insuredNewAgeMin)
          finalData.insuredNewAgeMax = Number(finalData.insuredNewAgeMax)
          finalData.coveragePeriod = Number(finalData.coveragePeriod)
          finalData.insuredRenewalAgeMax = Number(finalData.insuredRenewalAgeMax)
          finalData.schemeCode = String(finalData.schemeCode)
          finalData.policyName = String(finalData.policyName)
          finalData.productCode = String(finalData.productCode)
          finalData.subProductName = String(finalData.subProductName)
          finalData.id = subProductId.value
          let methods = subProductId.value > 0 ? updateSubProducts : addSubProducts
          let res = await methods(finalData)
          subProductId.value = res.data.id
          routerDate.value.relevanceId = res.data.id
          proxy.$ElMessage.success('提交成功，请继续');

          currentTab.value = 1; // 第一步提交后直接进入第二步
          enumStore.getSubproductDicts()//更新子产品
        }
      })
    }
    // 文件上传模块
    if (R == 1) {
      if (downloadUrls.value) {
        currentTab.value += 1;
      } else {
        proxy.$ElMessage.error('请上传费率表');
      }
    }
    if (R == 2) {
      if (tableData1.value.length > 0) {
        currentTab.value += 1;
      } else {
        proxy.$ElMessage.error('请新增协议条款');
      }
    }
    // 提交功能模块
    if (R == 3) {
      updateFeture()
    }
  } catch (error) {
    console.error('提交失败:', error)
    proxy.$ElMessage.error('提交失败，请重试');
  }
}
// 处理文件超出限制（因为limit=1，所以当选择第二个文件时触发）
// const handleExceed = (files, fileList) => {
//   // 直接替换现有文件
//   fileList.value = [files[0]];
//   selectedFile.value = files[0].raw;
//   uploadButtonText.value = '重新上传';
//   proxy.$ElMessage.warning('只能上传一个文件，已自动替换为最新选择的文件');

//   // 自动触发上传
//   handleFileChange(files[0], fileList.value);
// };
/// 处理文件选择
const handleFileChange = async (file) => {
  if (file.status === 'ready') { // 当文件处于待上传状态时
    fileList.value = [file];
    selectedFile.value = file.raw; // 保存原始文件对象
    const formData = new FormData();
    // 添加第二步的文件（如果有）
    if (selectedFile.value instanceof File) {
      formData.append('file', selectedFile.value);
      formData.append('id', subProductId.value)
    }
    try {
      // 调用上传接口
      let res = await uploadRate(formData, subProductId.value);
      if (res.code === 0) {
        proxy.$ElMessage.success('文件上传成功');
        getRateManage(); // 刷新数据
        uploadButtonText.value = '重新上传';
      }
    } catch (error) {
      tableData.value = []
      liabilitiesTableData.value = []
      // 网络错误：清空文件列表
      fileList.value = [];
      uploadButtonText.value = '重新上传';
    }
  }
};
// 第一步-详情信息获取-编辑 0详情
//获取详情 基本信息
const getDetail = async () => {
  let res = await getSubProducts(subProductId.value)
  let { restrictedRegions } = res.data
  const convertedRegions = restrictedRegionsFun(restrictedRegions)
  Object.assign(formDataStep0, res.data, { restrictedRegions: convertedRegions })
}
const operate = () => {
  const tagsViewStore = useTagsViewStore();
  tagsViewStore.delView({ path: router.currentRoute.value.path });
  tagsViewStore.delCachedView({ name: 'productManage' });
}
const restrictedRegionsFun = (twoDArray) => {
  return twoDArray.map(innerArray =>
    innerArray.map(item =>
      // 检查是否为整数类型
      typeof item === 'number' && Number.isInteger(item)
        ? item.toString()  // 整数转为字符串
        : item  // 非整数保持原类型
    )
  );
}
// 重置所有表单
const resetAllForms = (type) => {
  if (type == 0) {
    formRef0.value.resetFields()
  }
}
// 获取当前所有协议
const getTemrs = async () => {
  let params = {
    termsType: insureType.value == 2 ? 4 : 6,
    relevanceId: subProductId.value,
    pageNumber: 1,
    pageSize: 100
  }
  let res = await getAgreementTerms(params)
  let { data, pageInfo } = res.data
  tableData1.value = data
  total1.value = pageInfo.total
}
// 第二步- 协议更改
const setDataAdd = (data, type) => {
  if (type == "add") {
    currentTypeTerms.value = "add";
    title.value = `新增${subtitle.value}`;
  } else {
    title.value = `编辑${subtitle.value}`;
    currentTypeTerms.value = "edit";
  }
  messageInfo.value = JSON.parse(JSON.stringify(data));
  isDialogVisible.value = true;
}
// 删除协议
const setDataDelete = (row) => {
  proxy.$modal
    .confirm('确认删除该协议吗？')
    .then(function() {
      setDataDeleteFun(row)
    })
    .catch(function() {
      console.log('取消')
    });
}
const setDataDeleteFun = async(row) => {
  let res = await delAgreementTerms(row.id)
  if (res.success) { 
    proxy.$ElMessage.success('删除成功');
    getTemrs()
  }
}
// 上传前校验
const beforeUpload = (file) => {
  const isExcel = file.type === 'application/vnd.ms-excel' ||
    file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
  const isLt20M = file.size / 1024 / 1024 < 20;

  if (!isExcel) {
    ElMessage.error('只能上传.xlsx、.xls格式的文件!');
    return false;
  }
  if (!isLt20M) {
    ElMessage.error('文件大小不能超过20MB!');
    return false;
  }

  // 限制只能上传一个文件
  if (fileList.value.length >= 1) {
    ElMessage.warning('只能上传一个文件');
    return false;
  }

  return true;
};
// 初始化
let insureType = ref('2')
let currentType = ref('add')
let currentCopyType = ref(null)
onMounted(async () => {
  // enumStore.getCategoryDicts2(); //品类(categoryLevel)
  insureType.value = route.query.insureType;  // 类型 赠险还是短线
  currentType.value = route.query.currentType;  // 类型  新增还是编辑还是详情
  subProductId.value = route.query.subProductId
  currentCopyType.value = route.query.currentCopyType
  routerDate.value = {
    termsType: insureType.value == 2 ? 4 : 6,
    relevanceId: subProductId.value
  }
  if (currentType.value !== 'add') {
    getDetail()
  }
});
// 全局监听
watch(
  () => currentTab.value, // 监听的目标（ref 对象的 .value）
  (newVal, oldVal) => { // 变化时的回调函数（新值, 旧值）
    // 根据新的 Tab 索引执行不同逻辑
    switch (newVal) {
      case 0:
        break;
      case 1:
        getRateManage()
        break;
      case 2:
        getTemrs()
        break;
      case 3:
        getFeatureList()
        break;
    }
  },
  { immediate: false } // 是否在初始化时立即执行（默认 false）
)
let loadingData = ref(false)
/** 第三步-提交按钮 */
const formDataFun = async (data) => {
  loadingData.value = true
  let methods =
    currentTypeTerms.value == "edit" ? updateAgreementTerms : addAgreementTerms;
  let res = await methods(data);
  if (res.success) {
    proxy.$ElMessage({ message: "成功", type: "success" });
    isDialogVisible.value = false;
    getTemrs()
    currentTab.value = 2
    loadingData.value = false
  }
};
/**
 * 第三步-弹框内容
 * **/
const handleDialogConfirm = () => {
  addSendForm.value.onSubmit();
};
// 第三步-取消弹框
const handleDialogCancel = () => {
  addSendForm.value.resetForm();
  isDialogVisible.value = false;
};
// 第三步-协议更改
// 状态改变
const handleDisplayStatus = (row) => {
  let text = row.displayStatus ? "启用" : "停用";
  proxy.$modal
    .confirm('确认要"' + text + '""' + row.termName + '"使用状态吗?')
    .then(function() {
      return getAgreementEnable({
        id: row.id,
        enable: row.displayStatus,
      });
    })
    .then(() => {
      proxy.$modal.msgSuccess(text + "成功");
    })
    .catch(function() {
      row.displayStatus = !row.displayStatus;
    });
}
// 转换函数：将所有null值转为false，其他值保持不变
const convertNullToFalse = (data) => {
  // 创建新对象避免直接修改原数据
  const convertedData = { ...data };
  // 遍历对象所有属性
  for (const key in convertedData) {
    // 只处理自身属性
    if (convertedData.hasOwnProperty(key)) {
      // 如果值是null，则转换为false
      if (convertedData[key] === null) {
        convertedData[key] = false;
      }
    }
  }
  return convertedData;
};
// 第四步-获取功能列表
const getFeatureList = async () => {
  let res = await getFeatures({ id: subProductId.value })
  let { data } = res
  // 执行转换
  let processedData = convertNullToFalse(data);
  // console.log(res, 'res')
  // 定义每个勾选组与列表的映射关系
  const groupMappings = [
    { formKey: 'relation1', list: relation1List },
    { formKey: 'relation2', list: relation2List },
    { formKey: 'relation3', list: relation3List },
    { formKey: 'relation4', list: relation4List },
    { formKey: 'relation5', list: relation5List },
    { formKey: 'relation6', list: relation6List },
    { formKey: 'relation7', list: relation7List },
    { formKey: 'relation8', list: relation8List }
  ];
  // 遍历映射关系，为每个勾选组赋值
  groupMappings.forEach(({ formKey, list }) => {
    // 从后端数据中筛选出值为true的选项value，存入表单数组
    formDataStep3[formKey] = list
      .filter(item => processedData[item.value] === true)
      .map(item => item.value);
  });
  // 单独处理开关组件（activeRenew直接映射布尔值）
  formDataStep3.activeRenew = processedData.activeRenew;
  formDataStep3.id = processedData.id;
  formDataStep3.subProductId = processedData.subProductId;
  // 输出结果
  // console.log('归类后的选中状态:', formDataStep3);
}
// 更新功能模块
const updateFeture = async () => {
  // 执行转换（使用原始id=9）
  const processedData = convertFormToProcessedData(formDataStep3);
  let res = await updateFeatures(processedData)
  if (res.code == '0') {
    proxy.$modal.msgSuccess("更新成功");
    getFeatureList()
    currentTab.value = 0
    operate()
    router.push({
      name: 'subProManage'
    });
  }
}
const touteJunmp = (type) => {
  // proxy.$emit('clear-list-cache', 'subProManage');
  proxy.$modal
    .confirm('未提交内容，确认返回吗？')
    .then(function() {
      currentTab.value = 0
      operate()
      resetAllForms(type)
      router.push({
        name: 'subProManage'
      });
    })
    .catch(function() {
      console.log('取消')
    });

}
// 转换函数：表单数据 -> 后端格式数据
const convertFormToProcessedData = (formDataLi) => {
  // 整合所有选项（用于遍历所有可能的字段）
  const allOptions = [
    ...relation1List,
    ...relation2List,
    ...relation3List,
    ...relation4List,
    ...relation5List,
    ...relation6List,
    ...relation7List,
    ...relation8List
  ];
  // 定义表单字段与关系列表的映射（用于反向查找）
  const reverseMappings = [
    { formKey: 'relation1', list: relation1List },
    { formKey: 'relation2', list: relation2List },
    { formKey: 'relation3', list: relation3List },
    { formKey: 'relation4', list: relation4List },
    { formKey: 'relation5', list: relation5List },
    { formKey: 'relation6', list: relation6List },
    { formKey: 'relation7', list: relation7List },
    { formKey: 'relation8', list: relation8List }
  ];
  // 初始化所有字段为false
  const processedData = {
    activeRenew: formDataLi.activeRenew, // 开关直接映射
    id: formDataLi.id,
    subProductId: formDataLi.subProductId
  };

  // 为所有选项字段设置默认值false
  allOptions.forEach(option => {
    processedData[option.value] = false;
  });

  // 根据表单勾选状态更新为true
  reverseMappings.forEach(({ formKey, list }) => {
    // 遍历当前组的所有勾选值
    formDataLi[formKey].forEach(checkedValue => {
      // 找到对应的值并设置为true
      if (list.some(item => item.value === checkedValue)) {
        processedData[checkedValue] = true;
      }
    });
  });

  return processedData;
}
// 下载Excel文件的函数
async function downloadExcelFile(fileUrl, fileName = 'data.xlsx') {
  // 创建a标签实现下载
  const link = document.createElement('a');
  link.href = fileUrl;
  // 设置下载文件名
  link.download = fileName;
  // 隐藏a标签
  link.style.display = 'none';
  // 添加到页面并触发点击
  document.body.appendChild(link);
  link.click();
  // 移除a标签
  document.body.removeChild(link);
}
</script>

<style scoped>
.tabs {
  display: flex;
  margin-bottom: 20px;
}

.tabs button {
  padding: 10px 20px;
  margin-right: 10px;
  background-color: #f0f0f0;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.tabs button.active {
  background-color: #409eff;
  color: white;
}

.tabs button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.form-content {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
}

.summary {
  margin-bottom: 20px;
  padding: 10px;
  background-color: #f9fafc;
  border-radius: 4px;
}

.input200 {
  width: 225px;
}

.input240 {
  width: 240px;
}

.input160 {
  width: 160px;
}

.span6 {
  margin: 0px 6px;
}

.operateBtn {
  width: 100%;
  text-align: right;
  margin-bottom: 16px;
}

.downMotelter {
  margin: 0px 0px 0px 16px;
  font-size: 14px;
  color: #409eff;
}

.tips {
  color: #999;
  font-size: 14px;
  margin-top: -28px;
  margin-left: 38px;
  margin-bottom: 28px;
}
</style>
