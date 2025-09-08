<template>
    <div>
        <audio :src="audioUrl" controls style="width: 300px;height: 40px;"></audio>
    </div>
</template>

<script>
export default {
    data() {
        return {
            color: "dark",
            audioUrl: "",
            duration: 0,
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
        openRecording() {

        },
    },
    watch: {
        message: {
            handler(newVal) {
                this.audioUrl = newVal.payload.url
                this.duration = newVal.payload.duration
            },
            immediate: true
        }
    }
}

</script>
<style scoped lang='less'>

</style>