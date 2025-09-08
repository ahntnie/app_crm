<template>
  <div>
    <el-dialog
      title="用户添加"
      :append-to-body="true"
      @close="closeDio"
      :visible.sync="dialogTableVisible"
      width="800px"
      style="padding:20px"
    >
      <el-row class="seaheaad">
        <el-col :span="11">
          <materialSearch searchtitle="矿机" @sendSearch="getSearch"></materialSearch>
        </el-col>
        <el-col :span="4">
          <el-button
            :loading="$store.state.isLoading"
            type="success"
            v-if="isAll"
            size="small"
            @click="addShops({id:'0'})"
          >选择无奖励</el-button>
        </el-col>
      </el-row>
      <el-table
        ref="multipleTable"
        :data="list.data"
        stripe
        header-row-class-name="head_color"
        tooltip-effect="dark"
        style="width: 99.9%"
      >
        <el-table-column type="selection" class="tc" width="35"></el-table-column>

        <el-table-column label="矿机图片" width="120" align="center" min-width="80">
          <template slot-scope="scope">
            <div class="img_bor">
              <img :src="$fnc.getImgUrl(scope.row.m_pic)" alt />
            </div>
          </template>
        </el-table-column>

        <el-table-column label="矿机名称" min-width="80">
          <template slot-scope="scope">{{ scope.row.m_title }}</template>
        </el-table-column>

        <el-table-column label="矿机金额" min-width="50">
          <template slot-scope="scope">{{ scope.row.m_money |keepTwoNum}}</template>
        </el-table-column>

        <el-table-column label="每日产矿" min-width="50">
          <template slot-scope="scope">{{ scope.row.m_day_production }}</template>
        </el-table-column>

        <el-table-column label="矿机寿命" min-width="50">
          <template slot-scope="scope">{{ scope.row.m_life }}</template>
        </el-table-column>

        <el-table-column label="操作" min-width="80">
          <template slot-scope="scope">
            <el-row class="myblank">
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                @click="addShops(scope.row)"
                type="primary"
              >添加</el-button>
            </el-row>
          </template>
        </el-table-column>
      </el-table>
      <el-row>
        <el-col :span="24" class="table_bottom">
          <el-col :span="24" class="tr">
            <el-pagination
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              :current-page.sync="currentPage1"
              :page-sizes="[5, 10, 15, 20]"
              :page-size="pageSize"
              layout="total, sizes, prev, pager, next, jumper"
              :total="list.all_num"
            ></el-pagination>
          </el-col>
        </el-col>
      </el-row>
    </el-dialog>
  </div>
</template>
<script>
import materialSearch from "@/components/currency/materialSearch.vue";
export default {
  name: "xzuser",
  components: {
    materialSearch
  },
  props: {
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
  data() {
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
    getSearch(obj) {
      this.loading = true;
      this.searchAll = obj;
      this.getNewsAll(this.searchAll);
    },
    getNewsAll(params) {
      this.loading = true;
      this.$api.getCoin.getCoinMachineList(params).then(res => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
      this.loading = false;
    },
    imgError(item) {
      if (!item) {
        return require("../../assets/img/default_head.png");
      }
      if (item.indexOf("http") >= 0) {
        return item;
      } else {
        return "/api/" + item;
      }
    },
    addShops(row) {
      this.$emit("sendShop", row);
      this.dialogTableVisible = false;
    },
    handleSizeChange(val) {
      var params = this.searchAll;
      params.page = "";
      params.page_size = val;

      this.getNewsAll(params);

      this.pageSize = val;
    },
    
    handleCurrentChange(val) {
      var params = this.searchAll;
      params.page = val;
      params.page_size = this.pageSize;

      this.getNewsAll(params);
    },
    closeDio() {
      this.$emit("isshow", false);
      this.dialogTableVisible = false;
    }
  },
  watch: {
    show(val1, val2) {
      if (val1 == val2) {
        return;
      }
      this.getNewsAll();
      this.dialogTableVisible = val1;
      this.currentPage1 = 1;
    },
    dialogTableVisible(val1, val2) {
      if (val1 == val2) {
        return;
      }
      this.$emit("isshow", val1);
    }
  },
  created() {}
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
