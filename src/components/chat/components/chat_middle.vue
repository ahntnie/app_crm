<template>

    <div style="width: 100%;height: 100%;">
        <div class="middle_content" v-if="conversationProfile && conversationProfile.conversationID">
            <div class="middle_header">
                <img :src="$fnc.getImgUrl(conversationProfile.avatar || require('@/assets/img/im/laoshi.png'))"
                    alt="" />
                <span>{{ conversationProfile.nickname || conversationProfile.info.nickname ||
                    conversationProfile.info.username }}</span>
                <div @click="changeAttention">{{ conversationProfile.info.is_im_attention == 1 ? '取消关注' : '关注' }}</div>
                <div @click="endConversation">结束会话</div>
                <!-- {{ loadingInfo }} -->
            </div>
            <div class="middle_chat" ref="messageDom" @scroll="onScroll($event)">

                <div v-show="loadingInfo.loading" class="middle_chat_loading">
                    <i class="el-icon-loading"></i>
                    <span>{{ loadingInfo.loadText }}</span>
                </div>

                <!-- <div class="middle_chat_more" v-if="!loadingInfo.end" @click="getHistoryMsg(false)">查看更多
                </div> -->
                <!-- {{ conversationMessageList }} -->
                <div class="middle_chat_message_item" v-for="(item, i) in conversationMessageList" :key="i">

                    <chatMessageItem :info="item" :descriptionVal="item.payload.description"></chatMessageItem>
                </div>
                <div style="width: 100%;height: 30px;"></div>
            </div>
            <div class="middle_send">
                <div class="send_tool">
                    <el-popover placement="top-start" :width="450" trigger="click">
                        <div class="send_tool_emojis">
                            <div class="emojis_container">
                                <div v-for="(item, i) in emojiName" class="emoji" :key="i" @click="chooseEmoji(item)">
                                    <img :src="emojiUrl + emojiMap[item]" />
                                </div>
                            </div>
                        </div>
                        <template #reference>
                            <div class="send_tool_item">
                                <i class="fa fa-smile-o"></i>
                            </div>
                        </template>
                    </el-popover>
                    <div class="send_tool_item" @click="choosePiclink('tencent')">
                        <i class="el-icon-picture-outline"></i>
                    </div>
                    <!-- <div class="send_tool_item" @click="choosePiclink('custom')">
                        <i class="el-icon-picture-outline"></i>
                    </div> -->
                    <div class="send_tool_item" @click="chooseVideo('tencent')">
                        <i class="el-icon-video-camera"></i>
                    </div>
                    <!-- <div class="send_tool_item" @click="chooseVideo('custom')">
                        <i class="el-icon-video-camera"></i>
                    </div> -->
                    <div class="send_tool_item" @click="chooseProduct">
                        <i class="el-icon-goods"></i>
                    </div>
                </div>
                <div class="send_textarea">
                    <el-input v-model="inputVal" ref="inputVal" type="textarea" placeholder="聊点什么" resize="none"
                        style="width: 100%;height: 100%;" @keyup.enter.native="sendMessageText" />
                    <div class="send_textarea_btn" @click="sendMessageText">发送[enter]</div>
                </div>
                <selectProduct ref="selectProduct"></selectProduct>
            </div>
        </div>
        <div v-else class="middle_empty">
            <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/937made/pc/empty1.png" alt="">
            <p>当前暂无聊天,请点击左侧用户列表进行沟通</p>

        </div>
    </div>

</template>

<script>
import { Loading } from 'element-ui';
import { mapState } from "vuex";
import chatMessageItem from "@/components/chat/components/chat_message_item.vue"
import { emojiName, emojiUrl, emojiMap } from '@/components/chat/emojiMap.js'
import video from "@/assets/js/video.js"
import selectProduct from "@/components/chat/components/select_product.vue"
export default {
    data() {
        return {
            inputVal: "",
            emojiName: emojiName,
            emojiUrl: emojiUrl,
            emojiMap: emojiMap,

            //----------------------------
            nextReqMessageID: true,
            loadingInfo: {
                page_size2: 15,
                page2: 1,
                page_size: 15, //每页数量
                page: 1, //页码
                loading: false, // 加载中
                loadText: '正在获取消息',
                end: false,
            },
        }
    },
    computed: {
        ...mapState({
            conversationProfile: state => state.chat.conversationProfile || {},
            conversationMessageList: state => state.chat.conversationMessageList || [],
            manageInfo: state => state.manageInfo || {}
        }),
    },
    components: {
        chatMessageItem,
        selectProduct
    },
    mounted() {

    },
    methods: {
        changeAttention() {
            // this.$confirm(this.conversationProfile.info.is_im_attention == 1 ? '确定要取消关注该用户吗？' : '确定要关注该用户吗？', '温馨提示', {
            //     confirmButtonText: '确定',
            //     cancelButtonText: '取消',
            //     type: 'warning'
            // }).then(() => {
            // })
            this.$api.getim.im_attention({ id: this.conversationProfile.info.id, is_im_attention: this.conversationProfile.info.is_im_attention == 1 ? 0 : 1 }).then(res => {
                if (res.data.code == 200) {
                    let info = JSON.parse(JSON.stringify(this.conversationProfile))
                    info.info.is_im_attention = this.conversationProfile.info.is_im_attention == 1 ? 0 : 1
                    this.$store.commit('chatVuex', { title: 'conversationProfile', data: info })
                } else {
                    this.$message.error(res.data.result)
                }
            })
        },

        /**
     * @param {Object} message  消息对象
     * @param {Object} type   类型
 */
        $sendTIMMessage(message, type,) {

            this.$TUIKit.sendMessage(message).then((res) => {
                console.log('发送成功')
                let messageinfo = JSON.parse(JSON.stringify(message))
                let params = {
                    is_c2c: 0,
                    im: this.conversationProfile.conversationID.replace(this.conversationProfile.type, ''),
                }
                if (type == 'text') {
                    params.types = 0;
                    params.content = JSON.stringify(messageinfo.payload)
                } else if (type == 'piclink') {
                    params.types = 1;
                    params.content = JSON.stringify({
                        imageInfoArray: [{
                            url: messageinfo.payload.imageInfoArray[0].imageUrl,
                            width: messageinfo.payload.imageInfoArray[0].width,
                            height: messageinfo.payload.imageInfoArray[0].height
                        }]
                    })
                } else if (type == 'piclink_custom') {
                    params.types = 11;
                    params.content = JSON.stringify(messageinfo.payload)
                } else if (type == 'audio') {
                    params.types = 2;
                    params.content = JSON.stringify({
                        url: messageinfo.payload.url
                    })
                } else if (type == 'video') {
                    params.types = 3;
                    params.content = JSON.stringify({
                        videoUrl: messageinfo.payload.videoUrl,
                        thumbUrl: messageinfo.payload.thumbUrl,
                        snapshotWidth: messageinfo.payload.snapshotWidth,
                        snapshotHeight: messageinfo.payload.snapshotHeight
                    })
                } else if (type == 'video_custom') {
                    params.types = 13;
                    params.content = JSON.stringify(messageinfo.payload)
                } else if (type == 'order') {
                    delete messageinfo.payload.description
                    params.types = 4;
                    params.content = JSON.stringify(messageinfo.payload)
                } else if (type == 'product') {
                    delete messageinfo.payload.description
                    params.types = 5;
                    params.content = JSON.stringify(messageinfo.payload)
                } else if (type == 'post') {
                    delete messageinfo.payload.description
                    params.types = 6;
                    params.content = JSON.stringify(messageinfo.payload)
                } else if (type == 'resume') {
                    delete messageinfo.payload.description
                    params.types = 7;
                    params.content = JSON.stringify(messageinfo.payload)
                }
                this.$api.getim.sendImMessage(params);
                //插入到当前聊天记录
                this.$store.commit("pushCurrentMessageList", message)
                setTimeout(() => {
                    this.scrollMessageListToButtom()
                }, 100);
            }).catch((error) => {
                console.log(error)
                this.$message.error(error.message || '发送失败')
            })
        },

        chooseProduct() {
            this.$refs.selectProduct.open().then(info => {
                const message = this.$TUIKit.createCustomMessage({
                    to: this.conversationProfile.conversationID.replace(this.conversationProfile.type, ''),
                    conversationType: this.conversationProfile.type,
                    payload: {
                        data: "product",
                        description: info.id,
                        extension: JSON.stringify({
                            id: info.id,
                            title: info.title,
                            piclink: info.piclink,
                            price: info.price,
                            market_price: info.market_price,
                        }),
                    },
                });
                this.$sendTIMMessage(message, 'product')
            })
        },

        chooseVideo(type) {
            if (type == 'tencent') {
                //走腾讯云IM的
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = 'video/*';
                input.addEventListener('change', () => {
                    const file = input.files[0]; // 获取选择的文件对象
                    if (file) {
                        const message = this.$TUIKit.createVideoMessage({
                            to: this.conversationProfile.conversationID.replace(this.conversationProfile.type, ''),
                            conversationType: this.conversationProfile.type,
                            payload: {
                                file: file, // 或者用event.target
                            },
                        });
                        this.$sendTIMMessage(message, 'video')
                    } else {
                        this.$message.error("文件未选择");
                    }
                });
                input.click();
            } else {
                //走数据库自定义消息
                video.uploadVideo().then(info => {

                    let obj = {
                        content: info.url,
                        video_id: info.id,
                        video_piclink: info.cover,
                    }

                    const message = this.$TUIKit.createCustomMessage({
                        to: this.conversationProfile.conversationID.replace(this.conversationProfile.type, ''),
                        conversationType: this.conversationProfile.type,
                        payload: {
                            data: "video_custom",
                            description: info.url,
                            extension: JSON.stringify(obj),
                        },
                    });
                    this.$sendTIMMessage(message, 'video_custom')
                })
            }
        },
        choosePiclink(type) {
            if (type == 'tencent') {
                //走腾讯云IM的
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = 'image/*';
                input.addEventListener('change', () => {
                    const file = input.files[0]; // 获取选择的文件对象
                    if (file) {
                        const message = this.$TUIKit.createImageMessage({
                            to: this.conversationProfile.conversationID.replace(this.conversationProfile.type, ''),
                            conversationType: this.conversationProfile.type,
                            payload: {
                                file: file, // 或者用event.target
                            },
                        });
                        this.$sendTIMMessage(message, 'piclink')
                    } else {
                        this.$message.error("文件未选择");
                    }
                });
                input.click();

            } else {
                //走数据库自定义消息
                this.$fnc.selectFile().then(url => {
                    const message = this.$TUIKit.createCustomMessage({
                        to: this.conversationProfile.conversationID.replace(this.conversationProfile.type, ''),
                        conversationType: this.conversationProfile.type,
                        payload: {
                            data: "piclink_custom",
                            description: url,
                            extension: JSON.stringify({
                                content: url
                            }),
                        },
                    });
                    this.$sendTIMMessage(message, 'piclink_custom')
                })
            }
        },
        sendOrder(info) {
            const message = this.$TUIKit.createCustomMessage({
                to: this.conversationProfile.conversationID.replace(this.conversationProfile.type, ''),
                conversationType: this.conversationProfile.type,
                payload: {
                    data: "order",
                    description: info.id,
                    extension: JSON.stringify({
                        oid: info.oid,
                        sum_price: info.sum_price,
                        money: info.money,
                        created_time: info.created_time,
                        pro: info.product.map((product, p) => {
                            return {
                                id: product.id,
                                title: product.title,
                                price: product.price,
                                number: product.number,
                                piclink: product.piclink,
                            }
                        })
                    }),
                },
            });
            this.$sendTIMMessage(message, 'order')
        },
        sendMaterial(content) {
            let info = content.info
            let type = content.type;
            if (type == 1 || type == 2) {
                const message = this.$TUIKit.createTextMessage({
                    to: this.conversationProfile.conversationID.replace(this.conversationProfile.type, ''),
                    conversationType: this.conversationProfile.type,
                    payload: { text: info.content },
                });
                this.$sendTIMMessage(message, 'text')
            } else if (type == 3) {
                // this.$sendTIMMessage(message, 'product')

                const message = this.$TUIKit.createCustomMessage({
                    to: this.conversationProfile.conversationID.replace(this.conversationProfile.type, ''),
                    conversationType: this.conversationProfile.type,
                    payload: {
                        data: "piclink_custom",
                        description: info.content,
                        extension: JSON.stringify({
                            content: info.content,
                        }),
                    },
                });
                this.$sendTIMMessage(message, 'piclink_custom')

            }
        },
        sendMessageText() {
            console.log(this.inputVal)
            if (!this.inputVal || this.inputVal.trim() == "") {

                this.inputVal = "";
                this.$message.warning("不能发送空消息哦！");
                return;
            }
            const message = this.$TUIKit.createTextMessage({
                to: this.conversationProfile.conversationID.replace(this.conversationProfile.type, ''),
                conversationType: this.conversationProfile.type,
                payload: { text: this.inputVal },
            });
            this.inputVal = "";
            this.$sendTIMMessage(message, 'text')
        },
        chooseEmoji(src) {
            this.inputVal = this.inputVal + src
        },
        onScroll(event) {
            let scrollTop = event.target.scrollTop;
            if (scrollTop < 30 && !this.loadingInfo.loading) {
                this.getHistoryMsg()
            }
        },
        hideLoadTips(isSuccess) {
            // 记录当前滚动位置
            const scrollContainer = this.$refs.messageDom;
            const oldScrollHeight = scrollContainer.scrollHeight;
            const oldScrollTop = scrollContainer.scrollTop;

            // 等待DOM更新后恢复滚动位置
            this.$nextTick(() => {
                const newScrollHeight = scrollContainer.scrollHeight;
                const heightDiff = newScrollHeight - oldScrollHeight;
                scrollContainer.scrollTop = oldScrollTop + heightDiff;
            });

            if (isSuccess) {
                this.loadingInfo.loading = false;
                this.loadingInfo.loadText = '消息获取成功';
            } else {
                this.loadingInfo.loading = true;
                this.loadingInfo.loadText = '正在获取消息';
            }
        },
        scrollMessageListToButtom() {
            this.$nextTick(() => {
                this.$refs.messageDom.scrollTop = this.$refs.messageDom.scrollHeight;
            })
        },

        getHistoryMsg(isinit = false) {
            if (this.loadingInfo.end) {
                return; //
            }
            if (this.loadingInfo.loading) {
                return; //
            }
            this.loadingInfo.loading = true;
            this.loadingInfo.loadText = '正在获取消息';

            // 获取待滚动元素选择器，解决插入数据后，滚动条定位时使用

            let selector = "";
            if (this.conversationMessageList && this.conversationMessageList.length > 0) {
                selector = `msg-${this.conversationMessageList.length - 1}`;
            } else {
                selector = `msg-${0}`
            }
            let params = {};

            if (this.nextReqMessageID) {
                params = {
                    conversationID: this.conversationProfile.conversationID,
                    nextReqMessageID: this.nextReqMessageID === true ? "" : this.nextReqMessageID,
                    count: this.loadingInfo.page_size
                }
                this.$TUIKit.getMessageList(params).then((res) => {
                    const { messageList } = res.data; // 消息列表。
                    this.nextReqMessageID = res.data.nextReqMessageID; // 用于续拉，分页续拉时需传入该字段 ;如果为空表示已经到底
                    if (messageList && messageList.length == 0) {
                        this.nextReqMessageID = "";
                    }
                    if (messageList && messageList.length > 0) {
                        this.$store.commit("connectConversationMessageList", messageList)
                    }
                    if (isinit) {
                        this.scrollMessageListToButtom()
                    }
                    if (isinit) {
                        if (!this.nextReqMessageID) {
                            this.loadingInfo.loading = false;
                            this.getHistoryMsg(true)
                        } else {
                            this.hideLoadTips(true);
                        }
                    } else {
                        this.hideLoadTips(true);
                    }
                });
            } else {
                console.log('获取数据库信息2')
                let params = {
                    page: this.loadingInfo.page2,
                    page_size: this.loadingInfo.page_size2,
                    is_c2c: this.conversationProfile.type == "C2C" ? 0 : 1,
                    im: this.conversationProfile.conversationID.replace(this.conversationProfile.type, ''),
                }
                this.$api.getim.get_im_chat(params).then(res => {
                    console.log(res)
                    if (res.data.code == 200 && res.data.result.length > 0) {
                        let n_arr = [];
                        let obj = {};
                        //uid_im 发送账户    //tid_im 接收账户
                        //types 0文本  1图片 2音频 3视频 4订单 5商品  11 自定义图片 13 自定义视频
                        res.data.result.forEach(item => {
                            if (item.content) {
                                obj = {
                                    conversationID: `${this.conversationProfile.type}${item.tid_im}`,
                                    conversationType: this.conversationProfile.type,
                                    time: item.created_time,
                                    lastShowTimeStamp: item.created_time,
                                    nick: item.nickname || item.username || item.uid_im,
                                    avatar: item.avatar || "",
                                    isRevoked: false,
                                    from: item.uid_im,
                                    to: item.tid_im,
                                    flow: item.uid_im == this.manageInfo.im ? "out" : "",
                                    protocol: "JSON",
                                    isRead: true,
                                    status: "success",
                                    payload: JSON.parse(item.content),
                                    isPeerRead: 2,
                                };

                                if (item.types == 0) {
                                    obj.type = this.$TUIKitTIM.TYPES.MSG_TEXT;
                                } else if (item.types == 1) {
                                    obj.type = this.$TUIKitTIM.TYPES.MSG_TEXT;
                                    obj.payload = {
                                        text: "已过期的图片消息"
                                    }
                                } else if (item.types == 2) {
                                    obj.type = this.$TUIKitTIM.TYPES.MSG_TEXT;
                                    obj.payload = {
                                        text: "已过期的音频消息"
                                    }
                                } else if (item.types == 3) {
                                    obj.type = this.$TUIKitTIM.TYPES.MSG_TEXT;
                                    obj.payload = {
                                        text: "已过期的视频消息"
                                    }
                                } else if (item.types == 4) {
                                    obj.type = this.$TUIKitTIM.TYPES.MSG_CUSTOM;
                                } else if (item.types == 5) {
                                    obj.type = this.$TUIKitTIM.TYPES.MSG_CUSTOM;
                                } else if (item.types == 11) {
                                    obj.type = this.$TUIKitTIM.TYPES.MSG_CUSTOM;
                                } else if (item.types == 13) {
                                    obj.type = this.$TUIKitTIM.TYPES.MSG_CUSTOM;
                                }

                                n_arr.push(obj);
                            }
                        })
                        this.$store.commit("connectConversationMessageList", n_arr);
                        this.$nextTick(() => {
                            this.loadingInfo.end = res.data.result.length < this.loadingInfo.page_size2 ? true : false;
                            this.loadingInfo.page2++;
                            //滚动

                            this.hideLoadTips(true);
                            if (isinit) {
                                this.scrollMessageListToButtom()
                            }
                        })
                    } else {
                        this.hideLoadTips(true);
                        this.loadingInfo.end = true;
                    }
                })
            }

        },
        endConversation() {
            this.$store.commit("resetNowConversation", {})
        },
        async initConversation(conversationID) {
            this.loadingInfo = {
                page_size2: 15,
                page2: 1,
                page_size: 15, //每页数量
                page: 1, //页码
                loading: false, // 加载中
                loadText: '正在获取消息',
                end: false,
            }
            this.nextReqMessageID = true;
            this.$store.commit("resetNowConversation", {})
            await this.$onLaunched

            console.log('聊天初始化，', conversationID)
            console.log(this.$TUIKit)
            this.$TUIKit.setMessageRead({ conversationID }).then(() => {
                //设置消息已读
            })


            this.$TUIKit.getConversationProfile(conversationID).then(res => {
                const { conversation } = res.data;
                if (conversationID.indexOf('C2C') >= 0 && conversationID.indexOf('admin_') < 0) {
                    // let im_arr = conversationID.split('_')
                    // let id = im_arr[im_arr.length - 1]
                    let id = conversationID.replace('C2C', '')
                    let loadingInstance = Loading.service({
                        fullscreen: true,
                        text: "切换会话中，请稍候",
                        background: "rgba(0, 0, 0, 0.8)",
                    });
                    this.$api.getim.getImUserInfo({ im_uid: id }).then(res => {
                        if (res.data.code == 200) {
                            conversation.info = res.data.result
                            this.$store.commit('chatVuex', { title: 'conversationProfile', data: conversation })
                            this.getHistoryMsg(true);
                        }
                        loadingInstance.close();
                        this.$nextTick(() => {
                            this.$refs.inputVal.focus();
                        })
                    })
                } else {
                    this.$store.commit('chatVuex', { title: 'conversationProfile', data: conversation })
                    this.loadingInfo.flag = true
                    this.getHistoryMsg(true);
                    //聚焦输入框
                    this.$nextTick(() => {
                        this.$refs.inputVal.focus();
                    })
                }

            }).catch(function (imError) {
                window.history.replaceState('', '', route.path)
                $message.error('getConversationProfile error:', imError); // 获取会话资料失败的相关信息
            });
        },
    },
}

</script>
<style scoped lang='less'>
.middle_content {
    width: 100%;
    height: 100%;
    overflow: hidden;
    display: flex;
    flex-flow: column;

    .middle_header {
        width: 100%;
        height: 50px;
        display: flex;
        flex-wrap: nowrap;
        justify-content: flex-start;
        align-items: center;
        padding: 0 15px;

        >img {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            margin-right: 10px;
        }

        >span {
            font-size: 18px;
            margin-right: auto;
        }

        >div {
            margin-left: 15px;
            font-size: 12px;
            color: #409EFF;
            border: 1px solid #409EFF;
            padding: 5px 10px;
            border-radius: 5px;
            cursor: pointer;
        }

    }

    .middle_chat {
        width: 100%;
        flex: 1;
        overflow: auto;
        border-top: 2px solid #f3f3f3;
        border-bottom: 2px solid #f3f3f3;
        padding: 0 10px;

        .middle_chat_loading {
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 10px 0;
            color: #409EFF;
            font-size: 16px;

            >i {
                margin-right: 5px;
            }
        }

        .middle_chat_more {
            width: 100%;
            font-size: 14px;
            padding: 10px 0;
            color: #409EFF;
            text-align: center;
            cursor: pointer;
        }

        .middle_chat_message_item {
            padding: 15px 0 0 0;
        }
    }

    .middle_send {
        width: 100%;
        height: 180px;
        display: flex;
        flex-flow: column;
        overflow: hidden;


        .send_tool {
            display: flex;
            flex-wrap: nowrap;
            justify-content: flex-start;
            align-items: center;
            padding: 5px 10px;

            .send_tool_item {
                >i {
                    font-size: 24px;
                    margin: 0 10px;
                    cursor: pointer;
                    color: #409EFF;
                }
            }
        }

        .send_textarea {
            flex: 1;
            margin: 0 20px 10px 10px;
            position: relative;

            /deep/.el-textarea__inner {
                border: none;
                width: 100%;
                height: 100%;
            }

            .send_textarea_btn {
                width: 100px;
                height: 28px;
                border-radius: 3px;
                font-size: 14px;
                color: #FFFFFF;
                display: flex;
                justify-content: center;
                align-items: center;
                position: absolute;
                bottom: 0;
                right: 10px;
                cursor: pointer;
                background-color: #409EFF;
            }
        }
    }
}

.middle_empty {
    width: 100%;
    height: 100%;
    background-color: #fff;
    padding: 30px 0;
    border-radius: 5px;
    display: flex;
    flex-flow: column;
    justify-content: center;
    align-items: center;
    font-size: 14px;
    font-weight: 400;
    color: #7a7f99;
}

.send_tool_emojis {
    width: 420px;
    height: 160px;
    border-bottom: 1px solid #eeeeee;
    box-sizing: border-box;
    display: flex;
    flex-wrap: wrap;
    overflow-y: scroll;

    .emojis_container {
        display: flex;
        flex-wrap: wrap;
        padding-left: 10px;

        >div {
            height: 35px;
            width: 35px;
            padding: 2px 3px 3px 2px;
            box-sizing: border-box;

            >img {
                width: 100%;
                height: 100%;
                cursor: pointer;
            }

        }
    }
}
</style>