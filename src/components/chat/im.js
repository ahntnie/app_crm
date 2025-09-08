import TIM from 'tim-js-sdk';
import TIMUploadPlugin from 'tim-upload-plugin'
import Vue from "vue";
import store from "@/store/index"
import api from "@/assets/js/request/api/index"
import { Message, Notification } from 'element-ui';
import { emojiName, emojiUrl, emojiMap, emojiName1 } from '@/components/chat/emojiMap';

const audio = new Audio();
audio.src = "http://downsc.chinaz.net/Files/DownLoad/sound1/201607/7499.mp3";
const initIMSdk = (SDKAppID) => {
    console.log(store)
    

  
    // //IM初始化
    store.commit('clearImMessage');
    store.commit('chatVuex', { title: 'isSdkReady', data: false })
    Vue.prototype.$TUIKit = TIM.create({
        SDKAppID: Number(SDKAppID)
    });
    Vue.prototype.$TUIKit.registerPlugin({ 'tim-upload-plugin': TIMUploadPlugin })
    Vue.prototype.$TUIKitTIM = TIM;
    Vue.prototype.$TUIKitEvent = TIM.EVENT;
    Vue.prototype.$TUIKitTypes = TIM.TYPES; // 监听系统级事件

    let resetLoginData = () => { }
    let onSDKReady = (name) => {
        const isSDKReady = name.name === Vue.prototype.$TUIKitEvent.SDK_READY ? true : false
        console.log('imSDK已经准备完毕')
        store.commit('chatVuex', { title: 'isSdkReady', data: isSDKReady })
        Vue.prototype.$isResolve()
        Vue.prototype.$TUIKit.getConversationList().then((imResponse) => {
            store.commit("updateConversationList", imResponse.data.conversationList);
        });

    }
    let onSdkNotReady = (name) => {
        const isSDKReady = name.name === Vue.prototype.$TUIKitEvent.SDK_READY ? true : false
        console.log('imSDK未准备完毕')
        store.commit('chatVuex', { title: 'isSdkReady', data: isSDKReady })
    }
    let onKickedOut = () => { }
    let onTIMError = () => { }
    let onNetStateChange = () => { }
    let onSDKReload = () => { }
    Vue.prototype.$TUIKit.on(Vue.prototype.$TUIKitEvent.SDK_READY, onSDKReady);
    Vue.prototype.$TUIKit.on(Vue.prototype.$TUIKitEvent.SDK_NOT_READY, onSdkNotReady);
    Vue.prototype.$TUIKit.on(Vue.prototype.$TUIKitEvent.KICKED_OUT, onKickedOut);
    Vue.prototype.$TUIKit.on(Vue.prototype.$TUIKitEvent.ERROR, onTIMError);
    Vue.prototype.$TUIKit.on(Vue.prototype.$TUIKitEvent.NET_STATE_CHANGE, onNetStateChange);
    Vue.prototype.$TUIKit.on(Vue.prototype.$TUIKitEvent.SDK_RELOAD, onSDKReload);

}


const login = () => {

    return new Promise((resolve, reject) => {


        api.getUser.get_admin_im_info({}).then((res) => {
            console.log(res)

            if (res.data.code == 200 && res.data.result.appid && res.data.result.im && res.data.result.im_sig) {
                initIMSdk(res.data.result.appid)

                Vue.prototype.$TUIKit.login({
                    userID: res.data.result.im,
                    userSig: res.data.result.im_sig
                }).then(() => {
                    console.log('success')
                    let onMessageReceived = (messageList) => {
                        messageList.data.forEach((item, i) => {
                            if (item.conversationID.indexOf("GROUP@TGS") >= 0 && item._elements[0].content && item._elements[0].content.data == "present") {
                                //直播聊天礼物信息
                                store.commit("addLivePresent", [item]);
                                store.commit("addLiveMsg", [item]);
                            } else if (item.conversationID.indexOf("GROUP@TGS") >= 0) {
                                //直播聊天信息
                                store.commit("addLiveMsg", [item]);
                            } else {

                                if (store.state.chat.conversationMessageList) {
                                    //如果消息显示重复 则过滤
                                    let messageInfo = store.state.chat.conversationMessageList.find((message, m) => {
                                        return message.ID == item.ID
                                    })
                                    if (messageInfo) {
                                        return;
                                    }
                                }
                                if (!store.state.chat.chatVisible && item.from != store.state.manageInfo.im) {
                                    Notification({
                                        title: `您收到了一条新消息`,
                                        message: `来自${item.nick}`,
                                        duration: 3500,
                                        type: 'success',
                                        onClick: () => {
                                            console.log(item)
                                            // 使用 Vue 实例直接触发事件
                                            Vue.prototype.$eventBus.$emit('openChat', item.conversationID);
                                        }
                                    })
                                    audio.play()
                                }
                                store.commit('pushCurrentMessageList', [item])
                            }
                        })
                    }
                    let onConversationListUpdated = (event) => {
                        store.commit("updateConversationList", event.data);
                    }
                    Vue.prototype.$TUIKit.on(Vue.prototype.$TUIKitEvent.MESSAGE_RECEIVED, onMessageReceived); //收到消息
                    Vue.prototype.$TUIKit.on(Vue.prototype.$TUIKitEvent.CONVERSATION_LIST_UPDATED, onConversationListUpdated); //收到会话列表更新通知

                    resolve();
                }).catch((error) => {
                    reject();
                    Message.error(error);
                    console.log(error)
                })
            } else {
                reject();
            }


        })



    })


}



/**
 * 仿照微信中的消息时间显示逻辑，将时间戳（单位：毫秒）转换为友好的显示格式.
 *
 * 1）7天之内的日期显示逻辑是：今天、昨天(-1d)、前天(-2d)、星期？（只显示总计7天之内的星期数，即<=-4d）；
 * 2）7天之外（即>7天）的逻辑：直接显示完整日期时间。
 *
 * @param  {[long]} timestamp 时间戳（单位：毫秒），形如：1550789954260
 * @param {boolean} mustIncludeTime true表示输出的格式里一定会包含"时间:分钟"
 * ，否则不包含（参考微信，不包含时分的情况，用于首页"消息"中显示时）
 *
 * @return {string} 输出格式形如："刚刚"、"10:30"、"昨天 12:04"、"前天 20:51"、"星期二"、"2019/2/21 12:09"等形式
 * @author 即时通讯网([url=http://www.52im.net]http://www.52im.net[/url])
 * @since 1.1
 */
const wxTime = function (timestamp, mustIncludeTime) {
    const _formatDate = function (date, fmt) {
        var o = {
            "M+": date.getMonth() + 1, //月份
            "d+": date.getDate(), //日
            "h+": date.getHours(), //小时
            "m+": date.getMinutes(), //分
            "s+": date.getSeconds(), //秒
            "q+": Math.floor((date.getMonth() + 3) / 3), //季度
            "S": date.getMilliseconds() //毫秒
        };
        if (/(y+)/.test(fmt)) fmt = fmt.replace(RegExp.$1, (date.getFullYear() + "").substr(4 - RegExp.$1.length));
        for (var k in o)
            if (new RegExp("(" + k + ")").test(fmt)) fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
        return fmt;
    };
    // 当前时间
    var currentDate = new Date();
    // 目标判断时间
    var srcDate = new Date(parseInt(timestamp));
    var currentYear = currentDate.getFullYear();
    var currentMonth = (currentDate.getMonth() + 1);
    var currentDateD = currentDate.getDate();
    var srcYear = srcDate.getFullYear();
    var srcMonth = (srcDate.getMonth() + 1);
    var srcDateD = srcDate.getDate();
    var ret = "";
    // 要额外显示的时间分钟
    var timeExtraStr = (mustIncludeTime ? " " + _formatDate(srcDate, "hh:mm") : "");
    // 当年
    if (currentYear == srcYear) {
        var currentTimestamp = currentDate.getTime();
        var srcTimestamp = timestamp;
        // 相差时间（单位：毫秒）
        var deltaTime = (currentTimestamp - srcTimestamp);
        // 当天（月份和日期一致才是）
        if (currentMonth == srcMonth && currentDateD == srcDateD) {
            // 时间相差60秒以内
            if (deltaTime < 60 * 1000)
                ret = _formatDate(srcDate, "hh:mm");
            // 否则当天其它时间段的，直接显示"时:分"的形式
            else
                ret = _formatDate(srcDate, "hh:mm");
        }
        // 当年 && 当天之外的时间（即昨天及以前的时间）
        else {
            // 昨天（以"现在"的时候为基准-1天）
            var yesterdayDate = new Date();
            yesterdayDate.setDate(yesterdayDate.getDate() - 1);
            // 前天（以"现在"的时候为基准-2天）
            var beforeYesterdayDate = new Date();
            beforeYesterdayDate.setDate(beforeYesterdayDate.getDate() - 2);
            // 用目标日期的"月"和"天"跟上方计算出来的"昨天"进行比较，是最为准确的（如果用时间戳差值
            // 的形式，是不准确的，比如：现在时刻是2019年02月22日1:00、而srcDate是2019年02月21日23:00，
            // 这两者间只相差2小时，直接用"deltaTime/(3600 * 1000)" > 24小时来判断是否昨天，就完全是扯蛋的逻辑了）
            if (srcMonth == (yesterdayDate.getMonth() + 1) && srcDateD == yesterdayDate.getDate())
                ret = "昨天" + timeExtraStr; // -1d
            // "前天"判断逻辑同上
            else if (srcMonth == (beforeYesterdayDate.getMonth() + 1) && srcDateD == beforeYesterdayDate.getDate())
                ret = "前天" + timeExtraStr; // -2d
            else {
                // 跟当前时间相差的小时数
                var deltaHour = (deltaTime / (3600 * 1000));
                // 如果小于或等 7*24小时就显示星期几
                if (deltaHour <= 7 * 24) {
                    var weekday = new Array(7);
                    weekday[0] = "星期日";
                    weekday[1] = "星期一";
                    weekday[2] = "星期二";
                    weekday[3] = "星期三";
                    weekday[4] = "星期四";
                    weekday[5] = "星期五";
                    weekday[6] = "星期六";
                    // 取出当前是星期几
                    var weedayDesc = weekday[srcDate.getDay()];
                    ret = weedayDesc + timeExtraStr;
                }
                // 否则直接显示完整日期时间
                else
                    ret = _formatDate(srcDate, "yyyy/M/d") + timeExtraStr;
            }
        }
    }
    // 往年
    else {
        ret = _formatDate(srcDate, "yyyy/M/d") + timeExtraStr;
    }
    return ret;
};

/** 传入messageBody（群系统消息SystemMessage，群提示消息GroupTip除外）
 * payload = {
 *  msgType: 'TIMTextElem',
 *  msgContent: {
 *    text: 'AAA[龇牙]AAA[龇牙]AAA[龇牙AAA]'
 *  }
 *}
 **/
const decodeText = function (payload) {
    let renderDom = []
    // 文本消息
    let temp = payload.text
    let left = -1
    let right = -1
    while (temp !== '') {
        left = temp.indexOf('[')
        right = temp.indexOf(']')
        switch (left) {
            case 0:
                if (right === -1) {
                    renderDom.push({
                        name: 'text',
                        text: temp
                    })
                    temp = ''
                } else {
                    let _emoji = temp.slice(0, right + 1)
                    if (emojiMap[_emoji]) {
                        renderDom.push({
                            name: 'img',
                            src: emojiUrl + emojiMap[_emoji]
                        })
                        temp = temp.substring(right + 1)
                    } else if (emojiMap1[_emoji]) {
                        renderDom.push({
                            name: 'emojiImg',
                            src: emojiMap1[_emoji]
                        })
                        temp = temp.substring(right + 1)
                    } else {
                        renderDom.push({
                            name: 'text',
                            text: '['
                        })
                        temp = temp.slice(1)
                    }
                }
                break
            case -1:
                renderDom.push({
                    name: 'text',
                    text: temp
                })
                temp = ''
                break
            default:
                renderDom.push({
                    name: 'text',
                    text: temp.slice(0, left)
                })
                temp = temp.substring(left)
                break
        }
    }
    return renderDom
}
/**
 * 解析图片信息
 * @param {Object} message
 */
const parseImage = function (message) {
    const renderDom = [{
        name: 'image',
        // 这里默认渲染的是 1080P 的图片
        src: message.payload.imageInfoArray[0].url,
        scale: message.payload.imageInfoArray[0].width / message.payload.imageInfoArray[0].height
    }];
    return renderDom;
}
/**
 * 解析聊天记录最后一条是什么类型
 * @param {Object} message
 */
const getMessageForShow = function (message) {
    console.log(message.isRevoked)
    if (message.isRevoked) {
        return '撤回了一条消息'
    }else if (message.type == TIM.TYPES.MSG_TEXT) {
        return message.messageForShow
    } else if (message.type == TIM.TYPES.MSG_IMAGE || (message.payload && message.payload.data == 'piclinkmes')) {
        return '[图片信息]'
    } else if (message.type == TIM.TYPES.MSG_VIDEO) {
        return '[视频信息]'
    } else if (message.type == TIM.TYPES.MSG_AUDIO) {
        return '[语音信息]'
    } else if (message.type == TIM.TYPES.MSG_CUSTOM && message.payload && message.payload.data == 'product') {
        return '[商品信息]'
    } else if (message.type == TIM.TYPES.MSG_CUSTOM && message.payload && message.payload.data == 'order') {
        return '[订单信息]'
    } else if (message.type == TIM.TYPES.MSG_CUSTOM && message.payload && message.payload.data == 'post') {
        return '[岗位信息]'
    } else if (message.type == TIM.TYPES.MSG_CUSTOM && message.payload && message.payload.data == 'resume') {
        return '[简历信息]'
    } else if (message.type == TIM.TYPES.MSG_CUSTOM && message.payload && message.payload.data == 'interview') {
        return '[面试邀请]'
    } else if (message.type == TIM.TYPES.MSG_CUSTOM && message.payload && message.payload.data == 'piclink_custom') {
        return '[图片信息]'
    } else if (message.type == TIM.TYPES.MSG_CUSTOM && message.payload && message.payload.data == 'video_custom') {
        return '[视频信息]'
    } else {
        return message.messageForShow
    }

}
export default { login, wxTime, decodeText, parseImage, getMessageForShow }
