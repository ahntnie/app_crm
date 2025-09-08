<template>

  <div>
    <el-dialog :close-on-click-modal="false" title="报名列表" top="5vh" :fullscreen="true" class="tl size_13" width="90%" :visible.sync="dialogBillVisible" style="padding:0">
      <div>
        <tableComponents  :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" :navTitleShow="false" @sendUserSearch="receive_search" :searchData="searchDataInfo" :isHaveAdd="false" :isHaveExport="false" @toAdd="openAdd">
          <template v-slot:table>
            <el-table ref="multipleTable" :data="list.data" stripe v-loading="tableLoading" header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%">

              <el-table-column label="头像" min-width="80">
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
                      <span>{{scope.row.nickname || '----'}}</span>
                    </div>
                    <div>
                      <span>会员账号：</span>
                      <span>{{scope.row.username ||'---'}}</span>
                    </div>
                  </div>
                </template>
              </el-table-column>
              <el-table-column label="时间信息" min-width="220">
                <template slot-scope="scope">
                  <div class="tab_div">
                    <div>
                      <span>报名时间：</span>
                      <span>{{ scope.row.created_time | getTimeFormat }}</span>
                    </div>
                    <div>
                      <span>修改时间：</span>
                      <span>{{ scope.row.update_time | getTimeFormat }}</span>
                    </div>
                  </div>
                </template>
              </el-table-column>
            </el-table>
          </template>
          <template v-slot:footerLeft>
          </template>
        </tableComponents>

      </div>
    </el-dialog>

    <el-dialog :close-on-click-modal="false" :title="isEdit ? '编辑' : '添加'" class="tl size_13" width="1200px" :visible.sync="dialogFormVisible">
      <el-form :model="edit_data" ref="form" label-width="120px">
        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="saveEdit(edit_data)">保 存</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

   
  </div>
</template>
<script>
import { dialogSkillEntrySearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      jobList: [],
      dialogJobVisible: false,

      searchDataInfo: dialogSkillEntrySearchData,
      current: "",
      shows: false,
      isEdit: false,
      dialogFormVisible: false,
      edit_data: {
        piclink: "",
      },
      tableLoading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      searchAll: {},
      multipleSelection: [],
      editID: "",
      dialogBillVisible: false,
    };
  },
  components: {},
  methods: {
    showCompanyJob(list) {
      this.jobList = [
        {
          title: "客房保洁", //标题
          province: "福建省",
          city: "福州市",
          area: "台江区",
          town: "鳌峰街道",
          add: "升龙汇金",
          longitude: "111",
          latitude: "222",
          introduce: "首先，要定期清洗", //职位描述
          experience: "1年以上", //经验要求
          job_nature: "全职", //职位性质
          education: "研究生", //学历要求
          wages_min: "6000", //薪资范围 低
          wages_max: "7000", //薪资范围 高
          job_keywords: "php", //职位关键词
          industry_demand: "会念紧箍咒", //行业需求
          welfare: "有年假10天", //福利待遇 多选
          company_industry: "餐饮业", //岗位
        },
      ];
      this.dialogJobVisible = true;
    },
    saveEdit(item) {
      var params = {};
      params = {
        id: item.id,
        money: item.money,
      };
      if (this.isEdit == false) {
        this.$api.getJob.edit_skill_report(params).then((res) => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.currentPage = 1;
            this.getNewsAll();
            this.$swal("添加成功！", res.data.result, "success");
          } else {
            this.$swal("添加失败！", res.data.result, "error");
          }
        });
      } else {
        this.$api.getJob.edit_skill_report(params).then((res) => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.getNewsAll();
            this.$swal("编辑成功！", res.data.result, "success");
          } else {
            this.$swal("编辑失败！", res.data.result, "error");
          }
        });
      }
    },
    openEdit(item) {
      this.isEdit = true;
      item.money = Number(item.money || 0);
      this.edit_data = JSON.parse(JSON.stringify(item));
      this.dialogFormVisible = true;
    },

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
            this.$api.getJob.del_sku_list({ id_str: str }).then((res) => {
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
          this.$api.getJob.del_sku_list({ id_str: id }).then((res) => {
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
        content_arr: [],
      };
      this.isEdit = false;
      this.dialogFormVisible = true;
    },
    onSuccess(pic) {
      this.edit_data.piclink = pic;
    },

    receive_search(obj) {
      this.currentPage = 1;
      this.searchAll = obj;
      this.getNewsAll();
    },
    handleSwitch(val, item) {
      var params = item;
      params.show = val;
      this.$api.getJob.edit_sku_list(params).then((res) => {
        if (res.data.code != 200) {
          this.$swal("编辑失败！", res.data.result, "error");
          this.getNewsAll();
        }
      });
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
      obj.sid = this.editID;
      this.$api.getJob.get_skill_report(obj).then((res) => {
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
    init(id) {
      this.editID = id;
      this.dialogBillVisible = true;
      this.getNewsAll();
    },
  },
  created() {},
  computed: {},
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
</style>
