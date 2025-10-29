<template>
  <div class="app-container">
    <div class="form-content">
      <!-- 用户信息 -->
      <el-descriptions class="margin-top" title="" :column="3" size="medium">
        <template #title>
          <h3>用户信息</h3>
        </template>
        <el-descriptions-item label="下单人：">{{ detailInfo.userId }}</el-descriptions-item>
        <el-descriptions-item label="收货人：">{{ addressInfo.receiverName }}</el-descriptions-item>
        <el-descriptions-item label="收货人手机号：">{{ addressInfo.phoneNumber }}</el-descriptions-item>
        <el-descriptions-item label="收货地址：">{{ addressInfo.province }}{{ addressInfo.city }}{{ addressInfo.district
        }}</el-descriptions-item>
        <el-descriptions-item label="详细地址：">{{ addressInfo.detailedAddress }}</el-descriptions-item>
      </el-descriptions>
      <!-- 订单信息 -->
      <el-descriptions class="margin-top" title="" :column="3" size="medium">
        <template #title>
          <h3>订单信息</h3>
        </template>
        <el-descriptions-item label="订单号：">{{ detailInfo.orderNo }}<el-button type="text" @click="copyOrderNo">复制</el-button></el-descriptions-item>
        <el-descriptions-item label="售价：">{{ detailInfo.totalAmount }}元</el-descriptions-item>
        <el-descriptions-item label="运费："> 包邮</el-descriptions-item>

        <el-descriptions-item label="实付金额：">{{ detailInfo.status != 0 ? detailInfo.actualAmount : '' }}</el-descriptions-item>
        <el-descriptions-item label="下单时间：">{{ detailInfo.createdTime }}</el-descriptions-item>
        <el-descriptions-item label="订单状态：">
          <el-tag size="small">{{ getOrderStatus(detailInfo.status) }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="支付时间：">{{ detailInfo.status != 0 ? detailInfo.paidTime : '' }}</el-descriptions-item>
        <el-descriptions-item label="支付方式：">{{detailInfo.status != 0 ?  '支付宝' : ''}}</el-descriptions-item>
      </el-descriptions>
      <!-- 商品信息 -->
      <h3>商品信息</h3>
      <TablePaginations height="120px" :hasPagination="false" :tableData="tableData" :columns="columns" :total="total">
        <template #goodsImage="scope">
          <img style="width: 50px;height: 50px;" :src="scope.slotProps.goodsImage" alt="">
        </template>
        <template #specs="scope">
          <div>{{ handleSPecs(scope.slotProps.specs) }}</div>
        </template>
      </TablePaginations>
      <div class="buttons">
        <el-button @click="handleRefause" type="danger" v-if="detailInfo.status == 2 || detailInfo.status == 3 || detailInfo.status == 4">退款</el-button>
        <el-button @click="Back">返回</el-button>
      </div>
    </div>
  </div>
</template>

<script setup name="orderDetail">
import { ORDERSTATUS } from "@/utils/enumShop";
import { getOrderDetail, refundOrder } from "@/api/shopH5/order";
import { ref, reactive, computed, onMounted } from 'vue'
import { copyBtn } from "@/utils/index";
import { ElForm, ElFormItem, ElInput, ElButton } from 'element-plus'
import { useRouter } from 'vue-router';
const { proxy } = getCurrentInstance();
const router = useRouter();
const route = useRoute();
// 表单引用
const fits = ['fill', 'contain', 'cover', 'none', 'scale-down']
const url =
  'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'

let currentType = ref('add')
const detailInfo = ref({}); // 订单信息
const addressInfo = ref({}); // 订单地址信息
const tableData = ref([]); //商品数据
const formData = reactive({
  useStatus: false,
})
// 列名
let columns = ref([
  { prop: "goodsImage", label: "商品图片" },
  { prop: "goodsName", label: "商品名称" },
  { prop: "skuId", label: "SKU编码" },
  { prop: "specs", label: "SKU名称" },
  { prop: "quantity", label: "数量" },
]);
onActivated(() => {
  getDetailById();
});

// 商品详情
function getDetailById() {
  getOrderDetail({ orderId: route.query.id }).then((res) => {
    console.log(res);
    detailInfo.value = res.data;
    addressInfo.value = res.data.address;
    tableData.value = res.data.items;
  })
}
// 订单状态
function getOrderStatus(status) {
  let statusText = ORDERSTATUS.filter((item) => item.id == status)
  return statusText && statusText.length ? statusText[0].name : ''
}
// 获取商品规格
function handleSPecs(specs) {
  let specsObj = {};
  if (specs && specs.length > 0) {
    specsObj = JSON.parse(specs)
  }
  return Object.values(specsObj).join(',');
}
// 退款
const handleRefause = () => {
  proxy.$ElMessageBox.confirm('确定退款后，支付金额原路退还', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    refundOrder({
      outTradeNo: detailInfo.value.orderNo,
      refundAmount: detailInfo.value.actualAmount,
    }).then((res) => {
      proxy.$ElMessage({
        message: res.data,
      });
      getDetailById();
    })

  }).catch(() => { });
}
// 复制订单号
function copyOrderNo() {
  copyBtn(detailInfo.value.orderNo);
  setTimeout(() => {
    proxy.$ElMessage.success('已复制');
  },300)
  
}
function Back() {
  router.push('/shopManage/orderManage');
}
</script>

<style scoped>
.form-content {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  .buttons{
    text-align: center;
    margin-top: 20px;
  }
  .el-button{
    margin-left: 5px;
  }
}

</style>