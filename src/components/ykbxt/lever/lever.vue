<template>
  <div>
    <tableComponents
      :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="getSearch"
      :searchData="searchData"
      :isHaveExport="false"
      @toAdd="editHotel"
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
          <el-table-column label="币种" min-width="80">
            <template slot-scope="scope">{{ scope.row.iden }}</template>
          </el-table-column>

          <el-table-column label="用户头像" min-width="100">
            <template slot-scope="scope">
              <div class="img_bor_tx">
                <img :src="$fnc.getImgUrl(scope.row.avatar)" class="user_img" />
              </div>
            </template>
          </el-table-column>

          <el-table-column label="用户信息" min-width="120">
            <template slot-scope="scope">
              <div class="user_table">
                <span>账号：</span>
                <small>{{ scope.row.username }}</small>
                <br />
                <span>昵称：</span>
                <small>{{ scope.row.nickname }}</small>
                <br />
              </div>
            </template>
          </el-table-column>

          <el-table-column label="订单信息" min-width="160">
            <template slot-scope="scope">
              <div class="user_table">
                <span>单号：</span>
                <small>{{ scope.row.oid }}</small>
                <br />
                <span>数量：</span>
                <small>{{ scope.row.number }}</small>
                <br />
                <span>类型：</span>
                <small>{{ scope.row.types==1?"买涨":"买跌" }}</small>
                <br />
                <span>状态：</span>
                <small>{{ scope.row.status==1?"手动交割":scope.row.status==2?"平仓":scope.row.status==3?"爆仓":"持仓" }}</small>
                <br />
              </div>
            </template>
          </el-table-column>
          <el-table-column label="杠杆信息" min-width="160">
            <template slot-scope="scope">
              <div class="user_table">
                <span>杠杆：</span>
                <small>{{ scope.row.lever }}</small>
                <br />
                <span>当前价格：</span>
                <small>{{ scope.row.price }}</small>
                <br />
                <span>买入成本价格：</span>
                <small>{{ scope.row.cost }}</small>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="比例信息" min-width="160">
            <template slot-scope="scope">
              <div class="user_table">
                <span>止盈比例：</span>
                <small>{{ scope.row.take }}</small>
                <br />
                <span>止盈价格：</span>
                <small>{{ scope.row.take_price }}</small>
                <br />
                <span>止损比例：</span>
                <small>{{ scope.row.stop }}</small>
                <br />
                <span>止损价格：</span>
                <small>{{ scope.row.stop_price }}</small>
                <br />
              </div>
            </template>
          </el-table-column>

          <el-table-column label="其他信息" min-width="160">
            <template slot-scope="scope">
              <div class="user_table">
                <span>盈亏：</span>
                <small>{{ scope.row.complete_profit }}</small>
                <br />
                <span>交割数量：</span>
                <small>{{ scope.row.complete_money }}</small>
                <br />
                <span>完成价格：</span>
                <small>{{ scope.row.complete_price }}</small>
                <br />
                <span>完成时间：</span>
                <small>{{ scope.row.complete_time | getTimeFormat }}</small>
                <br />
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>
  </div>
</template>
<script>
import { leverSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      searchData: leverSearchData,
      loading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      searchAll: {},
    };
  },
  components: {},
  methods: {
    getSearch(obj) {
      this.searchAll = obj;
      this.getNewsAll(obj);
    },
    getNewsAll(data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;

      this.$api.getCoin.get_coin_lever_lists(params).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
    },
    handleSizeChange: function (size) {
      var params = this.searchAll;
      params.page = 1;
      params.page_size = size;
      this.pageSize = size;
      this.currentPage = 1;
      this.getNewsAll(params);
    },
    handleCurrentChange: function (currentPage) {
      var params = this.searchAll;
      params.page = currentPage;
      params.page_size = this.pageSize;
      this.currentPage = parseInt(currentPage);
      this.getNewsAll(params);
    },
  },
  created() {
    this.getNewsAll();
    this.$store.dispatch("getCoinCurrency", { is_lever: 1 });
  },
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
.user_table span {
  font-size: 13px;
}
</style>
