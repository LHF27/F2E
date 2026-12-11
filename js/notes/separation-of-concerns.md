# 關注點分離與前端程式結構
## 關注點分離( Separation of Concerns):
將程式中不同的責任分開思考與處理，能更方便知道每一段程式碼負責什麼

### 從[計步器](../playground/separation-of-concerns/separation-of-concerns.js)中，可以觀察到 三件各自獨立的責任:
- 資料: 負責記錄目前數值
- 事件處理: 使用者點擊+1， 事件處裡只負責改變資料，改完再呼叫render()
- 畫面更新: 負責把目前的 count 呈現到畫面上