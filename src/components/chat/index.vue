<template>
    <div>
        <el-dialog title="" :close-on-click-modal="false" :visible.sync="chatVisible" width="80%" top="7.5vh"
            class="chat_dialog">
            <div class="chat_body">
                <div class="chat_header">
                    <div class="chat_header_name">
                        <img :src="$fnc.getImgUrl($store.state.adminLogo || require('@/assets/img/im/laoshi.png'))"
                            alt="" />
                        <span>{{ $store.state.adminTitle }}</span>
                    </div>
                    <div class="chat_header_welcome">
                        <el-input v-model="welcome" placeholder="请输入" size="small" style="width: 500px"
                            @change="changeWelcome">
                            <div slot="prepend">欢迎语</div>
                        </el-input>
                    </div>
                    <!-- <div class="chat_header_btn" @click="refreshChat">
                        <i class="el-icon-refresh"></i>
                        <span>刷新</span>
                    </div> -->
                    <div class="chat_header_btn" @click="closeChat">
                        <i class="el-icon-close"></i>
                        <span>关闭</span>
                    </div>
                </div>
                <div class="chat_content">
                    <div class="chat_left">
                        <chatLeft @selectChat="selectChat"></chatLeft>
                    </div>
                    <div class="char_middle">
                        <chatMiddle ref="chatMiddle"></chatMiddle>
                    </div>
                    <div class="chat_right" v-show="conversationProfile && conversationProfile.conversationID">
                        <chatRight @sendMaterial="sendMaterial" @sendOrder="sendOrder"></chatRight>
                    </div>
                </div>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { mapState } from "vuex"
import chatLeft from "@/components/chat/components/chat_left.vue"
import chatMiddle from "@/components/chat/components/chat_middle.vue"
import chatRight from "@/components/chat/components/chat_right.vue"
export default {
    data() {
        return {
            isInit: false,
            welcome: "",
        }
    },
    computed: {
        ...mapState({
            chatVisible: state => state.chat.chatVisible,
            conversationProfile: state => state.chat.conversationProfile,
        })
    },
    components: {
        chatLeft,
        chatMiddle,
        chatRight
    },
    mounted() {

    },
    watch: {
        chatVisible(newVal) {
            if (newVal && this.isInit === false) {
                this.getWelcome()
            }
        }
    },
    created() {
    },
    methods: {
        handleClose(done) {
            this.closeChat()
        },
        refreshChat() {

        },
        sendOrder(item) {
            this.$refs.chatMiddle.sendOrder(item)
        },
        sendMaterial(content) {
            this.$refs.chatMiddle.sendMaterial(content)
        },
        closeChat() {
            this.$store.commit("chatVuex", { title: "chatVisible", data: false })
        },
        selectChat(im) {
            this.$refs.chatMiddle.initConversation(im)
        },
        open(im) {
            this.$store.commit("chatVuex", { title: "chatVisible", data: true })
            if (im) {
                this.$nextTick(() => {
                    this.$refs.chatMiddle.initConversation(im)

                })
            }


        },
        getWelcome() {
            this.$api.getim.get_welcome({}).then((res) => {
                if (res.data.code == 200) {
                    this.welcome = res.data.result;
                }
            });
            this.$store.dispatch("getMaterialList")
            this.isInit = true
        },
        changeWelcome() {
            this.$api.getim.edit_welcome({ welcome: this.welcome }).then((res) => {
                if (res.data.code == 200) {
                    this.$message.success("设置成功");
                } else {
                    this.$message.error(res.data.result || "设置失败");
                }
            });
        },
    },
}

</script>
<style scoped lang='less'>
/deep/.chat_dialog {
    .el-dialog {
        height: 85vh;
        border: none;
        border-radius: 10px;
    }

    .el-dialog__body {
        height: 100%;
        padding: 0;
    }

    .chat_body {
        height: 100%;
        display: flex;
        flex-flow: column;
        font-size: 18px;
        text-align: left;

        .chat_header {
            width: 100%;
            height: 60px;
            background: url('../../assets/img/im/headerImg.jpg') no-repeat center center;
            background-size: 100% 100%;
            padding: 0 20px;
            display: flex;
            flex-wrap: nowrap;
            justify-content: flex-start;
            align-items: center;

            .chat_header_name {
                display: flex;
                flex-wrap: nowrap;
                justify-content: flex-start;
                align-items: center;
                margin-right: auto;

                >img {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    margin-right: 10px;
                }

                >span {
                    color: #ffffff;
                }
            }

            .chat_header_btn {
                color: #ffffff;
                font-size: 14px;
                margin-left: 20px;
                display: flex;
                flex-wrap: nowrap;
                justify-content: flex-start;
                align-items: center;
                cursor: pointer;

                i {
                    font-size: 22px;
                    margin-right: 5px;
                }
            }

        }

        .chat_content {
            flex: 1;
            overflow: hidden;
            display: flex;
            flex-wrap: nowrap;
            justify-content: flex-start;
            align-items: center;
            background-color: #ffffff;

            // background-color: red;
            .chat_left {
                width: 20%;
                height: 100%;
            }

            .char_middle {
                flex: 1;
                height: 100%;
                border-left: 2px solid #f3f3f3;
                border-right: 2px solid #f3f3f3;


            }

            .chat_right {
                width: 25%;
                height: 100%;
            }
        }

    }

    .el-dialog__header {
        display: none;
    }
}
</style>