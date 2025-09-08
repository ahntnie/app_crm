<template>
    <div class="message_piclink" :style="{ height: height + 'px' }"
        :class="[message.flow == 'out' ? 'mymes_text' : '']">
        <el-image v-if="renderDom && renderDom.length > 0" :src="renderDom[0].src" :zoom-rate="1.2"
            style="width:100%;height:100%; border-radius: 5px;" :preview-src-list="[renderDom[0].src]"
            :initial-index="0" fit="cover" />

    </div>
</template>

<script>
import imSdk from "@/components/chat/im.js"
export default {
    data() {
        return {
            height: 150,
            percent: 0,
            renderDom: [],
        }
    },
    props: {
        message: {
            type: Object,
            default: () => { }
        }
    },
    watch: {
        message: {
            handler(newVal) {
                this.renderDom = imSdk.parseImage(newVal) || [];
                this.percent = newVal.percent;
                if (this.renderDom && this.renderDom[0].scale) {
                    this.height = 150 / this.renderDom[0].scale
                } else {
                }
            },
            immediate: true
        }
    },
    components: {

    },
    mounted() {

    },
    methods: {

    },
}

</script>
<style scoped lang='less'></style>