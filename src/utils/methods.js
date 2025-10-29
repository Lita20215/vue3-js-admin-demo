// 回显当选枚举情况
export function encryptFeedbackAes(list, val) {
  if (list?.length && list.length >= 1) {
    let [arr] = list.filter((r) => `${r.value}` == `${val}`);
    if (arr) {
      return arr.label;
    } else {
      // 找不到匹配项时的处理逻辑
      return '--';
    }
    // return arr.label;
  }
}
// 回显多选枚举情况
export function encryptFeedbackAesMuil(list, Arr) {
  if (list?.length && list.length > 0) {
    let currentArr = [];
    list.forEach((el) => {
      Arr.forEach((r) => {
        if (`${el.value}` == `${r}`) {
          currentArr.push(el.label);
        }
      });
    });
    let currentArrName = currentArr.join(",");
    return currentArrName;
  }
}
// 回显节点多选枚举节点
export function encryptFeedbackAesNode(list, Arr) {
  if (list?.length && list.length > 0) {
    let currentArr = [];
    list.forEach((el) => {
      if (`${el.value}` == `${Arr[0]}`) {
        if (el.child.length > 0) {
          el.child.forEach((rArr) => {
            if (`${rArr.value}` == `${Arr[1]}`) {
              currentArr.push(el.desc, rArr.desc);
            }
          });
        } else {
          currentArr.push(el.desc);
        }
      }
    });

    let currentArrName = currentArr.join(",");
    return currentArrName;
  }
}
// 回显节点多选枚举节点(多个数组)
export function encryptFeedbackAesNodeArr(list, Arr) {
  if (list?.length && list.length > 0) {
    let currentArr = [];
    list.forEach((el) => {
      if (Arr.length > 0) {
        Arr.forEach((rArr) => {
          if (`${el.value}` == `${rArr[0]}`) {
            if (el.child.length > 0) {
              el.child.forEach((rArr1) => {
                if (`${rArr1.value}` == `${rArr[1]}`) {
                  currentArr.push(el.desc, rArr1.desc);
                }
              });
              return;
            } else {
              currentArr.push(el.desc);
            }
          }
        });
      }
    });

    let currentArrName = currentArr.join("/");

    return currentArrName;
  }
}
