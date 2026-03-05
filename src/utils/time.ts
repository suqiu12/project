//封装一个函数：获取当前时间并判定为早上、上午、中午、晚上
export const getTime=()=>{
    let hours = new Date().getHours()
    let message = ''
    if (hours < 9) {
        message = '早上好'
    } else if (hours < 12) {
        message = '上午好'
    } else if (hours < 14) {
        message = '中午好'
    } else if (hours < 18) {
        message = '下午好'
    } else {
        message = '晚上好'
    }
    return message
}