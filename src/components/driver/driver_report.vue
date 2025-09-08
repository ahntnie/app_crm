<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange"
        @handleSizeChange="handleSizeChange" :isHaveAdd="false" :isHaveExport="false" @toAdd="add_data" :searchData="userSearchData"
        @sendUserSearch="receive_search">
     
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" stripe v-loading="loading" header-row-class-name="head_color" tooltip-effect="dark"
            style="width: 99.8%" @selection-change="handleSelectionChange">
          <el-table-column type="selection" class="tc" width="35"></el-table-column>

          <el-table-column label="用户头像" min-width="70">
            <template slot-scope="scope">
              <div class="img_bor_tx">
                <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
              </div>
            </template>
          </el-table-column>
          <el-table-column label="用户信息" min-width="100">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>用户昵称：</span>
                  <span>{{ scope.row.nickname || "----" }}</span>
                </div>
                <div>
                  <span>用户用户名：</span>
                  <span>{{ scope.row.username || "----" }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="详细信息" min-width="150">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>交通上报：</span>
                  <span>{{ scope.row.content || "----" }}</span>
                </div>
                <div>
                  <span>地址：</span>
                  <span>{{ scope.row.address || "----" }}</span>
                </div>
                <div>
                  <span>经纬度：</span>
                  <span>{{
                    scope.row.latitude + "," + scope.row.longitude
                  }}</span>
                </div>
                <div>
                  <span>创建时间：</span>
                  <span>{{ scope.row.created_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>更新时间：</span>
                  <span>{{ scope.row.update_time | getTimeFormat }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" min-width="150">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="deletebtn(scope.row.id)">删除</el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" title="编辑" class="tl size_13" width="800px" :visible.sync="dialogFormVisible">
      <el-form :model="edit_form" ref="form" label-width="120px">
        <el-form-item label="姓名：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入姓名" v-model="edit_form.name" autocomplete="off">
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="备注：" prop="remark">
          <el-col :span="16">
            <el-input placeholder v-model="edit_form.remark" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item class="tc">
          <el-button :loading="$store.state.isLoading" type="primary" @click="editlive(edit_form)">编 辑</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <el-dialog :close-on-click-modal="false" title="编辑" class="tl size_13" width="800px" :visible.sync="dialogcheckVisible">
      <el-form :model="edit_form" ref="form" label-width="120px">
        <el-form-item label="审核：">
          <el-col :span="14">
            <el-radio-group v-model="edit_form.status">
              <el-radio label="0">未处理</el-radio>
              <el-radio label="1">已处理</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>
        <el-form-item label="备注：" prop="remark">
          <el-col :span="16">
            <el-input placeholder v-model="edit_form.remark" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item class="tc">
          <el-button :loading="$store.state.isLoading" type="primary" @click="checklive(edit_form)">编 辑</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>
<script>
import { driverReportSearchData } from "../../assets/js/searchData/searchData"; //引入搜索的数据

export default {
  name: "driver_agent",
  data () {
    return {
      dialogcheckVisible: false,

      typeOption: [
        { iden: "", title: "全部" },
        { iden: 0, title: "未处理" },
        { iden: 1, title: "已处理" }
      ],
      userSearchData: driverReportSearchData,
      current: "",
      shows: false,
      is_edit: false,
      dialogDetailVisible: false,
      dialogFormVisible: false,
      edit_form: {
        piclink: ""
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
  components: {},

  methods: {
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
      this.edit_form.username = row.username;
      this.edit_form.uid = row.id;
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
            this.$api.getDriver.del_driving_report({ id: str }).then(res => {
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
          this.$api.getDriver.del_driving_report({ id: id }).then(res => {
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
        sf_time: "",
        ff_time: new Date().getTime()
      };
      this.JWD = "";
      this.plad = "";
      this.is_edit = false;
      this.dialogFormVisible = true;
    },
    onSuccess (pic) {
      console.log(pic);
      this.edit_form.piclink = pic;
    },
    getIs (val, row) {
      this.is_edit = true;
      var params = {};
      params = row;
      params.id = row.id;
      params.show = val;

      this.editlive(params);
    },

    editlive (item) { },
    checkbtn (item) {
      this.is_edit = true;
      this.edit_form = JSON.parse(JSON.stringify(item));
      this.dialogcheckVisible = true;
    },

    editbtn (item) {
      this.is_edit = true;
      this.edit_form = JSON.parse(JSON.stringify(item));

      this.selectedOptions = [this.edit_form.province, this.edit_form.city];
      this.plad = this.selectedOptions.join("-");
      this.JWD = this.edit_form.latitude + "," + this.edit_form.longitude;
      this.edit_form.fftime = this.edit_form.fftime * 1000;
      this.dialogFormVisible = true;
    },

    receive_search (obj) {
      this.list = [];
      this.searchAll = obj;
      this.getNewsAll(obj);
    },
    getNewsAll (data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;
      this.$api.getDriver.get_driving_report(params).then(res => {
        if (res.data.code == 200) {
          this.list = res.data.result;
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
    }
  },
  beforeCreate () { },
  created () {
    this.getNewsAll(this.searchAll);
  },
  computed: {},
  watch: {

  }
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
