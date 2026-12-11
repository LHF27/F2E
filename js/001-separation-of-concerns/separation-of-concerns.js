// 資料
let count = 0;

// 畫面元素
const countEl = document.querySelector('#count');  // 顯示資料地方
const buttonEL = document.querySelector('#add');    // 觸發事件按鈕

// 畫面更新: 只負責 把目前的資料呈現到畫面上
const render = () => {
    countEl.textContent = count;
}

// 事件處理: 只負責 改變資料， 改完 再render 更新畫面
buttonEL.addEventListener('click', () => {
    count++;
    render();
});

// 初始畫面
render();