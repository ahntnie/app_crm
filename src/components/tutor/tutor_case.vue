<template>
  <div>
    <tableComponents :pagination="{currentPage,pageSize,total:list.all_num}" @handleCurrentChange="handleCurrentChange" :isShow="false"
        @handleSizeChange="handleSizeChange" :isHaveExport="false" @toAdd="add_data" @sendUserSearch="receive_search">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list" stripe v-loading="loading" header-row-class-name="head_color" tooltip-effect="dark"
            style="width: 99.8%" @selection-change="handleSelectionChange">
          <el-table-column type="selection" class="tc" width="35"></el-table-column>

          <el-table-column label="排序" sortable :sort-method="sorta" align="center" width="80">
            <template slot-scope="scope">
              <div>
                <el-input @change="sortNew(scope.$index, scope.row)" v-enterNumber v-model="scope.row.sort" autocomplete="off" size="small">
                </el-input>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="logo" min-width="120">
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover">
                <img :src="scope.row.logo" style="width: 500px" />
                <img slot="reference" :src="scope.row.logo" :alt="scope.row.logo" style="width: 100px" />
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column label="标题" min-width="190">
            <template slot-scope="scope">
              {{ scope.row.title}}
            </template>
          </el-table-column>
          <el-table-column label="时间信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>添加时间：</span>
                  <span>{{scope.row.created_time | getTimeFormat}}</span>
                </div>
                <div>
                  <span>修改时间：</span>
                  <span>{{scope.row.update_time | getTimeFormat}}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" min-width="120">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button :loading="$store.state.isLoading" size="mini" @click="editbtn(scope.row)" type="primary">编辑</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="deletebtn( scope.row.id)">删除</el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>

    </tableComponents>

    <el-dialog :close-on-click-modal="false" title="编辑" class="tl size_13" width="1200px" :visible.sync="dialogFormVisible">
      <el-form :model="edit_form" ref="form" label-width="140px">

        <el-form-item label="讲师：">
          <el-col :span="12">
            <el-input placeholder="" v-model="edit_form.name" :disabled="true" clearable></el-input>
          </el-col>
          <!-- <el-col :span="5" :offset="1">
            <el-button :loading="$store.state.isLoading" size="medium" type="primary" @click="xzshop('xztutor')">选择讲师</el-button>
          </el-col> -->
        </el-form-item>
        <el-form-item label="logo" prop="username">
          <el-col :span="12" class="tl">
            <el-input v-model="edit_form.logo" autocomplete="off" clearable class="mar_bottom_5" disabled></el-input>
            <uploadpic :piclink="edit_form.logo" :width="150" :height="150" :real_width="150" :real_height="150" :is_more="false"
                @send_pic="onSuccess">
            </uploadpic>
          </el-col>
        </el-form-item>
        <el-form-item label="标题：">
          <el-col :span="12">
            <el-input placeholder="请输入标题" v-model="edit_form.title" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item class="tc">
          <el-button :loading="$store.state.isLoading" type="primary" @click="editlive(edit_form)">编 辑</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

    <keep-alive>
      <component :is="current" :show="shows" :isAll="false" showType="list" @sendShop="getSend" @isshow="getShow"></component>
    </keep-alive>
  </div>
</template>
<script>
import cityCascader from "@/components/currency/cityCascader/cityCascader";
import uploadpic from "@/components/page/pic/up_pic";
import xztutor from "@/components/tutor/tutor_xz.vue";
export default {
  name: "tutor_case",
  data () {
    return {
      coinlist: [],
      plad: "",
      current: "xztutor",
      shows: false,
      is_edit: false,
      dialogDetailVisible: false,
      dialogFormVisible: false,
      edit_form: {
        avatar: ""
      },
      loading: false,
      list: [],
      allPage: 0,
      allNum: 0,
      pageSize: 10,
      currentPage: 1,
      searchAll: {},
      row: {},
      multipleSelection: [],
      showCity: true
    };
  },
  components: {
    cityCascader,
    uploadpic,
    xztutor
  },
  methods: {
    sorta (a, b) {
      return b - a;
    },
    sortNew (index, row) {
      var params = {};
      params = row
      delete params.coin_ar;
      this.$api.getPage.edit_tutor_case(params).then(res => {
        if (res.data.code == 200) {
          this.$swal("修改成功！", res.data.result, "success");
          this.getNewsAll(this.searchAll);
        } else {
          this.$swal("修改失败！", res.data.result, "success");
          this.getNewsAll(this.searchAll);
        }
      });
    },
    onSuccess (pic) {
      this.$set(this.edit_form, 'logo', pic)
    },
    handleChange (value) {
      if (value) {
        for (var i = 0; i < value.length; i++) {
          if (i == 0) this.edit_form.province = value[i];
          if (i == 1) this.edit_form.city = value[i];
          if (i == 2) this.edit_form.area = value[i];
          if (i == 3) this.edit_form.town = value[i];
        }
      }
    },
    getShow (val) {
      this.shows = val;
    },
    getSend (row) {
      if (this.current == 'xztutor') {
        this.edit_form.name = row.title;
        this.edit_form.id = row.id;
      }
    },
    xzshop (str) {
      this.current = str;
      this.shows = true;
    },
    handleSelectionChange (val) {
      this.multipleSelection = val;
    },
    deleteAll () {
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
            this.$api.getPage.del_tutor_case({ id: str }).then(res => {
              if (res.data.code == 200) {
                this.$swal("删除成功！", res.data.result, "success");
                this.getNewsAll(this.searchAll);
              } else {
                this.$swal("删除失败！", res.data.result, "success");
                this.getNewsAll(this.searchAll);
              }
            });
          }
        });
      }
    },
    deletebtn (id) {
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
          this.$api.getPage.del_tutor_case({ id_str: id }).then(res => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", res.data.result, "success");
              this.getNewsAll(this.searchAll);
            } else {
              this.$swal("删除失败！", res.data.result, "success");
              this.getNewsAll(this.searchAll);
            }
          });
        }
      });
    },
    add_data () {
      this.edit_form = {
        id: this.$route.query.id,
        name: this.$route.query.name,
      };

      this.is_edit = false;
      this.dialogFormVisible = true;
    },

    getIs (val, row) {
      this.is_edit = true;
      var params = {};
      params = row;
      params.id = row.id;
      params.show = val;

      this.editlive(params);
    },

    editlive (item) {
      var params = {};
      params = item;

      if (this.is_edit == false) {
        this.$api.getPage.add_tutor_case(params).then(res => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.$fnc.alertSuccess(res.data.result);
            this.getNewsAll(this.searchAll);
          } else {
            this.$fnc.alertError(res.data.result);
          }
        });
      } else {
        params.id = item.id;
        delete params.coin_ar;
        this.$api.getPage.edit_tutor_case(params).then(res => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.$fnc.alertSuccess(res.data.result);
            this.getNewsAll(this.searchAll);
          } else {
            this.$fnc.alertError(res.data.result);
          }
        });
      }
    },

    editbtn (item) {
      this.is_edit = true;
      this.edit_form = JSON.parse(JSON.stringify(item));
      this.edit_form.name = this.$route.query.name;
      this.dialogFormVisible = true;
    },

    receive_search (obj) {
      this.searchAll = obj;
      this.getNewsAll(obj);
    },
    getNewsAll (data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;
      params.id = this.$route.query.id
      this.$api.getPage.get_tutor_case(params).then(res => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        } else {
          this.$fnc.alertError(res.data.result);
          this.$router.reaplce('/index/page/tutor_list')
        }
        this.loading = false;
      });
    },
    handleSizeChange (val) {
      var params = this.searchAll;
      params.page = "";
      params.page_size = val;
      this.getNewsAll(params);
      this.pageSize = val;
    },
    handleCurrentChange (val) {
      this.currentPage = val;
      var params = this.searchAll;
      params.page = val;
      params.page_size = this.pageSize;
      this.getNewsAll(params);
    },

    reload () {
      this.getNewsAll(this.searchAll);
    },

  },
  beforeCreate () { },
  created () {
    this.getNewsAll();

  },
  computed: {}
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
.partitem {
  font-size: 14px;
  display: flex;
  flex-wrap: nowrap;
  justify-content: flex-start;
  align-items: center;
  margin-bottom: 15px;
  > p {
    font-weight: bold;
  }
}
</style>
