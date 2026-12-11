# Axios API 串接: Promise 與 async / await

- Axios: 常見第三方 HTTP 請求工具，幫助我們更方便串接API
- DummyJson:　提供　Fake REST API，讓我們在沒有自己後端的情況下，模擬真實的 API 請求

我們可以透過 Axios 呼叫 DummyJson 提供的 Fake API，模擬實際開發中向API 發送請求的情境


## async / await

- async: 用來宣告一個非同步函式，使用`async`宣告的函式一定會回傳一個Promise
- await: 只能搭配`async`函式使用，可以用來等待 Promise 完成 (settled)，並取得 Promise 成功時的結果
- 當程式執行到`await`時，會先暫停目前這個`async`函式後續程式碼的執行，等待 Promise 完成後取得結果，在繼續往下執行

#### async / await 可以讓非同步程式寫起來更接近 由上至下 的同步程式流程，減少大量的 `.then()`串接時帶來的閱讀負擔
#### async / await 仍是Promise的語法糖(Syntactic Sugar)，讓 `Promise` 更容易撰寫與閱讀，底層處理仍是 `Promise`