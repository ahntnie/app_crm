import imSdk from "@/components/chat/im.js"
import api from "@/assets/js/request/api/index"
import Vue from "vue"
const chat = {
    state: {
        chatVisible: false,
        materialList: [],    //常用素材
        userProfile: {},
        conversationProfile: {}, //当前聊天用户信息
        conversationMessageList: [], //当前聊天信息列表
        conversationList: [], //当前会话列表
        isSdkReady: false,
    },
    mutations: {
        clearImMessage(state,) {
            state.userProfile = {};
            state.conversationProfile = {
                info: {}
            }; //清空当前用户消息
            state.conversationMessageList = [];
            state.conversationList = [];
        },
        chatVuex(state, obj) {
            if (obj.title) {
                state[obj.title] = obj.data;
            }
        },
        getBlacklist(context) {
            window.tim
                .getBlacklist()
                .then(({ data }) => tim.getUserProfile({ userIDList: data }))
                .then(({ data }) => {
                    context.commit('updateBlacklist', data)
                })
        },
        /**
     * 会话列表更新时，刷新
     */
        updateConversationList(state, conversationList) {
            let arr = []
            conversationList.forEach((item, i) => {
                if (item.type != '@TIM#SYSTEM' && item.type != 'GROUP') {

                    if (item.userProfile) {
                        item.nickname = item.userProfile.nick || item.userProfile.userID;
                    } else {
                        item.nickname = item.from
                    }
                    item.messageForShow = imSdk.getMessageForShow(item.lastMessage);
                    if (item.lastMessage && item.lastMessage.lastTime) {
                        item.lastTime = imSdk.wxTime(item.lastMessage.lastTime * 1000);
                        item.lastTimeVal = item.lastMessage.lastTime
                    } else {
                        item.lastTime = "";
                    }

                    item.unread = item.unreadCount;
                    if (item.conversationID.indexOf('admin') >= 0) {
                        item.avatar = 'https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/im/kf.png'
                    } else if (item.userProfile && item.userProfile.avatar) {
                        item.avatar = item.userProfile.avatar
                    } else {
                        item.avatar = 'https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/avatar_1.png'
                    }
                    arr.push(item)
                }
            })
            state.conversationList = arr
        },
        /**
         * 切换会话时，清空
         */
        resetNowConversation(state) {
            state.conversationProfile = {}; //清空当前用户消息
            state.conversationMessageList = [];
        },

        /**
         * 将当前获取到的消息拼接到当前消息里
         * @param {Object} state
         * @param {Array} data
         */
        connectConversationMessageList(state, data) {
            if (!Array.isArray(data) || data.length === 0) {
                return;
            }

            // 处理时间戳显示
            data.forEach((item, index) => {
                const nextItem = data[index + 1];
                // 第一条消息或者与下一条消息间隔超过5分钟(300秒)显示时间戳
                if (index === 0 || (nextItem && nextItem.time - item.time >= 300)) {
                    item.lastShowTimeStamp = item.time;
                }
            });

            state.conversationMessageList = [...data, ...state.conversationMessageList];
        },

        /**
         * 将收到消息插入当前会话列表
         * @param {Object} state
         * @param {Message[]|Message} data
         */
        pushCurrentMessageList(state, data) {
            if (!state.conversationProfile.conversationID) {
                return;
            }

            const addMessageWithTimestamp = (message) => {
                const lastMessage = state.conversationMessageList[state.conversationMessageList.length - 1];
                const shouldShowTimestamp = state.conversationMessageList.length === 0 || 
                    (message.time && lastMessage && message.time - lastMessage.time >= 50);

                return {
                    ...message,
                    lastShowTimeStamp: shouldShowTimestamp 
                        ? (message.time || Math.floor(Date.now() / 1000))
                        : undefined
                };
            };

            if (Array.isArray(data)) {
                const filteredMessages = data
                    .filter(item => item.conversationID === state.conversationProfile.conversationID)
                    .map(addMessageWithTimestamp);
                state.conversationMessageList = [...state.conversationMessageList, ...filteredMessages];
            } else if (data.conversationID === state.conversationProfile.conversationID) {
                const messageWithTimestamp = addMessageWithTimestamp(data);
                state.conversationMessageList = [...state.conversationMessageList, messageWithTimestamp];
            }

            // 设置消息已读
            const firstMessage = state.conversationMessageList[0];
            if (firstMessage && firstMessage.conversationID) {
                Vue.prototype.$TUIKit.setMessageRead({ 
                    conversationID: firstMessage.conversationID 
                }).then(() => {
                    // 设置消息已读成功
                });
            }
        },
        clearChat(state) {
            Vue.prototype.$TUIKit.logout()
            state.chatVisible = false;
            state.userProfile = {};
            state.conversationProfile = {};
            state.conversationMessageList = [];
            state.conversationList = [];
            state.isSdkReady = false;
            
        },

        setMaterialList(state, data) {
            state.materialList = data
        }

    },
    actions: {

        
        getMaterialList(context) {
            api.getim.get_service_material({ page: 1, page_size: 99999 }).then(res => {
                if (res.data.code == 200) {
                    context.commit("setMaterialList", res.data.result.data)
                }
            })
        }
    }
}

export default chat
