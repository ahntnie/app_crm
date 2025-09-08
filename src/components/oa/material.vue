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
          <el-table-column label="头像" min-width="50">
            <template slot-scope="scope">
              <div class="img_bor_tx">
                <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
              </div>
            </template>
          </el-table-column>

          <el-table-column label="用户信息" min-width="160">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>用户昵称：</span>
                  <span>{{ scope.row.uid_nick || "----" }}</span>
                </div>
                <div>
                  <span>会员账号：</span>
                  <span>{{ scope.row.uid_cn }}</span>
                </div>
                <div>
                  <span>用户等级：</span>
                  <span class="rat" v-show="scope.row.rating_cn">{{
                    scope.row.rating_cn
                  }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="商品图片" min-width="50" align="center">
            <template slot-scope="scope">
              <div class="img_bor">
                <img :src="$fnc.getImgUrl(scope.row.pid_pic)" alt />
              </div>
            </template>
          </el-table-column>
          <el-table-column label="商品信息" min-width="160">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>商品ID：</span>
                  <span>{{ scope.row.pid }}</span>
                </div>
                <div>
                  <span>商品名称：</span>
                  <span>{{ scope.row.pid_cn }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="是否审核" min-width="100">
            <template slot-scope="scope">
              <el-switch
                class="zdySwith"
                :width="82"
                v-model="scope.row.is_check"
                active-color="#1aad19"
                inactive-color="#ffffff"
                active-text="审核"
                inactive-text="未审核"
                active-value="1"
                @change="getIskeck($event, scope.row)"
                inactive-value="0"
              ></el-switch>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="140" align="center">
            <template slot-scope="scope">
              <el-button
                :loading="$store.state.isLoading"
                type="primary"
                size="mini"
                @click="editBtn(scope.row)"
              >
                编辑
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
          </el-table-column>
        </el-table>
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
      <el-form label-width="120px">
        <el-form-item label="发布用户：">
          <el-col :span="16">
            <el-input
              placeholder="请选择用户"
              v-model="editInfo.uid_cn"
              disabled
              size="small"
            >
            </el-input>
          </el-col>
          <el-col :span="5" :offset="1">
            <el-button
              :loading="$store.state.isLoading"
              size="small"
              type="primary"
              @click="xzshop('xzuser')"
              >选择</el-button
            >
          </el-col>
        </el-form-item>

        <el-form-item label="关联产品：">
          <el-col :span="16">
            <el-input
              placeholder="请选择商品"
              v-model="editInfo.pid_cn"
              disabled
              size="small"
            >
            </el-input>
          </el-col>
          <el-col :span="5" :offset="1">
            <el-button
              :loading="$store.state.isLoading"
              size="small"
              type="primary"
              @click="xzshop('xzShop')"
              >选择</el-button
            >
          </el-col>
        </el-form-item>

        <el-form-item label="内容">
          <el-col :span="20">
            <el-input
              type="textarea"
              placeholder="回车可换行"
              rows="6"
              v-model="editInfo.content"
            >
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="配图">
          <el-col :span="24">
            <uploadpic
              :file="editInfo.piclink"
              :width="150"
              :height="150"
              :real_width="150"
              :real_height="150"
              :is_more="true"
              @send_pic="onSuccess"
              @del_pic="del_pic"
            ></uploadpic>
          </el-col>
        </el-form-item>

        <el-form-item label="审核：" v-if="editInfo.id">
          <el-col :span="20">
            <el-radio-group v-model="editInfo.is_check">
              <el-radio label="0">待审核</el-radio>
              <el-radio label="1">审核通过</el-radio>
            </el-radio-group>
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
    <keep-alive>
      <component
        :is="current"
        :show="shows"
        :isAll="false"
        showType="list"
        @sendShop="getSend"
        @isshow="getShow"
      ></component>
    </keep-alive>
  </div>
</template>

<script>
import xzuser from "@/components/currency/xz_user.vue";
import xzShop from "@/components/currency/xz_shop.vue";
import uploadpic from "@/components/page/pic/up_pic";
import compressimgUpload from "@/components/currency/compressimgUpload.vue";
import { oamaterialSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: oamaterialSearchData,
      searchAll: {},
      loading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      editInfo: {},
      show_edit: false,
      current: "",
      shows: false,
    };
  },
  components: {
    compressimgUpload,
    xzuser,
    xzShop,
    uploadpic,
  },
  created() {
    this.getNewsAll();
  },
  methods: {
    getIskeck(val, row) {
      var params = {};
      params.id = row.id;
      params.is_check = val;
      this.$api.getStation.material_check(params).then((res) => {
        if (res.data.code == 200) {
          this.getNewsAll(this.searchAll);
        } else {
          this.$fnc.alertError(res.data.result);
          this.getNewsAll(this.searchAll);
        }
      });
    },
    getShow(val) {
      this.shows = val;
    },
    getSend(row) {
      if (this.current == "xzuser") {
        this.editInfo.uid_cn = row.username;
        this.editInfo.uid = row.id;
      } else {
        this.editInfo.pid_cn = row.title;
        this.editInfo.pid = row.id;
      }
    },
    xzshop(str) {
      this.current = str;
      this.shows = true;
    },
    del_pic(index) {
      this.editInfo.piclink.splice(index, 1);
    },
    onSuccess(pic) {
      this.editInfo.piclink = this.editInfo.piclink.concat(pic);
    },
    addBtn() {
      var params = JSON.parse(JSON.stringify(this.editInfo));
      if (params.piclink) {
        var piclink = [];
        for (let i of params.piclink) {
          if (i.piclink) {
            piclink.push(i.piclink);
          }
        }
        params.piclink = piclink.join("@");
      } else {
        params.piclink = "";
      }
      if (params.id) {
        this.$api.getStation.material_saveedit(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "操作成功" });
            this.getNewsAll(this.searchAll);
            this.show_edit = false;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
      } else {
        this.$api.getStation.material_saveadd(params).then((res) => {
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
          this.$api.getStation.material_del(data).then((res) => {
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
        this.editInfo = JSON.parse(JSON.stringify(item));
        if (this.editInfo.piclink) {
          var piclink = this.editInfo.piclink.split("@");
          this.editInfo.piclink = [];
          for (let i of piclink) {
            if (i) {
              this.editInfo.piclink.push({
                piclink: i,
              });
            }
          }
        }
      } else {
        this.editInfo = {
          uid: "",
          uid_cn: "",
          pid: "",
          pid_cn: "",
          content: "",
          piclink: [],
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
      this.$api.getStation.material_lists(params).then((res) => {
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