<template>
  <div>
    <el-form :model="search_form" class="search_prod" label-width="120px">
      <el-form-item label="用户名">
        <el-col :span="4">
          <el-col :span="16" class="search_input_width">
            <el-input size="small" clearable v-model="search_form.username"></el-input>
          </el-col>
        </el-col>
        <el-col class="tr col_label" :span="3">上传时间&nbsp;&nbsp;&nbsp;</el-col>
        <el-col :span="4">
          <el-col :span="16" class="search_input_width">
            <el-date-picker
              v-model="createTime"
              style="width:300px"
              type="datetimerange"
              size="small"
              align="right"
              unlink-panels
              value-format="timestamp"
              range-separator="-"
              clearable
              start-placeholder="上传时间起"
              end-placeholder="上传时间止"
            ></el-date-picker>
          </el-col>
        </el-col>
      </el-form-item>
      <el-form-item>
        <el-row class="tl">
          <el-col :span="24">
            <el-button size="mini" type="primary" @click="search_btn">查询</el-button>
            <el-button size="mini" type="primary" @click="del_search_btn">一键清除</el-button>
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
      search_form: {
        title: "",
        created_time_begin: "",
        created_time_end: ""
      }
    };
  },
  components: {},
  methods: {
    del_search_btn() {
      this.search_form = {
        title: "",
        created_time_begin: "",
        created_time_end: ""
      };
      this.createTime = [];
      this.$emit("send_search", this.search_form);
    },
    search_btn() {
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
