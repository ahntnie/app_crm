<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="getSearch"
      :searchData="searchData" :isHaveAdd="false" exportUrl="/api/admin/export/refund_lists">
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
                <div>
                  <span>退款单号：</span>
                  <span>{{ scope.row.refund_id || "---" }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="订单信息" min-width="180">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>实付：</span>
                  <span>{{ scope.row.order.money | keepTwoNum }}元</span>
                </div>
                <div>
                  <span>类型：</span>
                  <span>{{ scope.row.order.types_cn }}</span>
                </div>
                <div>
                  <span>状态：</span>
                  <span>{{ scope.row.order.status }}</span>
                </div>
                <div>
                  <span>支付方式：</span>
                  <span>{{ scope.row.order.pay }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="退款信息" min-width="180">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>金额：</span>
                  <span>{{ scope.row.money | keepTwoNum }} 元</span>
                </div>
                <div>
                  <span>方式：</span>
                  <span>{{ scope.row.types == 2 ? "支付宝" : "微信" }}</span>
                </div>
               
                <div v-if="scope.row.created_time > 0">
                  <span>退款时间：</span>
                  <span> {{ scope.row.created_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>备注：</span>
                  <span>{{ scope.row.remark || '---' }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="退款状态" min-width="60">
            <template slot-scope="scope">
              <el-tag type="danger" v-if="scope.row.status == 2">失败</el-tag>
              <el-tag type="success" v-else-if="scope.row.status == 1">成功</el-tag>
              <el-tag type="info" v-else>暂无</el-tag>
            </template>
          </el-table-column>

        </el-table>
      </template>
      <template v-slot:footerLeft>退款总金额：{{ list.sum || 0 }}元</template>
    </tableComponents>
  </div>
</template>
<script>
import { wxrefundSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      searchData: wxrefundSearchData,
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

      this.$api.getUser.payment_refund_lists(params).then((res) => {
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
