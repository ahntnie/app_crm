<template>
  <div style="width:500px" class="add_trip">
    <el-form ref="form" :model="trip_form" label-width="100px">
      <el-form-item label="行程时间">
        <el-time-picker
          v-model="trip_form.trip_time"
          value-format="HH:mm:ss"
          :picker-options="{
                  selectableRange: '00:00:00 - 23:59:59'
                }"
          placeholder="任意时间点"
        ></el-time-picker>
      </el-form-item>
      <el-form-item label="行程标题">
        <el-input v-model="trip_form.trip_title"></el-input>
      </el-form-item>
      <el-form-item label="行程内容">
        <el-input type="textarea" :rows="4" ref="trip_content" v-model="trip_form.trip_content"></el-input>
      </el-form-item>
      <el-form-item label="行程插图" prop="piclink">
        <el-col :span="24" class="tl">
          <el-input v-model="trip_form.trip_pic" autocomplete="off"></el-input>
          <uploadpic
            :piclink="trip_form.trip_pic"
            :width="300"
            :real_width="640"
            :real_height="'不限'"
            :is_more="false"
            @send_pic="onSuccess"
          ></uploadpic>
        </el-col>
      </el-form-item>
    </el-form>
    <div class="submit_button">
      <el-col :span="24" class="tc">
        <el-button
          :loading="$store.state.isLoading"
          type="primary"
          size="small"
          @click="subForm($event)"
        >保存</el-button>
      </el-col>
    </div>
  </div>
</template>
<script>
import compressimgUpload from "@/components/currency/compressimgUpload.vue";
import uploadpic from "@/components/page/pic/up_pic";
export default {
  name: "add_trip",
  data() {
    return {
      fileList: [],
      trip_form: {
        trip_time: "",
        trip_title: "",
        trip_content: "",
        trip_pic: ""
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
  props: {
    edit_form: {
      type: Object
    }
  },
  components: {
    compressimgUpload,
    uploadpic
  },
  created() {
    this.trip_form.trip_time = this.edit_form.trip_time;
    this.trip_form.trip_title = this.edit_form.trip_title;
    this.trip_form.trip_content = this.edit_form.trip_content;
    this.trip_form.trip_pic = this.edit_form.trip_pic;
    this.trip_form.trip_time = this.edit_form.trip_time;
    this.trip_form.id = this.edit_form.id || 0;
  },
  methods: {
    subForm(e) {
      var params = {};
      var value = this.$refs.trip_content.value;
      value = value.replace(/\n/g, "<br/>");
      params.trip_time = this.trip_form.trip_time;
      params.trip_title = this.trip_form.trip_title;
      params.trip_content = value;
      params.trip_pic = this.trip_form.trip_pic;
      if (this.trip_form.id != 0) {
        params.id = this.trip_form.id;
        params.is_edit = true;
      } else {
        params.is_edit = false;
      }

      this.$emit("addtrip", params);
    },
    onSuccess(pic) {
      this.trip_form.trip_pic = pic;
    }
  },
  watch: {
    edit_form(old, after) {
      this.trip_form.trip_time = old.trip_time;
      this.trip_form.trip_title = old.trip_title;
      this.trip_form.trip_content = old.trip_content;
      this.trip_form.trip_pic = old.trip_pic;
      this.trip_form.trip_time = old.trip_time;
      this.trip_form.id = old.id || 0;
    }
  }
};
</script>
<style  scoped>
</style>
