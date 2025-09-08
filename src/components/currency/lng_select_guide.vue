<template>

    <el-dialog :close-on-click-modal="false" title="经纬度设置教程" append-to-body class="tl size_13" width="800px" top="5vh"
        :visible.sync="guideVisible">

        <div style="height: 70vh;overflow: auto;">
            <img src="https://inexkh.oss-cn-shenzhen.aliyuncs.com/uni/admin/location_select.png" alt=""
                style="width: 100%;max-height: none;">
        </div>
    </el-dialog>


</template>

<script>
export default {
    props: {},
    data() {
        return {
            guideVisible: false,
        };
    },
    created() { },
    methods: {

        open() {
            this.guideVisible = true;

        },
    },
};
</script>

<style lang="less" scoped></style>