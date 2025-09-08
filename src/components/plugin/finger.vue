<template>
  <div v-loading="loading">
    <tableComponents
      :pagination="{currentPage,pageSize,total:list.all_num}"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="getSearch"
      :searchData="userSearchData"
      :isHaveExport="false"
      :isHaveAdd="false"
    >
      <template v-slot:table>
        <el-table
          ref="multipleTable"
          :data="list.data"
          stripe
          header-row-class-name="head_color"
          tooltip-effect="dark"
          style="width: 99.8%"
          @selection-change="handleSelectionChange"
        >
          <el-table-column type="selection" class="tc" width="35"></el-table-column>

          <el-table-column label="单号" min-width="80">
            <template slot-scope="scope">{{ scope.row.oid }}</template>
          </el-table-column>

          <el-table-column label="押注" min-width="35">
            <template slot-scope="scope">{{ scope.row.stake }}</template>
          </el-table-column>
          
          <el-table-column label="发起信息" min-width="35">
            <template slot-scope="scope">
              <span>账号：</span>
              <small>{{ scope.row.username_1 || "----" }}</small>
              <br />
              <span>昵称：</span>
              <small>{{ scope.row.nickname_1 || "----" }}</small>
              <br />
              <span>出拳：</span>
              <small>{{ scope.row.choose_1_cn || "----" }}</small>
            </template>
          </el-table-column>
          
          <el-table-column label="应战信息" min-width="35">
            <template slot-scope="scope">
              <span>账号：</span>
              <small>{{ scope.row.username_2 || "----" }}</small>
              <br />
              <span>昵称：</span>
              <small>{{ scope.row.nickname_2 || "----" }}</small>
              <br />
              <span>出拳：</span>
              <small>{{ scope.row.choose_2_cn || "----" }}</small>
              <br />
              <span>结果：</span>
              <small>{{ scope.row.winner_cn || "----" }}</small>
            </template>
          </el-table-column>

          <!-- <el-table-column label="发起账号" min-width="35">
            <template slot-scope="scope">{{ scope.row.username_1 }}</template>
          </el-table-column>

          <el-table-column label="发起昵称" min-width="35">
            <template slot-scope="scope">{{ scope.row.nickname_1 }}</template>
          </el-table-column>

          <el-table-column label="发起出拳" min-width="35">
            <template slot-scope="scope">{{ scope.row.choose_1_cn }}</template>
          </el-table-column> -->

          <!-- <el-table-column label="应战账号" min-width="35">
            <template slot-scope="scope">{{ scope.row.username_2 }}</template>
          </el-table-column>

          <el-table-column label="应战昵称" min-width="35">
            <template slot-scope="scope">{{ scope.row.nickname_2 }}</template>
          </el-table-column>

          <el-table-column label="应战出拳" min-width="35">
            <template slot-scope="scope">{{ scope.row.choose_2_cn }}</template>
          </el-table-column>

          <el-table-column label="应战结果" min-width="35">
            <template slot-scope="scope">{{ scope.row.winner_cn}}</template>
          </el-table-column> -->

          <el-table-column label="服务费" min-width="35">
            <template slot-scope="scope">{{ scope.row.charge }}</template>
          </el-table-column>

          <el-table-column label="操作" align="center" min-width="100">
            <template slot-scope="scope">
              <!-- <el-button  :loading='$store.state.isLoading' size="mini" :disabled="scope.row.is_end=='1'"  :type="scope.row.is_end=='0'? 'primary':'success'" @click="JieSuan(scope.row.id,scope.row.stage)">{{scope.row.is_end=='0'? '去结算':'已结算'}}</el-button> -->
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                type="primary"
                @click="endGuess(scope.row)"
              >查看</el-button>
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                @click="deleteNew(scope.$index, scope.row.id)"
                type="danger"
              >删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft>
        <a class="aBtn aBtn_1 aBtn_lan2" @click="delSelection">删除</a>
      </template>
    </tableComponents>

    <el-dialog :title="'结果'" :visible.sync="dioForm" width="800px" class="tl size_13">
      <el-form label-position="right" label-width="120px" :model="form">
        <el-form-item label="单号">
          <el-col :span="12">
            <el-input size="small" :disabled="true" clearable v-model="form.oid"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="押注">
          <el-col :span="12">
            <el-input size="small" :disabled="true" clearable v-model="form.stake"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="发起玩家">
          <el-col :span="12">
            <el-input size="small" :disabled="true" clearable v-model="form.username_1"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="发起猜拳">
          <el-col :span="12">
            <el-input size="small" :disabled="true" clearable v-model="form.choose_1_cn"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="发起人奖励">
          <el-col :span="12">
            <el-input size="small" :disabled="true" clearable v-model="form.earn_1"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="应战玩家">
          <el-col :span="12">
            <el-input size="small" :disabled="true" clearable v-model="form.username_2"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="应战出拳">
          <el-col :span="12">
            <el-input size="small" :disabled="true" clearable v-model="form.choose_2_cn"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="应战奖励">
          <el-col :span="12">
            <el-input size="small" :disabled="true" clearable v-model="form.earn_2"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="平台利率千分比">
          <el-col :span="12">
            <el-input size="small" :disabled="true" clearable v-model="form.rate"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="服务费">
          <el-col :span="12">
            <el-input size="small" :disabled="true" clearable v-model="form.charge"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="结算类型">
          <el-col :span="16">
            <el-radio-group v-model="form.balance_type" :disabled="true">
              <el-radio
                :label="item.value"
                v-for="(item,index) in rewardOption"
                :key="index"
              >{{item.label}}</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <!-- <el-button  :loading='$store.state.isLoading' size="small" @click="dioForm = false">关闭</el-button> -->
        <!-- <el-button  :loading='$store.state.isLoading' size="small" v-if="!end" type="primary" @click="subpoitInfo">确 定</el-button> -->
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { fingerSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: fingerSearchData,
      show: false,
      myshow: false,
      loading: false,
      list: [],
      allPage: 0,
      allNum: 0,
      pageSize: 10,
      currentPage: 1,
      editId: "",
      multipleSelection: "",
      arr: [],
      visible: false,
      clickNum: 1,
      updataIndex: "",
      searchAll: {},
      dioForm: false,
      form: {
        id: "",
        point: "",
        rf: ""
      },
      end: false,
      rewardOption: this.$store.state.rewardOption,
      searchAll: {}
    };
  },

  methods: {
    showpoit(row) {
      this.form = row;
      this.dioForm = true;
      this.end = false;
    },
    endGuess(row) {
      this.form = row;
      this.dioForm = true;
      // this.end=true;
    },

    JieSuan(id, stage) {
      this.$swal
        .fire({
          title: "是否结算?",
          text: "是否结算期号：" + stage,
          type: "warning",
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33",
          confirmButtonText: "结算",
          cancelButtonText: "不结算"
        })
        .then(result => {
          if (result.value) {
            var params = {};
            params.id = id;
            params.stage = stage;
            //  params.rf=rf;
            this.$api.getPlugin.endearly(params).then(res => {
              if (res.data.code == 200) {
                this.$fnc.alertSuccess({ text: "结算成功" });
                this.getNewsAll(obj);
              } else {
                this.$fnc.alertError(res.data.code_desc, res.data.result);
              }
            });
          }
        });
    },

    subpoitInfo() {
      var params = {};
      if (!this.end) {
        console.log(this.form);
        params.id = this.form.id;
        params.point = this.form.point;
        params.rf = this.form.rf;
        this.$api.getPlugin.setpoitinfo(params).then(res => {
          console.log(res);
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "录入成功" });
            this.dioForm = false;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
      }
    },
    showAddDialog() {
      this.show = true;
      console.log(this.show);
    },
    getSearch(obj) {
      this.searchAll = obj;
      this.getNewsAll(obj);
    },
    getNewsAll(data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;
      this.$api.getPlugin.getFingerlordList(params).then(res => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
    },
    handleSizeChange(val) {
      var params = this.searchAll;
      params.page = "";
      params.page_size = val;
      this.getNewsAll(params);
      this.pageSize = val;
      // console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      // console.log(`当前页:`+val)
                this.currentPage = val;
      var params = this.searchAll;
      params.page = val;
      params.page_size = this.pageSize;
      this.getNewsAll(params);
    },
    handleSelectionChange(val) {
      //多选框赋值
      this.multipleSelection = val;
    },
    delSelection() {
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
            console.log(this.multipleSelection[i]["id"]);
            str += this.multipleSelection[i].id + "@";
          }
          str = str.slice(0, -1);
          console.log(str);
          var data = { id_str: str };
          this.$api.getPlugin.delfinger(data).then(res => {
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
    deleteNew(index, id) {
      console.log(id);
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
          this.$api.getPlugin.delfinger(data).then(res => {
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
    showEditDialog(id) {
      this.myshow = true;
      this.editId = id;
      this.clickNum++;
      console.log(this.clickNum);
    },
    reload(id) {
      this.getNewsAll(this.searchAll);
    }
  },
  beforeCreate() {
    this.loading = true; //数据未加载之前调用loading
  },
  created() {
    this.getNewsAll();
    this.loading = false;
  },
  computed: {},
  watch: {
    arr() {
      console.log("批量操作", this.arr);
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
