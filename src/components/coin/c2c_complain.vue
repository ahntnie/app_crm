<template>
  <div class="bg_write">
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange"
        @handleSizeChange="handleSizeChange" @sendUserSearch="getSearch" :searchData="userSearchData" :isHaveExport="false" :isHaveAdd="false">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" v-loading="loading" stripe header-row-class-name="head_color" tooltip-effect="dark"
            style="width: 99.8%">
          <el-table-column label="转账截图" align="center" min-width="120">
            <template slot-scope="scope">
              <img v-if="scope.row.piclink" class="pic_pay" :src="$fnc.getImgUrl(scope.row.piclink)" @click="showImg(scope.row.piclink)" alt />
              <span v-else>未上传</span>
            </template>
          </el-table-column>

          <el-table-column label="买方" min-width="150">
            <template slot-scope="scope">
              <div class="user_table">
                <span>买订单号&nbsp;&nbsp;</span>
                <small>{{ scope.row.oid_buy }}</small>
                <br />
                <span>买家账号&nbsp;&nbsp;</span>
                <small>{{ scope.row.uid_buy_cn }}</small>
                <br />
                <span>买家昵称&nbsp;&nbsp;</span>
                <small>{{ scope.row.buy_nickname }}</small>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="卖方" min-width="150">
            <template slot-scope="scope">
              <div class="user_table">
                <span>卖家单号&nbsp;&nbsp;</span>
                <small>{{ scope.row.oid_sell }}</small>
                <br />
                <span>卖家账号&nbsp;&nbsp;</span>
                <small>{{ scope.row.uid_sell_cn }}</small>
                <br />
                <span>卖家昵称&nbsp;&nbsp;</span>
                <small>{{ scope.row.sell_nickname }}</small>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="申述状态" min-width="50">
            <template slot-scope="scope">{{ scope.row.state_cn }}</template>
          </el-table-column>

          <el-table-column label="申述时间" min-width="120">
            <template slot-scope="scope">{{
              scope.row.state_time | getTimeFormat
            }}</template>
          </el-table-column>

          <el-table-column label="申述详情" min-width="100">
            <template slot-scope="scope">{{ scope.row.state_detail }}</template>
          </el-table-column>

          <el-table-column label="操作" align="center" min-width="140">
            <template slot-scope="scope">
              <el-button :loading="$store.state.isLoading" size="mini" type="primary" @click="updateNews(scope.row.id, scope.row.oid)">查看</el-button>

              <el-button :loading="$store.state.isLoading" size="mini" type="primary" @click="showContent(scope.row.content)">查看留言</el-button>

              <el-button :loading="$store.state.isLoading" size="mini" @click="editCoin(scope.row)" type="success">申诉</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog :visible.sync="divimg">
      <img width="100%" :src="$fnc.getImgUrl(src)" style="width:300px;height:300px" alt />
    </el-dialog>
    <el-dialog title="申诉" :visible.sync="dio" width="800px" v-if="dio">
      <el-form :model="form" ref="ruleForm" label-width="120px">
        <el-form-item label="状态：" prop="title" class="tl">
          <el-col :span="24">
            <el-radio-group v-model="form.state" disabled v-if="radio == '3' || radio == '4'">
              <el-radio label="0">取消申诉</el-radio>
              <el-radio label="1">买家申述</el-radio>
              <el-radio label="2">卖家申述</el-radio>
              <el-radio label="3">买家胜诉</el-radio>
              <el-radio label="4">卖家胜诉</el-radio>
            </el-radio-group>
            <el-radio-group v-model="form.state" v-else>
              <el-radio label="0">取消申诉</el-radio>
              <el-radio label="1">买家申述</el-radio>
              <el-radio label="2">卖家申述</el-radio>
              <el-radio label="3">买家胜诉</el-radio>
              <el-radio label="4">卖家胜诉</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>
        <el-form-item label="备注：">
          <el-col :span="12">
            <el-input type="textarea" v-model="form.admin_remark"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="submitForm('ruleForm')">添加</el-button>
          <el-button :loading="$store.state.isLoading" @click="dio = false">取消</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

    <el-dialog title="留言" :visible.sync="showContents" width="800px">
      <div v-html="content" class="content_c2x"></div>
    </el-dialog>

    <myEdit @parent="reload" :show.sync="myshow" :editId="editId" :clickNum="clickNum"></myEdit>
  </div>
</template>
<script>
import myEdit from "@/components/coin/coin_withdraw_edit.vue";
import { c2cComplainSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data () {
    return {
      userSearchData: c2cComplainSearchData,
      showContents: false,
      content: "",
      show: false,
      myshow: false,
      loading: false,
      list: [],
      allPage: 0,
      allNum: 0,
      pageSize: 10,
      currentPage: 1,
      editId: "",
      divimg: false,
      src: "",
      multipleSelection: "",
      arr: [],
      visible: false,
      clickNum: 1,
      updataIndex: "",
      searchAll: {},
      dioForm: false,
      form: {
        id: "",
        admin_remark: "",
        state: ""
      },
      end: false,
      dio: false,
      radio: ""
    };
  },
  components: {
    myEdit
  },
  methods: {
    showContent (content) {
      this.content = content;
      this.showContents = true;
    },
    showImg (pic) {
      this.divimg = true;
      this.src = pic;
    },
    submitForm () {
      var params = {};
      params.id = this.form.id;
      params.state = this.form.state;
      params.admin_remark = this.form.admin_remark;
      this.$api.getCoin.setC2cComplain(params).then(res => {
        if (res.data.code == 200) {
          this.$fnc.alertSuccess({ text: "修改成功" });
          this.getNewsAll(this.searchAll);
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
        this.dio = false;
      });
    },
    editCoin (row) {
      this.dio = true;
      this.form = row;
      this.radio = row.state;
    },
    updateNews (id, ti) {
      this.$store.commit("addbreadcrumbs", {
        title: "查看",
        url: `/index/coin/c2c_complain_edit?id=${id}&title=${ti}`
      });
      this.$router.push({
        path: "/index/coin/c2c_complain_edit",
        query: { id: id, title: ti }
      });
    },

    handleSwitch (val, id) {
      //审核
      var params = {};
      params["id"] = id;
      val == true ? (params["is_show"] = 1) : (params["is_show"] = 0);
      this.$api.getCoin.lockCoinMachine(params).then(res => {
        //this.getNewsAll();
      });
    },

    showAddDialog () {
      this.show = true;
    },
    getSearch (obj) {
      this.searchAll = obj;
      this.$router.push(this.$route.path + "?page=" + 1);
      this.getNewsAll(this.searchAll);
    },
    getNewsAll (data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;
      this.$api.getCoin.getC2cComplainList(params).then(res => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
    },
    handleSizeChange (val) {
      var params = this.searchAll;
      params.page = "";
      params.page_size = val;
      this.getNewsAll(params);
      this.pageSize = val;
    },
    handleCurrentChange (val) {
      this.$router.push(this.$route.path + "?page=" + val);
    },
    handleSelectionChange (val) {
      //多选框赋值
      this.multipleSelection = val;
    },
    delSelection () {
      //删除
      this.$swal({
        title: "您确定要删除所选信息吗",
        text: "删除后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要删除",
        cancelButtonText: "容我三思"
      }).then(willDelete => {
        if (willDelete.value) {
          var str = "";
          for (var i in this.multipleSelection) {
            str += this.multipleSelection[i].id + "@";
          }
          str = str.slice(0, -1);

          var data = { id_str: str };
          this.$api.getCoin.delcoinOrder(data).then(res => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了所选信息。", "success");
              this.getNewsAll();
            } else {
              this.$swal("删除失败！", "出错啦！", "success");
            }
          });
        }
      });
    },
    deleteNew (index, id) {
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
          var data = { id_str: id };
          this.$api.getCoin.delcoinWithdraw(data).then(res => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了这条信息。", "success");
              this.getNewsAll();
            } else {
              this.$swal("删除失败！", "出错啦！", "success");
            }
          });
        }
      });
    },
    showEditDialog (id) {
      this.myshow = true;
      this.editId = id;
      this.clickNum++;
    },
    reload (id) {
      this.getNewsAll();
    }
  },
  created () {
    this.getNewsAll();
  },
  watch: {
    $route () {
      var params = this.searchAll;
      params.page = this.$route.query.page || 1;
      params.page_size = this.pageSize;
      this.getNewsAll(params);
      this.currentPage = Number(this.$route.query.page) || 1;
    }
  }
};
</script>

<style lang="less" scoped>
thead > tr > th {
  height: 45px;
  line-height: 45px;
}
td,
th {
  border: 1px solid #e1e3e4;
  font-size: 12px;
}
th {
  background: #f8f8f8;
  font-weight: normal;
  color: #323437;
}
td {
  height: 75px;
  color: #000;
}
.caozuo {
  padding-left: 50px;
}
.pl {
  padding-left: 15px;
}
.chkBox {
  display: block;
  margin: 0 auto;
  width: 18px;
  height: 18px;
  background: #fff;
}
.aBtn_1 {
  padding: 10px;
}
</style>
