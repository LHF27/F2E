// Promise 寫法
const USER_TOTAL_NUMBER = 208;
const randomId = Math.floor(Math.random() * USER_TOTAL_NUMBER) + 1;

axios
    .get(`https://dummyjson.com/users/${randomId}?delay=2000`)
    .then((res) => {
        console.log('user1', res.data.id, res.data.email);
        const { id, email } = res.data;
        return axios.get(`https://dummyjson.com/users/${id}?delay=2000`)
    })
    .then((res) => {
        console.log('user2', res.data.id, res.data.email);
    })
    .catch((errors) => {
        console.log(`取得使用者失敗:`, errors)
    })


// async & await 寫法
const asyncFn = async () => {
    const ANOTHER_NUMBER = 208;
    const anotherRandomId = Math.floor(Math.random() * ANOTHER_NUMBER) + 1;

    try {
        // 取得第一位用戶資料
        const user1Response = await axios.get(
            `https://dummyjson.com/users/${anotherRandomId}?delay=2000`
        );
        console.log(`user3`, user1Response.data.id, user1Response.data.email);
        const { id } = user1Response.data;

        // 取得第二位用戶資料
        const user2Response = await axios.get(
            `https://dummyjson.com/users/${id}?delay=2000`
        );
        console.log(`user4`, user2Response.data.id, user2Response.data.email);
    } catch (err) {
        console.log(`取得用戶資料有誤`, err);
    }
}

asyncFn();