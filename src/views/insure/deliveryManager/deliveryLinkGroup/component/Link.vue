<template>
  <el-table :data="tableData" style=" width: 100%">
    <el-table-column prop="id" label="链接ID"></el-table-column>
    <el-table-column prop="link" label="长链接">
      <template #default="{ row }">
        <span>{{ row.link }}</span>
        <el-button type="primary" link icon="DocumentCopy" @click="handleDataCopy(row)"></el-button>
      </template>
    </el-table-column>
    <el-table-column prop="useStatus" label="使用状态">
      <template #default="{ row }">
        <el-switch v-model="row.useEnable" @change="handleBnFile(row)"></el-switch>
      </template>
    </el-table-column>
    <el-table-column prop="createdAt" label="创建时间"></el-table-column>
  </el-table>
</template>

<script setup name="link">
import { getAllLinkBygroup, editLinkStatus } from "@/api/insure/launch";
import CustomSelectFormItem from "@/components/CustomSelectFormItem";
import { copyBtn } from "@/utils/index";
import { reactive, onMounted, computed } from "vue";
const { proxy } = getCurrentInstance();
const formRef = ref("formRef");
const emit = defineEmits(["outFetch"]);
import useEnumStore from "@/store/modules/enums.js";
const enumStore = useEnumStore();
const props = defineProps({
  info: {
    type: Object,
    default: () => { },
  },

});
const tableData = ref([]); //列表数据
// 获取链接组下面的所有链接
const getAllLinkBygroupData = async () => {
  if (props.info.id) {
    let res = await getAllLinkBygroup(props.info.id);
    tableData.value = res.data;
  }
};

// 重启链接开关
const handleBnFile = async (row) => {
  // console.log(row, 'rowww')
  let text = row.useEnable ? "启用" : "停用";
  proxy.$modal
    .confirm('确认要"' + text + '"该链接吗?')
    .then(function () {
      return editLinkStatus({
        id: row.id,
        useStatus: row.useEnable,
      }).then(() => {
        getAllLinkBygroupData();
      });
    })
    .then(() => {
      proxy.$modal.msgSuccess(text + "成功");
    })
    .catch(function () {
      row.useStatus = !row.useEnable;
    });
};
// 复制
function handleDataCopy(row) {
  copyBtn(row.link);
  setTimeout(() => {
    proxy.$ElMessage.success('已复制');
  }, 300)
}
const handleStatus = () => { }
onMounted(async () => {
  getAllLinkBygroupData();
});
onActivated(async () => {
  getAllLinkBygroupData();
});

</script>

<style scoped>
.flex-box {
  display: flex;
}
</style>
