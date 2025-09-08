<template >
  <div class="add_con_form tl" v-loading="loading">
    <el-dialog
      :title="mytitle"
      :modal-append-to-body="false"
      :visible.sync="visible"
      :show="show"
      :before-close="closeDialog"
      @close="$emit('update:show',false)"
      class="tl size_13"
      width="800px"
    >
      <el-form :model="data" :rules="dataYZ" ref="data" class="mar_top" label-width="200px">
        <el-form-item label="会员账号" prop="uid_cn">
          <el-col :span="4">
            <el-input
              v-Int
              placeholder
              :disabled="true"
              v-model="data.uid_cn"
              style="width:220px"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="会员昵称" prop="nickname">
          <el-col :span="4">
            <el-input
              v-Int
              placeholder
              :disabled="true"
              v-model="data.nickname"
              style="width:220px"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="充币金额" prop="money">
          <el-col :span="4">
            <el-input
              v-Int
              placeholder
              :disabled="true"
              v-model="data.money"
              style="width:220px"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="充值时间" prop="created_time">
          <el-col :span="4">
            <el-date-picker
              :disabled="true"
              v-model="created_time"
              type="datetime"
              value-format="timestamp"
              placeholder="选择日期"
            ></el-date-picker>
          </el-col>
        </el-form-item>

        <el-form-item label="金额类型" prop="cate">
          <el-col :span="4">
            <el-input
              v-Int
              placeholder
              :disabled="true"
              v-model="data.cate"
              style="width:220px"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="支付方式" prop="pay">
          <el-col :span="4">
            <el-input
              v-Int
              placeholder
              :disabled="true"
              v-model="data.pay"
              style="width:220px"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="支付状态">
          <el-col :span="24" min-width:400px>
            <el-radio v-model="data.status" label="0" :disabled="true">未支付</el-radio>
            <el-radio v-model="data.status" label="1" :disabled="true">支付成功</el-radio>
          </el-col>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>




<style lang="less" scoped></style>

<script>
export default {
  data() {
    return {
      mytitle: "",
      fileList2: [],
      fileList: [],
      updateUrl: "",
      showImg: true,
      value: "",
      data: {
        created_time: "",
        money: "",
        uid: "",
        status: ""
      },
      created_time: "",
      loading: false,
      dataYZ: {
        m_title: [{ required: true, message: "请输入名称", trigger: "blur" }]
      },
      visible: this.show
    };
  },
  props: {
    show: Boolean,
    editId: String,
    clickNum: Number
  },
  methods: {
    onSuccess(pic) {
      console.log(pic);
      this.data.m_pic = pic;
      this.showImg = true;
    },

    getDetails(id) {
      var data = {};
      data["id"] = id;
      this.$api.getCoin.DetailCoinRecharge(data).then(res => {
        this.data = res.data.result;
        this.created_time = this.$fnc.vuetime(this.data.created_time);
        this.data.id = id;
        console.log(this.data);
      });
    },
    closeDialog() {
      this.visible = false;
    }
  },
  watch: {
    show() {
      console.log(this.show);
      this.visible = this.show;
    },
    clickNum(id) {
      console.log("点击button次数", id);
      console.log("编辑ID=" + this.editId);
      if (this.editId !== undefined) {
        this.mytitle = "查看";
        this.getDetails(this.editId);
      } else {
        this.data = {};
        this.mytitle = "查看";
      }
    }
  },
  mounted() {},
  created() {},
  updated() {}
};
</script>
