import { childJoinId } from "@/utils/joinChild";
import { defineStore } from "pinia";
import {
  getProductDict, //主产品
  getSubproductDict, //子产品
  getTypeDict, //险种(投保类型)
  getCompanyDict, //保司
  getAgentDict, //经代
  getTypeinfoDict, //保险类型所有
  getPaymentDict, //支付方式
  getStatusDict, //状态
  getCategoryDict, //品类(categoryLevel)
  getUseSelectDict, // 用户信息
  getByproductDict, //获取主产品下面所有的经代 子产品关系使用(mainProductId)
  getCompanyidDict, //根据保司ID获取该公司的主产品列表 用于添加关系联动(companyId)
  getsubCompanyidDict, //根据代理ID和主产品ID获取子产品列表  子产品关系使用（agentId，mainProductId）
  mainProductTypeSelect, // 产品类型
  getDeliveryMethodSelect, // 投放方式
  getDeliveryPositionSelect, // 投放板位
  getChannelTypeSelect, // 渠道类型
  getMethodAndPositionSelect, //投放方式和板位二级联动
  getDomainTypeSelect, // 域名类型
  getProductTeamSelect, //产品组下拉
  getDomainOwnerSelect, // 域名归属
  getDomainSelect, //域名下拉
  getDeliveryDomainSelect,//投放域名
  getContentTypeSelect, //内容类型
  getBusinessSelect, //所属业务
  getChannelCompSelect, //渠道公司
  getExternalLinkSelect, // 外部链接名称
  getExternalPageSelect, // 外部页面集二级联动
  getProductPageTeamSelect, //产品页面集
  getdeliveryMethodIdSelect, //投放渠道
} from "@/api/enums.js";
const useEnumStore = defineStore("enum", {
  persist: true,
  state: () => ({
    productDict: [],
    subproductDict: [],
    categoryDict: [],
    categoryDict2: [],
    typeDict: [],
    companyDict: [],
    agentDict: [],
    typeinfoDict: [],
    paymentDict: [],
    statusDict: [],
    byproductDict: [],
    companyidDict: [],
    subCompanyidDict: [],
    useSelectDict: [],
    productTypeDict: [],
    deliveryMethodDict: [],
    deliveryPositionDict: [],
    channelTypeSelectDict: [],
    methodAndPositionSelect: [],
    domainTypeDict: [],
    productTeamSelect: [],
    domainOwnerDict: [],
    domainDict: [],
    deliveryDomainDict: [],
    contentTypeDict: [],
    businessSelectDict: [],
    channelCompDict: [],
    externalLinkDict: [],
    externalPageDict: [],
    productPageTeamDict: [],
    deliveryMethodIdDict:[],
  }),
  actions: {
    async getsubCompanyidDicts(data, val, val2) {
      // 根据代理ID和主产品ID获取子产品列表  子产品关系使用（agentId，mainProductId）
      const res = await getsubCompanyidDict({
        agentId: data,
        mainProductId: val,
        insurableType: val2
      });
      this.subCompanyidDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.subCompanyidDict.push({
            key: item.id,
            label: `${item.name}(${item.id})`,
            value: item.id,
          });
        });
      }
    },
    async getCompanyidDicts(data) {
      // 根据保司ID获取该公司的主产品列表 用于添加关系联动(companyId)
      const res = await getCompanyidDict({ companyId: data });
      this.companyidDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.companyidDict.push({
            key: item.id,
            label: `${item.name}(${item.id})`,
            value: item.id,
          });
        });
      }
    },
    async getByproductDicts(data) {
      // 获取主产品下面所有的经代 子产品关系使用(mainProductId)
      const res = await getByproductDict({ mainProductId: data });
      this.byproductDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.byproductDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getCategoryDicts() {
      // 品类(categoryLevel) 1 一级
      const res = await getCategoryDict({ categoryLevel: 1 });
      this.categoryDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.categoryDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getCategoryDicts2() {
      // 品类(categoryLevel)2 二级
      const res = await getCategoryDict({ categoryLevel: 2 });
      this.categoryDict2 = [];
      if (res.success) {
        res.data.map((item) => {
          return this.categoryDict2.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getUseSelectDict(data) {
      // 用户信息
      const res = await getUseSelectDict();
      this.useSelectDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.useSelectDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },

    async getStatusDicts() {
      // 状态
      const res = await getStatusDict();
      this.statusDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.statusDict.push({
            key: item.id,
            label: item.name,
            value: item.id == 1 ? true : false,
          });
        });
      }
    },
    async getPaymentDicts() {
      // 支付方式
      const res = await getPaymentDict();
      this.paymentDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.paymentDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getTypeinfoDicts() {
      // 保险类型所有
      const res = await getTypeinfoDict();
      this.typeinfoDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.typeinfoDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getProductDicts() {
      // 产品 主保险
      const res = await getProductDict();
      this.productDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.productDict.push({
            key: item.id,
            label: `${item.name}(${item.id})`,
            value: item.id,
          });
        });
      }
    },
    async getSubproductDicts() {
      // 产品 子保险
      const res = await getSubproductDict();
      this.subproductDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.subproductDict.push({
            key: item.id,
            label: `${item.name}(${item.id})`,
            value: item.id,
          });
        });
      }
    },

    async getTypeDicts() {
      // 险种
      const res = await getTypeDict();
      this.typeDict = [];
      if (res.success) {
        console.log(res.data);

        res.data.map((item) => {
          return this.typeDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getCompanyDicts() {
      // 公司 保司
      const res = await getCompanyDict();
      this.companyDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.companyDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getAgentDicts() {
      // 经代
      const res = await getAgentDict();
      this.agentDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.agentDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getMainProductTypeSelect() {
      // 产品类型
      const res = await mainProductTypeSelect();
      this.productTypeDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.productTypeDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getDeliveryMethodSelect() {
      // 投放方式
      const res = await getDeliveryMethodSelect();
      this.deliveryMethodDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.deliveryMethodDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getDeliveryPositionSelect() {
      // 投放板位
      const res = await getDeliveryPositionSelect();
      this.deliveryPositionDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.deliveryPositionDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getChannelTypeSelect() {
      // 渠道类型
      const res = await getChannelTypeSelect();
      this.channelTypeSelectDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.channelTypeSelectDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getMethodAndPositionSelectList() {
      // 投放方式或版位
      const res = await getMethodAndPositionSelect();
      this.methodAndPositionSelect = [];
      if (res.success) {
        res.data.map((item) => {
          return this.methodAndPositionSelect.push({
            key: item.id,
            name: item.name,
            id: item.id,
            children: item.children,
          });
        });
      }
    },
    async getDomainTypeSelectList() {
      // 域名类型
      const res = await getDomainTypeSelect();
      this.domainTypeDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.domainTypeDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getProductTeamSelects() {
      // 产品组下拉
      const res = await getProductTeamSelect();
      this.productTeamSelect = [];
      res.data.map((item) => {
        return this.productTeamSelect.push({
          key: item.id,
          label: `${item.name}(${item.id})`,
          // children: [
          //   {
          //     key: item.children.id,
          //     label: item.children.name,
          //     value: item.children.id,
          //   },
          // ],
          value: item.id,
        });
      });
    },
    async getDomainOwnerSelectList() {
      // 域名归属
      const res = await getDomainOwnerSelect();
      this.domainOwnerDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.domainOwnerDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getDomainSelectList() {
      // 域名下拉选择
      const res = await getDomainSelect();
      this.domainDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.domainDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getDeliveryDomainSelectList() {
      // 投放域名名称选择
      const res = await getDeliveryDomainSelect();
      this.deliveryDomainDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.deliveryDomainDict.push({
            key: item.id,
            label: item.name +'('+item.id+')',
            value: item.id,
          });
        });
      }
    },
    async getContentType() {
      // 内容类型选择
      const res = await getContentTypeSelect();
      this.contentTypeDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.contentTypeDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getContentType() {
      // 内容类型选择
      const res = await getContentTypeSelect();
      this.contentTypeDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.contentTypeDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getBusinessSelect() {
      //业务选择
      const res = await getBusinessSelect();
      this.businessSelectDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.businessSelectDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getChannelCompSelect() {
      //渠道公司选择
      const res = await getChannelCompSelect();
      this.channelCompDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.channelCompDict.push({
            key: item.id,
            label: item.name,
            value: item.id,
          });
        });
      }
    },
    async getExternalLinkDict() {
      // 外部链接名称
      const res = await getExternalLinkSelect();
      this.externalLinkDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.externalLinkDict.push({
            key: item.id,
            label: item.name + '('+item.id+')',
            value: item.id,
          });
        });
      }
    },
    async getExternalPageDict() {
      // 外部页面集二级联动
      const res = await getExternalPageSelect();
      this.externalPageDict = [];
      if (res.success) {
        this.externalPageDict = childJoinId(res.data);
      }
    },
    // 产品页面集
    async getProductPageTeamSelectList() {
      const res = await getProductPageTeamSelect();
      this.productPageTeamDict = [];
      if (res.success) {
        res.data.map((item) => {
          return this.productPageTeamDict.push({
            key: item.id,
            label: item.name+'('+item.id+')',
            value: item.id,
          });
        });
      }
    },
    // 投放渠道下拉
    async getdeliveryMethodIdSelectList(id) {
      const res = await getdeliveryMethodIdSelect(id);
      this.deliveryMethodIdDict = [];
      if (res.success) {
        this.deliveryMethodIdDict = childJoinId(res.data);
      }
    },
  },
});

export default useEnumStore;
