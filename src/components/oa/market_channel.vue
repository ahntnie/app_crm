<template>
  <div>
    <tableComponents
      :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="getSearch"
      :searchData="userSearchData"
      :isHaveExport="false"
      @toAdd="editBtn()"
    >
      <template v-slot:table>
        <el-table
          ref="multipleTable"
          :data="list.data"
          v-loading="loading"
          header-row-class-name="head_color"
          stripe
          tooltip-effect="dark"
          style="width: 99.9%"
        >
          <el-table-column label="类型" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.types }}
            </template>
          </el-table-column>

          <el-table-column label="名称" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.title }}
            </template>
          </el-table-column>

          <el-table-column label="标识/KEY" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.public_key || "----" }}
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="140" align="center">
            <template slot-scope="scope">
              <template v-if="scope.row.types == '线下活码'">
                <el-button
                  :loading="$store.state.isLoading"
                  type="primary"
                  size="mini"
                  @click="ewm_show(scope.row.qr)"
                >
                  查看二维码
                </el-button>
                <el-button
                  :loading="$store.state.isLoading"
                  size="mini"
                  @click="deleteNews(scope.row.id)"
                  type="danger"
                >
                  删除
                </el-button>
              </template>
              <template v-else>
                <el-button
                  :loading="$store.state.isLoading"
                  type="primary"
                  size="mini"
                  @click="editBtn(scope.row)"
                >
                  修改
                </el-button>
                <el-button
                  :loading="$store.state.isLoading"
                  type="warning"
                  size="mini"
                  @click="1"
                >
                  一键获取
                </el-button>
              </template>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog
      :close-on-click-modal="false"
      title="修改"
      :modal-append-to-body="false"
      :visible.sync="show_edit"
      class="tl size_13"
      width="600px"
    >
      <el-form label-width="120px">
        <el-form-item label="类型：" v-if="editInfo.types == '线下活码'">
          <el-col :span="20">
            <el-radio-group v-model="editInfo.types">
              <!-- <el-radio label="百度"></el-radio>
              <el-radio label="抖音"></el-radio>
              <el-radio label="淘宝"></el-radio>
              <el-radio label="京东"></el-radio>
              <el-radio label="天猫"></el-radio> -->
              <el-radio label="线下活码"></el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>

        <el-form-item label="名称：">
          <el-col :span="20">
            <el-input v-model="editInfo.title" size="small"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="活码标识：" v-if="editInfo.types == '线下活码'">
          <el-col :span="20">
            <el-input v-model="editInfo.public_key" size="small"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="KEY：" v-else>
          <el-col :span="20">
            <el-input v-model="editInfo.public_key" size="small"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="私钥：" v-if="editInfo.types != '线下活码'">
          <el-col :span="20">
            <el-input v-model="editInfo.private_key" size="small"></el-input>
          </el-col>
        </el-form-item>

        <div class="tc">
          <el-button
            :loading="$store.state.isLoading"
            size="small"
            type="primary"
            @click="addBtn"
          >
            确定
          </el-button>
        </div>
      </el-form>
    </el-dialog>

    <el-dialog
      :close-on-click-modal="false"
      title="二维码"
      class="tc"
      :append-to-body="true"
      :visible.sync="ewmdio"
      width="370px"
      center
    >
      <iframe
        :src="qr_url"
        width="75%"
        height="250"
        frameborder="0"
        class="iframe_img"
      ></iframe>
    </el-dialog>
  </div>
</template>

<script>
import { marketChannelSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: marketChannelSearchData,
      searchAll: {},
      loading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      editInfo: {},
      show_edit: false,
      ewmdio: false,
      qr_url: "",
    };
  },
  components: {},
  created() {
    this.getNewsAll();
  },
  methods: {
    ewm_show(qr) {
      this.qr_url = qr;
      this.ewmdio = true;
    },
    addBtn() {
      var params = JSON.parse(JSON.stringify(this.editInfo));
      if (params.id) {
        this.$api.getStation.market_channel_saveedit(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "操作成功" });
            this.getNewsAll(this.searchAll);
            this.show_edit = false;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
      } else {
        this.$api.getStation.market_channel_saveadd(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "操作成功" });
            this.getNewsAll(this.searchAll);
            this.show_edit = false;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
      }
    },
    deleteNews(id) {
      this.$swal({
        title: "您确定要删除这条信息吗",
        text: "删除后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要删除",
        cancelButtonText: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          var data = { id };
          this.$api.getStation.market_channel_del(data).then((res) => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了这条信息。", "success");
              this.getNewsAll();
            } else {
              this.$swal("删除失败！", res.data.result, "error");
            }
          });
        }
      });
    },
    editBtn(item) {
      if (item) {
        this.editInfo = item;
      } else {
        this.editInfo = {
          types: "线下活码",
        };
      }
      this.show_edit = true;
    },
    reload() {
      this.getNewsAll(this.searchAll);
    },
    getSearch(obj) {
      this.searchAll = obj;
      this.getNewsAll(obj);
    },
    handleSizeChange(val) {
      var params = this.searchAll;
      params.page = "";
      params.page_size = val;
      this.getNewsAll(params);
      this.pageSize = val;
    },
    handleCurrentChange(val) {
      this.currentPage = val;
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
      this.$api.getStation.market_channel_lists(params).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
    },
  },
};
</script>

<style>
</style>