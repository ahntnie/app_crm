<template>
  <div class="add_con_form tl" v-loading="loading">
    <el-dialog :title="mytitle" :modal-append-to-body="false" :visible.sync="visible" :show="show" :before-close="closeDialog"
        @close="$emit('update:show', false)" class="tl size_13" width="800px" :close-on-click-modal="false">
      <el-form :model="data" :rules="dataYZ" ref="data" label-width="120px">
        <el-form-item label="生效时间" prop="effective_time">
          <el-col :span="12">
            <el-date-picker v-model="effective_time" type="datetime" style="width: 100%;" value-format="timestamp" placeholder="选择日期"></el-date-picker>
          </el-col>
        </el-form-item>

        <el-form-item label="价格单位">
          <el-col :span="12">
            <el-radio-group v-model="types" @change="types_change">
              <el-radio label="0">USDT价格</el-radio>
              <el-radio label="1">人民币价格</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>

        <el-form-item label="价格" prop="price">
          <el-col :span="12">
            <el-input v-Int placeholder v-model="data.price" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="最低价" prop="circulation_coin">
          <el-col :span="12">
            <el-input v-Int placeholder v-model="data.low" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="最高价" prop="user_number">
          <el-col :span="12">
            <el-input v-enterNumber placeholder v-model="data.high" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="成交量 " prop="user_coin">
          <el-col :span="12">
            <el-input placeholder v-model="data.vol" clearable></el-input>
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
import compressimgUpload from "@/components/currency/compressimgUpload.vue";
export default {
  components: {
    compressimgUpload
  },
  data () {
    return {
      form: {
        price: null,
        price_cny: null
      },

      mytitle: "",
      fileList2: [],
      fileList: [],
      updateUrl: "",
      showImg: true,
      value: "",
      types: "0",
      data: {
        effective_time: "",
        price: "",
        circulation_coin: "",
        user_number: "",
        user_coin: "",
        low: "",
        high: "",
        vol: ""
      },
      effective_time: "",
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
    types_change (val) {
      console.log(val);
      this.data.price = val == 0 ? this.form.price : this.form.price_cny;
    },
    onSuccess (pic) {
      console.log(pic);
      this.data.m_pic = pic;
      this.showImg = true;
    },

    getDetails (id) {
      var data = {};
      data["id"] = id;
      this.$api.getCoin.DetailCoinPrice(data).then(res => {
        this.data = res.data.result;
        this.effective_time = this.$fnc.vuetime(this.data.effective_time);
        this.data.id = id;
        this.form.price = res.data.result.price;
        this.form.price_cny = res.data.result.price_cny;
      });
    },
    closeDialog () {
      this.visible = false;
    },
    subForm () {
      if (this.editId == undefined) {
        this.AddNews();
      } else {
        this.UpdateNews();
      }
    },
    AddNews () {
      this.$refs["data"].validate(valid => {
        if (valid) {
          var params = {};
          if (this.effective_time) {
            this.data.effective_time = this.$fnc.phptime(this.effective_time);
          }
          params = this.data;
          params.types = this.types;
          this.$api.getCoin.SaveAddCoinPrice(params).then(res => {
            if (res.data.status == 1 && res.data.code == 200) {
              this.$fnc.alertSuccess({ text: "添加成功" });
              this.$emit("parent", "这里刷新父页面");
              this.visible = false;
              this.data = {};
              this.effective_time = "";
            } else {
              this.$fnc.alertError(res.data.code_desc, res.data.result);
            }
          });
        }
      });
    },
    UpdateNews (formName) {
      console.log("更新中。。");
      var params = {};
      params = this.data;
      params["id"] = this.editId;
      if (this.effective_time) {
        var mytime = this.effective_time;
        params["effective_time"] = this.$fnc.phptime(mytime);
      }

      params.types = this.types;

      this.$api.getCoin.SaveEditCoinPrice(params).then(res => {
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
      this.form = {
        price: null,
        price_cny: null
      };
      this.types = "0";
    },
    clickNum (id) {
      console.log("点击button次数", id);
      console.log("编辑ID=" + this.editId);
      if (this.editId !== undefined) {
        this.mytitle = "编辑币价";
        this.getDetails(this.editId);
      } else {
        this.data = {};
        this.mytitle = "添加币价";
      }
    }
  },
  mounted () { },
  created () { },
  updated () { }
};
</script>
