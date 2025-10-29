export function calcMul(arg1, arg2) {
  var m = 0,
    s1 = arg1.toString(),
    s2 = arg2.toString();
  try {
    m += s1.split(".")[1].length;
  } catch (e) {}
  try {
    m += s2.split(".")[1].length;
  } catch (e) {}
  return (
    (Number(s1.replace(".", "")) * Number(s2.replace(".", ""))) /
    Math.pow(10, m)
  );
}

export function calcDiv(arg1, arg2) {
  var t1 = 0,
    t2 = 0,
    r1,
    r2;
  try {
    t1 = arg1.toString().split(".")[1].length;
  } catch (e) {}
  try {
    t2 = arg2.toString().split(".")[1].length;
  } catch (e) {}
  r1 = Number(arg1.toString().replace(".", ""));
  r2 = Number(arg2.toString().replace(".", ""));
  return calcMul(r1 / r2, Math.pow(10, t2 - t1));
}

//加法
export function calcAdd(arg1, arg2) {
  var r1, r2, m;
  try {
    r1 = arg1.toString().split(".")[1].length;
  } catch (e) {
    r1 = 0;
  }
  try {
    r2 = arg2.toString().split(".")[1].length;
  } catch (e) {
    r2 = 0;
  }
  m = Math.pow(10, Math.max(r1, r2));
  return (arg1 * m + arg2 * m) / m;
}
//减法
export function calcSub(arg1, arg2) {
  var r1, r2, m, n;
  try {
    r1 = arg1.toString().split(".")[1].length;
  } catch (e) {
    r1 = 0;
  }
  try {
    r2 = arg2.toString().split(".")[1].length;
  } catch (e) {
    r2 = 0;
  }
  m = Math.pow(10, Math.max(r1, r2));
  n = r1 >= r2 ? r1 : r2;
  return ((arg1 * m - arg2 * m) / m).toFixed(n);
}

// 金额三位间隔
export function interval(key) {
  key += "";
  let x = key.split(".");
  let x1 = x[0];
  let x2 = x.length > 1 ? "." + x[1] : "";
  let reg = /(\d+)(\d{3})/;
  while (reg.test(x1)) {
    x1 = x1.replace(reg, "$1" + "," + "$2");
    // x2 = x2.replace(reg, '$1' + ',' + '$2');
  }
  return x1 + x2;
}
//排序
export function compare(p) {
  //这是比较函数
  return function (m, n) {
    var a = m[p];
    var b = n[p];
    return a - b; //升序
  };
}
// 复制
export function copyBtn(msg) {
  let oInput = document.createElement("input");
  oInput.value = msg;
  document.body.appendChild(oInput);
  oInput.select();
  document.execCommand("Copy");
  oInput.remove();
}
// 获取id所有的
export function getParentIds(list, id) {
  let temp = []; //结果对象
  let forFn = function (arr, id) {
    for (let i = 0; i < arr.length; i++) {
      let item = arr[i];
      let p = {
        id: item.id,
        hasMenuAccess: item.hasMenuAccess,
      };
      temp.push(p);
      if (item.children) {
        forFn(item.children, id);
      }
    }
  };
  forFn(list, id);
  return temp;
}
// 获取id所有的渠道
export function getChnnelParentIds(list, id) {
  let temp = []; //结果对象
  let forFn = function (arr, id, parentPath) {
    for (let i = 0; i < arr.length; i++) {
      let item = arr[i];
      let p = {
        id: item.id,
        path: item.path,
        // path: parentPath+item.path
        // isAccredit: item.isAccredit,
      };
      temp.push(p);
      if (item.children) {
        // forFn(item.children, id, item.path + "/");
        forFn(item.children, id);
      }
    }
  };
  forFn(list, id, "");
  return temp;
}
export function getAllChildren(list) {
  let routName = [];
  let FNlist = function (arr) {
    for (let i = 0; i < arr.length; i++) {
      let itme = arr[i];
      routName.push({
        meta: {
          icon: itme.icon,
          title: itme.title,
        },
        redirect: "noRedirect",
        path: itme.path,
        hidden: itme.access,
        children: itme.children,
      });
    }
  };
  FNlist(list);

  return routName;
}
// 判断多个条件 同时支持多个值相加
// delSameObjValue 数组对象相同值相加去重
// arr 需要处理的数组
// resultNum 最终计算结果的键名
// keyName 用于计算判断的键名
// keyValue 用于计算结果的键名 --> 对应的键值为number类型
export function delSameObjValue(arr, resultNum, keyName, keyValue) {
  const warp = new Map();
  arr.forEach((i) => {
    let str = keyName.map((v) => i[v]).join("_");
    i[resultNum] = keyValue.reduce((p, c) => (p += i[c]), 0);
    warp.has(str)
      ? (warp.get(str)[resultNum] += i[resultNum])
      : warp.set(str, i);
  });
  return Array.from(warp).map(([, v]) => v);
}
// header-cell-style 表格头部的颜色
export function rowClass() {
  return "background:rgb(247 252 255);color:#acafb5; font-size:14px; cursor: pointer;";
}

export function  minToSecord(secord) {
  let minute = Math.floor(secord/60)
  let secords = secord % 60
  let minuteZero = minute> 0 ? minute+'分钟'+secords+'秒' : secords+'秒'
  return minuteZero
}
