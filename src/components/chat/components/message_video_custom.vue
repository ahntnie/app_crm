<template>
    <div class="message_video" :style="{ width: width + 'px' }" :class="[message.flow == 'out' ? 'mymes_text' : '']">
        <video :src="videoUrl" :poster="postUrl" controls></video>
    </div>
</template>

<script>
export default {
    data() {
        return {
            width: 300,
            videoUrl: "",
            postUrl: "",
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

    },
    watch: {
        message: {
            handler(newVal) {
                this.videoUrl = newVal.payload.description
            },
            immediate: true
        }
    }
}

</script>
<style scoped lang='less'>
.message_video {

    >video {
        width: 100%;
        height: 100%;
    }
}
</style>