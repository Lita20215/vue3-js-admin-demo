// 空数组
export function cleanParams(params) {
  const cleaned = {};
  Object.keys(params).forEach(key => {
    const value = params[key];
    if (value !== undefined && value !== null) {
      if (Array.isArray(value)) {
        if (value.length > 0) {
          cleaned[key] = value;
        }
      } else if (typeof value === 'string' && value.trim() === '') {
        // 忽略空字符串
      } else {
        cleaned[key] = value;
      }
    }
  });
  return cleaned;
}