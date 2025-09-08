<template>
  <div>
    <el-dialog
      title="选择酒店"
      :append-to-body="true"
      @close="closeDio"
      :visible.sync="dialogTableVisible"
      width="1000px"
      style="padding:20px"
    >
      <el-table
        ref="multipleTable"
        :data="course_list.data"
        stripe
        header-row-class-name="head_color"
        tooltip-effect="dark"
        v-loading="loading"
        style="width: 100%"
      >
        <el-table-column label="酒店LOGO" min-width="80">
          <template slot-scope="scope">
            <div class="img_bor_tx">
              <img :src="$fnc.getImgUrl(scope.row.logo)" class="user_img" />
            </div>
          </template>
        </el-table-column>

        <el-table-column label="酒店封面" min-width="120">
          <template slot-scope="scope">
            <el-popover placement="right" title trigger="hover">
              <img :src="$fnc.getImgUrl(scope.row.img)" style="width:300px;" />
              <img slot="reference" :src="scope.row.img" :alt="scope.row.img" style="width:100px" />
            </el-popover>
          </template>
        </el-table-column>

        <el-table-column label="酒店信息" min-width="150">
          <template slot-scope="scope">
            <div class="user_table">
              <span>酒店名称：</span>
              <small>{{ scope.row.title }}</small>
              <br />
              <span>酒店电话：</span>
              <small>{{ scope.row.tel }}</small>
              <br />
              <span>酒店地址：</span>
              <small>{{ scope.row.province+scope.row.city+scope.row.area+scope.row.town+scope.row.address }}</small>
              <br />
            </div>
          </template>
        </el-table-column>

        <el-table-column label="其他信息" min-width="120">
          <template slot-scope="scope">
            <div class="user_table">
              <span>标签：</span>
              <small>{{ scope.row.label }}</small>
              <br />
              <span>评分：</span>
              <small>{{ scope.row.score }}</small>
              <br />
              <span>评价数量：</span>
              <small>{{ scope.row.score_number }}</small>
              <br />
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
            <el-pagination
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              :current-page.sync="currentPage1"
              :page-sizes="[5, 10, 15, 20]"
              :page-size="pageSize"
              layout="total, sizes, prev, pager, next, jumper"
              :total="course_list.all_num"
            ></el-pagination>
          </el-col>
        </el-col>
      </el-row>
    </el-dialog>
  </div>
</template>
<script>
export default {
  name: "xz_hotel",
  props: {
    show: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      course_list: [],
      currentPage1: 1,
      pageSize: 5,
      dialogTableVisible: this.show,
      loading: false
    };
  },
  created() {
    this.get_course_list();
  },
  methods: {
    get_course_list(page, page_size) {
      this.loading = true;
      var params = {};
      params.page = page;
      params.page_size = page_size;
      this.$api.getHotel.hotel_lists(params).then(res => {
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
      this.$emit("sendShop", row);
      this.dialogTableVisible = false;
    },
    handleSizeChange(val) {
      this.get_course_list("", val);
      this.pageSize = val;
    },
    handleCurrentChange(val) {
      this.get_course_list(val, this.pageSize);
    },
    closeDio() {
      this.$emit("isshow", false);
      this.dialogTableVisible = false;
    }
  },
  watch: {
    show(val1, val2) {
      console.log(val1);
      if (val1 == true) {
        this.get_course_list(1, this.pageSize);
      }
      this.dialogTableVisible = val1;
    }
  },
  computed: {}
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
