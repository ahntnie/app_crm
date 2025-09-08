<template>
    <div>
        <el-form :model="platoon_form"
            class="search_prod"
            label-width="120px">
            <el-form-item label="用户名">
                <el-col :span="4">
                    <el-col :span="16"
                        class="search_input_width">
                        <el-input size="small"
                            clearable
                            placeholder="请输入用户名"
                            v-model="platoon_form.username"></el-input>
                    </el-col>
                </el-col>
                <el-col class="tr col_label"
                    :span="3">昵称&nbsp;&nbsp;&nbsp;</el-col>
                <el-col :span="4">
                    <el-col :span="16"
                        class="search_input_width">
                        <el-input size="small"
                            clearable
                            placeholder="请输入昵称"
                            v-model="platoon_form.nickname"></el-input>
                    </el-col>
                </el-col>

                <el-col class="tr col_label"
                    :span="3">时间&nbsp;&nbsp;&nbsp;</el-col>
                <el-col :span="5">
                    <el-col :span="24">
                        <el-date-picker style="width:100%"
                            v-model="createTime"
                            type="datetimerange"
                            size="small"
                            align="right"
                            unlink-panels
                            value-format="timestamp"
                            range-separator="-"
                            clearable
                            start-placeholder="浏览时间起"
                            end-placeholder="浏览时间止"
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
                            @click="platoon_search_btn">查询</el-button>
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
  name: "index_search",
  data() {
    return {
      platoon_form: {
        username: "",
        nickname: "",
        begin_time: "",
        end_time: ""
      },
      createTime: [],
      pickerOptions2: {
        disabledDate(time) {
          return time.getTime() > Date.now();
        },
        shortcuts: [
          {
            text: "最近一周",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit("pick", [start, end]);
            }
          },
          {
            text: "最近一个月",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit("pick", [start, end]);
            }
          },
          {
            text: "最近三个月",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
              picker.$emit("pick", [start, end]);
            }
          }
        ]
      }
    };
  },
  components: {},
  methods: {
    del_search_btn() {
      this.platoon_form = {
        username: "",
        nickname: "",
        begin_time: "",
        end_time: ""
      };
      this.createTime = [];
      this.$emit("send_search", this.platoon_form);
    },
    platoon_search_btn() {
      this.$emit("send_search", this.platoon_form);
    }
  },
  watch: {
    createTime(val) {
      if (val != null) {
        this.platoon_form.begin_time = this.$fnc.phptime(val[0]);
        this.platoon_form.end_time = this.$fnc.phptime(val[1]);
      } else {
        this.platoon_form.begin_time = "";
        this.platoon_form.end_time = "";
      }
    }
  }
};
</script>
<style scoped>
</style>
