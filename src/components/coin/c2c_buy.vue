div<template>
  <div class="bg_write">
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange"
        @handleSizeChange="handleSizeChange" @sendUserSearch="getSearch" :searchData="userSearchData" :isHaveExport="false" :isHaveAdd="false">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" v-loading="loading" stripe header-row-class-name="head_color" tooltip-effect="dark"
            style="width: 99.8%">
          <el-table-column label="头像" min-width="80">
            <template slot-scope="scope">
              <div class="img_bor_tx">
                <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
              </div>
            </template>
          </el-table-column>

          <el-table-column label="用户信息" min-width="190">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>用户昵称：</span>
                  <span>{{ scope.row.nickname || "----" }}</span>
                </div>
                <div>
                  <span>会员账号：</span>
                  <span>{{ scope.row.uid_cn }}</span>
                </div>
                <div>
                  <span>会员备注：</span>
                  <span>{{ scope.row.admin_remark }}</span>
                </div>
                <div>
                  <span>虚拟币等级：</span>
                  <span class="rat" v-show="scope.row.coin_rating_cn">{{
                    scope.row.coin_rating_cn
                  }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="订单" min-width="190">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>交易类型：</span>
                  <span>{{ scope.row.types_cn }}</span>
                </div>
                <div>
                  <span>订单号：</span>
                  <span>{{ scope.row.oid }}</span>
                </div>
                <div>
                  <span>完成时间：</span>
                  <span>{{ scope.row.update_time | getTimeFormat }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="提币" min-width="190">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>求购数量/单价：</span>
                  <span>{{ scope.row.money | keepTwoNum }}/{{
                      scope.row.price | keepTwoNum
                    }}</span>
                </div>
                <div>
                  <span>AICQ活动：</span>
                  <span>{{ scope.row.coin }}</span>
                </div>
                <div>
                  <span>AICQ存储：</span>
                  <span>{{ scope.row.coin_storage }}</span>
                </div>
                <div>
                  <span>诚信值：</span>
                  <span>{{ scope.row.integrity }}</span>
                </div>
                <div>
                  <span>累计消费：</span>
                  <span>{{ scope.row.coin_buy }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="状态" min-width="180">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>总价(CNY)/手续费(fee)：</span>
                  <span>{{ (scope.row.money * scope.row.price) | keepTwoNum }}/{{
                      scope.row.fee
                    }}</span>
                </div>
                <div>
                  <span>交易方式：</span>
                  <img src="../../assets/img/zfb.png" class="pay_ic" alt v-if="scope.row.manner.indexOf('支付宝') >= 0" />
                  <img src="../../assets/img/wx.png" class="pay_ic" alt v-if="scope.row.manner.indexOf('微信') >= 0" />
                  <img src="../../assets/img/yhk.png" class="pay_ic" alt v-if="scope.row.manner.indexOf('银行卡') >= 0" />
                </div>
                <div>
                  <span>状态：</span>
                  <span class="rat" :class="[scope.row.status_cn == '已支付' ? 'lei_red' : '']">{{ scope.row.status_cn }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="操作" align="left" min-width="100">
            <template slot-scope="scope">
              <el-button :loading="$store.state.isLoading" class="mar_bottom_15" size="mini" type="primary"
                  @click="updateNews(scope.row.id, scope.row.oid)">查看</el-button>
              <br />
              <el-button :loading="$store.state.isLoading" type="warning" size="mini" v-if="scope.row.status == 1" @click="
                  closeOrder(scope.row.id, scope.row.uid_cn, scope.row.oid)
                ">撤销</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft> 累计总数：{{ list.sum }} </template>
    </tableComponents>
    <myEdit @parent="reload" :show.sync="myshow" :editId="editId" :clickNum="clickNum"></myEdit>
  </div>
</template>
<script>
import myEdit from "@/components/coin/coin_withdraw_edit.vue";
import { c2cBuySearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data () {
    return {
      userSearchData: c2cBuySearchData,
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
      end: false
    };
  },
  components: {
    myEdit
  },
  methods: {
    getList () {
      this.$api.getCoin.getCoinGrade({}).then(res => {
        if (res.data.code == 200) {
          this.$store.commit("setCoinReatting", res.data.result);
        }
      });
    },
    closeOrder (id, user, oid) {
      var that = this;
      this.$swal({
        title: "确定撤销账号：" + user + "的订单吗？",
        text: "订单号：" + oid,
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要撤销",
        cancelButtonText: "取消撤销"
      }).then(willDelete => {
        if (willDelete.value) {
          that.$api.getCoin.cexiaoC2cOrder({ id }).then(res => {
            if (res.data.code == 200) {
              that.$swal("撤销成功！", "您已经撤销了所选信息。", "success");
              that.getNewsAll(that.searchAll);
            } else {
              that.$swal("撤销失败！", "出错啦！", "warning");
            }
          });
        }
      });
    },
    updateNews (id, ti) {
      this.$store.commit("addbreadcrumbs", {
        title: "交易明细",
        url: `/index/coin/c2c_buy_edit?id=${id}&title=${ti}`
      });
      this.$router.push({
        path: "/index/coin/c2c_buy_edit",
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
      this.getNewsAll(obj);
    },
    getNewsAll (data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;
      this.$api.getCoin.getc2cbuyList(params).then(res => {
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
      // console.log(`每页 ${val} 条`);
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
    this.$store.dispatch("getCoinCurrency");
    this.getList();
    this.getNewsAll();
  },
  computed: {},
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
