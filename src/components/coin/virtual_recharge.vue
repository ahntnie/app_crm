<template>
  <div>
    <tableComponents
      :pagination="{currentPage,pageSize:pagesize,total:recharge_list.all_num}"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="receive_search"
      :searchData="userSearchData"
      :isHaveExport="false"
      :isHaveAdd="false"
    >
      <template v-slot:table>
        <el-table
          ref="multipleTable"
          :data="recharge_list.data"
          v-loading="loading"
          stripe
          header-row-class-name="head_color"
          tooltip-effect="dark"
          style="width: 99.8%"
        >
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
                  <span>{{scope.row.nickname || '----'}}</span>
                </div>
                <div>
                  <span>用户名：</span>
                  <span>{{scope.row.username || '----'}}</span>
                </div>
                <div>
                  <span>订单号：</span>
                  <span>{{scope.row.oid || '----'}}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="余额信息" min-width="150">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>币种：</span>
                  <span>{{scope.row.cate || '----'}}</span>
                </div>
                <div>
                  <span>账号余额：</span>
                  <span>{{scope.row.account_money}}</span>
                </div>
                <div>
                  <span>分配余额：</span>
                  <span>{{scope.row.distribution_money}}</span>
                </div>
                <div>
                  <span>金额：</span>
                  <span>{{scope.row.money}}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="充值时间" min-width="190">
            <template slot-scope="scope">{{scope.row.created_time |getTimeFormat}}</template>
          </el-table-column>
          <el-table-column label="公匙地址" min-width="190">
            <template slot-scope="scope">{{scope.row.publickey }}</template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>
  </div>
</template>
<script>
import { coinVirtualRechargeSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  name: "coin_must",
  data() {
    return {
      userSearchData: coinVirtualRechargeSearchData,
      serarch_from: {},
      is_search: false,
      loading: false,
      recharge_list: {},
      currentPage: 1, //初始页
      pagesize: 10 //    每页的数据
    };
  },
  components: {},
  created() {
    this.get_recharge_list(1);
  },
  methods: {
    del_list_detail(item) {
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
          var data = { stage: item.stage };
          this.$api.getUser.det_timelist(data).then(res => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了这些信息。", "success");
              this.get_in_record();
            } else {
              this.$swal("删除失败！", "出错啦！", "success");
              this.get_in_record();
            }
          });
        }
      });
    },
    receive_search(val) {
      this.serarch_from = val;
      this.search_coin_list(1);
    },
    // 初始页currentPage、初始每页数据数pagesize和数据data
    handleSizeChange: function(size) {
      //每页下拉显示数据
      console.log(this.pagesize);
      this.pagesize = size;
      this.get_recharge_list(1);
    },
    handleCurrentChange: function(currentPage) {
      //点击第几页
      this.currentPage = parseInt(currentPage);
      if (this.is_search) {
        //是搜索
        this.get_recharge_list(this.currentPage);
      } else {
        //不是搜索
        this.get_recharge_list(this.currentPage);
      }
    },
    search_coin_list(page) {
      this.loading = true;
      var params = this.serarch_from;
      params.page = page;
      params.page_size = this.pagesize;
      this.$api.getCoin.get_rechargelist(params).then(res => {
        if (res.data.code == 200) {
          this.recharge_list = res.data.result;
          this.loading = false;
        } else {
          this.$fnc.alerterror(res.data.result);
          this.loading = false;
        }
      });
    },
    get_recharge_list(page) {
      this.loading = true;
      this.$api.getCoin
        .get_rechargelist({ page: page, page_size: this.pagesize })
        .then(res => {
          if (res.data.code == 200) {
            this.recharge_list = res.data.result;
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
<style  scoped>
</style>
