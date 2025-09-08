<template>
    <div>
        <el-form :model="search_form"
            class="search_prod"
            label-width="120px">
            <el-form-item label="用户名">
                <el-col :span="4">
                    <el-col :span="16"
                        class="search_input_width">
                        <el-input size="small"
                            clearable
                            v-model="search_form.username"></el-input>
                    </el-col>
                </el-col>
                <el-col class="tr col_label"
                    :span="3">用户昵称&nbsp;&nbsp;&nbsp;</el-col>
                <el-col :span="4">
                    <el-col :span="16"
                        class="search_input_width">
                        <el-input size="small"
                            clearable
                            v-model="search_form.nickname"></el-input>
                    </el-col>
                </el-col>
                <el-col class="tr col_label"
                    :span="3">订单号&nbsp;&nbsp;&nbsp;</el-col>
                <el-col :span="4">
                    <el-col :span="16"
                        class="search_input_width">
                        <el-input size="small"
                            clearable
                            v-model="search_form.oid"></el-input>
                    </el-col>
                </el-col>
            </el-form-item>
            <el-form-item label="充值类型">
                <el-col :span="4">
                    <el-col :span="16"
                        class="search_input_width">
                        <el-select v-model="search_form.types"
                            placeholder=""
                            clearable
                            size="small">
                            <el-option v-for="(item,k) in types_option"
                                :key="k"
                                :label="item"
                                :value="item">
                            </el-option>
                        </el-select>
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
                            @click="order_search_btn">查询</el-button>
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
  name: "coinmust_search",
  data() {
    return {
      createTime: [],
      life_option: [
        {
          label: "水费 ",
          value: "1"
        },
        {
          label: "电费 ",
          value: "2"
        },
        {
          label: "燃气费 ",
          value: "3"
        },
        {
          label: "宽带缴费 ",
          value: "4"
        },
        {
          label: "有线电视费 ",
          value: "5"
        },
        {
          label: "物业费 ",
          value: "6"
        }
      ],
      types_option: ["话费", "流量", "油卡"],
      search_form: {
        types: "",
        username: "",
        nickname: "",
        oid: "",
        begin_time: "",
        end_time: ""
      },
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
      this.search_form = {
        status: "",
        username: "",
        nickname: "",
        oid: "",
        begin_time: "",
        end_time: ""
      };
      this.$emit("send_search", this.search_form);
    },
    order_search_btn() {
      this.$emit("send_search", this.search_form);
    }
  },
  watch: {
    createTime(val) {
      if (val != null) {
        this.search_form.begin_time = this.$fnc.phptime(val[0]);
        this.search_form.end_time = this.$fnc.phptime(val[1]);
      } else {
        this.search_form.begin_time = "";
        this.search_form.end_time = "";
      }
    }
  }
};
</script>
<style scoped>
</style>
