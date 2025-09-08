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
      <el-form :model="data" :rules="dataYZ" ref="data" label-width="120px">
        <el-form-item label="矿机名称" prop="m_title">
          <el-col :span="12">
            <el-input placeholder v-model="data.m_title" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="矿机图片" prop="piclink">
          <el-col :span="12">
            <el-input v-model="data.m_pic" disabled autocomplete="off" class="mar_bottom_5"></el-input>

            <uploadpic
              :piclink="data.m_pic"
              :width="150"
              :height="150"
              :real_width="50"
              :real_height="50"
              :is_more="false"
              @send_pic="onSuccess"
            ></uploadpic>
          </el-col>
        </el-form-item>

        <el-form-item label="矿机金额" prop="m_money">
          <el-col :span="12">
            <el-input v-Int placeholder v-model="data.m_money" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="每日产矿" prop="m_day_production">
          <el-col :span="12">
            <el-input
              v-Int
              placeholder
              v-model="data.m_day_production"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="矿机寿命" prop="m_life">
          <el-col :span="12">
            <el-input v-enterNumber placeholder v-model="data.m_life" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="矿机总收益" prop="m_life">
          <el-col :span="12">
            <el-input
              v-enterNumber
              placeholder
              v-model="data.z_money"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="区块分布" prop="m_block">
          <el-col :span="12">
            <el-input placeholder v-model="data.m_block" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="响应力" prop="m_res">
          <el-col :span="12">
            <el-input placeholder v-model="data.m_res" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item
          label="限购"
          prop="purchase_limit"
          :rules="[
                        { type: 'number', message: '数量必须为数字值'}
                        ]"
        >
          <el-col :span="12">
            <el-input
              placeholder="请输入限购数量"
              v-enterNumber
              type="age"
              v-model.number="data.purchase_limit"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>
        
        <el-form-item>
          <el-button
            :loading="$store.state.isLoading"
            size="medium"
            type="primary"
            @click="subForm()"
          >确定</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>




<style lang="less" scoped>
</style>

<script>
import compressimgUpload from "@/components/currency/compressimgUpload.vue";
import uploadpic from "@/components/page/pic/up_pic";
export default {
  components: {
    compressimgUpload,
    uploadpic
  },
  data() {
    return {
      mytitle: "",
      fileList2: [],
      fileList: [],
      updateUrl: "",
      showImg: true,
      value: "",
      data: {
        m_title: "",
        m_money: "",
        m_day_production: "",
        m_life: "",
        m_pic: "",
        z_money: "",
        purchase_limit: ""
      },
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
      this.data.m_pic = pic;
      this.showImg = true;
    },

    getDetails(id) {
      var data = {};
      data["id"] = id;
      this.$api.getCoin.DetailgetCoin(data).then(res => {
        this.data = res.data.result;
        this.data.id = id;
      });
    },
    closeDialog() {
      this.visible = false;
    },
    subForm() {
      if (this.editId == undefined) {
        this.AddNews();
      } else {
        this.UpdateNews();
      }
    },
    AddNews() {
      this.$refs["data"].validate(valid => {
        if (valid) {
          var params = {};
          params = this.data;
          this.$api.getCoin.SaveAddCoinMachine(params).then(res => {
            if (res.data.status == 1 && res.data.code == 200) {
              this.$fnc.alertSuccess({ text: "添加成功" });
              this.$emit("parent", "这里刷新父页面");
              this.visible = false;
            } else {
              if (res.data.result == "stage已存在") {
                res.data.result = "期数已存在";
              }
              this.$fnc.alertError(res.data.code_desc, res.data.result);
            }
          });
        }
      });
    },
    UpdateNews(formName) {
      this.data.id = this.editId;
      this.$api.getCoin.SaveEditCoinMachine(this.data).then(res => {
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
    show() {
      this.visible = this.show;
    },
    clickNum(id) {
      if (this.editId !== undefined) {
        this.mytitle = "编辑矿机";
        this.getDetails(this.editId);
      } else {
        this.data = {};
        this.mytitle = "添加矿机";
      }
    }
  },
  mounted() {},
  created() {},
  updated() {}
};
</script>
