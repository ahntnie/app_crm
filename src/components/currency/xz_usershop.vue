<template>
  <div>
    <el-dialog title="商家添加" :append-to-body="true" @close="closeDio" :visible.sync="dialogTableVisible" width="800px"
        style="padding:20px;overflow-x: hidden;">
      <el-row class="seaheaad">
        <el-col :span="24">
          <materialSearch searchtitle="用户名" @sendSearch="getSearch"></materialSearch>
        </el-col>
        <el-col :span="4">
          <!-- <el-button :loading='$store.state.isLoading'
                        type="success"
                        v-if="isAll"
                        size="small"
          @click="addShops({id:'0'})">选择所有商家</el-button>-->
        </el-col>
      </el-row>
      <el-table ref="multipleTable" :data="list.data" stripe header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%">
        <el-table-column label="会员" min-width="100" align="center">
          <template slot-scope="scope">
            <div class="tl" style="display:flex;flex-flow:column;justify-content: center;align-items: center;">
              <img style="width:50px;height:50px" :src="imgError(scope.row.avatar)" class="user_img" />
              <span style="padding-top:0;padding-bottom:0;">{{
                scope.row.rating_cn
              }}</span>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="会员信息" min-width="200">
          <template slot-scope="scope">
            <div class="user_table">
              <span>用户昵称：</span>
              <small>{{ scope.row.nickname || "----" }}</small>
              <br />
              <span>店铺名称：</span>
              <small>{{ scope.row.shop_title || "----" }}</small>
              <br />
              <span>用户账号：</span>
              <small>{{ scope.row.username }}</small>
              <br />
              <span>推荐人：</span>
              <small>{{ scope.row.tid_cn }}</small>
              <br />
              <span>注册时间：</span>
              <small>{{ scope.row.created_time | getTimeFormat }}</small>
              <br />
            </div>
          </template>
        </el-table-column>
        <el-table-column label="下级会员数" min-width="150">
          <template slot-scope="scope">
            <div class="user_table">
              直推/分销：{{ scope.row.ynumber }} / {{ scope.row.yvip }}
              <br />
              累计消费： {{ scope.row.buy | toFixedNum }}
              <br />
              累计佣金： {{ scope.row.sum_amount | toFixedNum }}
              <br />
            </div>
          </template>
        </el-table-column>

        <el-table-column label min-width="150">
          <template slot-scope="scope">
            <div class="user_table">
              订单数： {{ scope.row.s_order_num }}
              <br />
              销售额： {{ scope.row.s_sales | toFixedNum }}
              <br />
              已结算： {{ scope.row.s_settled | toFixedNum }}
              <br />
              未结算： {{ scope.row.s_unsettled | toFixedNum }}
              <br />
            </div>
          </template>
        </el-table-column>

        <el-table-column label="操作" min-width="80">
          <template slot-scope="scope">
            <el-row class="myblank">
              <el-button :loading="$store.state.isLoading" size="mini" @click="addShops(scope.row)" type="primary">添加</el-button>
            </el-row>
          </template>
        </el-table-column>
      </el-table>
      <el-row>
        <el-col :span="24" class="table_bottom">
          <el-col :span="24" class="tr">
            <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page.sync="currentPage1"
                :page-sizes="[5, 10, 15, 20]" :page-size="pageSize" layout="total, sizes, prev, pager, next, jumper" :total="list.all_num">
            </el-pagination>
          </el-col>
        </el-col>
      </el-row>
    </el-dialog>
  </div>
</template>
<script>
import materialSearch from "./xz_usershop_search";
export default {
  name: "xzusershop",
  components: {
    materialSearch
  },
  props: {
    add_types: {
      type: Boolean,
      default: false
    },
    show: {
      type: Boolean,
      default: false
    },
    showType: {
      type: String,
      default: "table"
    },
    isAll: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      list: [],
      currentPage1: 1,
      pageSize: 10,
      dialogTableVisible: this.show,
      loading: false,
      searchAll: {}
    };
  },
  methods: {
    getSearch (obj) {
      obj.username = obj.title;
      delete obj.title;
      this.loading = true;
      this.searchAll = obj;
      this.getNewsAll(this.searchAll);
    },
    getNewsAll (params) {
      this.loading = true;

      var param = params || {};
      if (this.add_types) {
        console.log(param);
        if (this.$route.path == "/index/page/merchant") param["types"] = 1;
      } else {
        param["types"] = 0;
      }

      this.$api.getUser.userSupplierList(param).then(res => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
      this.loading = false;
    },
    imgError (item) {
      if (!item) {
        return require("../../assets/img/default_head.png");
      }
      if (item.indexOf("http") >= 0) {
        return item;
      } else {
        return "/api/" + item;
      }
    },
    addShops (row) {
      this.$emit("sendShop", row);
      this.dialogTableVisible = false;
    },
    handleSizeChange (val) {
      var params = this.searchAll;
      params.page = "";
      params.page_size = val;

      this.getNewsAll(params);

      this.pageSize = val;
    },
    handleCurrentChange (val) {
      var params = this.searchAll;
      params.page = val;
      params.page_size = this.pageSize;

      this.getNewsAll(params);
    },
    closeDio () {
      this.$emit("isshow", false);
      this.dialogTableVisible = false;
    }
  },
  watch: {
    show (val1, val2) {
      console.log("1");
      if (val1 == val2) {
        return;
      }
      this.dialogTableVisible = val1;
      this.currentPage1 = 1;
      this.getNewsAll();
    },
    dialogTableVisible (val1, val2) {
      if (val1 == val2) {
        return;
      }
      this.$emit("isshow", val1);
    }
  },
  computed: {},
  created () {
    this.getNewsAll(this.searchAll);
  }
};
</script>
<style lang="less" scoped>
.list_ul {
  // height: 610px;
  overflow: auto;
}
.list_card {
  padding: 15px;
  cursor: pointer;
}
.card_list {
  line-height: 2;
  padding: 5px 0 0 5px;
}
.price_card {
  color: red;
}
.image {
  height: 200px;
  max-width: none;
  max-height: none;
}
.sead {
  display: flex;
  justify-content: flex-start;
  align-items: center;
}
</style>
