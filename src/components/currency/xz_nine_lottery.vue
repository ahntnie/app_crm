<template>
  <div>
    <el-dialog title="选择九宫格" :append-to-body="true" @close="closeDio" :visible.sync="dialogTableVisible" width="800px" style="padding:20px">
      <el-table v-if="course_list.data" ref="multipleTable" :data="course_list.data" stripe header-row-class-name="head_color" tooltip-effect="dark" v-loading="loading" style="width: 100%">
        <el-table-column prop="picture" header-align="center" align="center" width="160px" label="封面图">
          <template slot-scope="scope">
            <el-popover placement="right" title trigger="hover">
              <img :src="scope.row.piclink" style="width: 500px" />
              <img slot="reference" :src="scope.row.piclink" :alt="scope.row.piclink" style="width: 100px" />
            </el-popover>
          </template>
        </el-table-column>
        <el-table-column label="抽奖信息" min-width="220">
          <template slot-scope="scope">
            <div class="tab_div">
              <div>
                <span>标题：</span>
                <span>{{ scope.row.title || "----" }}</span>
              </div>
              <div>
                <span>副标题：</span>
                <span>{{ scope.row.title_sub || "---" }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="操作" min-width="150">
          <template slot-scope="scope">
            <el-button :loading="$store.state.isLoading" size="mini" @click="addShops(scope.row)">添加</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-row>
        <el-col :span="24" class="table_bottom">
          <el-col :span="24" class="tr">
            <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page.sync="currentPage1" :page-sizes="[5, 10, 15, 20]" :page-size="pageSize" layout="total, sizes, prev, pager, next, jumper" :total="course_list.all_num"></el-pagination>
          </el-col>
        </el-col>
      </el-row>
    </el-dialog>
  </div>
</template>
<script>
export default {
  name: "xz_nine_lottery",
  props: {
    show: {
      type: Boolean,
      default: false,
    },
    showType: {
      type: String,
      default: "table",
    },
  },
  data() {
    return {
      course_list: [],
      currentPage1: 1,
      pageSize: 5,
      dialogTableVisible: this.show,
      loading: false,
    };
  },
  created() {
    this.get_lottery_list(1, this.pageSize);
  },
  methods: {
    get_lottery_list(page, page_size) {
      this.loading = true;
      var params = {};
      params.page = page;
      params.page_size = page_size;
      this.$api.getLottery.get_nine_lottery_lists(params).then((res) => {
        if (res.data.code == 200) {
          this.course_list = res.data.result;
          this.loading = false;
        } else {
          this.$fnc.alertError(res.data.result);
          this.loading = false;
        }
      });
    },
    addShops(row) {
      row.url_title = "九宫格";
      this.$emit("sendShop", row);
      this.dialogTableVisible = false;
    },
    handleSizeChange(val) {
      this.get_lottery_list("", val);
      this.pageSize = val;
    },
    handleCurrentChange(val) {
      this.get_lottery_list(val, this.pageSize);
    },
    closeDio() {
      this.$emit("isshow", false);
      this.dialogTableVisible = false;
    },
  },
  watch: {
    show(val1, val2) {
      console.log(val1, val2);
      if (val1) {
        this.get_lottery_list(1, this.pageSize);
      }
      if (val1 == val2) {
        return;
      }
      this.dialogTableVisible = val1;
    },
  },
  computed: {},
};
</script>
<style lang="less" scoped>
.list_ul {
  height: 610px;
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
</style>
