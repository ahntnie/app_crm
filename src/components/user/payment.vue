<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="getSearch"
      :searchData="searchData" :isHaveAdd="false" exportUrl="/api/admin/export/payment_lists">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" stripe v-loading="loading" header-row-class-name="head_color"
          tooltip-effect="dark" style="width: 99.8%">

          <el-table-column label="用户信息" min-width="180">
            <template slot-scope="scope">
              <div style="display: flex; justify-content: flex-start; align-items: center;">
                <div class="img_bor_tx" style="margin-right:10px">
                  <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
                </div>
                <div class="tab_div">
                  <div>
                    <span>用户昵称：</span>
                    <span>{{ scope.row.nickname || "----" }}</span>
                  </div>
                  <div>
                    <span>会员账号：</span>
                    <span>{{ scope.row.username || "---" }}</span>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>


          <el-table-column label="订单号" min-width="180">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>平台订单号：</span>
                  <span>{{ scope.row.oid || "----" }}</span>
                </div>
                <div>
                  <span>商家订单号：</span>
                  <span>{{ scope.row.trade_no || "---" }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="支付信息" min-width="180">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>金额：</span>
                  <span>{{ scope.row.money | keepTwoNum }}</span>
                </div>
                <div>
                  <span>类型：</span>
                  <span>{{ scope.row.cate || "---" }}</span>
                </div>
                <div>
                  <span>方式：</span>
                  <span>{{ scope.row.types || "---" }}</span>
                </div>
               
              </div>
            </template>
          </el-table-column>
          <el-table-column label="支付信息" min-width="180">
            <template slot-scope="scope">
              <div class="tab_div">
            
               
                <div>
                  <span>支付时间：</span>
                  <span>{{ scope.row.created_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>备注：</span>
                  <span>{{ scope.row.remark || "---" }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

        </el-table>
      </template>
      <template v-slot:footerLeft>汇总金额：{{ list.sum || 0 }}元</template>
    </tableComponents>
  </div>
</template>
<script>
import { paymentSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      searchData: paymentSearchData,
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

      this.$api.getUser.payment_lists(params).then((res) => {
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
  },
};
</script>

<style lang="less" scoped></style>
