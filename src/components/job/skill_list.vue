<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="receive_search" :searchData="searchDataInfo" :isHaveExport="false" @toAdd="openAdd">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" stripe v-loading="tableLoading" header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%" @selection-change="handleSelectionChange">
          <!-- <el-table-column type="selection" class="tc" width="35"></el-table-column>
          <el-table-column prop="sort" sortable :sort-method="sorta" label="排序" min-width="80">
            <template slot-scope="scope">
              <el-input @change="sortNew(scope.$index, scope.row)" v-model.number="scope.row.sort" autocomplete="off" size="mini"></el-input>
            </template>
          </el-table-column> -->

          <el-table-column prop="picture" min-width="80" label="公司图片">
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover">
                <img :src="scope.row.c_piclink" style="width: 500px" />
                <img slot="reference" :src="scope.row.c_piclink" :alt="scope.row.c_piclink" style="width: 80px" />
              </el-popover>
            </template>
          </el-table-column>

          <el-table-column label="课程信息" min-width="180">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>公司名称：</span>
                  <span>{{ scope.row.c_title || "----" }}</span>
                </div>
                <div v-if="scope.row.piclink">
                  <span>课程图片：</span>
                  <el-image v-for="(piclink,p) in scope.row.piclink.split('@')" :key="p" style="width:30px; height: 20px;marign-right:10px" fit="cover" :src="$fnc.getImgUrl(piclink)" :preview-src-list="scope.row.piclink.split('@')">
                  </el-image>
                </div>

              </div>
            </template>
          </el-table-column>
          <el-table-column label="课程信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>课程名称：</span>
                  <span>{{ scope.row.title || "---" }}</span>
                </div>
                <div>
                  <span>活动地区：</span>
                  <span>{{ `${scope.row.province ||''}${scope.row.city ||''}${scope.row.area ||''}${scope.row.town ||''}` }}</span>
                </div>
                <div>
                  <span>课程地点：</span>
                  <span>{{ scope.row.add || "---" }}</span>
                </div>
                <div>
                  <span>经纬度：</span>
                  <span> {{ scope.row.latitude + "," + scope.row.longitude }}</span>
                </div>

              </div>
            </template>
          </el-table-column>
          <el-table-column label="课程信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>所属行业：</span>
                  <span> {{ scope.row.company_industry }}</span>
                </div>
                <div>
                  <span>开始时间：</span>
                  <span>{{ scope.row.start_time | getTimeFormat}}</span>
                </div>
                <div>
                  <span>结束时间：</span>
                  <span>{{ scope.row.end_time | getTimeFormat}}</span>
                </div>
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
          <el-table-column label="课程信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">

                <div>
                  <span>报名数量：</span>
                  <span>{{ scope.row.number_user || "---" }}</span>
                </div>
                <div>
                  <span>课程描述：</span>
                  <span> {{ scope.row.info }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="推荐" min-width="100">
            <template slot-scope="scope">
              <el-switch class="zdySwith" :width="82" v-model="scope.row.is_top" active-color="#1aad19" inactive-color="#ffffff" active-text="on" inactive-text="off" active-value="1" @change="handleSwitch($event, scope.row)" inactive-value="0"></el-switch>
            </template>
          </el-table-column>
          <el-table-column label="操作" min-width="120">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button :loading="$store.state.isLoading" size="mini" @click="openEdit(scope.row)" type="primary">编辑</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" @click="openUser(scope.row)" type="primary">报名用户</el-button>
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

    <el-dialog :close-on-click-modal="false" :title="isEdit ? '编辑' : '添加'" class="tl size_13" width="1200px" :visible.sync="dialogFormVisible">
      <el-form :model="edit_data" ref="form" label-width="120px">
        <el-form-item label="公司名称：" prop="c_title">
          <el-col :span="16">
            <el-input placeholder v-model="edit_data.c_title" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="公司图片：" prop="">
          <el-col :span="16">
            <el-input v-model="edit_data.c_piclink" disabled></el-input>
            <uploadpic :piclink="edit_data.c_piclink" :width="100" :height="100" :real_width="100" :real_height="100" :is_more="false" @send_pic="onSuccess1"></uploadpic>
          </el-col>
        </el-form-item>
        <el-form-item label="课程图片：" prop="">
          <el-col :span="16">
            <uploadpic :file="fileList" :width="150" :height="150" :real_width="150" :real_height="150" :is_more="true" @send_pic="onSuccess2" @del_pic="delPiclink2"></uploadpic>
          </el-col>
        </el-form-item>
        <el-form-item label="课程名称：" prop="title">
          <el-col :span="16">
            <el-input placeholder v-model="edit_data.title" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="课程行业：" prop="company_industry">
          <el-col :span="16">

            <el-select v-model="edit_data.company_industry" placeholder="请选择课程行业">
              <el-option v-for="(item,i) in companyPost" :key="i" :label="item.title" :value="item.title"></el-option>
            </el-select>
          </el-col>
        </el-form-item>
        <el-form-item label="活动时间段：">
          <el-col :span="16">
            <el-date-picker style="width: 100%" v-model="createTime" type="datetimerange" align="right" unlink-panels value-format="timestamp" range-separator="-" clearable start-placeholder="开始时间" end-placeholder="结束时间">
            </el-date-picker>
          </el-col>
        </el-form-item>

        <el-form-item label="活动地区：">
          <el-col :span="16">
            <city-cascader size="large" :placeholder="`${edit_data.province || ''}${edit_data.city || ''}${edit_data.area || ''}${edit_data.town || ''}`" :level="3" @change="handleChange" />
          </el-col>
        </el-form-item>
        <el-form-item label="课程地点：" prop="add">
          <el-col :span="16">
            <el-input placeholder v-model="edit_data.add" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="经纬度：">
          <el-col :span="16">
            <el-input placeholder="请输入" v-model="czJWD" clearable>
              <template slot="append">
                <a target="_blank" :href="'https://lbs.qq.com/tool/getpoint/index.html'">
                  <el-button :loading="$store.state.isLoading" size="mini">查看经纬度</el-button>
                </a>
              </template>
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="课程描述：" prop="info">
          <el-col :span="16">
            <el-input type="textarea" :rows="6" clearable placeholder="请输入内容" v-model="edit_data.info" autocomplete="off">
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="saveEdit(edit_data)">保 存</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <dialogSkillEntry ref="dialogSkillEntry" :HeadShow="false"></dialogSkillEntry>
    <!-- <keep-alive>
      <component :is="'xzuser'" :show="shows" :isAll="false" showType="list" @sendShop="getSend" @isshow="getShow"></component>
    </keep-alive> -->
  </div>
</template>
<script>
// import xzuser from "@/components/currency/xz_user.vue";
import uploadpic from "@/components/page/pic/up_pic";
import cityCascader from "@/components/currency/cityCascader/cityCascader";
import { skillListSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
import dialogSkillEntry from "@/components/job/components/dialog_skill_entry";
export default {
  data() {
    return {
      fileList: [],
      companyPost: [],
      czJWD: "",
      createTime: [],
      queryObj: {},
      searchDataInfo: skillListSearchData,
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
    };
  },
  components: {
    uploadpic,
    cityCascader,
    dialogSkillEntry
  },
  methods: {
    openUser(item){
      this.$refs.dialogSkillEntry.init(item.id);
      
    },
    onSuccess2(list) {
      this.fileList = this.fileList.concat(list);
    },
    delPiclink2(val) {
      this.fileList.splice(val, 1);
    },
    onSuccess1(pic) {
      this.edit_data.c_piclink = pic;
    },
    handleChange(value) {
      if (value) {
        for (var i = 0; i < value.length; i++) {
          if (i == 0) this.edit_data.province = value[i];
          if (i == 1) this.edit_data.city = value[i];
          if (i == 2) this.edit_data.area = value[i];
          if (i == 3) this.edit_data.town = value[i];
        }
      }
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
            this.$api.getJob.del_skill_list({ id_str: str }).then((res) => {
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
          this.$api.getJob.del_skill_list({ id: id }).then((res) => {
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
        c_piclink: "",
      };
      this.czJWD = "";
      this.createTime = [];
      this.fileList = [];

      this.isEdit = false;
      this.dialogFormVisible = true;
    },
    onSuccess(pic) {
      this.edit_data.piclink = pic;
    },
    openEdit(item) {
      if (item.piclink) {
        let arr = item.piclink.split("@") || [];
        let arr2 = [];
        arr.forEach((piclink, p) => {
          arr2.push({ piclink: piclink });
        });
        this.fileList = arr2;
      } else {
        this.fileList = [];
      }
      console.log(this.fileList);
      this.isEdit = true;
      this.edit_data = JSON.parse(JSON.stringify(item));

      this.czJWD = this.edit_data.latitude + "," + this.edit_data.longitude;

      this.createTime = [
        this.edit_data.start_time * 1000,
        this.edit_data.end_time * 1000,
      ];
      this.dialogFormVisible = true;
    },
    receive_search(obj) {
      this.currentPage = 1;
      this.searchAll = obj;
      this.getNewsAll();
    },
    handleSwitch(val, item) {
      var params = item;
      params.is_top = val;
      this.$api.getJob.edit_skill_list(params).then((res) => {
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
      this.$api.getJob.edit_skill_list(params).then((res) => {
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
      params = JSON.parse(JSON.stringify(item));
      if (this.fileList && this.fileList.length > 0) {
        var arr = [];
        this.fileList.forEach((item, i) => {
          arr.push(item.piclink);
        });
        params.piclink = arr.join("@");
      }
      if (this.czJWD) {
        var jwd_ar = this.czJWD.split(",");
        params.longitude = jwd_ar[1]; //经度
        params.latitude = jwd_ar[0]; //纬度
      }
      if (this.isEdit == false) {
        this.$api.getJob.add_skill_list(params).then((res) => {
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
        this.$api.getJob.edit_skill_list(params).then((res) => {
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
      this.$api.getJob.get_skill_list(obj).then((res) => {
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
    this.$api.getJob.get_company_post({}).then((res) => {
      if (res.data.code == 200) {
        let arr = [];
        res.data.result.data.forEach((item, i) => {
          item.z.forEach((son, s) => {
            arr.push(son);
          });
        });
        this.companyPost = arr;
      }
    });
  },
  computed: {},
  watch: {
    createTime(val) {
      if (val != null) {
        this.edit_data.start_time = this.$fnc.phptime(val[0]);
        this.edit_data.end_time = this.$fnc.phptime(val[1]);
      } else {
        this.edit_data.start_time = "";
        this.edit_data.end_time = "";
      }
    },
  },
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
</style>
