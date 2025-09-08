<template>
    <div>
        <div class="message_product" v-if="info.id">
            <img :src="$fnc.getImgUrl(info.piclink)" alt="">
            <div class="product_info">
                <div class="product_title">{{ info.title }}</div>
                <div class="product_price">
                    <span class="price_1">￥{{ info.price }}</span>
                    <span class="price_2" v-if="info.market_price > 0 && info.market_price != info.price">￥{{
                        info.market_price }}</span>
                    <div class="price_btn" @click="goProductDetail">查看商品</div>
                </div>
            </div>
        </div>
        <div class="message_product_invalid" v-else>
            失效商品..
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            info: {},
        }
    },
    props: {
        message: {
            type: Object,
            default: () => { }
        }
    },
    components: {

    },
    mounted() {

    },
    methods: {
        goProductDetail() {
            let routeData = this.$router.resolve({
                path: "/index/shop/addproduct",
                query: { id: this.info.id },
            });
            window.open(routeData.href, "_blank");
        }
    },
    watch: {
        message: {
            handler(newVal) {
                if (newVal.payload.extension && newVal.payload.extension.length > 0) {
                    this.info = JSON.parse(newVal.payload.extension)
                } else {
                    this.info = {}
                }
            },
            immediate: true
        }
    }
}

</script>
<style scoped lang='less'>
.message_product_invalid{
    padding: 10px;
    border-radius: 5px;
    background: #f0f2f6;
    font-size: 14px;
}
.message_product {

    width: 400px;
    padding: 10px;
    border-radius: 5px;
    background: #f0f2f6;
    display: flex;
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-items: flex-start;
    color: #141933;

    >img {
        width: 100px;
        height: 100px;
        margin-right: 10px;
        border-radius: 5px;
    }

    .product_info {
        flex: 1;
        height: 100px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        .product_title {
            font-size: 15px;
        }

        .product_price {
            margin-top: auto;
            display: flex;
            flex-wrap: nowrap;
            justify-content: flex-start;
            align-items: center;

            >span {
                font-size: 14px;
                font-weight: 500;
            }

            .price_1 {
                font-size: 18px;
                color: #ff4400;
                margin-right: 10px;
            }

            .price_2 {
                font-size: 14px;
                color: #999;
                text-decoration: line-through;
            }

            .price_btn {
                margin-left: auto;
                font-size: 12px;
                color: #ffffff;
                background-color: #409EFF;
                padding: 5px 10px;
                border-radius: 5px;
                cursor: pointer;
            }
        }
    }
}
</style>