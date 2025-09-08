<template>
  <el-row>
    <el-col :span="24">
      <el-form :model="newsSearchObj" class="search_prod tl" label-width="120px">
        <el-form-item label="买入单号">
          <el-col :span="5">
            <el-col :span="24" class="search_input_width">
              <el-input size="small" clearable v-model="newsSearchObj.buy_oid" placeholder="买入单号"></el-input>
            </el-col>
          </el-col>
          <el-col class="tr col_label" :span="3">买入用户名&nbsp;&nbsp;&nbsp;</el-col>
          <el-col :span="5">
            <el-col :span="24" class="search_input_width">
              <el-input
                size="small"
                clearable
                v-model="newsSearchObj.buy_username"
                placeholder="买入用户名"
              ></el-input>
            </el-col>
          </el-col>
          <el-col class="tr col_label" :span="3">买入昵称&nbsp;&nbsp;&nbsp;</el-col>
          <el-col :span="5">
            <el-col :span="24" class="search_input_width">
              <el-input
                size="small"
                clearable
                v-model="newsSearchObj.buy_nickname"
                placeholder="买入昵称"
              ></el-input>
            </el-col>
          </el-col>
        </el-form-item>

        <el-form-item label="卖出订单号">
          <el-col :span="5">
            <el-col :span="24" class="search_input_width">
              <el-input size="small" clearable v-model="newsSearchObj.sell_oid" placeholder="卖出订单号"></el-input>
            </el-col>
          </el-col>
          <el-col class="tr col_label" :span="3">卖出用户名&nbsp;&nbsp;&nbsp;</el-col>
          <el-col :span="5">
            <el-col :span="24" class="search_input_width">
              <el-input
                size="small"
                clearable
                v-model="newsSearchObj.sell_username"
                placeholder="卖出用户名"
              ></el-input>
            </el-col>
          </el-col>
          <el-col class="tr col_label" :span="3">卖出昵称&nbsp;&nbsp;&nbsp;</el-col>
          <el-col :span="5">
            <el-col :span="24" class="search_input_width">
              <el-input
                size="small"
                clearable
                v-model="newsSearchObj.sell_nickname"
                placeholder="卖出昵称"
              ></el-input>
            </el-col>
          </el-col>
        </el-form-item>

        <el-form-item>
          <el-button
            :loading="$store.state.isLoading"
            size="small"
            class="top_weiy"
            type="primary"
            @click="onSubmit"
          >查询</el-button>
          <el-button
            :loading="$store.state.isLoading"
            size="small"
            class="top_weiy"
            type="primary"
            @click="delSubmit"
          >一键清除</el-button>
        </el-form-item>
      </el-form>
    </el-col>
  </el-row>
</template>
<script>
export default {
  name: "c2cBuySearch",
  data() {
    return {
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
      },
      options: [
        {
          value: "0",
          label: "未完成"
        },
        {
          value: "1",
          label: "已完成"
        }
      ],
      options2: [
        {
          value: "1",
          label: "买入"
        },
        {
          value: "2",
          label: "卖出"
        }
      ],
      newsSearchObj: {
        buy_oid: "",
        buy_username: "",
        buy_nickname: "",
        sell_oid: "",
        sell_username: "",
        sell_nickname: ""
      },
      createTime: [],
      optionProps: {
        value: "id",
        label: "title",
        children: "z"
      },
      data: [],
      op: [],
      coin: []
    };
  },
  methods: {
    delSubmit() {
      this.newsSearchObj = {
        oid: "",
        username: "",
        nickname: "",
        status: "",
        coin: "",
        created_time_begin: "",
        created_time_end: ""
      };
      this.$emit("sendSearch", this.newsSearchObj);
    },
    onSubmit() {
      this.$emit("sendSearch", this.newsSearchObj);
    }
  },
  created() {},
  watch: {
    createTime(val) {
      if (val != null) {
        this.newsSearchObj.created_time_begin = this.$fnc.phptime(val[0]);
        this.newsSearchObj.created_time_end = this.$fnc.phptime(val[1]);
      } else {
        this.newsSearchObj.created_time_begin = "";
        this.newsSearchObj.created_time_end = "";
      }
    }
  }
};
</script>
