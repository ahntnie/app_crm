<template>
  <div>
    <tableComponents
      :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="getSearch"
      :searchData="userSearchData"
      :isHaveExport="false"
      :isHavePagination="false"
      @toAdd="editBtn()"
    >
      <template v-slot:table>
        <el-row class="tl" v-if="urlHeader">
          <index-list-item
            v-for="(item, i) in list.data"
            :item="item"
            :key="i"
            :urlHeader="urlHeader"
            @sendDel="deleteNew"
            @copymodule="editBtn"
          />
        </el-row>
      </template>
    </tableComponents>

    <el-dialog
      :close-on-click-modal="false"
      :title="editInfo.id ? '编辑' : '添加'"
      :modal-append-to-body="false"
      :visible.sync="show_edit"
      class="tl size_13"
      width="800px"
    >
      <el-form label-width="150px">
        <el-form-item label="技术：">
          <el-col :span="18">
            <el-select
              size="small"
              v-model="editInfo.name"
              placeholder="请选择"
            >
              <el-option label="波波" value="波波"> </el-option>
              <el-option label="小卓" value="小卓"> </el-option>
              <el-option label="小刘" value="小刘"> </el-option>
              <el-option label="小林" value="小林"> </el-option>
              <el-option label="小马" value="小马"> </el-option>
              <el-option label="思鹏" value="思鹏"> </el-option>
              <el-option label="泽锋" value="泽锋"> </el-option>
            </el-select>
          </el-col>
        </el-form-item>

        <el-form-item label="标题：">
          <el-col :span="18">
            <el-input
              type="text"
              clearable
              size="small"
              placeholder="请输入"
              v-model="editInfo.title"
            >
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="标识：">
          <el-col :span="18">
            <el-input
              type="text"
              clearable
              size="small"
              placeholder="由字母数字下划线组成"
              :disabled="editInfo.id > 0 && editInfo.type == 'edit'"
              v-model="editInfo.iden"
            >
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="是否需要登录">
          <el-col :span="12">
            <el-switch
              v-model="editInfo.is_login"
              active-color="#409EFF"
              inactive-color="#DCDFE6"
              active-text=""
              inactive-text=""
              active-value="1"
              inactive-value="0"
            ></el-switch>
          </el-col>
        </el-form-item>

        <!-- 因为无法实现，所以暂时隐藏 -->
        <!-- <el-form-item label="是否显示底部">
          <el-col :span="12">
            <el-switch
              v-model="editInfo.is_bottom"
              active-color="#409EFF"
              inactive-color="#DCDFE6"
              active-text=""
              inactive-text=""
              active-value="1"
              inactive-value="0"
            ></el-switch>
          </el-col>
        </el-form-item> -->

        <el-form-item label="预览地址：" v-if="editInfo.type == 'add'">
          <el-col :span="18">
            <el-input
              type="text"
              clearable
              size="small"
              placeholder="例子：id=1&sid=2"
              v-model="editInfo.url"
            >
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="分享标题：">
          <el-col :span="18">
            <el-input
              type="text"
              clearable
              size="small"
              placeholder="请输入"
              v-model="editInfo.share_title"
            >
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="小程序分享图片：">
          <el-col :span="18">
            <el-input
              type="text"
              size="small"
              clearable
              v-model="editInfo.share_piclink"
              style="margin-bottom: 10px"
            ></el-input>
          </el-col>
          <el-col :span="20">
            <uploadpic
              :piclink="editInfo.share_piclink"
              :width="150"
              :height="150"
              :is_more="false"
              @send_pic="onSuccess"
            >
            </uploadpic>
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
  </div>
</template>

<script>
import indexListItem from "@/components/layout/item/list_item";
import uploadpic from "@/components/page/pic/up_pic";
import { layoutSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: layoutSearchData,
      searchAll: {},
      loading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      editInfo: {},
      show_edit: false,
      multipleSelection: [],
      urlHeader: "",
    };
  },
  components: { uploadpic, indexListItem },
  created() {
    this.getUrlHeader();
    this.getNewsAll();
  },
  methods: {
    getUrlHeader() {
      this.$api.getSettings
        .findConfig({ iden: "wx_mobile_web" })
        .then((res) => {
          if (res.data.code == 200 && res.data.status == 1) {
            this.urlHeader = res.data.result;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
    },
    copy(url) {
      var span = url;
      var oInput = document.createElement("input");
      oInput.value = span;
      document.body.appendChild(oInput);
      oInput.select();
      document.execCommand("Copy");
      oInput.className = "oInput";
      oInput.style.display = "none";
      this.$message.success("复制成功");
    },
    toEdit(item) {
      let routeData = this.$router.resolve({
        path: "/index/layout/layout_index",
        query: { id: item.id, iden: item.iden },
      });
      window.open(routeData.href, "_blank");
    },
    onSuccess(pic) {
      this.editInfo.share_piclink = pic;
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    deleteLises() {
      //批量删除
      var str = "";
      if (this.multipleSelection.length <= 0) {
        this.$message.error("请选择您要删除的数据");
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
          cancelButtonText: "容我三思",
        }).then((willDelete) => {
          if (willDelete.value) {
            var data = { id_str: str };
            this.$api.getLayout.layout_del(data).then((res) => {
              if (res.data.code == 200) {
                this.$fnc.alertSuccess({ text: "操作成功" });
                this.getNewsAll("", this.pageSize);
              } else {
                this.$fnc.alertError(res.data.code_desc, res.data.result);
              }
            });
          }
        });
      }
    },
    deleteNew(id) {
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
          var data = { id_str: id };
          this.$api.getLayout.layout_del(data).then((res) => {
            if (res.data.code == 200) {
              this.$fnc.alertSuccess({ text: "操作成功" });
              this.getNewsAll(this.searchAll);
            } else {
              this.$fnc.alertError(res.data.code_desc, res.data.result);
            }
          });
        }
      });
    },
    addBtn() {
      var params = JSON.parse(JSON.stringify(this.editInfo));
      let type = params.type || "";
      delete params.type;
      if (params.id) {
        if (type == "copy") {
          this.$api.getLayout.layout_copy(params).then((res) => {
            if (res.data.code == 200) {
              this.$fnc.alertSuccess({ text: "操作成功" });
              this.getNewsAll(this.searchAll);
              this.show_edit = false;
            } else {
              this.$fnc.alertError(res.data.code_desc, res.data.result);
            }
          });
        } else {
          this.$api.getLayout.layout_saveedit(params).then((res) => {
            if (res.data.code == 200) {
              this.$fnc.alertSuccess({ text: "操作成功" });
              this.getNewsAll(this.searchAll);
              this.show_edit = false;
            } else {
              this.$fnc.alertError(res.data.code_desc, res.data.result);
            }
          });
        }
      } else {
        this.$api.getLayout.layout_saveadd(params).then((res) => {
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
    editBtn(item, types = "") {
      if (types == "copy") {
        this.editInfo = {
          id: item.id,
          title: item.title,
          is_login: item.is_login,
          is_bottom: item.is_bottom,
          iden: "",
          name: "",
          share_title: item.share_title,
          share_piclink: item.share_piclink,
          type: "copy",
        };
      } else if (item) {
        this.editInfo = {
          id: item.id,
          title: item.title,
          is_login: item.is_login,
          is_bottom: item.is_bottom,
          iden: item.iden,
          name: item.name,
          share_title: item.share_title,
          share_piclink: item.share_piclink,
          url: item.url,
          type: "edit",
        };
      } else {
        this.editInfo = {
          title: "",
          is_login: "1",
          is_bottom: "1",
          iden: "",
          name: "",
          share_title: "",
          share_piclink: "",
          url: "",
          type: "add",
        };
      }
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
      params.page_size = 100;
      this.$api.getLayout.layout_lists(params).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
    },
  },
};
</script>

<style lang="less" scoped>
.layout_qr {
  display: flex;
  flex-direction: column;
  align-items: center;

  .p1 {
    font-size: 14px;
    font-weight: normal;
    line-height: 20px;
    color: #636669;
    padding-top: 10px;
  }

  .p2 {
    font-size: 14px;
    font-weight: normal;
    line-height: 20px;
    color: #2d8cf0;
  }
}
</style>