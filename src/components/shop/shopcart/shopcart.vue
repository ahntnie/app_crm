<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize: pagesize, total: card_list.all_num }"
      @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="receive_search"
      :searchData="userSearchData" :isHaveExport="false" :isHaveAdd="false">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="card_list.data" v-loading="loading" stripe
          header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%"
          @selection-change="handleSelectionChange">
          <el-table-column type="selection"></el-table-column>
          <el-table-column prop="picture" header-align="center" align="center" width="200px" label="图片">
            <template slot-scope="scope">
              <el-image v-if="scope.row.pro.piclink" style="width:80px; height: 80px;" fit="cover"
                :src="$fnc.getImgUrl(scope.row.pro.piclink)"
                :preview-src-list="[$fnc.getImgUrl(scope.row.pro.piclink)]">
              </el-image>

            </template>
          </el-table-column>

          <el-table-column label="商品信息" min-width="250">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>商品标题：</span>
                  <span>{{ scope.row.pro.title || '----' }}</span>
                </div>
                <div v-if="scope.row.sku_cn">
                  <span>商品sku：</span>
                  <span>{{ scope.row.sku_cn || '' }}</span>
                </div>
                <div>
                  <span>商品价格：</span>
                  <span>{{ scope.row.pro.price || '----' }}</span>
                </div>
                <div>
                  <span>购买数量：</span>
                  <span>{{ scope.row.number || '----' }}</span>
                </div>
                <div>
                  <span>加入时间：</span>
                  <span>{{ scope.row.created_time | getTimeFormat }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="用户信息" min-width="190">
            <template slot-scope="scope">


              <div style="display: flex; justify-content: flex-start; align-items: center;">
                <div class="img_bor_tx" style="margin-right:10px">
                  <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
                </div>
                <div class="tab_div">
                  <div>
                    <span>用户昵称：</span>
                    <span>{{ scope.row.nickname || "----" }}</span>
                  </div>
                  <div>
                    <span>会员账号：</span>
                    <span>{{ scope.row.username || "---" }}</span>
                  </div>
                </div>
              </div>

            </template>
          </el-table-column>

     
          <el-table-column label="供应商" min-width="190">
            <template slot-scope="scope">


              <div style="display: flex; justify-content: flex-start; align-items: center;" v-if="scope.row.sid > 0">
                <div class="img_bor_tx" style="margin-right:10px">
                  <img :src="$fnc.getImgUrl(scope.row.s_avatar)" alt />
                </div>
                <div class="tab_div">
                  <div>
                    <span>用户昵称：</span>
                    <span>{{ scope.row.s_nickname || "----" }}</span>
                  </div>
                  <div>
                    <span>会员账号：</span>
                    <span>{{ scope.row.s_username || "---" }}</span>
                  </div>
                  <div>
                    <span>店铺名称：</span>
                    <span>{{ scope.row.s_title || "---" }}</span>
                  </div>
                </div>
              </div>

              <div class="" v-else>
                平台自营
              </div>

             
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="80">
            <template slot-scope="scope">
              <el-button type="danger" size="mini" @click="delete_card(scope.row.id)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft>
        <a class="aBtn aBtn_1 aBtn_lan2" @click="deleteAll_card">删除</a>
      </template>
    </tableComponents>
  </div>
</template>
<script>
import cardsearch from "./shopcart_search";
import { shopCartSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  name: "card",
  data() {
    return {
      userSearchData: shopCartSearchData,
      multipleSelection: [],
      serarch_from: {},
      is_search: false,
      loading: false,
      card_list: {},
      currentPage: 1, //初始页
      pagesize: 10 //    每页的数据
    };
  },
  components: {
    cardsearch
  },
  created() {
    this.get_card_list(1);
  },
  methods: {
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    delete_card(id) {
      //删除
      this.$swal({
        title: "您确定要删除这些信息吗",
        text: "删除后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要删除",
        cancelButtonText: "容我三思"
      }).then(willDelete => {
        if (willDelete.value) {
          this.$api.getShops.delCard({ id_str: id }).then(res => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了这条信息。", "success");
              this.get_card_list(this.serarch_from);
            } else {
              this.$swal("删除失败！", "出错啦！", "success");
              this.get_card_list(this.serarch_from);
            }
          });
        }
      });
    },
    deleteAll_card() {
      //批量删除
      var str = "";
      if (this.multipleSelection.length <= 0) {
        this.$message.error("未选择批量删除");
      } else {
        for (var i in this.multipleSelection) {
          str += this.multipleSelection[i].id + "@";
        }
        str = str.slice(0, -1);
        this.$swal({
          title: "您确定要删除这些信息吗",
          text: "删除后将无法恢复，请谨慎操作！",
          type: "warning",
          showCancelButton: true,
          confirmButtonColor: "#DD6B55",
          confirmButtonText: "是的，我要删除",
          cancelButtonText: "容我三思"
        }).then(willDelete => {
          if (willDelete.value) {
            this.$api.getShops.delCard({ id_str: str }).then(res => {
              if (res.data.code == 200) {
                this.$swal("删除成功！", "您已经删除了这条信息。", "success");
                this.get_card_list(this.serarch_from);
              } else {
                this.$swal("删除失败！", "出错啦！", "success");
                this.get_card_list(this.serarch_from);
              }
            });
          }
        });
      }
    },
    receive_search(val) {
      this.is_search = true;
      this.serarch_from = val;
      this.search_card_list(1);
    },
    // 初始页currentPage、初始每页数据数pagesize和数据data
    handleSizeChange: function (size) {
      //每页下拉显示数据

      this.pagesize = size;
      this.currentPage = 1;
      this.get_card_list(1);
    },
    handleCurrentChange: function (currentPage) {
      //点击第几页
      this.currentPage = parseInt(currentPage);
      if (this.is_search) {
        //是搜索
        this.search_card_list(this.currentPage);
      } else {
        //不是搜索
        this.get_card_list(this.currentPage);
      }
    },
    search_card_list(page) {
      this.loading = true;
      var params = this.serarch_from;
      params.page = page;
      params.page_size = this.pagesize;
      this.$api.getShops.getCardList(params).then(res => {
        if (res.data.code == 200) {
          this.card_list = res.data.result;
          this.loading = false;
        } else {
          this.$fnc.alertError(res.data.result);
          this.loading = false;
        }
      });
    },
    get_card_list(page) {
      this.loading = true;
      this.$api.getShops
        .getCardList({ page: page, page_size: this.pagesize })
        .then(res => {
          if (res.data.code == 200) {
            this.card_list = res.data.result;
            this.loading = false;
          } else {
            this.$fnc.alertError(res.data.result);
            this.loading = false;
          }
        });
    }
  }
};
</script>
<style scoped></style>
