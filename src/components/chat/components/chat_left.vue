<template>
    <div class="left_list">
        <div class="user_search">
            <el-input placeholder="请输入联系人" v-model="searchTitle" @keyup.enter.native="refreshAttentionList">
                <i slot="prefix" class="el-input__icon el-icon-search" style="font-size: 20px;"></i>
            </el-input>
        </div>
        <el-tabs v-model="activeName" @tab-click="activeChange" stretch>
            <el-tab-pane label="沟通中" name="1"></el-tab-pane>
            <el-tab-pane :label="`未读（${unreadList.length}）`" name="2"></el-tab-pane>
            <el-tab-pane label="联系人" name="3"></el-tab-pane>
        </el-tabs>

        <div class="user_list" v-if="activeName == 1 || activeName == 2">

            <div class="user_list_box">
                <div class="user_item" v-for="(item, i) in tabConversationList"
                    :class="[conversationProfile.conversationID && item.conversationID == conversationProfile.conversationID ? 'chat_user_item_active' : '']">
                    <div class="user_item_avatar">
                        <img :src="$fnc.getImgUrl(item.avatar || require('@/assets/img/im/laoshi.png'))" alt="" />
                        <span v-if="item.unread">{{ item.unread }}</span>
                    </div>
                    <div class="user_item_right" @click="selectChat(item.conversationID)">
                        <div class="user_item_title">
                            <p>{{ item.nickname || item.conversationID.replace('C2C', '') }}</p>
                            <span v-if="item.lastTime">{{ item.lastTime }}</span>
                        </div>
                        <div class="user_item_message">{{ item.messageForShow || "&nbsp" }}</div>
                    </div>
                </div>
            </div>
            <el-empty description="暂无数据" :image-size="100"
                v-if="tabConversationList && tabConversationList.length == 0" />

        </div>
        <div class="user_list" v-else-if="activeName == 3" @scroll="onScroll($event)">
            <div class="user_list_box">
                <div class="user_item" v-for="(item, i) in attentionList"
                    :class="[conversationProfile.conversationID && item.im == conversationProfile.conversationID.replace('C2C','') ? 'chat_user_item_active' : '']">
                    <div class="user_item_avatar">
                        <img :src="$fnc.getImgUrl(item.avatar || require('@/assets/img/im/laoshi.png'))" alt="" />
                    </div>
                    <div class="user_item_right" @click="selectChat('C2C' + item.im)">
                        <div class="user_item_title">
                            <p>{{ item.nickname || item.username }}</p>
                        </div>
                        <div class="user_item_message">{{ item.im || "&nbsp" }}</div>
                    </div>
                </div>
            </div>
            <div class="user_list_loading" v-if="attentionList && attentionList.length > 0 && loadingInfo.end"> 暂无更多数据了
            </div>
            <div class="user_list_loading" v-else-if="loadingInfo.loading"> <i class="el-icon-loading"></i> 正在获取数据中
            </div>
            <el-empty description="暂无数据" :image-size="100" v-else-if="attentionList && attentionList.length == 0" />
        </div>
    </div>
</template>

<script>
import { mapState } from "vuex";
export default {
    data() {
        return {
            activeName: "1",
            searchTitle: "",
            attentionList: [],
            loadingInfo: {
                page_size: 10, //每页数量
                page: 1, //页码
                loading: false, // 加载中
                loadText: '正在获取数据中',
                end: false,
            }
        }
    },
    components: {

    },
    computed: {
        ...mapState({
            conversationList: state => state.chat.conversationList,
            conversationProfile: state => state.chat.conversationProfile || {}
        }),
        unreadList() {
            return this.conversationList.filter(item => item.unread > 0)
        },
        tabConversationList() {
            return this.activeName == 2 ? this.unreadList : this.conversationList
        }
    },
    created() {
        // this.refreshAttentionList()
    },
    mounted() {

    },
    methods: {
        onScroll(event) {
            console.log(event)
            let scrollTop = event.target.scrollTop;
            let scrollHeight = event.target.scrollHeight - event.target.clientHeight;
            if (scrollTop == scrollHeight && !this.loadingInfo.loading) {
                this.loadingInfo.page++;
                this.getAttentionList()
            }

        },
        getAttentionList() {
            if (this.loadingInfo.loading) return;
            if (this.loadingInfo.end) return;
            this.loadingInfo.loading = true;
            let params = {
                page: this.loadingInfo.page,
                page_size: this.loadingInfo.page_size,
                title: this.searchTitle
            }
            this.$api.getim.attention_list(params).then(res => {
                if (res.data.code == 200) {
                    this.attentionList = this.attentionList.concat(res.data.result.data)
                    this.loadingInfo.loading = false;
                    if (res.data.result.data.length < this.loadingInfo.page_size) {
                        this.loadingInfo.end = true;
                    } else {
                        this.loadingInfo.end = false;
                    }
                }
            })
        },
        refreshAttentionList() {
            this.activeName = "3"
            this.loadingInfo.page = 1;
            this.loadingInfo.loading = false;
            this.loadingInfo.end = false;
            this.attentionList = [];
            this.getAttentionList();
        },
        activeChange() {
            if (this.activeName == 3) {
                this.refreshAttentionList()
            }
        },
        selectChat(im) {
            if (!im) {
                //
            } else if (this.conversationProfile && this.conversationProfile.conversationID == im) {
                //
            } else {
                this.$emit('selectChat', im)
            }
        },
    },
}

</script>
<style scoped lang='less'>
.left_list {
    width: 100%;
    height: 100%;
    overflow: hidden;
    display: flex;
    flex-flow: column;
    // padding: 15px 10px;


    /deep/.el-input__inner {
        background-color: #F4F6F8;
        border-radius: 5px;
    }

    /deep/.el-tabs__header {
        margin-bottom: 0 !important;
    }

    /deep/.el-input__icon {}

    /deep/.el-tabs__item {
        height: 50px;
        line-height: 50px;
        padding-left: 0;
        padding-right: 0;
    }

    /deep/.el-tabs__nav-wrap::after {
        // display: none;
        background-color: #f4f4f4;
    }

    .user_search {
        padding: 10px 15px 0 15px;
    }

    .user_item:last-child {
        border-bottom: none !important;
    }

    .user_item:last-of-type {
        border-bottom: none !important;
    }

    .user_list {
        width: 100%;
        flex: 1;
        overflow: auto;

        .chat_user_item_active {
            background: #EDEEF3 !important;
        }

        .user_item {
            display: flex;
            flex-wrap: nowrap;
            justify-content: flex-start;
            align-items: flex-start;
            cursor: pointer;
            border-bottom: 1px solid #f3f3f3;
            padding: 15px 15px 10px 15px;

            .user_item_avatar {

                position: relative;
                margin-right: 10px;

                >img {
                    width: 44px;
                    height: 44px;
                    border-radius: 50%;
                }

                >span {
                    width: 18px;
                    height: 18px;
                    background: #FE574A;
                    font-size: 12px;
                    color: #fff;
                    position: absolute;
                    top: -5px;
                    right: -5px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    border-radius: 50%;
                }
            }

            .user_item_right {
                flex: 1;
                overflow: hidden;

                .user_item_title {
                    width: 100%;
                    display: flex;
                    flex-wrap: nowrap;
                    justify-content: space-between;
                    align-items: center;

                    >p {
                        flex: 1;
                        font-size: 16px;
                        font-weight: 600;
                        color: #141933;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                        margin-right: 10px;
                    }

                    >span {
                        font-size: 12px;
                        font-weight: 500;
                        color: #7A7F99;
                    }
                }

                .user_item_message {
                    width: 100%;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    font-size: 12px;
                    font-weight: 500;
                    color: #7A7F99;
                    margin-top: 5px;
                }
            }
        }

        .user_list_loading {
            width: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 14px;
            margin-top: 20px;
            color: #7a7f99;
        }

    }
}
</style>