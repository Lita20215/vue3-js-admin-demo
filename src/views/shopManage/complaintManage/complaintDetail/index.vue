<template>
    <div class="app-container">
      <div class="form-content">
        <el-descriptions class="margin-top" title="" :column="3" size="medium">
          <template #title>
            <h3>投诉详情</h3>
          </template>
          <el-descriptions-item label="投诉单号：">18100000000</el-descriptions-item>
          <el-descriptions-item label="投诉人：">杭州彭于晏</el-descriptions-item>
          <el-descriptions-item label="手机号：">18800001200</el-descriptions-item>
          <el-descriptions-item label="投诉问题：">发货问题-未及时发货</el-descriptions-item>
          <el-descriptions-item label="问题描述：">这是投诉问题描述的详情 1188 号</el-descriptions-item>
          <el-descriptions-item label="状态："><el-tag size="small">待处理</el-tag></el-descriptions-item>
          <el-descriptions-item label="投诉时间：">2025021023 12：45：12</el-descriptions-item>
        </el-descriptions>
        <div style="text-align: center">
            <el-button @click="handleRefause" type="primary">处理</el-button>
          <el-button @click="nextStep(0)" type="primary">确定</el-button>
          <el-button @click="back(0)">返回</el-button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup name="OrderDetail">
  import { ref, reactive, computed, onMounted } from 'vue'
  import { ElForm, ElFormItem, ElInput, ElButton } from 'element-plus'
  const route = useRoute();
  // 表单引用
  const fits = ['fill', 'contain', 'cover', 'none', 'scale-down']
  const url =
    'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'
  
  let currentType = ref('add')
  const tableData = ref([]); //列表数据
  const formData = reactive({
    useStatus: false,
  })

  onMounted(() => {
  
  });

const handleRefause = () => {
    ElMessageBox.confirm('确定已联系客户处理', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(() => {

    }).catch(() => { });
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
  </style>