export function childJoinId(list) {
    let currentArr = [];
    if (list&&list.length == 0) {
        return [];
    }
    currentArr = list.map(item => {
        const processedItem = { ...item };
        if (item.children && Array.isArray(item.children)) {
          processedItem.children = item.children.map(child => {
            return {
              ...child,
              name: `${child.name}(${child.id})`,
            };
          });
        }
        return processedItem;
    });
    return currentArr;
  }