<template>
  <div class="add_day">
    <el-form ref="form" :model="trip_form" label-width="100px">
      <el-form-item label="行程日">
        <el-select v-model="trip_form.trip_day" placeholder="请选择" style="width:200px">
          <el-option v-for="(item,k) in days" :key="k" :label="item.label" :value="item.value"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="行程日标题">
        <el-input v-model="trip_form.trip_title"></el-input>
      </el-form-item>
    </el-form>
    <div class="submit_button">
      <el-col :span="24" class="tc">
        <el-button :loading="$store.state.isLoading" type="primary" size="small" @click="subForm">保存</el-button>
      </el-col>
    </div>
  </div>
</template>
<script>
export default {
  name: "add_trip",
  data() {
    return {
      trip_form: {
        trip_day: "",
        trip_title: ""
      },
      days: [
        { label: "第1天", value: 1 },
        { label: "第2天", value: 2 },
        { label: "第3天", value: 3 },
        { label: "第4天", value: 4 },
        { label: "第5天", value: 5 },
        { label: "第6天", value: 6 },
        { label: "第7天", value: 7 },
        { label: "第8天", value: 8 },
        { label: "第9天", value: 9 },
        { label: "第10天", value: 10 }
      ]
    };
  },
  components: {},
  methods: {
    subForm() {
      var params = {};
      params.pid = this.$route.query.id;
      params.trip_day = this.trip_form.trip_day;
      params.trip_title = this.trip_form.trip_title;
      this.$api.getPage.add_triplist(params).then(res => {
        if (res.data.code == 200) {
          this.$fnc.alertSuccess("添加成功");
          this.$emit("addday_success");
        } else {
          this.$fnc.alertError(res.data.result);
        }
      });
    }
  }
};
</script>
<style  scoped>
.add_day {
  padding: 20px 30px;
}
</style>
