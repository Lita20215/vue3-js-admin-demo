import { GOODTAGS } from "@/utils/enumShop";
/**
 * 解析数字包含的标签
 * @param {number} flagValue 后端返回的数字
 * @returns {Array} 包含的标签对象数组
 */
export function parseFlagToTags(flagValue) {
    if (flagValue === 0) {
        return [GOODTAGS.find(tag => tag.id === 0)];
    }

    return GOODTAGS.filter(tag => {
        // 跳过None(0)且检查是否包含当前tag
        return tag.id !== 0 && (flagValue & tag.id) === tag.id;
    });
}

/**
 * 将标签数组转回数字flag
 * @param {Array} tags 标签对象数组
 * @returns {number} 合并后的数字flag
 */
export function composeTagsToFlag(tags) {
    return tags.reduce((acc, tag) => acc | tag, 0);
}

// 求和
function sumArray(arr) {
    // reduce 接收两个参数：回调函数和初始值（这里初始值为 0）
    return arr.reduce((total, current) => {
      // 只累加数字类型的项
      return typeof current === 'number' ? total + current : total;
    }, 0); // 初始值 0 确保空数组时返回 0
  }