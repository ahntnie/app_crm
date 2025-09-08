<template>
    <div class="message_piclink" :style="{ height: height + 'px' }"
        :class="[message.flow == 'out' ? 'mymes_text' : '']">
        <el-image :src="$fnc.getImgUrl(piclink)" :zoom-rate="1.2" style="width:auto;height:100%; border-radius: 5px;"
            :preview-src-list="[$fnc.getImgUrl(piclink)]" :initial-index="0" fit="cover" />

    </div>
</template>

<script>
import imSdk from "@/components/chat/im.js"
export default {
    data() {
        return {
            height: 150,
            piclink: "",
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
                this.piclink = newVal.payload.description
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