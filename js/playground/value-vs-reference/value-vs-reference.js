// Primitive values
let a = 10;
let b = a;

b = 20;

console.log("a", a);    // a 10
console.log("b", b);    // b 20

// --------------------------------------------------------------------------------------

// ObjectValues
// ObjectValues - 物件
const aUser = {
    id: 1,
    name: "Sari",
    skills: ["JavaScript", "React"]
};

const bUser = aUser;    // aUser的物件參考制定給 bUser

bUser.name = "Alex";    // 修改 bUser 的 name 屬性

console.log(aUser.name);    // Alex
console.log(bUser.name);    // Alex


// ObjectValues - 陣列
const cUserSkill = aUser.skills;    // aUser.skills 的物件參考制定給 cUserSkill

cUserSkill.push("Node.js");    // 修改 cUserSkill 陣列

console.log(aUser.skills);    // ["JavaScript", "React", "Node.js"]
console.log(cUserSkill);      // ["JavaScript", "React", "Node.js"]


// --------------------------------------------------------------------------------------

// Object 修改 與 重新賦值 差異
// 修改
const eUser = { brand: 'Google' };
const fUser = eUser;    // eUser 的物件參考制定給 fUser

function getUserBrand(userObj) {
    userObj.brand = 'Microsoft';    // 修改 userObj 的 brand 屬性
}

getUserBrand(fUser);

console.log(`${eUser.brand}, ${fUser.brand}`);    // Microsoft Microsoft
console.log(eUser === fUser);    // true    


// 重新賦值
const hUser = { hair: 'Black' };
const gUser = hUser;    // hUser 的物件參考制定給 gUser

function getUserBrand2(userObj) {
    // userObj 一開始拿到的是跟 gUser 一樣的參考
    // 但這行「重新賦值」讓 userObj 改指到全新的 { hair: 'red' } 物件
    // 外面的 gUser / hUser 完全不受影響
    userObj = { hair: 'red' };
}

getUserBrand2(gUser);

console.log(`${hUser.hair}, ${gUser.hair}`);    // Black Black
console.log(hUser === gUser);    // true    