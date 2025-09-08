<template>
  <div>
    <tableComponents
      :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="getSearch"
      :searchData="userSearchData"
      :isHaveExport="false"
      :isHaveAdd="false"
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
          <el-table-column label="所属商家" min-width="120">
            <template slot-scope="scope">
              <div
                class="fx"
                style="justify-content: flex-start"
                v-if="scope.row.sid > 0"
              >
                <div class="tc" style="margin-right: 20px">
                  <img
                    style="width: 50px; height: 50px"
                    :src="imgError(scope.row.s_avatar)"
                    class="user_img"
                  />
                </div>
                <div class="user_table">
                  <p>
                    <span>商家账号：</span>
                    <small>{{ scope.row.s_username || "---" }}</small>
                  </p>
                  <p>
                    <span>店铺名称：</span>
                    <small>{{ scope.row.s_nickname || "---" }}</small>
                  </p>
                </div>
              </div>
              <div class="user_table" v-else>自营</div>
            </template>
          </el-table-column>

          <el-table-column label="用户账号" min-width="160">
            <template slot-scope="scope">
              <div
                class="fx"
                style="justify-content: flex-start"
                v-if="scope.row.uid > 0"
              >
                <div class="tc" style="margin-right: 20px">
                  <img
                    style="width: 50px; height: 50px"
                    :src="imgError(scope.row.avatar)"
                    class="user_img"
                  />
                </div>
                <div class="user_table">
                  <p>
                    <span>账号/手机号：</span>
                    <small>{{ scope.row.username || "---" }}</small>
                  </p>
                  <p>
                    <span>昵称：</span>
                    <small>{{ scope.row.nickname || "---" }}</small>
                  </p>
                </div>
              </div>
              <div class="user_table" v-else>暂未关联</div>
            </template>
          </el-table-column>

          <el-table-column label="开票信息" min-width="140">
            <template slot-scope="scope">
              <div class="user_table">
                <p>
                  <span>发票类型：</span>
                  <small>{{ scope.row.types || "---" }}</small>
                </p>
                <p>
                  <span>发票抬头：</span>
                  <small>{{ scope.row.header || "---" }}</small>
                </p>
                <p>
                  <span>纳号：</span>
                  <small>{{ scope.row.tax || "---" }}</small>
                </p>
                <p>
                  <span>发票内容：</span>
                  <small>{{ scope.row.content || "---" }}</small>
                </p>
                <p>
                  <span>订单号：</span>
                  <small>{{ scope.row.order_id || "---" }}</small>
                </p>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="开票金额" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.money | keepTwoNum }}
            </template>
          </el-table-column>

          <el-table-column label="其他信息" min-width="160">
            <template slot-scope="scope">
              <div class="user_table">
                <p>
                  <span>单位地址：</span>
                  <small>{{ scope.row.address || "---" }}</small>
                </p>
                <p>
                  <span>电话号码：</span>
                  <small>{{ scope.row.tel || "---" }}</small>
                </p>
                <p>
                  <span>开户银行：</span>
                  <small>{{ scope.row.bank || "---" }}</small>
                </p>
                <p>
                  <span>银行账户：</span>
                  <small>{{ scope.row.account || "---" }}</small>
                </p>
                <p>
                  <span>备注：</span>
                  <small>{{ scope.row.remark || "---" }}</small>
                </p>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="邮箱" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.email || "---" }}
            </template>
          </el-table-column>

          <el-table-column label="状态" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.status == 1 ? "已开票" : "申请中" }}
              <br />
              <el-button
                :loading="$store.state.isLoading"
                type="success"
                size="mini"
                v-if="scope.row.piclink"
                @click="gotopic1(scope.row.piclink)"
              >
                查看发票图片
              </el-button>
              <el-button
                :loading="$store.state.isLoading"
                type="warning"
                size="mini"
                v-if="scope.row.filelink"
                @click="lookfile(scope.row.filelink)"
              >
                查看发票文件
              </el-button>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="140" align="center">
            <template slot-scope="scope">
              <el-button
                :loading="$store.state.isLoading"
                type="primary"
                size="mini"
                :disabled="scope.row.status == 1"
                @click="editBtn(scope.row)"
              >
                {{ scope.row.status == 1 ? "已开票" : "开票" }}
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog
      :close-on-click-modal="false"
      title="开票"
      :modal-append-to-body="false"
      :visible.sync="show_edit"
      class="tl size_13"
      width="600px"
    >
      <el-form label-width="120px">
        <el-form-item label="发票图片：">
          <el-col :span="20">
            <el-input
              v-model="editInfo.piclink"
              clearable
              size="small"
            ></el-input>
            <compressimgUpload
              :onSuccess="onSuccess"
              :pic="editInfo.piclink"
              :isOneImg="true"
              :isCropper="false"
              :files="[]"
            ></compressimgUpload>
          </el-col>
        </el-form-item>

        <el-form-item label="发票文件：">
          <el-col :span="20">
            <el-upload
              action="/api/common/upload/index"
              :on-success="handleSuccess"
              :multiple="false"
              :on-remove="handleRemove"
              accept=".pdf"
              :file-list="[]"
            >
              <el-button size="mini" type="primary">点击上传</el-button>
              <div slot="tip" class="el-upload__tip">
                只能上传文档文件，且不超过2M
              </div>
            </el-upload>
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
      title="发票"
      class="tc size_13"
      width="500px"
      :visible.sync="gotoShow"
    >
      <el-image
        v-for="(item, i) in editInfo.piclink"
        :key="i"
        style="width: 400px; margin: 10px"
        :src="item"
        :preview-src-list="editInfo.piclink"
      >
      </el-image>
    </el-dialog>
  </div>
</template>

<script>
import compressimgUpload from "@/components/currency/compressimgUpload.vue";
import { order_invoiceSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: order_invoiceSearchData,
      searchAll: {},
      loading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      editInfo: {
        id: "",
        piclink: "",
        filelink: "",
      },
      show_edit: false,
      gotoShow: false,
    };
  },
  components: { compressimgUpload },
  created() {
    this.getNewsAll();
  },
  methods: {
    gotopic1(pic) {
      this.editInfo = {
        piclink: [pic],
      };
      this.gotoShow = true;
    },
    lookfile(url) {
      if (url.indexOf("doc") >= 0 || url.indexOf("wps") >= 0) {
        window.open(
          "https://view.officeapps.live.com/op/embed.aspx?src=" + url
        );
      } else {
        window.open(url);
      }
    },
    addBtn() {
      this.$swal({
        title: "您确定要开票这条信息吗",
        text: "开票后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要开票",
        cancelButtonText: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          this.$api.getStation
            .order_invoice_saveedit(this.editInfo)
            .then((res) => {
              if (res.data.code == 200) {
                this.show_edit = false;
                this.$fnc.alertSuccess({ text: "操作成功" });
                this.getNewsAll(this.searchAll);
              } else {
                this.$fnc.alertError(res.data.code_desc, res.data.result);
              }
            });
        }
      });
    },
    handleSuccess(response) {
      this.editInfo.filelink = response.result;
    },
    onSuccess(pic) {
      this.editInfo.piclink = pic;
    },
    handleRemove() {
      this.editInfo.filelink = "";
    },
    editBtn(item) {
      this.editInfo = {
        id: item.id,
        piclink: item.piclink,
        filelink: item.filelink,
      };
      this.show_edit = true;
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

      this.$api.getStation.order_invoice_lists(params).then((res) => {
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
      return item;
    },
  },
};
</script>

<style>
</style>