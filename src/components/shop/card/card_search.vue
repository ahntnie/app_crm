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
            <el-form-item label="商品标题">
                <el-col :span="4">
                    <el-col :span="16"
                        class="search_input_width">
                        <el-input size="small"
                            clearable
                            v-model="search_form.title"></el-input>
                    </el-col>
                </el-col>
                <el-col class="tr col_label"
                    :span="3">状态&nbsp;&nbsp;&nbsp;</el-col>
                <el-col :span="4">
                    <el-col :span="16"
                        class="search_input_width">
                        <el-select v-model="search_form.status"
                            placeholder=""
                            clearable
                            size="small">
                            <el-option v-for="(item,k) in status_option"
                                :key="k"
                                :label="item.label"
                                :value="item.value">
                            </el-option>
                        </el-select>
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
  name: "card_search",
  data() {
    return {
      status_option: [
        {
          label: "未发放",
          value: "0"
        },
        {
          label: "已发放",
          value: "1"
        }
      ],
      search_form: {
        username: "",
        nickname: "",
        title: "",
        oid: "",
        status: ""
      }
    };
  },
  components: {},
  methods: {
    del_search_btn() {
      this.search_form = {
        username: "",
        nickname: "",
        title: "",
        oid: "",
        status: ""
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
        this.search_form.created_time_begin = this.$fnc.phptime(val[0]);
        this.search_form.created_time_end = this.$fnc.phptime(val[1]);
      } else {
        this.search_form.created_time_begin = "";
        this.search_form.created_time_end = "";
      }
    }
  }
};
</script>
<style scoped>
</style>
