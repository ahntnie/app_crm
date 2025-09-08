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
          v-loading="loading"
          stripe
          header-row-class-name="head_color"
          tooltip-effect="dark"
          style="width: 99.8%"
        >
          <el-table-column label="转出用户" min-width="150">
            <template slot-scope="scope">
              <div class="user_table">
                <span>用户昵称：</span>
                <small>{{scope.row.nickname || '----' }}</small>
                <br />
                <span>会员账号：</span>
                <small>{{scope.row.uid_cn}}</small>
                <br />
                <span>虚拟币等级</span>
                <small>{{scope.row.coin_rating_cn}}</small>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="转入用户" min-width="150">
            <template slot-scope="scope">
              <div class="user_table">
                <span>用户昵称：</span>
                <small>{{scope.row.other_nickname || '----'}}</small>
                <br />
                <span>会员账号：</span>
                <small>{{scope.row.other_uid_cn}}</small>
                <br />
                <span>虚拟币等级：</span>
                <small>{{scope.row.other_coin_rating_cn}}</small>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="订单" min-width="150">
            <template slot-scope="scope">
              <div class="user_table">
                <span>金额类型：</span>
                <small>{{scope.row.cate_cn }}</small>
                <br />
                <span>订单号：</span>
                <small>{{scope.row.oid}}</small>
                <br />
                <span>申请时间：</span>
                <small>{{scope.row.created_time | getTimeFormat}}</small>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="金额" min-width="150">
            <template slot-scope="scope">
              <div class="user_table">
                <span>互转金额：</span>
                <small>{{scope.row.money |keepTwoNum }}</small>
                <br />
                <span>手续费 ：</span>
                <small>{{scope.row.fee}}</small>
                <br />
                <span>实际到账：</span>
                <small>{{scope.row.actual | keepTwoNum}}</small>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="状态" min-width="50">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span
                    style="height:auto;line-height:1.4"
                    class="rat"
                    :class="[scope.row.status_cn=='已完成' ? 'sh' : 'lei_red']"
                  >{{ scope.row.status_cn}}</span>
                </div>
                <div>
                  <span
                    style="height:auto;line-height:1.4;margin-top: 5px;"
                    class="rat"
                    :class="[scope.row.types_cn=='红包' ? 'sh' : 'lei_red']"
                  >{{ scope.row.types_cn}}</span>
                </div>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>
  </div>
</template>
<script>
import { coinTransferSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: coinTransferSearchData,
      loading: false,
      list: [],
      allPage: 0,
      allNum: 0,
      pageSize: 10,
      currentPage: 1,
      searchAll: {}
    };
  },
  methods: {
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
      this.$api.getCoin.gettransfer(params).then(res => {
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
    }
  },
  created() {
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

