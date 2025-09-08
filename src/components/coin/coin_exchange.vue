<template>

    <tableComponents
      @sendUserSearch="getSearch"
      :searchData="userSearchData"
      :isHaveExport="false"
      :isHaveAdd="false"
      :isHavePagination="false"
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
          <el-table-column label="头像" min-width="80">
            <template slot-scope="scope">
              <div class="img_bor_tx">
                <img :src="$fnc.getImgUrl(scope.row.avatar)" alt>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="用户信息" min-width="190">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>用户昵称：</span>
                  <span>{{scope.row.nickname || '----'}}</span>
                </div>
                <div>
                  <span>会员账号：</span>
                  <span>{{scope.row.uid_cn}}</span>
                </div>
                <div>
                  <span>虚拟币等级：</span>
                  <span class="rat" v-show="scope.row.coin_rating_cn">{{scope.row.coin_rating_cn}}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="订单" min-width="190">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>划转方式：</span>
                  <span>{{ scope.row.cate_cn}}</span>
                </div>
                <div>
                  <span>订单号：</span>
                  <span>{{scope.row.oid}}</span>
                </div>
                <div>
                  <span>划转时间：</span>
                  <span>{{ scope.row.created_time | getTimeFormat}}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="金额" min-width="190">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>互转金额：</span>
                  <span>{{ scope.row.money }}</span>
                </div>
                <div>
                  <span>手续费：</span>
                  <span>{{ scope.row.fee }}</span>
                </div>
                <div>
                  <span>实际到账：</span>
                  <span>{{ scope.row.actual }}</span>
                </div>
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
                    :class="[scope.row.status_cn=='互转成功' ? 'sh' : 'lei_red']"
                  >{{ scope.row.status_cn}}</span>
                </div>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>
</template>
<script>
import coinExchangeSearch from "@/components/currency/coin/coinExchangeSearch.vue";
import { coinExchangeSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: coinExchangeSearchData,
      loading: false,
      list: [],
      allPage: 0,
      allNum: 0,
      pageSize: 10,
      currentPage: 1,
      searchAll: {}
    };
  },
  components: {
    coinExchangeSearch
  },
  methods: {
    getSearch(obj) {
      this.searchAll = obj;
      this.$router.push(this.$route.path+'?page='+1)
      this.getNewsAll(obj);
    },
    getNewsAll(data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;
      this.$api.getCoin.getexchange(params).then(res => {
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

      this.$router.push(this.$route.path+'?page='+val)
    }
  },

  created() {
    this.getNewsAll();
  },
  watch: {

          $route(){
            var params=this.searchAll;
                params.page=this.$route.query.page || 1;
                params.page_size=this.pageSize; 
                this.getNewsAll(params)
                this.currentPage=Number(this.$route.query.page) || 1;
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
