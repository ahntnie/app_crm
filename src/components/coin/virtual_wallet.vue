<template>
  <div>
    <tableComponents :pagination="{
        currentPage,
        pageSize: pagesize,
        total: wallet_list.all_num
      }" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="receive_search"
        :searchData="userSearchData" :isHaveExport="false" :isHaveAdd="false">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="wallet_list.data" v-loading="loading" stripe header-row-class-name="head_color" tooltip-effect="dark"
            style="width: 99.8%">
          <el-table-column label="头像" min-width="50">
            <template slot-scope="scope">
              <div class="img_bor_tx">
                <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
              </div>
            </template>
          </el-table-column>
          <el-table-column label="用户信息" min-width="150">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>用户昵称：</span>
                  <span>{{ scope.row.nickname || "----" }}</span>
                </div>
                <div>
                  <span>用户名：</span>
                  <span>{{ scope.row.username }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="余额信息" min-width="150">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>币种：</span>
                  <span>{{ scope.row.cate || "----" }}</span>
                </div>
                <div>
                  <span>账号余额：</span>
                  <span>{{ scope.row.account_money }}</span>
                </div>
                <div>
                  <span>释放余额：</span>
                  <span>{{ scope.row.freed_money }}</span>
                </div>
                <div>
                  <span>分配余额：</span>
                  <span>{{ scope.row.distribution_money }}</span>
                </div>
                <div>
                  <span>{{
                      scope.row.cate.indexOf("TRC") >= 0 ? "TRX" : "ETH"
                    }}余额：</span>
                  <span>{{ scope.row.sxf_money }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="时间信息" min-width="150">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>可分配时间：</span>
                  <span>{{ scope.row.assignable_time }}</span>
                </div>
                <div>
                  <span>执行时间：</span>
                  <span>{{ scope.row.carried_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>释放时间：</span>
                  <span>{{ scope.row.freed_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>有效时间：</span>
                  <span>{{ scope.row.effective_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>分配时间：</span>
                  <span>{{ scope.row.distribution_time | getTimeFormat }}</span>
                </div>
                <div v-show="scope.row.gj_time && scope.row.gj_time != 0">
                  <span>归集执行时间：</span>
                  <span>{{ scope.row.gj_time | getTimeFormat }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="状态" min-width="190">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>状态：</span>
                  <span>{{ scope.row.status }}</span>
                </div>
                <div>
                  <span>公匙：</span>
                  <span>{{ scope.row.publickey }}</span>
                </div>
                <div>
                  <span>私匙：</span>
                  <span>{{ scope.row.privatekey }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="left" min-width="100">
            <template slot-scope="scope">
              <el-button :loading="$store.state.isLoading" v-if="scope.row.status == '空闲'" class="mar_bottom_15" size="mini" type="primary"
                  @click="draw(scope.row.id)">手动提币</el-button>
              <br />
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>
  </div>
</template>
<script>
import { coinVirtualWalletSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  name: "virtual_wallet",
  data () {
    return {
      userSearchData: coinVirtualWalletSearchData,
      serarch_from: {},
      is_search: false,
      loading: false,
      wallet_list: {},
      currentPage: 1, //初始页
      pagesize: 10 //    每页的数据
    };
  },

  created () {
    this.get_wallet_list(1);
  },
  methods: {
    draw (id) {
      var params = { id: id };
      this.$api.getCoin.draw_coin(params).then(res => {
        if (res.data.code == 200) {
          this.$fnc.alertSuccess(res.data.result);
          this.get_wallet_list(this.currentPage);
        } else {
          this.$fnc.alertError(res.data.result);
        }
      });
    },
    receive_search (val) {
      this.serarch_from = val;
      this.search_wallet_list(1);
    },
    // 初始页currentPage、初始每页数据数pagesize和数据data
    handleSizeChange: function (size) {
      //每页下拉显示数据
      console.log(this.pagesize);
      this.pagesize = size;
      this.get_wallet_list(1);
    },
    handleCurrentChange: function (currentPage) {
      //点击第几页
      this.currentPage = parseInt(currentPage);
      if (this.is_search) {
        //是搜索
        this.get_wallet_list(this.currentPage);
      } else {
        //不是搜索
        this.get_wallet_list(this.currentPage);
      }
    },
    search_wallet_list (page) {
      this.loading = true;
      var params = this.serarch_from;
      params.page = page;
      params.page_size = this.pagesize;
      this.$api.getCoin.get_walletlist(params).then(res => {
        if (res.data.code == 200) {
          this.wallet_list = res.data.result;
          this.loading = false;
        } else {
          this.$fnc.alerterror(res.data.result);
          this.loading = false;
        }
      });
    },
    get_wallet_list (page) {
      this.loading = true;
      this.$api.getCoin
        .get_walletlist({ page: page, page_size: this.pagesize })
        .then(res => {
          if (res.data.code == 200) {
            this.wallet_list = res.data.result;
            this.loading = false;
          } else {
            this.$fnc.alerterror(res.data.result);
            this.loading = false;
          }
        });
    }
  }
};
</script>
<style scoped></style>
