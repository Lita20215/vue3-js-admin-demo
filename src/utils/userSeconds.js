export function secondsAmount(amount) {
  // 初始总量
  const initialAmount = 1000000;
  // 初始时间
  const initialSeconds = 60;
  // 计算速度
  const speed = initialAmount / initialSeconds;
  // 可变的总量
  // const amount = ref();
  // 计算完成可变总量所需的秒数
  const seconds = computed(() => {
    return amount / speed;
  });
  return (seconds.value * 1000).toFixed(0);
}
// const chooseDay = ref(null);//当前选中的第一个日期
// export function handleDisabledDate(date) {
//   // 如果日期在当天之后，禁用
//   const isAfterToday = proxy.$dayjs(date).isAfter(proxy.$dayjs(), "day");
//   if (isAfterToday) {
//     return true;
//   }
//   if (!chooseDay.value) {
//     return false;
//   }
//   // 超过30天后禁用
//   const after30Days = proxy
//     .$dayjs(date)
//     .isAfter(proxy.$dayjs(chooseDay.value).add(30, "day"));
//   // 小于30天前禁用
//   const before30Days = proxy
//     .$dayjs(date)
//     .isBefore(proxy.$dayjs(chooseDay.value).subtract(30, "day"));
//   return after30Days || before30Days;
// }
// export function handleDateChange(val) {
//   chooseDay.value = val[0]
// }
// Loading
import { ElLoading } from "element-plus";
export function openFullScreen() {
  return ElLoading.service({
    lock: true,
    text: "Loading",
    background: "rgba(0, 0, 0, 0.7)",
  });
}
// 关闭加载并处理错误
export function handleErrorAndCloseLoading(loadingInstance) {
  // 从 localStorage 获取错误信息
  const errorMessage = localStorage.getItem("message");
  console.log(errorMessage, "errorMessage");
  if (errorMessage) {
    // 关闭加载
    loadingInstance.close();
    // 清除存储的错误
    localStorage.removeItem("message");
  }
  return;
}
