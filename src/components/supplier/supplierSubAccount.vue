<template>
  <div>
    <tableComponents :isHavePagination="false" @sendUserSearch="receive_search" :isShow="false" :isHaveExport="false" @toAdd="openAdd">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list" stripe v-loading="tableLoading" header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%">

          <el-table-column label="头像" min-width="80" align="center">
            <template slot-scope="scope">
              <div class="user_table">
                <img :src="$fnc.getImgUrl(scope.row.avatar)" style="width: 80px; height: 80px; border-radius: 50%" alt />
              </div>
            </template>
          </el-table-column>

          <el-table-column label="用户信息" min-width="160">
            <template slot-scope="scope">
              <div class="user_table">
                <div>
                  <span>用户昵称：</span>
                  <small> {{ scope.row.nickname }}</small>
                </div>
                <div>
                  <span>用户名：</span>
                  <small>{{ scope.row.username }}</small>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="分账信息" min-width="160">
            <template slot-scope="scope">
              <div class="user_table">
                <div>
                  <span>微信分账：</span>
                  <small> {{ scope.row.is_wx_profitsharing == 1 ? "是" : "否" }}</small>
                </div>
                <div>
                  <span>类型：</span>
                  <small> {{ scope.row.types == 1 ?'个人':'商户' }}</small>
                </div>
                <div>
                  <span>分账比例：</span>
                  <small> {{ scope.row.fzbl }}‰</small>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="分账信息" min-width="160">
            <template slot-scope="scope">
              <div class="user_table">

                <div>
                  <span>{{scope.row.types == 1? "个人真实姓名：":"商户名称：" }}</span>
                  <small>{{ scope.row.title }}</small>
                </div>
                <div>
                  <span>{{scope.row.types == 1? "个人OPENID：":"微信商户号：" }}</span>
                  <small>{{ scope.row.wechat_merchant }}</small>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="授权状态" min-width="160">
            <template slot-scope="scope">
              <el-tag effect="dark" type="warning">
                {{ scope.row.sqzt_cn }}
              </el-tag>
            </template>
          </el-table-column>

          <el-table-column label="时间信息" min-width="160">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>添加时间：</span>
                  <span>{{ scope.row.created_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>修改时间：</span>
                  <span>{{ scope.row.update_time | getTimeFormat }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" min-width="160">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button :loading="$store.state.isLoading" size="mini" @click="openEdit(scope.row)" type="primary">编辑</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="openDelete(scope.row.id)">删除</el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft>
        <!-- <a class="aBtn aBtn_1 aBtn_lan2" @click="moreDelete">删除</a> -->
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" :title="isEdit ? '编辑' : '添加'" class="tl size_13" width="800px" :visible.sync="dialogFormVisible">
      <el-form :model="edit_data" ref="form" label-width="120px">
        <el-form-item label="微信分账：">
          <el-col :span="12">
            <el-radio-group v-model="edit_data.is_wx_profitsharing">
              <el-radio label="0">否</el-radio>
              <el-radio label="1">是</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>
        <el-form-item label="类型：">
          <el-col :span="12">
            <el-radio-group v-model="edit_data.types">
              <el-radio label="0">商户</el-radio>
              <el-radio label="1">个人</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>
        <el-form-item :label="edit_data.types == 0? '商户名称：':'个人真实姓名：'">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_data.title" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item :label="edit_data.types == 0? '微信商户号：':'个人OPENID：'">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_data.wechat_merchant" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="分账比例：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_data.fzbl" autocomplete="off">
              <template slot="append">‰</template>
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="选择用户：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable disabled placeholder="请输入" v-model="edit_data.username" autocomplete="off"></el-input>
          </el-col>
          <el-col :span="4" :offset="1">
            <el-button :loading="$store.state.isLoading" size="medium" type="primary" @click="xzshop('xzuser')">选择用户</el-button>
          </el-col>
        </el-form-item>

        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="saveEdit(edit_data)">保 存</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <keep-alive>
      <component :is="'xzuser'" :show="shows" :isAll="false" showType="list" @sendShop="getSend" @isshow="getShow"></component>
    </keep-alive>
  </div>
</template>
<script>
import xzuser from "@/components/currency/xz_user.vue";
import uploadpic from "@/components/page/pic/up_pic";
export default {
  data() {
    return {
      queryObj: {},
      current: "",
      shows: false,
      isEdit: false,
      dialogFormVisible: false,
      edit_data: {
        is_wx_profitsharing: "0",
        types: "0",
      },
      tableLoading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      searchAll: {},
      multipleSelection: [],
    };
  },
  components: {
    xzuser,
    uploadpic,
  },
  methods: {
    getShow(val) {
      this.shows = val;
    },
    getSend(info) {
      this.edit_data.username = info.username;
      this.edit_data.uid = info.id;
    },
    xzshop() {
      this.shows = true;
    },

    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    moreDelete() {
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
          cancelButtonText: "容我三思",
        }).then((willDelete) => {
          if (willDelete.value) {
            this.$api.getSupplier
              .deleteRecommendSubAccount({ id_str: str })
              .then((res) => {
                if (res.data.code == 200) {
                  this.$swal("删除成功！", res.data.result, "success");
                  this.getNewsAll();
                } else {
                  this.$swal("删除失败！", res.data.result, "error");
                }
              });
          }
        });
      }
    },
    openDelete(id) {
      //删除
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
          this.$api.getSupplier
            .deleteRecommendSubAccount({ id: id })
            .then((res) => {
              if (res.data.code == 200) {
                this.$swal("删除成功！", res.data.result, "success");
                this.getNewsAll();
              } else {
                this.$swal("删除失败！", res.data.result, "error");
              }
            });
        }
      });
    },

    openAdd() {
      this.edit_data = {
        types: "0",
        is_wx_profitsharing: "0",
      };
      this.isEdit = false;
      this.dialogFormVisible = true;
    },
    onSuccess(pic) {
      this.edit_data.piclink = pic;
    },
    openEdit(item) {
      this.isEdit = true;
      this.edit_data = JSON.parse(JSON.stringify(item));
      this.dialogFormVisible = true;
    },
    receive_search(obj) {
      this.currentPage = 1;
      this.searchAll = obj;
      this.getNewsAll();
    },
    handleSwitch(val, item) {
      var params = item;
      params.show = val;
      this.$api.getSupplier.saveRecommendSubAccount(params).then((res) => {
        if (res.data.code != 200) {
          this.$swal("编辑失败！", res.data.result, "error");
          this.getNewsAll();
        }
      });
    },

    sorta(a, b) {
      return b - a;
    },
    sortNew(index, item) {
      var params = item;
      params.sort = item.sort;
      this.$api.getSupplier.saveRecommendSubAccount(params).then((res) => {
        if (res.data.code == 200) {
          return;
        } else {
          this.$swal("编辑失败！", res.data.result, "error");
          this.getNewsAll();
        }
      });
    },
    saveEdit(item) {
      var params = {};
      if (this.edit_data.id) {
        params.id = this.edit_data.id;
        params.sid = this.edit_data.sid;
        params.title = this.edit_data.title;
        params.uid = this.edit_data.uid;
        params.wechat_merchant = this.edit_data.wechat_merchant;
        params.fzbl = this.edit_data.fzbl;
        params.is_wx_profitsharing = this.edit_data.is_wx_profitsharing;
        params.types = this.edit_data.types;
        this.$api.getSupplier.saveRecommendSubAccount(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess("修改成功");
            this.dialogFormVisible = false;
            this.getNewsAll();
          } else {
            this.$fnc.alertError(res.data.result);
            this.getNewsAll();
          }
        });
      } else {
        params = this.edit_data;
        if (this.$route.query.id) {
          params.id = this.$route.query.id;
        }
        this.$api.getSupplier.addRecommendSubAccount(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess("添加成功");
            this.dialogFormVisible = false;
            this.getNewsAll();
          } else {
            this.$fnc.alertError(res.data.result);
            this.getNewsAll();
          }
        });
      }
    },
    getNewsAll() {
      this.tableLoading = true;
      var params = {};
      params = JSON.parse(JSON.stringify(this.searchAll));
      params.page = this.currentPage || 1;
      params.page_size = this.pageSize || "";
      for (var i in params) {
        if (!params[i]) {
          params[i] = "";
        }
      }
      var query = JSON.parse(JSON.stringify(this.queryObj || {}));
      var obj = Object.assign(query, params);
      params.id = this.$route.query.id;
      this.$api.getSupplier.getRecommendSubAccount(obj).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        setTimeout(() => {
          this.tableLoading = false;
        }, 200);
      });
    },
    handleSizeChange(val) {
      this.currentPage = 1;
      this.pageSize = val;
      this.getNewsAll();
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      this.getNewsAll();
    },
  },
  created() {
    if (this.$route.query) {
      this.queryObj = this.$route.query;
      if (this.$route.query.page) {
        this.currentPage = this.$route.query.page;
        delete this.queryObj.page;
      }
    }
    this.getNewsAll();
  },
  computed: {},
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
</style>
