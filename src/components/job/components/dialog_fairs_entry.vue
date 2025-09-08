<template>
  <div>
    <el-dialog :close-on-click-modal="false" title="报名列表" top="5vh" :fullscreen="true" class="tl size_13" width="90%"
      :visible.sync="dialogBillVisible" style="padding:0">
      <div>
        <tableComponents :isHavePagination="false" :navTitleShow="false" @sendUserSearch="receive_search"
          :searchData="searchDataInfo" :isHaveAdd="false" :isHaveExport="false" @toAdd="openAdd">
          <template v-slot:table>
            <el-table ref="multipleTable" :data="list.data" stripe v-loading="tableLoading"
              header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%">

              <el-table-column label="报名信息" min-width="220">
                <template slot-scope="scope">
                  <div class="tab_div">
                    <div>
                      <span>联系人：</span>
                      <span>{{ scope.row.name || "----" }}</span>
                    </div>
                    <div>
                      <span>联系电话：</span>
                      <span>{{ scope.row.tel || "----" }}</span>
                    </div>
                    <div>
                      <span>岗位：</span>
                      <span>{{ scope.row.company_industry || "----" }}</span>
                    </div>
                    <div>
                      <span>报名时间：</span>
                      <span>{{ scope.row.created_time | getTimeFormat }}</span>
                    </div>
                  </div>
                </template>
              </el-table-column>
              <el-table-column label="招聘会信息" min-width="220">
                <template slot-scope="scope">
                  <div class="tab_div">
                    <div>
                      <span>标题：</span>
                      <span>{{ scope.row.job_fairs.title || "----" }}</span>
                    </div>
                    <div>
                      <span>主办方：</span>
                      <span>{{ scope.row.job_fairs.organizer || "---" }}</span>
                    </div>
                    <div>
                      <span>开始时间：</span>
                      <span>{{ scope.row.job_fairs.start_time | getTimeFormat }}</span>
                    </div>
                    <div>
                      <span>结束时间：</span>
                      <span>{{ scope.row.job_fairs.end_time | getTimeFormat }}</span>
                    </div>
                    <div>
                      <span>地区：</span>
                      <span>{{ `${scope.row.job_fairs.province || ''}${scope.row.job_fairs.city ||
                        ''}${scope.row.job_fairs.area || ''}${scope.row.job_fairs.town || ''}` || "----" }}</span>
                    </div>
                    <div>
                      <span>地址：</span>
                      <span>{{ scope.row.job_fairs.add || "---" }}</span>
                    </div>

                  </div>
                </template>
              </el-table-column>
              <el-table-column label="公司信息" min-width="220">
                <template slot-scope="scope">
                  <div class="tab_div">

                    <div>
                      <span>公司LOGO：</span>
                      <el-image v-if="scope.row.company.company_logo" style="width:30px; height: 20px" fit="cover"
                        :src="$fnc.getImgUrl(scope.row.company.company_logo)"
                        :preview-src-list="[$fnc.getImgUrl(scope.row.company.company_logo)]">
                      </el-image>
                    </div>

                    <div>
                      <span>公司名称：</span>
                      <span>{{ scope.row.company.company_title || "----" }}</span>
                    </div>

                    <div>
                      <span>公司类型：</span>
                      <span>{{ scope.row.company.company_types || "----" }}</span>
                    </div>
                    <div>
                      <span>公司人员：</span>
                      <span>{{ scope.row.company.company_size || "----" }}</span>
                    </div>
                    <div>
                      <span>报名岗位：</span>
                      <span>{{ scope.row.company_industry || "----" }}</span>
                    </div>
                    <!-- <div @click="showCompanyJob(scope.row.position)">
                      <span>报名职位：</span>
                      <el-tag type="success" effect="dark" size="mini" style="color:#fff">查看职位</el-tag>
                    </div> -->
                  </div>
                </template>
              </el-table-column>

              <el-table-column label="公司信息" min-width="220">
                <template slot-scope="scope">
                  <div class="tab_div">

                    <div v-if="scope.row.company.company_piclink">
                      <span>公司图片：</span>
                      <el-image v-for="(piclink, p) in scope.row.company.company_piclink.split('@')" :key="p"
                        style="width:30px; height: 20px;marign-right:10px" fit="cover" :src="$fnc.getImgUrl(piclink)"
                        :preview-src-list="scope.row.company.company_piclink.split('@')">
                      </el-image>
                    </div>
                    <div>
                      <span>公司地区：</span>
                      <span>{{ `${scope.row.company.company_province || ''}${scope.row.company.company_city ||
                        ''}${scope.row.company.company_area || ''}${scope.row.company.company_town || ''}` || "----"
                      }}</span>
                    </div>
                    <div>
                      <span>公司地址：</span>
                      <span>{{ scope.row.company.company_add || "----" }}</span>
                    </div>

                    <div>
                      <span>公司经纬度：</span>
                      <span>{{ scope.row.company.company_longitude + "," + scope.row.company.company_longitude }}</span>
                    </div>
                    <div>
                      <span>公司介绍：</span>
                      <span>{{ scope.row.company.company_introduce || "----" }}</span>
                    </div>

                  </div>
                </template>
              </el-table-column>

            </el-table>
          </template>
          <template v-slot:footerLeft>
            <!-- <a class="aBtn aBtn_1 aBtn_lan2" @click="moreDelete">删除</a> -->
          </template>
        </tableComponents>

      </div>
    </el-dialog>

    <el-dialog :close-on-click-modal="false" :title="isEdit ? '编辑' : '添加'" class="tl size_13" width="1200px"
      :visible.sync="dialogFormVisible">
      <el-form :model="edit_data" ref="form" label-width="120px">
        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="saveEdit(edit_data)">保 存</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

    <el-dialog :close-on-click-modal="false" title="公司岗位" class="tl size_13" width="85%" :visible.sync="dialogJobVisible">

      <el-table ref="multipleTable" :data="jobList" stripe v-loading="tableLoading" header-row-class-name="head_color"
        tooltip-effect="dark" style="width: 99.8%">
        <el-table-column label="岗位信息" min-width="220">
          <template slot-scope="scope">
            <div class="tab_div">
              <div>
                <span>标题：</span>
                <span>{{ scope.row.title || "----" }}</span>
              </div>
              <div>
                <span>职位描述：</span>
                <span>{{ scope.row.introduce || "----" }}</span>
              </div>

            </div>
          </template>
        </el-table-column>
        <el-table-column label="岗位信息" min-width="220">
          <template slot-scope="scope">
            <div class="tab_div">
              <div>
                <span>岗位：</span>
                <span>{{ scope.row.company_industry || "----" }}</span>
              </div>
              <div>
                <span>经验要求：</span>
                <span>{{ scope.row.experience || "----" }}</span>
              </div>
              <div>
                <span>学历要求：</span>
                <span>{{ scope.row.education || "----" }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="岗位信息" min-width="220">
          <template slot-scope="scope">
            <div class="tab_div">
              <div>
                <span>职位性质：</span>
                <span>{{ scope.row.job_nature || "----" }}</span>
              </div>
              <div>
                <span>职位关键词：</span>
                <span>{{ scope.row.job_keywords || "----" }}</span>
              </div>
              <div>
                <span>行业需求：</span>
                <span>{{ scope.row.industry_demand || "----" }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="岗位信息" min-width="220">
          <template slot-scope="scope">
            <div class="tab_div">
              <div>
                <span>薪资范围：</span>
                <span>{{ scope.row.wages_min }} ~ {{ scope.row.wages_max }}</span>
              </div>
              <div>
                <span>福利待遇：</span>
                <span>{{ scope.row.welfare || "----" }}</span>
              </div>
              <div>
                <span>用工类型：</span>
                <span>{{ scope.row.work_type == 1 ? '公共区域' : scope.row.work_type == 2 ? '共享用工' : scope.row.work_type == 3
                  ? '零散用工' : '---' }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="岗位信息" min-width="220">
          <template slot-scope="scope">
            <div class="tab_div">
              <div>
                <span>地区：</span>
                <span>{{ `${scope.row.province || ''}${scope.row.city || ''}${scope.row.area || ''}${scope.row.town ||
                  ''}` || "----" }}</span>
              </div>
              <div>
                <span>地址：</span>
                <span>{{ scope.row.add || "---" }}</span>
              </div>
              <div>
                <span>经纬度：</span>
                <span> {{ scope.row.latitude + "," + scope.row.longitude }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>
<script>
import { fairsEntrySearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      jobList: [],
      dialogJobVisible: false,

      searchDataInfo: fairsEntrySearchData,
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
      this.jobList = list;
      this.dialogJobVisible = true;
    },
    saveEdit(item) {
      var params = {};
      params = {
        id: item.id,
        money: item.money,
      };
      if (this.isEdit == false) {
        this.$api.getJob.edit_order_money(params).then((res) => {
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
        this.$api.getJob.edit_order_money(params).then((res) => {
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

    sorta(a, b) {
      return b - a;
    },
    sortNew(index, item) {
      var params = item;
      params.sort = item.sort;
      this.$api.getJob.edit_sku_list(params).then((res) => {
        if (res.data.code == 200) {
          return;
        } else {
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
      obj.jid = this.editID;
      this.$api.getJob.get_fairs_entry(obj).then((res) => {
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
  created() { },
  computed: {},
};
</script>

<style lang="less" scoped>.myblank button {
  margin: 5px 5px 0 0;
}</style>
