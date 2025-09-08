<template>
    <div class="message_video" :style="{ height: height + 'px',width:width + 'px' }" :class="[message.flow == 'out' ? 'mymes_text' : '']">
        <video :src="videoUrl" :poster="postUrl" controls></video>
    </div>
</template>

<script>
export default {
    data() {
        return {
            width: 300,
            height: "",
            videoUrl:"",
            postUrl:"",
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
                let scale = newVal.payload.snapshotWidth / newVal.payload.snapshotHeight
                this.height = this.width / scale - 10;
                this.videoUrl = newVal.payload.remoteVideoUrl
                this.postUrl = newVal.payload.snapshotUrl;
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