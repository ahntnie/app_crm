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
      <el-table
        ref="multipleTable"
        :data="list"
        stripe
        header-row-class-name="head_color"
        tooltip-effect="dark"
        style="width: 99.9%"
      >
        <el-table-column label="昵称" min-width="180">
          <template slot-scope="scope">
            <div class="tl">
              <span>{{scope.row.nickname}}</span>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="头像" min-width="180">
          <template slot-scope="scope">
            <div class="user_table tl">
              <img
                style="width:50px;height:50px"
                :src="$fnc.getImgUrl(scope.row.avatar) "
                class="user_img"
              />
            </div>
          </template>
        </el-table-column>

        <el-table-column label="品控次数" min-width="100">
          <template slot-scope="scope">
            <div class="user_table">
              <span>{{scope.row.number}}</span>
            </div>
          </template>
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
      <el-row></el-row>
    </el-dialog>
  </div>
</template>
<script>
export default {
  name: "xzuser",
  components: {},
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
      this.getNewsAll();
    },
    getNewsAll() {
      this.loading = true;
      var params = {};
      this.$api.getShops.getQualityList(params).then(res => {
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
      this.getNewsAll("", val);
      this.pageSize = val;
    },
    handleCurrentChange(val) {
      this.getNewsAll(val, this.pageSize);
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

  created() {
    this.getNewsAll();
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
.user_img {
  margin: 0;
}
</style>
