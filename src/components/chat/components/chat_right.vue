<template>
    <div class="right_content">
        <div class="right_tab">
            <el-tabs v-model="activeName" stretch @tab-click="activeChange">
                <el-tab-pane label="客户信息" name="1"></el-tab-pane>
                <el-tab-pane label="常用语" name="2"></el-tab-pane>
                <el-tab-pane label="自营订单" name="3"></el-tab-pane>
                <el-tab-pane label="商户订单" name="4"></el-tab-pane>
            </el-tabs>

        </div>

        <div class="right_box" v-show="activeName == '1'">
            <div class="tab_part">
                <div class="tab_line">
                    <span></span>
                    <span>基本信息</span>
                    <!-- <div @click="goUserDetail(customerInfo.id)">
                        <span><i class="el-icon-user"></i>详情</span>
                    </div> -->
                </div>
                <div class="tab_info">
                    <div class="tab_info_item">
                        <span>昵称：</span>
                        <span>{{ customerInfo.nickname || customerInfo.username || '---' }}</span>
                    </div>
                    <div class="tab_info_item" v-if="customerInfo.tel">
                        <span>手机号：</span>
                        <span>{{ customerInfo.tel }}</span>
                    </div>
                    <div class="tab_info_item">
                        <span>所在地：</span>
                        <span>{{ `${customerInfo.province || ''}${customerInfo.city || ''}` || '---' }}</span>
                    </div>
                </div>
                <div class="tab_line">
                    <span></span>
                    <span>行为轨迹</span>

                </div>
                <div class="tab_foot">
                    <div class="tab_foot_item" v-for="(item, i) in footList" :key="i">
                        <div class="foot_item_title">
                            {{ item.title }}
                        </div>
                        <div class="foot_item_btn" @click="copyFootUrl(item)">
                            <span> <i class="el-icon-copy-document"></i>复制链接</span>
                        </div>
                        <div class="foot_item_info">
                            <span>浏览时间：{{ item.created_time }}</span>
                            <span>浏览类型：{{ item.types }}</span>
                        </div>

                    </div>

                </div>

                <el-empty description="暂无数据" :image-size="100" v-if="footList && footList.length == 0" />
            </div>
        </div>
        <div class="right_box" v-show="activeName == '2'">
            <el-tabs v-model="materialIndex" stretch>
                <el-tab-pane label="常用语" name="1">
                    <div class="material_list">
                        <div class="material_item" v-for="(item, i) in materialList.filter(item => item.types == '1')"
                            @click="sendMaterial(item, 1)" :key="i">
                            {{ item.content }}
                            <span>发送</span>
                        </div>
                    </div>

                </el-tab-pane>
                <el-tab-pane label="常用链接" name="2">
                    <div class="material_list">
                        <div class="material_item" v-for="(item, i) in materialList.filter(item => item.types == '2')"
                            @click="sendMaterial(item, 2)" :key="i">
                            {{ item.title }}
                            {{ item.content }}
                            <span>发送</span>
                        </div>
                    </div>
                </el-tab-pane>
                <el-tab-pane label="常用图片" name="3">
                    <div class="material_piclink">
                        <img :src="$fnc.getImgUrl(item.content)" @click="sendMaterial(item, 3)"
                            v-for="(item, i) in materialList.filter(item => item.types == '3')" alt="">
                    </div>

                </el-tab-pane>
            </el-tabs>

        </div>
        <div class="right_box" v-show="activeName == '3' || activeName == '4'">

            <div class="order_list">
                <div class="order_item" v-for="(item, index) in orderList" :key="index">
                    <div class="order_item_oid">订单号：{{ item.oid }}</div>
                    <div class="order_item_oid" v-if="item.sid > 0">商家：{{ item.sid_cn }}</div>
                    <div v-for="(it, id) in item.product" :key="id" class="order_item_pro">
                        <div class="pro_piclink">
                            <img :src="$fnc.getImgUrl(it.piclink)" alt="" />
                        </div>
                        <div class="pro_content">
                            <div class="pro_title">
                                {{ it.title  }}
                            </div>
                            <div class="pro_price">
                                <div class="pro_price_box">
                                    <small>¥</small>{{ $fnc.toFixedZ(it.price, 2) }}
                                </div>
                                <div @click="sendOrder(item)" class="pro_btn">
                                    <i class="el-icon-copy-document"></i> 发送订单
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import imSdk from "@/components/chat/im.js"
import { mapState } from 'vuex'
export default {
    data() {
        return {
            orderList: [],
            materialIndex: "1",
            footList: [],
            activeName: "2",
        }
    },
    computed: {
        ...mapState({
            mobileWebSite: state => state.mobileWebSite || "",
            customerInfo: state => state.chat.conversationProfile.info || {},
            materialList: state => state.chat.materialList || []
        }),
    },
    watch: {
        customerInfo: {
            handler(newVal) {
                console.log('用户变化', newVal)
                this.activeName = "1"
                this.getFootList()
            },
            immediate: true
        }
    },
    components: {
    },
    mounted() {

    },
    methods: {
        sendOrder(item){
            this.$emit('sendOrder', item)
        },
        sendMaterial(info, type) {
            this.$emit('sendMaterial', {
                info, type
            })
        },
        activeChange(value) {
            if (this.activeName == 3 || this.activeName == 4) {
                this.orderList = []
                let params = {
                    page: 1,
                    page_size: 999,
                    username: this.customerInfo.username

                }
                if (this.activeName == 4) {
                    params.is_supplier = 1
                }
                console.log(params)
                this.$api.getUser.getOrderList(params).then(res => {
                    if (res.data.code == 200) {
                        this.orderList = res.data.result.data
                    }
                })
            }
        },
        copyFootUrl(item) {
            let url = this.mobileWebSite;
            if (item.types == "资讯") {
                url += `/pages/news/newsdetail/newsdetail?id=${item.pid}`;
            } else if (item.types == "主题页面") {
                url = url;
            } else if (item.types == "商品") {
                url += `/pages/shop/shopdetail/shopdetail?id=${item.pid}`;
            } else if (item.types == "商家店铺") {
                url += `/pages/shop/supplier/supplier?id=${item.pid}`;
            }
            if (url) {
                this.$fnc.copyVal(url)
            }
        },
        getFootList() {
            console.log(this.customerInfo.username)
            this.$api.getPage.get_footprintlist({ page: 1, username: this.customerInfo.username }).then(res => {
                if (res.data.code == 200) {
                    res.data.result.data.forEach(item => {
                        item.created_time = imSdk.wxTime(item.created_time * 1000)
                    })
                    this.footList = res.data.result.data
                }
            })
        },
        goUserDetail(id) {

        }
    },
}

</script>
<style scoped lang='less'>
.right_content {
    width: 100%;
    height: 100%;
    overflow: hidden;
    display: flex;
    flex-flow: column;
    color: #141933;
    line-height: 1.5;

    .right_tab {
        width: 100%;
        height: 50px;
    }

    .right_box {
        flex: 1;
        overflow: auto;
    }

    /deep/.el-tabs__item {
        height: 52px;
        line-height: 52px;
        padding-left: 0;
        padding-right: 0;
    }

    /deep/.el-tabs__nav-wrap::after {
        background-color: #f4f4f4;
    }

    .tab_part {
        padding: 10px;
        font-size: 16px;

        .tab_line {
            display: flex;
            flex-wrap: nowrap;
            justify-content: flex-start;
            align-items: center;
            margin-top: 10px;

            >span:nth-of-type(1) {
                color: #508ded;
                width: 5px;
                height: 15px;
                display: block;
                background-color: #508ded;
                margin-right: 5px;
            }

            >span:nth-of-type(2) {
                font-weight: 500;
                font-weight: bold;
            }

            >div {
                margin-left: auto;
                cursor: pointer;

                >span {
                    font-size: 15px;
                    color: #508ded;
                }
            }
        }

        .tab_info {
            margin-top: 10px;
            color: #656565;

            .tab_info_item {
                font-size: 14px;

                >span:nth-of-type(1) {}
            }
        }

        .tab_foot {
            font-size: 14px;

            .tab_foot_item {
                padding: 10px 0 10px 0;
                border-bottom: 1px solid #f3f3f3;

                .foot_item_title {
                    color: #656565;
                }

                .foot_item_info {
                    display: flex;
                    flex-wrap: nowrap;
                    justify-content: space-between;
                    align-items: center;
                    color: #656565;
                }

                .foot_item_btn {
                    display: flex;
                    justify-content: flex-end;
                    align-items: center;
                    margin-bottom: 5px;

                    >span {
                        font-size: 12px;
                        color: #ffffff;
                        background-color: #409EFF;
                        padding: 2px 10px;
                        border-radius: 5px;
                        cursor: pointer;
                    }
                }
            }
        }

    }

    .material_list {
        padding: 0 10px;

        .material_item {
            font-size: 14px;
            padding: 10px 0;
            border-bottom: 1px solid #f3f3f3;
            cursor: pointer;

            >span {
                color: #409EFF;
            }
        }
    }

    .material_piclink {
        padding: 0 10px;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;

        >img {
            width: 115px;
            height: 115px;
            object-fit: cover;
            border-radius: 5px;
            cursor: pointer;
            margin-bottom: 10px;
        }

        &::after {
            width: 115px;
            content: '';
        }
    }

    .order_list {
        padding: 10px;

        .order_item {
            background-color: #fff;
            border-radius: 5px;
            padding: 0 10px 5px 10px;
            margin-bottom: 10px;
            box-shadow: 0 0 10px #ccc;

            .order_item_oid {
                width: 100%;
                border-bottom: 1px solid rgb(242, 242, 242);
                padding-bottom: 5px;
                padding-top: 5px;
                color: rgb(155, 155, 155);
                font-size: 14px;
            }

            .order_item_pro {
                padding-top: 5px;
                display: flex;
                width: 100%;
                margin: 5px 0;

                .pro_piclink {
                    max-width: 60px;
                    min-width: 60px;
                    height: 60px;
                    border-radius: 5px;
                    overflow: hidden;

                    >img {
                        width: 100%;
                        height: 100%;
                    }
                }

                .pro_content {
                    padding-left: 10px;
                    flex-grow: 1;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;

                    .pro_title {
                        color: rgb(94, 94, 94);
                        font-size: 14px;
                    }

                    .pro_price {
                        display: flex;
                        width: 100%;
                        align-items: center;
                        margin-top: 5px;
                        justify-content: space-between;

                        .pro_price_box {
                            color: rgb(255, 90, 0);
                        }

                        .pro_btn {
                            font-size: 12px;
                            color: #ffffff;
                            background-color: #409EFF;
                            padding: 2px 10px;
                            border-radius: 5px;
                            cursor: pointer;
                        }
                    }
                }
            }
        }
    }
}
</style>