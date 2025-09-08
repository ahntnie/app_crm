<template>
  <div>
    <el-dialog
      title="添加"
      :append-to-body="true"
      @close="closeDio"
      :visible.sync="show_dia"
      width="1000px"
    >
      <el-row class="seaheaad">
        <el-col :span="24"> </el-col>
      </el-row>
      <el-table
        ref="multipleTable"
        :data="list.data"
        stripe
        header-row-class-name="head_color"
        tooltip-effect="dark"
        style="width: 99.9%"
      >
        <el-table-column label="门店图" min-width="80">
          <template slot-scope="scope">
            <img
              width="80px"
              height="80px"
              style="object-fit: fill"
              :src="$fnc.getImgUrl(scope.row.piclink)"
            />
          </template>
        </el-table-column>

        <el-table-column label="店铺信息" min-width="120">
          <template slot-scope="scope">
            <div class="tab_div">
              <p><b>店铺名称：</b>{{ scope.row.title }}</p>
              <p><b>联系姓名：</b>{{ scope.row.name }}</p>
              <p><b>联系电话：</b>{{ scope.row.tel }}</p>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="地址信息" min-width="120">
          <template slot-scope="scope">
            <div class="tab_div">
              <p>
                <b> 地区：</b>
                {{ scope.row.province + scope.row.city + scope.row.area }}
              </p>
              <p><b>地址：</b>{{ scope.row.add }}</p>
              <p>
                <b>经纬度：</b>{{ scope.row.latitude + scope.row.longitude }}
              </p>
            </div>
          </template>
        </el-table-column>

        <!-- <el-table-column label="店铺类型" min-width="120">
          <template slot-scope="scope">
            <div
              class="fx"
              style="justify-content: flex-start"
              v-if="scope.row.sid > 0"
            >
              <div class="user_table">
                <p>
                  <span>账号/手机号：</span>
                  <small>{{ scope.row.s_username || "---" }}</small>
                </p>
                <p>
                  <span>昵称：</span>
                  <small>{{ scope.row.s_nickname || "---" }}</small>
                </p>
              </div>
            </div>
            <div class="user_table" v-else>直营店</div>
          </template>
        </el-table-column> -->

        <el-table-column label="审核状态" min-width="80">
          <template slot-scope="scope">
            <div class="tab_div">
              <el-tag size="small" v-if="scope.row.is_check == 0" effect="dark">
                审核中
              </el-tag>
              <el-tag
                type="success"
                size="small"
                v-else-if="scope.row.is_check == 1"
                effect="dark"
              >
                审核通过
              </el-tag>
              <el-tag
                type="danger"
                size="small"
                v-else-if="scope.row.is_check == 2"
                effect="dark"
              >
                驳回
              </el-tag>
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
                type="warning"
              >
                选择
              </el-button>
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
              :current-page.sync="currentPage"
              :page-sizes="[5, 10, 15, 20]"
              :page-size="pageSize"
              layout="total, sizes, prev, pager, next, jumper"
              :total="list.all_num"
            >
            </el-pagination>
          </el-col>
        </el-col>
      </el-row>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props: {
    show: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      list: [],
      currentPage: 1,
      pageSize: 10,
      loading: false,
      searchAll: {},
      show_dia: this.show,
    };
  },
  mounted() {
    this.getNewsAll();
  },
  methods: {
    addShops(row) {
      this.$emit("sendShop", row);
      this.show_dia = false;
    },
    closeDio() {
      this.$emit("isshow", false);
      this.show_dia = false;
    },
    getSearch(obj) {
      this.searchAll = obj;
      this.getNewsAll(this.searchAll);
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
    getNewsAll(data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;

      this.$api.getUser.getExtractList(params).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
    },
    imgError(item) {
      if (!item) {
        return require("@/assets/img/default_head.png");
      }
      if (item.indexOf("http") >= 0) {
        return item;
      } else {
        return "/api/" + item;
      }
    },
  },
  watch: {
    show(val1, val2) {
      if (val1 == val2) {
        return;
      }
      this.show_dia = val1;
      this.currentPage = 1;
    },
    show_dia(val1, val2) {
      if (val1 == val2) {
        return;
      }
      this.$emit("isshow", val1);
    },
  },
};
</script>

<style>
.tab_div {
  font-size: 12px;
}
</style>