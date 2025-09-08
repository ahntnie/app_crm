<template>
    <div class="message_text" :class="[message.flow == 'out' ? 'mymes_text' : '']">
        <div v-for="(item, index) in renderDom" :key="index">
            <span v-if="item.name === 'text'">{{ item.text }}</span>
            <img v-else-if="item.name === 'emojiImg'" :src="$fnc.getImgUrl(item.src)" alt="">
            <img v-else-if="item.name === 'img'" :src="$fnc.getImgUrl(item.src)" alt="">
        </div>
    </div>
</template>

<script>
import imSdk from "@/components/chat/im.js"
export default {
    data() {
        return {

        }
    },
    components: {

    },
    props: {
        message: {
            type: Object,
            default: () => { }
        }
    },
    computed: {
        renderDom() {
            let arr = imSdk.decodeText(this.message.payload) || []
            return arr
        }
    },
    mounted() {

    },
    methods: {

    },
}

</script>
<style scoped lang='less'>
.mymes_text {
    background: #E8F3FE !important;
    color: #141933 !important;
}

.message_text {
    background: #f0f2f6;
    padding: 10px 12px;
    box-sizing: border-box;
    position: relative;
    border-radius: 5px;
    max-width: 500px;
    min-height: 40px;
    font-size: 14px;
    color: #141933;
    text-align: justify;
    word-break: break-all;
    letter-spacing: 0;

    >div {
        display: inline;

        >span {
            line-height: 1.2;
        }

        >img {
            width: 20px;
            height: 20px;
            vertical-align: middle;
        }
    }
}
</style>