<template>
  <div>
    <tableComponents
      :pagination="{ currentPage, pageSize: pagesize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="getSearch"
      :searchData="userSearchData"
      :isHaveExport="false"
      :isHaveAdd="false"
      @toAdd="add_cate"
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
          row-key="id"
          @selection-change="handleSelectionChange"
        >
          <el-table-column label="发起人头像" min-width="80">
            <template slot-scope="scope">
              <div class="img_bor_tx">
                <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
              </div>
            </template>
          </el-table-column>

          <el-table-column label="发起人" min-width="120">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>姓名：</span>
                  <span>{{ scope.row.nickname || "----" }}</span>
                </div>
                <div>
                  <span>推荐人：</span>
                  <span>{{ scope.row.tid_cn || "----" }}</span>
                </div>
                <div v-if="scope.row.oid">
                  <span>订单号：</span>
                  <span>{{ scope.row.oid  || "----" }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="关联产品" min-width="260">
            <template slot-scope="scope">
              <div style="display: flex; align-items: center">
                <div style="width: 74px; height: 74px;border: 1px solid #F6F6F6;">
                  <img
                    style="width: 100%; height: 100%;"
                    :src="scope.row.pro.piclink"
                  />
                </div>
                <div class="tab_div" style="margin-left: 10px">
                  <div>
                    <span>标题：</span>
                    <span>{{ scope.row.pro.title || "----" }}</span>
                  </div>
                  <div>
                    <span>原价：</span>
                    <span>{{ scope.row.pro.price }}</span>
                  </div>
                  <div>
                    <span>底价：</span>
                    <span>{{
                      $fnc.toFixedZ(
                        Number(scope.row.pro.price) - Number(scope.row.pro.bargain_price)
                      )
                    }}</span>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="价格信息" min-width="120">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>当前价格：</span>
                  <span>{{
                    $fnc.toFixedZ((Number(scope.row.pro.price) - Number(scope.row.money))|| 0) 
                  }}</span>
                </div>
                <div>
                  <span>已砍价金额：</span>
                  <span>{{ $fnc.toFixedZ(scope.row.money) }}</span>
                </div>
                <div>
                  <span>已砍几刀：</span>
                  <span>{{ scope.row.number }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="参团信息" min-width="120">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>新增人数：</span>
                  <span>{{ scope.row.new_people || "----" }}</span>
                </div>
                <div>
                  <span>阅读人数：</span>
                  <span>{{ scope.row.read_people }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="活动时间" min-width="140">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>开始时间：</span>
                  <span>{{ scope.row.created_time  | getTimeFormat}}</span>
                </div>
                <div>
                  <span>砍价结束时间：</span>
                  <span>{{ scope.row.limit_time  | getTimeFormat}}</span>
                </div>
                <div>
                  <span>支付结束时间：</span>
                  <span>{{ scope.row.last_pay_time  | getTimeFormat}}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="砍价状态" min-width="120" align="center">
            <template slot-scope="scope">
              <el-tag :type="scope.row.status == '待支付'?'warning':scope.row.status == '砍价中'?'success':scope.row.status == '已支付'?'primary':'danger'" >{{ scope.row.status }}</el-tag>
        
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

  </div>
</template>
<script>
import uploadpic from "@/components/page/pic/up_pic";
import cityCascader from "@/components/currency/cityCascader/cityCascader";
import { bargainPriceSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  name: "cate",
  data() {
    return {
      loading: false,
      currentPage: 1, //初始页
      pagesize: 10, //    每页的数据
      formLabelWidth: "120px",
      searchAll: {},
      userSearchData: bargainPriceSearchData,
      editId: "", //判断是编辑还是新增
      multipleSelection: "", //多选删除
      effective_time: "", //时间
      list: [],
      plad: "",
      selectedOptions: [],
      // 上面是必备的
      edit_form: {
        title: "",
      },
      dialogaddVisible: false,
      title: "",
      dialogaddVisibleFloor: false,
      parent_id: "",
    };
  },
  components: {
    uploadpic,
    cityCascader,
  },
  created() {
    this.getNewsAll(this.searchAll);
  },
  methods: {
    //新增和编辑
    add_cate() {
      
    },

    getNewsAll(data) {
      this.loading = true;
      var params = {};
      data = data || {};
      data.page = data.page || 1;
      data.page_size = data.page_size || 10;
      params = data;
      params.id = this.$route.query.id;
      this.$api.getShops.bargain_lists(params).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
          this.loading = false;
        } else {
          this.$fnc.alertError(res.data.result);
          this.loading = false;
        }
      });
    },
    getSearch(obj) {
      this.searchAll = obj;
      this.getNewsAll(obj);
    },
    // 初始页currentPage、初始每页数据数pagesize和数据data
    handleSizeChange(size) {
      //每页下拉显示数据
      var params = this.searchAll;
      params.page = "1";
      params.page_size = size;
      this.getNewsAll(params);
      this.pageSize = size;
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      var params = this.searchAll;
      params.page = val;
      params.page_size = this.pageSize;
      this.getNewsAll(params);
    },
    handleSelectionChange(val) {
      //多选框赋值
      this.multipleSelection = val;
    },
  },
};
</script>
<style scoped>
.vide0-con {
  background-color: transparent !important;
  border: none;
  box-shadow: none;
  width: 600px;
}
.vide0-con .el-dialog__header {
  display: none;
}
</style>
