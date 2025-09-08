<template>
    <div>
        <el-form :model="live_form"
            class="search_prod"
            label-width="120px">
            <el-form-item label="订单号">
                <el-col :span="4">
                    <el-col :span="16"
                        class="search_input_width">
                        <el-input size="small"
                            clearable
                            placeholder="订单号"
                            v-model="live_form.oid"></el-input>
                    </el-col>
                </el-col>
                <el-col class="tr col_label"
                    :span="3">用户名&nbsp;&nbsp;&nbsp;</el-col>
                <el-col :span="4">
                    <el-col :span="16"
                        class="search_input_width">
                        <el-input size="small"
                            clearable
                            placeholder="用户名"
                            v-model="live_form.username"></el-input>
                    </el-col>
                </el-col>
                <el-col class="tr col_label"
                    :span="3">昵称&nbsp;&nbsp;&nbsp;</el-col>
                <el-col :span="4">
                    <el-col :span="16"
                        class="search_input_width">
                        <el-input size="small"
                            clearable
                            placeholder="昵称"
                            v-model="live_form.nickname"></el-input>
                    </el-col>
                </el-col>
            </el-form-item>

            <el-form-item label="主播用户名">
                <el-col :span="4">
                    <el-col :span="16"
                        class="search_input_width">
                        <el-input size="small"
                            clearable
                            placeholder="主播用户名"
                            v-model="live_form.s_username "></el-input>
                    </el-col>
                </el-col>
                <el-col class="tr col_label"
                    :span="3">主播昵称&nbsp;&nbsp;&nbsp;</el-col>
                <el-col :span="4">
                    <el-col :span="16"
                        class="search_input_width">
                        <el-input size="small"
                            clearable
                            placeholder="主播昵称"
                            v-model="live_form.s_nickname "></el-input>
                    </el-col>
                </el-col>
                <el-col class="tr col_label"
                    :span="3">礼物标题&nbsp;&nbsp;&nbsp;</el-col>
                <el-col :span="4">
                    <el-col :span="16"
                        class="search_input_width">
                        <el-input size="small"
                            clearable
                            placeholder="礼物标题"
                            v-model="live_form.title "></el-input>
                    </el-col>
                </el-col>
            </el-form-item>
            <el-form-item label="下单时间">
                <el-col :span="4">
                    <el-col :span="16"
                        class="search_input_width">
                        <el-date-picker style="width:100%"
                            v-model="createTime"
                            type="daterange"
                            size="small"
                            align="right"
                            unlink-panels
                            value-format="timestamp"
                            range-separator="-"
                            clearable
                            start-placeholder="下单时间起"
                            end-placeholder="下单时间止"
                            :picker-options="pickerOptions2">
                        </el-date-picker>
                    </el-col>
                </el-col>
            </el-form-item>
            <el-form-item>
                <el-row class="tl">
                    <el-col :span="24">
                        <el-button size="mini"
                            type="primary"
                            @click="live_search_btn">查询</el-button>
                        <el-button size="mini"
                            type="primary"
                            @click="del_search_btn">一键清除</el-button>
                    </el-col>
                </el-row>
            </el-form-item>
        </el-form>
    </div>
</template>
<script>
export default {
    name: "countsearch",
    data () {
        return {
            pickerOptions2: {
                disabledDate (time) {
                    return time.getTime() > Date.now();
                },
                shortcuts: [
                    {
                        text: "最近一周",
                        onClick (picker) {
                            const end = new Date();
                            const start = new Date();
                            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
                            picker.$emit("pick", [start, end]);
                        }
                    },
                    {
                        text: "最近一个月",
                        onClick (picker) {
                            const end = new Date();
                            const start = new Date();
                            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
                            picker.$emit("pick", [start, end]);
                        }
                    },
                    {
                        text: "最近三个月",
                        onClick (picker) {
                            const end = new Date();
                            const start = new Date();
                            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
                            picker.$emit("pick", [start, end]);
                        }
                    }
                ]
            },
            createTime: [],
            live_form: {
                oid: "",
                username: "",
                nickname: "",
                s_username: "",
                s_nickname: "",
                title: "",
                created_time_begin: "",
                created_time_end: ""
            }
        };
    },
    components: {},
    methods: {
        del_search_btn () {
            this.live_form = {
                oid: "",
                username: "",
                nickname: "",
                s_username: "",
                s_nickname: "",
                title: "",
                created_time_begin: "",
                created_time_end: ""
            };
            this.createTime = [];
            this.$emit("send_search", this.live_form);
        },
        live_search_btn () {
            this.$emit("send_search", this.live_form);
        }
    },
    watch: {
        createTime (val) {
            if (val != null) {
                this.live_form.created_time_begin = this.$fnc.phptime(val[0]);
                this.live_form.created_time_end = this.$fnc.phptime(val[1]);
            } else {
                this.live_form.created_time_begin = "";
                this.live_form.created_time_end = "";
            }
        }
    }
};
</script>
<style scoped>
</style>
