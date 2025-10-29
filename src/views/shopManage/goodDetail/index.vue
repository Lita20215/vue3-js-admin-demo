<template>
  <div class="app-container">
    <div class="form-content">
      <!-- 基本信息 -->
      <el-descriptions class="margin-top" title="" :column="3" size="medium">
        <template #title>
          <h3>基本信息</h3>
        </template>
        <el-descriptions-item label="商品名称：">{{ data.goodsName }}</el-descriptions-item>
        <el-descriptions-item label="商品编码：">{{ data.goodsId }}</el-descriptions-item>
        <el-descriptions-item label="种草标题：">{{ data.goodsName }}</el-descriptions-item>
        <el-descriptions-item label="已兑换数量：">{{ data.saleNum }}</el-descriptions-item>
        <el-descriptions-item label="商品标签：">
          <el-tag size="small">{{ data.attrTagsStr }}</el-tag>
        </el-descriptions-item>
      </el-descriptions>
      <!-- 图文信息 -->
      <h3>图文信息</h3>
      <el-row >
        <el-col :span="24">
          <h4>商品主图:</h4>
          <div class="image-box">
            <el-image style="width: 100px; height: 100px" v-for="(item, index) in data.bannerList" :key="index"
              :src="item" fit="fill"></el-image>
          </div>
        </el-col>
        <el-col :span="24">
          <h4>商品详情图:</h4>
          <div class="image-box">
            <span v-html="imageHtml"></span>
          </div>
        </el-col>
      </el-row>
      <!-- 规格价格信息 -->
      <h3>规格价格信息</h3>
        <TablePaginations height="300px" :hasPagination="false" :tableData="data.skus" :columns="columns" :total="total">
          <template #skuImage="scope">
            <img style="width: 50px;height: 50px;" :src="scope.slotProps.skuImage" alt="">
          </template>
        </TablePaginations>
      <h3>其他</h3>
      <el-row>
        <el-col :span="24">
          <el-form-item label="商品标签：" prop="attrTagsArr">
            <el-checkbox-group v-model="data.attrTagsArr" @change="handleChangeTag">
              <el-checkbox v-for="dict in GOODTAGS_LIST" :key="dict.id" :label="dict.name" />
            </el-checkbox-group>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="排序：" prop="sort">
            <el-input min="0" max="999" type="number" v-model="data.sort" style="width: 240px" placeholder="请输入"
            @input="handleSortInput" />
          </el-form-item>
          <div class="tips">支持输入0～9999之间数字，数字越小前端展示排序越靠前</div>
        </el-col>
        <el-col :span="24">
          <el-form-item label="上下架状态" prop="csbStatusText">
            <el-switch v-model="data.csbStatusText" />
          </el-form-item>
        </el-col>
      </el-row>
      <div class="buttons">
        <el-button @click="Submit" type="primary" v-if="typeStatus === 'edit'">确定</el-button>
        <el-button @click="Back">返回</el-button>
      </div>
    </div>
  </div>
</template>

<script setup name="goodDetail">
import { getGoodDetail, updateGoods } from "@/api/shopH5/goods";
import { ref, reactive, computed, onMounted } from 'vue'
import { ElForm, ElFormItem, ElInput, ElButton } from 'element-plus'
import { GOODTAGS } from "@/utils/enumShop";
import { parseFlagToTags, composeTagsToFlag } from "@/utils/flagToTags";
import { useRouter } from 'vue-router';
const { proxy } = getCurrentInstance();
const router = useRouter();
const route = useRoute();
const [, ...rest] = GOODTAGS;
const GOODTAGS_LIST = rest;
let typeStatus = ref('edit');
let currentType = ref('add')
const data = ref({}); //列表数据
const formData = reactive({
  useStatus: false,
})
// 列名
let columns = ref([
  { prop: "id", label: "SKU编号" },
  { prop: "skuSpecFormat", label: "SKU名称"},
  { prop: "skuImage", label: "规格图" },
  { prop: "skuPrice", label: "*售价" },
  { prop: "price", label: "划线价" },
  { prop: "point", label: "兑换积分" },
  { prop: "stock", label: "库存" },
]);
const imageHtml = computed(() => {
  if (data.value.goodsDesc) {
    var html = data.value.goodsDesc.replace(/<img([^>]+)>/g, '<img$1 style="width:200px;height:250px;margin-bottom:20px;margin-right:20px;display:inline-block">');
  }
  return html;
})

onActivated(() => {
  typeStatus.value = route.query.type;
  getDetailById();
});

function getDetailById() {
  getGoodDetail(route.query.goodsId).then((res) => {
    console.log(res);
    data.value = res.data;
    let tags = parseFlagToTags(data.value.attrTags);
    console.log(tags, 'tags');
    // 商品标签文字展示
    data.value.attrTagsStr = tags && tags.length > 0 ? tags.map((item) => {
      return item.name
    }).join(',') : "";
    // 商品标签多选框选中展示
    data.value.attrTagsArr = tags && tags.length > 0 ? tags.map((item) => {
      return item.name
    }) : [];
    
    // 商品主图轮播
    data.value.bannerList = JSON.parse(data.value.goodsImageThumbMid);
    data.value.csbStatusText = data.value.csbStatus ? true : false;
    let exchangeDetails = data.value.exchangeDetails;
    // 商品skus信息
    data.value.skus = data.value.skus.map((item1) => {
      return {
        ...item1,
        skuPrice: exchangeDetails&&exchangeDetails.length ? exchangeDetails.filter(item => item.skuId == item1.id)[0]?.price : '',
        point: exchangeDetails&&exchangeDetails.length ? exchangeDetails.filter(item => item.skuId == item1.id)[0]?.point : '',
      }
    })
  });
}
// 商品标签修改
function handleChangeTag(val) {
  console.log(val,'val');
}
// 提交
function Submit() {
  console.log(composeTagsToFlag(data.value.attrTagsArr, 'attrTagsArr-----'));
  const selectedNames = new Set(data.value.attrTagsArr);

  const result = GOODTAGS.filter(item => selectedNames.has(item.name));
  let attrTags = 0;
if (result && result.length > 0) {
  attrTags = result.map(item => item.id)
}
console.log(attrTags,'attrTags-----',data.value.csbStatusText);
  updateGoods({
    goodsId: data.value.goodsId,
    attrTags: attrTags && attrTags.length > 0 ? composeTagsToFlag(attrTags) : 0,
    sort: data.value.sort,
    csbStatus: data.value.csbStatusText ? 1: 0
  }).then((res) => {
    getDetailById();
      proxy.$ElMessage({
        message: '操作成功',
        type: 'success'
      });
    })
}

function handleSortInput(value) {
  // 如果输入的值大于9999，则设置为9999
  if (value > 9999) {
    data.value.sort = 9999;
  }
  // 如果输入的值小于0，则设置为0
  else if (value < 0) {
    data.value.sort = 0;
  }
}
function Back() {
  router.push('/shopManage/goodManage');
}


</script>

<style scoped>
.form-content {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;

  .image-box {
    display: flex;

    .el-image {
      margin-right: 10px;
    }
  }

  .tips {
    font-size: 13px;
    color: #ff0000;
    margin-bottom: 10px;
  }
  .buttons{
    text-align: center;
    margin-top: 20px;
  }
}
</style>