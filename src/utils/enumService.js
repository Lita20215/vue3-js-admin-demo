import useEnumStore from "@/store/modules/enums.js";

const enumStore = useEnumStore();
export const loadAllEnums = async () => {
  // const enumStore /= app.config.globalProperties.$enumStore;

  await Promise.all([
    enumStore.getProductDicts(), //主产品
    enumStore.getTypeDicts(), //险种(投保类型)
    enumStore.getAgentDicts(), //经代
    enumStore.getCompanyDicts(), //保司
    enumStore.getSubproductDicts(), //子产品
    enumStore.getStatusDicts(), //状态
    enumStore.getPaymentDicts(), //支付方式
    enumStore.getTypeinfoDicts(), //险种-保险类型所有
    enumStore.getCategoryDicts(), //品类(categoryLevel)
    enumStore.getCategoryDicts2(), //品类(categoryLevel)
    enumStore.getUseSelectDict(), //用户信息
    enumStore.getMainProductTypeSelect(), //产品类型
    enumStore.getDeliveryMethodSelect(), //投放方式
    enumStore.getDeliveryPositionSelect(), //投放板位
    enumStore.getChannelTypeSelect(), // 渠道类型
    enumStore.getMethodAndPositionSelectList(), // 投放方式和板位二级联动
    enumStore.getDomainTypeSelectList(), //域名类型
    enumStore.getProductTeamSelects(), //产品组
    enumStore.getDomainOwnerSelectList(), //域名归属
    enumStore.getDomainSelectList(), //域名下拉
    enumStore.getDeliveryDomainSelectList(), //投放域名下拉
    enumStore.getContentType(), //内容类型
    enumStore.getBusinessSelect(), //业务选择
    enumStore.getChannelCompSelect(), //渠道公司
    enumStore.getExternalLinkDict(), //外部链接名称
    enumStore.getExternalPageDict(), //外部页面集二级联动
    enumStore.getProductPageTeamSelectList(), //产品页面集
    enumStore.getdeliveryMethodIdSelectList(0), // 投放渠道二级
  ]);
};
