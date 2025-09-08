<template>
    <el-row>
        <el-col :span="24">
            <el-form :inline="true"
                :model="newsSearchObj"
                class="search_prod tl">

                <el-form-item label="">
                    <el-input size="small"
                        clearable
                        v-model="newsSearchObj.oid"
                        placeholder="订单号"></el-input>
                </el-form-item>

                <el-form-item label="">
                    <el-input size="small"
                        clearable
                        v-model="newsSearchObj.username"
                        placeholder="用户名"></el-input>
                </el-form-item>

                <el-form-item label="">
                    <el-input size="small"
                        clearable
                        v-model="newsSearchObj.nickname"
                        placeholder="用户昵称"></el-input>
                </el-form-item>

                <el-form-item label="">
                    <el-col :span="4">
                        <el-col :span="22"
                            class="search_time_y_width">
                            <el-date-picker style="width:100%"
                                v-model="createTime"
                                type="datetimerange"
                                size="small"
                                align="right"
                                unlink-panels
                                clearable
                                value-format="timestamp"
                                range-separator="-"
                                start-placeholder="开始日期"
                                end-placeholder="结束日期"
                                :picker-options="pickerOptions2">
                            </el-date-picker>
                        </el-col>
                    </el-col>
                </el-form-item>

                

                <el-form-item label="">
                    <el-select v-model="newsSearchObj.status"
                        clearable
                        placeholder="请选择状态"
                        style="width:220px">
                        <el-option v-for="item in options"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>

                <el-form-item>
                    <el-button :loading='$store.state.isLoading'
                        size="small"
                        class="top_weiy"
                        type="primary"
                        @click="onSubmit">查询</el-button>
                    <el-button :loading='$store.state.isLoading'
                        size="small"
                        class="top_weiy"
                        type="primary"
                        @click="delSubmit">一键清除</el-button>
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
      options: [
        {
          value: "0",
          label: "未支付"
        },
        {
          value: "1",
          label: "已支付"
        },
        {
          value: "2",
          label: "已完成"
        }
      ],

      pickerOptions2: {
        disabledDate(time) {
          return time.getTime() > Date.now();
        }
      },
      newsSearchObj: {
        oid: "",
        username: "",
        nickname: "",
        status: "",
        time:""
      },
      createTime: [],
      optionProps: {
        value: "id",
        label: "title",
        children: "z"
      },
      data: [],
      op: []
    };
  },
  methods: {
    delSubmit() {
      this.newsSearchObj = {
        oid: "",
        username: "",
        nickname: "",
        status: ""
      };
      this.$emit("sendSearch", this.newsSearchObj);
    },
    onSubmit() {
      console.log(this.newsSearchObj);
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
