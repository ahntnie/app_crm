<template>
  <div class="add_con_form tl" v-loading="loading">
    <el-dialog :title="mytitle" :modal-append-to-body="false" :visible.sync="visible" :show="show" :before-close="closeDialog"
        @close="$emit('update:show', false)" class="tl size_13" width="800px">
      <el-form :model="data" :rules="dataYZ" ref="data" class="mar_top" label-width="120px">
        <el-form-item label="会员账号" prop="uid_cn">
          <el-col :span="12">
            <el-input v-Int placeholder :disabled="true" v-model="data.uid_cn" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="会员昵称" prop="nickname">
          <el-col :span="12">
            <el-input v-Int placeholder :disabled="true" v-model="data.nickname" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="提币金额" prop="recharge_money">
          <el-col :span="12">
            <el-input v-Int placeholder :disabled="true" v-model="data.money" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="提币时间" prop="recharge_time">
          <el-col :span="12">
            <el-date-picker v-model="recharge_time" :disabled="true" style="width: 100%;" type="datetime" value-format="timestamp" placeholder="选择日期"></el-date-picker>
          </el-col>
        </el-form-item>

        <el-form-item label="金额类型" prop="cate">
          <el-col :span="12">
            <el-input v-Int placeholder :disabled="true" v-model="data.cate" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="链类型" prop="types">
          <el-col :span="12">
            <el-input v-Int placeholder :disabled="true" v-model="data.types" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="提币地址" prop="add">
          <el-col :span="12">
            <el-input v-Int placeholder :disabled="true" v-model="data.add" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="手续费" prop="fee">
          <el-col :span="12">
            <el-input v-Int placeholder :disabled="true" v-model="data.fee" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="管理员" prop="admin_cn">
          <el-col :span="12">
            <el-input v-Int placeholder :disabled="true" v-model="data.admin_cn" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="状态">
          <el-col :span="24" min-width:400px>
            <el-radio v-model="data.status" label="0" :disabled="helpme != 0">申请中</el-radio>
            <el-radio v-model="data.status" label="1" :disabled="helpme != 0">提币成功</el-radio>
            <el-radio v-model="data.status" label="2" :disabled="helpme != 0">提币失败</el-radio>
            <el-radio v-model="data.status" label="3" :disabled="helpme != 0">提币成功自动转</el-radio>
          </el-col>
        </el-form-item>

        <el-form-item>
          <el-button :loading="$store.state.isLoading" size="medium" type="primary" @click="subForm()">确定</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<style lang="less" scoped></style>

<script>
export default {
  data () {
    return {
      mytitle: "",
      fileList2: [],
      fileList: [],
      updateUrl: "",
      showImg: true,
      value: "",
      data: {
        recharge_time: "",
        money: "",
        uid: "",
        status: ""
      },
      recharge_time: "",
      loading: false,
      dataYZ: {
        m_title: [{ required: true, message: "请输入名称", trigger: "blur" }]
      },
      visible: this.show,
      helpme: ""
    };
  },
  props: {
    show: Boolean,
    editId: String,
    clickNum: Number
  },
  methods: {
    onSuccess (pic) {
      console.log(pic);
      this.data.m_pic = pic;
      this.showImg = true;
    },

    getDetails (id) {
      var data = {};
      data["id"] = id;
      this.$api.getCoin.DetailCoinWithdraw(data).then(res => {
        this.data = res.data.result;
        this.helpme = res.data.result.status;
        this.recharge_time = this.$fnc.vuetime(this.data.recharge_time);
        this.data.id = id;
        console.log(this.data);
      });
    },
    closeDialog () {
      this.visible = false;
    },
    subForm () {
      if (this.editId == undefined) {
        //this.AddNews();
      } else {
        this.UpdateNews();
      }
    },
    AddNews () {
      this.$refs["data"].validate(valid => {
        if (valid) {
          var params = {};
          if (this.recharge_time) {
            this.data.recharge_time = this.$fnc.phptime(this.recharge_time);
          }
          params = this.data;
          this.$api.getCoin.SaveAddCoinWithdraw(params).then(res => {
            if (res.data.status == 1 && res.data.code == 200) {
              this.$fnc.alertSuccess({ text: "添加成功" });
              this.$emit("parent", "这里刷新父页面");
              this.visible = false;
              this.data = {};
              this.recharge_time = "";
            } else {
              this.$fnc.alertError(res.data.code_desc, res.data.result);
            }
          });
        }
      });
    },
    UpdateNews () {
      var params = {};
      params["id"] = this.editId;
      params["status"] = this.data.status;

      this.$api.getCoin.SaveEditCoinWithdraw(params).then(res => {
        if (res.data.code == 200 && res.data.result != null) {
          this.$emit("parent", "这里刷新父页面");
          this.$fnc.alertSuccess({ text: "编辑成功" }); //成功弹出框
          this.visible = false;
        } else {
          this.$fnc.alertError(res.data.result); //失败弹出框
        }
      });
    }
  },
  watch: {
    show () {
      console.log(this.show);
      this.visible = this.show;
    },
    clickNum (id) {
      console.log("点击button次数", id);
      console.log("编辑ID=" + this.editId);
      if (this.editId !== undefined) {
        this.mytitle = "编辑提币记录";
        this.getDetails(this.editId);
      } else {
        this.data = {};
        this.mytitle = "添加提币记录";
      }
    }
  },
  mounted () { },
  created () { },
  updated () { }
};
</script>
