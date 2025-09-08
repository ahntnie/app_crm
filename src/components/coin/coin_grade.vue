<template>
  <div class>
    <tableComponents
      :isShow="false"
      @toAdd="addGrade"
      :isHaveExport="false"
      :isHavePagination="false"
    >
      <template v-slot:table>
        <el-row class="grade-box">
          <el-row
            class="gr tl"
            v-for="(item,i) in list"
            :key="i"
            v-show="item.id>0"
            v-loading="loading"
          >
            <div v-if="item.id>0">
              <el-row type="flex" class="pd_he" justify="space-between">
                <el-col class="gr_d1" :span="8">
                  <i class="fa fa-home"></i>
                  <span>
                    等级名称：
                    <span>{{item.title}}</span>
                  </span>
                </el-col>
                <el-col class="gr_d1" :span="8">
                  <i class="fa fa-user"></i>
                  <span>
                    当前会员人数：
                    <span>{{item.user_number}}</span>
                  </span>
                </el-col>
                <el-col :span="4">
                  <el-button
                    :loading="$store.state.isLoading"
                    type="primary"
                    size="small"
                    @click="editGrade(item,0)"
                    v-if="item.id!=1"
                  >编辑</el-button>
                  <el-button
                    :loading="$store.state.isLoading"
                    type="danger"
                    @click="delGrade(item.id)"
                    size="small"
                    v-if="item.id!=1"
                  >删除</el-button>
                </el-col>
              </el-row>
              <el-row type="flex" class="pd_ot" justify="space-between" v-if="item.id!=1">
                <el-col :span="20">
                  <el-col class="gr_d1" :span="8">
                    <i class="fa fa-home"></i>
                    <span>升级奖：{{item.send_lv!=0? '达成这个等级送 '+item.coin_title+'矿机' :"无奖励" }}</span>
                  </el-col>
                </el-col>
                <el-col :span="4">
                  <el-button
                    :loading="$store.state.isLoading"
                    type="primary"
                    @click="editGrade(item,1)"
                    size="small"
                    v-if="item.id!=1"
                  >编辑</el-button>
                </el-col>
              </el-row>
              <el-row type="flex" class="pd_ot" justify="space-between">
                <el-col :span="20">
                  <el-col class="gr_d1" :span="8">
                    <i class="fa fa-home"></i>
                    <span>直推奖：{{item.direct_award}} ‰</span>
                  </el-col>
                </el-col>
                <el-col :span="4">
                  <el-button
                    :loading="$store.state.isLoading"
                    type="primary"
                    @click="editGrade(item,4)"
                    size="small"
                    v-if="item.id!=1"
                  >编辑</el-button>
                </el-col>
              </el-row>
              <el-row type="flex" class="pd_ot" justify="space-between">
                <el-col :span="20">
                  <el-col class="gr_d1" :span="8">
                    <i class="fa fa-home"></i>
                    <span>c2c手续费级差奖：{{item.trading_fee}} ‰</span>
                  </el-col>
                </el-col>
                <el-col :span="4">
                  <el-button
                    :loading="$store.state.isLoading"
                    type="primary"
                    size="small"
                    @click="editGrade(item,2)"
                    v-if="item.id!=1"
                  >编辑</el-button>
                </el-col>
              </el-row>
              <el-row type="flex" class="pd_ot" justify="space-between" v-if="item.id!=1">
                <el-col :span="20">
                  <el-col class="gr_d1" :span="3">
                    <i class="fa fa-home"></i>
                    <span>等级条件</span>
                  </el-col>
                  <el-col class="gr_d1" :span="3">
                    <span>
                      直推人数：
                      <span>{{item.zt_num}}</span>
                    </span>
                  </el-col>
                  <el-col class="gr_d1" :span="3">
                    <span>
                      团队人数：
                      <span>{{item.td_num}}</span>
                    </span>
                  </el-col>
                  <el-col class="gr_d1" :span="4">
                    <span>
                      累计消费：
                      <span>{{item.coin_buy | keepTwoNum}}</span>
                    </span>
                  </el-col>
                  <el-col class="gr_d1" :span="4">
                    <span>
                      直推等级：
                      <span>{{item.direct_rating_cn ||'无'}}</span>
                    </span>
                  </el-col>
                  <el-col class="gr_d1" :span="3">
                    <span>
                      等级人数：
                      <span>{{item.direct_rating_number}}</span>
                    </span>
                  </el-col>
                </el-col>
                <el-col :span="4">
                  <el-button
                    :loading="$store.state.isLoading"
                    type="primary"
                    size="small"
                    @click="editGrade(item,3)"
                    v-if="item.id!=1"
                  >编辑</el-button>
                </el-col>
              </el-row>
            </div>
          </el-row>
        </el-row>
      </template>
    </tableComponents>

    <el-dialog :title="isadd && index==-1?'添加':'修改'" :visible.sync="dio" class="tl size_13" width="800px" v-if="dio">
      <el-form :model="form" :rules="rules" ref="ruleForm" label-width="120px">
        <el-form-item label="等级标题" prop="title">
          <el-col :span="12">
            <el-input v-model="form.title" :disabled="!isadd"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="矿机奖励" prop="send_lv" v-if="index==1">
          <el-col :span="12">
            <el-input v-model="form.coin_title" :disabled="!isadd"></el-input>
          </el-col>
          <el-col :span="5" :offset="1">
            <el-button :loading="$store.state.isLoading" type="primary" @click="xzCoin">选择矿机</el-button>
          </el-col>
        </el-form-item>
        <el-form-item label="直推奖" prop="direct_award" v-if="index==4">
          <el-col :span="12">
            <el-input v-enterNumber v-model="form.direct_award"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="c2c手续费" prop="trading_fee" v-if="index==2">
          <el-col :span="12">
            <el-input v-enterNumber v-model="form.trading_fee"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="直推人数" prop="zt_num" v-if="index==3">
          <el-col :span="12">
            <el-input v-enterNumber v-model="form.zt_num"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="团队人数" prop="td_num" v-if="index==3">
          <el-col :span="12">
            <el-input v-enterNumber v-model="form.td_num"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="累计消费" prop="coin_buy" v-if="index==3">
          <el-col :span="12">
            <el-input v-Int v-model="form.coin_buy"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="直推等级" prop="direct_rating" v-if="index==3">
          <el-col :span="12">
            <el-select v-model="form.direct_rating" placeholder="请选择直推等级">
              <el-option v-for="(item,i) in list" :key="i" :label="item.title" :value="item.id"></el-option>
            </el-select>
          </el-col>
        </el-form-item>

        <el-form-item label="直推等级人数" prop="direct_rating_number" v-if="index==3">
          <el-col :span="12">
            <el-input v-Int v-model="form.direct_rating_number"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item>
          <el-button
            :loading="$store.state.isLoading"
            type="primary"
            @click="submitForm('ruleForm')"
          >{{isadd && index==-1?'添加':'修改'}}</el-button>
          <el-button :loading="$store.state.isLoading" @click="dio=false">取消</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <keep-alive>
      <xzCoin :show="shows" :isAll="true" showType="list" @sendShop="getSend" @isshow="getShow"></xzCoin>
    </keep-alive>
  </div>
</template>
<script>
import xzCoin from "@/components/currency/xz_coin.vue";
export default {
  components: {
    xzCoin
  },
  data() {
    return {
      shows: false,
      list: [],
      dio: false,
      index: -1,
      list_ra: [],
      form: {
        title: "",
        send_lv: "",
        trading_fee: "",
        coin_title: "",
        direct_award: "",
        direct_rating: "0",
        direct_rating_cn: "0"
      },
      rules: {
        title: [
          { required: true, message: "请输入等级名称", trigger: "blur" },
          { min: 2, max: 6, message: "长度在 2 到 6 个字符", trigger: "blur" }
        ],
        send_lv: [{ required: true, message: "请选择矿机", trigger: "change" }],
        zt_num: [
          { required: true, message: "请输入直推人数", trigger: "change" }
        ],
        td_num: [
          { required: true, message: "请输入团队人数", trigger: "change" }
        ],
        coin_buy: [
          { required: true, message: "请输入消费条件", trigger: "change" }
        ],
        direct_award: [
          { required: true, message: "请输入直推奖励", trigger: "change" }
        ],
        direct_rating: [
          { required: true, message: "请选择直推等级", trigger: "change" }
        ],
        direct_rating_cn: [
          { required: true, message: "请输入直推人数", trigger: "change" }
        ]
      },
      isadd: true,

      title: ""
    };
  },
  methods: {
    getSend(row) {
      this.form.coin_title = row.m_title;
      this.form.send_lv = row.id;
    },
    getShow(val) {
      this.shows = val;
    },
    xzCoin() {
      this.shows = true;
    },
    editGrade(item, i) {
      this.dio = true;
      this.index = i;
      this.form = item;

      if (i == "0") {
        this.isadd = true;
      } else {
        this.isadd = false;
      }
    },
    editGr() {
      var params = {};
      params = this.form;
      this.$api.getCoin.editCoinGrade(params).then(res => {
        if (res.data.code == 200) {
          this.$fnc.alertSuccess({ text: "修改成功" });
          this.getList();
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
        this.dio = false;
      });
    },
    delGrade(id) {
      this.$swal({
        title: "您确定要删除这条信息吗",
        text: "删除后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要删除",
        cancelButtonText: "容我三思"
      }).then(willDelete => {
        if (willDelete.value) {
          var data = { id: id };
          this.$api.getCoin.delCoinGrade(data).then(res => {
            console.log(res);
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了这条信息。", "success");
              this.getList();
            } else {
              this.$swal("删除失败！", "出错啦！", "success");
            }
          });
        }
      });
    },
    getList() {
      this.loading = true;
      this.$api.getCoin.getCoinGrade({}).then(res => {
        if (res.data.code == 200) {
          this.list = res.data.result;
          this.list.unshift({ id: "0", title: "请选择等级" });
        }
        this.loading = false;
      });
    },
    addGrade() {
      this.isadd = true;
      this.dio = true;
      this.index = -1;
    },
    addGr() {
      var params = {};
      params.title = this.form.title;
      this.$api.getCoin.addCoinGrade(params).then(res => {
        if (res.data.code == 200) {
          this.$fnc.alertSuccess({ text: "添加成功" });
          this.getList();
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
        this.dio = false;
      });
    },
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          if (this.isadd && this.form.id == undefined) {
            this.addGr();
          } else {
            this.editGr();
          }
          // alert('submit!');
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    }
  },
  created() {
    this.getList();
  }
};
</script>
<style lang="less" scoped>
.grade-box {
  background-color: #f5f7f9;
  .gr:last-child {
    margin-bottom: 0;
  }
}
.pd_ot {
  padding: 20px 0;
  border-top: 1px solid #e5e5e5;
}
.pd_he {
  padding: 40px 0;
}
.grade_con {
  padding-bottom: 40px;
}
.gr {
  background: #fff;
  padding: 0 56px;
  margin: 0px 0px 40px;
  .gr_d1 {
    i {
      color: #000;
      font-size: 21px;
      margin-right: 12px;
    }
    > span {
      font-size: 18px;
      color: #4d4d4d;
      span {
        color: #ff2d50;
      }
    }
  }
}
</style>
