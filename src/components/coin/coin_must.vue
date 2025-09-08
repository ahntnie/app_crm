<template>
  <div>
    <tableComponents
      :pagination="{currentPage,pageSize:pagesize,total:must_list.all_num}"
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
          :data="must_list.data"
          v-loading="loading"
          stripe
          header-row-class-name="head_color"
          tooltip-effect="dark"
          style="width: 99.8%"
        >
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
                  <span>{{scope.row.nickname || '----'}}</span>
                </div>
                <div>
                  <span>会员账号：</span>
                  <span>{{scope.row.uid_cn}}</span>
                </div>
                <div>
                  <span>会员备注：</span>
                  <span>{{scope.row.admin_remark}}</span>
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
                  <span>订单号：</span>
                  <span>{{ scope.row.oid}}</span>
                </div>

                <div>
                  <span>到期时间：</span>
                  <span>{{ scope.row.stage | getTimeFormat }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="管理" min-width="190">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>投入值：</span>
                  <span>{{ scope.row.stake |keepTwoNum}}</span>
                </div>

                <div>
                  <span>周期天数：</span>
                  <span>{{scope.row.cycle}}</span>
                </div>
                <div>
                  <span>盈利百分比：</span>
                  <span>{{scope.row.win}}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="状态" min-width="180">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>是否到期：</span>

                  <span v-if="scope.row.is_end == 0" class="rat">未到期</span>
                  <span v-if="scope.row.is_end == 1" class="rat">已到期</span>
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
import { coinMustSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  name: "coin_must",
  data() {
    return {
      userSearchData: coinMustSearchData,
      serarch_from: {},
      is_search: false,
      loading: false,
      must_list: {},
      currentPage: 1, //初始页
      pagesize: 10 //    每页的数据
    };
  },
  components: {
  },
  created() {
    this.get_coin_list(1);
  },
  methods: {
    receive_search(val) {
      console.log(val);
      this.serarch_from = val;
      this.search_coin_list(1);
    },
    // 初始页currentPage、初始每页数据数pagesize和数据data
    handleSizeChange: function(size) {
      //每页下拉显示数据
      console.log(this.pagesize);
      this.pagesize = size;
      this.get_coin_list(1);
    },
    handleCurrentChange: function(currentPage) {
      //点击第几页
      this.currentPage = parseInt(currentPage);
      if (this.is_search) {
        //是搜索
        this.get_coin_list(this.currentPage);
      } else {
        //不是搜索
        this.get_coin_list(this.currentPage);
      }
    },
    search_coin_list(page) {
      this.loading = true;
      var params = this.serarch_from;
      params.page = page;
      params.page_size = this.pagesize;
      this.$api.getCoin.get_mustlist(params).then(res => {
        if (res.data.code == 200) {
          this.must_list = res.data.result;
          this.loading = false;
        } else {
          this.$fnc.alerterror(res.data.result);
          this.loading = false;
        }
      });
    },
    get_coin_list(page) {
      this.loading = true;
      this.$api.getCoin
        .get_mustlist({ page: page, page_size: this.pagesize })
        .then(res => {
          if (res.data.code == 200) {
            this.must_list = res.data.result;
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
