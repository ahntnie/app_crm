<template>
  <div>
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
          v-loading="loading"
          header-row-class-name="head_color"
          tooltip-effect="dark"
          style="width: 99.8%"
        >
          <el-table-column label="转账截图" align="center" min-width="120">
            <template slot-scope="scope">
              <img
                v-if="scope.row.piclink"
                class="pic_pay"
                :src="$fnc.getImgUrl(scope.row.piclink)"
                @click="showImg(scope.row.piclink)"
                alt
              />
              <span v-else>未上传</span>
            </template>
          </el-table-column>

          <el-table-column label="买方" min-width="150">
            <template slot-scope="scope">
              <div class="user_table">
                <span>买订单号&nbsp;&nbsp;</span>
                <small>{{scope.row.oid_buy }}</small>
                <br />
                <span>买家账号&nbsp;&nbsp;</span>
                <small>{{scope.row.uid_buy_cn}}</small>
                <br />
                <span>买家昵称&nbsp;&nbsp;</span>
                <small>{{scope.row.buy_nickname}}</small>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="卖方" min-width="150">
            <template slot-scope="scope">
              <div class="user_table">
                <span>卖家单号&nbsp;&nbsp;</span>
                <small>{{scope.row.oid_sell }}</small>
                <br />
                <span>卖家账号&nbsp;&nbsp;</span>
                <small>{{scope.row.uid_sell_cn}}</small>
                <br />
                <span>卖家昵称&nbsp;&nbsp;</span>
                <small>{{scope.row.sell_nickname}}</small>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="详情" min-width="150">
            <template slot-scope="scope">
              <div class="user_table">
                <span>数量&nbsp;&nbsp;</span>
                <small>{{scope.row.money }}</small>
                <br />
                <span>手续费&nbsp;&nbsp;</span>
                <small>{{scope.row.fee}}</small>
                <br />
                <span>币价&nbsp;&nbsp;</span>
                <small>{{scope.row.price|keepTwoNum}}</small>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="时间" min-width="150">
            <template slot-scope="scope">
              <div class="user_table">
                <span>出售时间&nbsp;&nbsp;</span>
                <small>{{scope.row.created_time|getTimeFormat}}</small>
                <br />
                <span>确认付款时间&nbsp;&nbsp;</span>
                <small>{{scope.row.payment_time |getTimeFormat}}</small>
                <br />
                <span>确认收款时间&nbsp;&nbsp;</span>
                <small>{{scope.row.confirm_time|getTimeFormat}}</small>
                <br />
                <span>更新时间&nbsp;&nbsp;</span>
                <small>{{scope.row.update_time|getTimeFormat}}</small>
                <br />
                <span>申述时间&nbsp;&nbsp;</span>
                <small>{{scope.row.state_time|getTimeFormat}}</small>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="状态" min-width="50">
            <template slot-scope="scope">{{ scope.row.status_cn }}</template>
          </el-table-column>

          <el-table-column label="操作" align="center" min-width="100">
            <template slot-scope="scope">
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                type="primary"
                @click="updateNews(scope.row.id, scope.row.oid)"
              >查看</el-button>
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                type="primary"
                @click="open_detail_dia(scope.row)"
              >资金流水</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft>
        累计总数：{{ list.sum }}
      </template>
    </tableComponents>
    <el-dialog :visible.sync="divimg">
      <img width="100%" :src="$fnc.getImgUrl(src)" style="width:300px;height:300px" alt />
    </el-dialog>
    <el-dialog title="资金流水" :visible.sync="detail_show" width="80%">
      <div class="black detail_box">
        <el-row>
          <el-col :span="24" class="pd_20">
            <el-table
              ref="multipleTable"
              :data="detail_data"
              border
              tooltip-effect="dark"
              style="width: 99.8%"
            >
              <el-table-column label="会员账号" min-width="50">
                <template slot-scope="scope">{{ scope.row.username }}</template>
              </el-table-column>

              <el-table-column label="会员昵称" min-width="50">
                <template slot-scope="scope">{{ scope.row.nickname }}</template>
              </el-table-column>

              <el-table-column label="订单号" min-width="50">
                <template slot-scope="scope">{{ scope.row.oid}}</template>
              </el-table-column>

              <el-table-column label="积分/现金" min-width="50">
                <template slot-scope="scope">
                  {{ $fnc.toFixedZ(scope.row.money,3) }}
                  {{scope.row.style_cn}}
                </template>
              </el-table-column>

              <el-table-column label="时间" min-width="50">
                <template slot-scope="scope">{{ scope.row.created_time |getTimeFormat }}</template>
              </el-table-column>

              <el-table-column label="剩余积分/现金" min-width="50">
                <template slot-scope="scope">
                  {{ $fnc.toFixedZ(scope.row.balance,3) }}
                  {{scope.row.style_cn}}
                </template>
              </el-table-column>

              <el-table-column label="交易类型" min-width="50">
                <template slot-scope="scope">{{ scope.row.style }}</template>
              </el-table-column>
            </el-table>
          </el-col>
        </el-row>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" size="small" @click="detail_show = false">确 定</el-button>
      </span>
    </el-dialog>
    <myEdit @parent="reload" :show.sync="myshow" :editId="editId" :clickNum="clickNum"></myEdit>
  </div>
</template>
<script>
import myEdit from "@/components/coin/coin_withdraw_edit.vue";
import { c2cComplainSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: c2cComplainSearchData,
      detail_data: [],
      detail_show: false,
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
      divimg: false,
      src: ""
    };
  },
  components: {
    myEdit,
  },
  methods: {
    open_detail_dia(info) {
      var params = {};
      params.oid_buy = info.oid_buy;
      params.oid_sell = info.oid_sell;
      this.$api.getCoin.get_c2c_order_detail(params).then(res => {
        if (res.data.code == 200) {
          this.detail_data = res.data.result;
          this.detail_show = true;
        }
      });
    },
    showImg(pic) {
      this.divimg = true;
      this.src = pic;
    },
    updateNews(id, ti) {
       this.$store.commit("addbreadcrumbs", {
        title: "查看",
        url: `/index/coin/c2c_order_edit?id=${id}&title=${ti}`
      });
      this.$router.push({
        path: "/index/coin/c2c_order_edit",
        query: { id: id, title: ti }
      });
    },

    handleSwitch(val, id) {
      //审核
      var params = {};
      params["id"] = id;
      val == true ? (params["is_show"] = 1) : (params["is_show"] = 0);
      this.$api.getCoin.lockCoinMachine(params);
    },

    showAddDialog() {
      this.show = true;
    },
    getSearch(obj) {
      this.searchAll = obj;
      this.$router.push(this.$route.path + "?page=" + 1);
      this.getNewsAll(obj);
    },
    getNewsAll(data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;
      this.$api.getCoin.getC2cOrderList(params).then(res => {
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
    },
    handleCurrentChange(val) {
      this.$router.push(this.$route.path + "?page=" + val);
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
    deleteNew(index, id) {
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
    showEditDialog(id) {
      this.myshow = true;
      this.editId = id;
      this.clickNum++;
    },
    reload() {
      this.getNewsAll();
    }
  },
  created() {
    this.$store.dispatch("getCoinCurrency");
    this.getNewsAll();
  },
  computed: {},
  watch: {
    $route() {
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
