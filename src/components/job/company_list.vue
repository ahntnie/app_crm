<template>
  <div>
    <tableComponents :isHaveAdd="false" :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="receive_search" :searchData="searchDataInfo" :isHaveExport="false" @toAdd="openAdd">
      <template v-slot:searchBottom>
        <el-form class="search_prod search_prod1" label-width="94px">
          <el-form-item label="职位数量">
            <div style="width:100%; text-align:left">{{list.recruit_number}}个</div>
          </el-form-item>
          <el-form-item label="岗位数量">
            <div style="width:100%; text-align:left">{{list.people_number}}个</div>
          </el-form-item>
        </el-form>
      </template>
      <template v-slot:table>

        <el-table ref="multipleTable" :data="list.data" stripe v-loading="tableLoading" header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%">

          <el-table-column label="用户信息" min-width="220">
            <template slot-scope="scope">
              <div style="display:flex;justify-content: flex-start;align-items: center;">
                <div class="img_bor_tx" style="margin-right:20px">
                  <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
                </div>
                <div class="tab_div">
                  <div>
                    <span>用户昵称：</span>
                    <span>{{ scope.row.nickname || "----" }}</span>
                  </div>
                  <div>
                    <span>会员账号：</span>
                    <span>{{ scope.row.username || "---" }}</span>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="公司LOGO" min-width="80">
            <template slot-scope="scope">
              <div class="img_bor_tx">
                <img :src="$fnc.getImgUrl(scope.row.company_logo)" alt />
              </div>
            </template>
          </el-table-column>

          <el-table-column label="公司信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>公司名称：</span>
                  <span>{{ scope.row.company_title }}</span>
                </div>
                <div>
                  <span>人员规模：</span>
                  <span>{{ scope.row.company_size}}</span>
                </div>
                <div v-if="scope.row.company_piclink">
                  <span>公司图片：</span>
                  <el-image v-for="(piclink,p) in scope.row.company_piclink.split('@')" :key="p" style="width:30px; height: 20px;marign-right:10px" fit="cover" :src="$fnc.getImgUrl(piclink)" :preview-src-list="scope.row.company_piclink.split('@')">
                  </el-image>
                </div>

              </div>
            </template>
          </el-table-column>
          <el-table-column label="公司信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>行业：</span>
                  <span>{{ scope.row.company_industry_cn }}</span>
                </div>
                <div>
                  <span>职位数量：</span>
                  <span>{{ scope.row.recruit_number || "---" }}</span>
                </div>
                <div>
                  <span>岗位数量：</span>
                  <span>{{ scope.row.people_number || "---" }}</span>
                </div>

                <div>
                  <span>公司介绍：</span>
                  <span>{{ scope.row.company_introduce}}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="公司信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">

                <div>
                  <span>所属地区：</span>
                  <span>{{ `${scope.row.company_province || ''}${scope.row.company_city || ''}${scope.row.company_area || ''}${scope.row.company_town || ''}` }}</span>
                </div>
                <div>
                  <span>所属位置：</span>
                  <span>{{ `${scope.row.company_add || ''}` }}</span>
                </div>
                <div>
                  <span>经纬度：</span>
                  <span> {{ scope.row.company_latitude + "," + scope.row.company_longitude }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <!-- <el-table-column label="激活" min-width="65">
            <template slot-scope="scope">
              <el-switch class="zdySwith" :width="82" v-model="scope.row.show" active-color="#1aad19" inactive-color="#ffffff" active-text="on" inactive-text="off" active-value="1" @change="handleSwitch($event, scope.row)" inactive-value="0"></el-switch>
            </template>
          </el-table-column>
          <el-table-column label="时间信息" min-width="220">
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
          </el-table-column> -->
          <el-table-column label="操作" min-width="120">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button :loading="$store.state.isLoading" size="mini" @click="openEditCompany(scope.row)" type="primary">编辑企业</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" @click="showCompanyJob(scope.row.recruit)" type="success">查看职位</el-button>
                <!-- <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="openDelete(scope.row.id)">删除</el-button> -->
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft>
        <a class="aBtn aBtn_1 aBtn_lan2" @click="moreDelete">删除</a>
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" :title="isEdit ? '编辑' : '添加'" class="tl size_13" width="800px" :visible.sync="dialogFormVisible">
      <el-form :model="edit_data" ref="form" label-width="120px">
        <el-form-item label="公司logo" prop="company_logo">
          <el-col :span="16">
            <el-input v-model="edit_data.company_logo" disabled></el-input>
            <uploadpic :piclink="edit_data.company_logo" :width="150" :height="150" :real_width="100" :real_height="100" :is_more="false" @send_pic="onSuccess($event,'company_logo')"></uploadpic>
          </el-col>
        </el-form-item>
        <el-form-item label="企业名称：">
          <el-col :span="16">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_data.company_title" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="营业执照号：">
          <el-col :span="16">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_data.company_license" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="营业执照照片：">
          <el-col :span="16">
            <el-input v-model="edit_data.company_license_img" disabled></el-input>
            <uploadpic :piclink="edit_data.company_license_img" :width="150" :height="150" :real_width="100" :real_height="100" :is_more="false" @send_pic="onSuccess($event,'company_license_img')"></uploadpic>
          </el-col>
        </el-form-item>
        <el-form-item label="所属行业：">
          <el-col :span="16">
            <el-select v-model="edit_data.company_industry" placeholder="请选择">
              <el-option v-for="item in postList" :key="item.id" :label="item.title" :value="item.id">
              </el-option>
            </el-select>
            <!-- 多选  company_industry -->
          </el-col>
        </el-form-item>
        <el-form-item label="人员规模：">
          <el-col :span="16">
            <el-select v-model="edit_data.company_size" placeholder="请选择">
              <el-option v-for="item in staffSize" :key="item.id" :label="item.title" :value="item.title">
              </el-option>
            </el-select>
            <!-- 单选 company_size -->
          </el-col>
        </el-form-item>
        <el-form-item label="所在地区：">
          <el-col :span="16">
            <city-cascader size="large" :placeholder="`${edit_data.company_province || ''}${edit_data.company_city || ''}${edit_data.company_area || ''}${edit_data.company_town || ''}`" :level="3" @change="handleChange" />
          </el-col>
        </el-form-item>
        <el-form-item label="所在地址：" prop="add">
          <el-col :span="16">
            <el-input placeholder v-model="edit_data.company_add" clearable></el-input>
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
        <el-form-item label="公司简介：">
          <el-col :span="16">
            <el-input type="textarea" :rows="6" clearable placeholder="请输入" v-model="edit_data.company_introduce" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="公司相册：">
          <el-col :span="16">
            <uploadpic :file="edit_data.company_piclink_arr" :width="150" :height="150" :real_width="150" :real_height="150" :is_more="true" @send_pic="successPiclink" @del_pic="deletePiclink"></uploadpic>
            <!-- 多图 company_piclink-->
          </el-col>
        </el-form-item>
        <el-form-item label="企业类型：">
          <el-col :span="16">
            <!-- 单选 company_types-->
            <el-select v-model="edit_data.company_types" placeholder="请选择">
              <el-option v-for="(item,i) in companyTypes" :key="i" :label="item" :value="item">
              </el-option>
            </el-select>
          </el-col>
        </el-form-item>
        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="saveEdit(edit_data)">保 存</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

    <el-dialog :close-on-click-modal="false" title="公司岗位" class="tl size_13" width="85%" :visible.sync="dialogJobVisible">

      <el-table ref="multipleTable" :data="jobList" stripe v-loading="tableLoading" header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%">
        <el-table-column label="岗位信息" min-width="400">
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
              <div>
                <span>招聘人数：</span>
                <span>{{ scope.row.people_number || "0" }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="岗位信息" min-width="120">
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
        <el-table-column label="岗位信息" min-width="120">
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
        <el-table-column label="岗位信息" min-width="120">
          <template slot-scope="scope">
            <div class="tab_div">
              <div>
                <span>薪资范围：</span>
                <span>{{ Number(scope.row.wages_min) }} ~ {{ Number(scope.row.wages_max)}}</span>
              </div>
              <div>
                <span>福利待遇：</span>
                <span>{{ scope.row.welfare || "----" }}</span>
              </div>
              <div>
                <span>用工类型：</span>
                <span>{{scope.row.work_type == 1 ?'公共区域':scope.row.work_type == 2 ?'共享用工':scope.row.work_type == 3 ?'零散用工':'---'}}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="岗位信息" min-width="220">
          <template slot-scope="scope">
            <div class="tab_div">
              <div>
                <span>地区：</span>
                <span>{{ `${scope.row.province || ''}${scope.row.city || ''}${scope.row.area || ''}${scope.row.town || ''}` || "----" }}</span>
              </div>
              <div>
                <span>地址：</span>
                <span>{{ scope.row.add || "---" }}</span>
              </div>
              <div>
                <span>经纬度：</span>
                <span> {{ scope.row.company_latitude + "," + scope.row.company_longitude }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
    <!-- <keep-alive>
      <component :is="'xzuser'" :show="shows" :isAll="false" showType="list" @sendShop="getSend" @isshow="getShow"></component>
    </keep-alive> -->
  </div>
</template>
<script>
// import xzuser from "@/components/currency/xz_user.vue";
import uploadpic from "@/components/page/pic/up_pic";
import { companyListSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
import cityCascader from "@/components/currency/cityCascader/cityCascader";
export default {
  data() {
    return {
      companyTypes: [],
      staffSize: [],
      postList: [],

      czJWD: "",
      jobList: [],
      dialogJobVisible: false,

      queryObj: {},
      searchDataInfo: companyListSearchData,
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
  },
  methods: {
    deletePiclink(index) {
      this.edit_data.company_piclink_arr.splice(index, 1);
    },
    successPiclink(value) {
      this.edit_data.company_piclink_arr = [
        ...this.edit_data.company_piclink_arr,
        ...value,
      ];
    },
    handleChange(value) {
      if (value) {
        for (var i = 0; i < value.length; i++) {
          if (i == 0) this.edit_data.company_province = value[i];
          if (i == 1) this.edit_data.company_city = value[i];
          if (i == 2) this.edit_data.company_area = value[i];
          if (i == 3) this.edit_data.company_town = value[i];
        }
      }
    },
    showCompanyJob(list) {
      this.jobList = list;
      this.dialogJobVisible = true;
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
            this.$api.getJob.del_company_list({ id_str: str }).then((res) => {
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
          this.$api.getJob.del_company_list({ id_str: id }).then((res) => {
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
      this.edit_data = {};
      this.isEdit = false;
      this.dialogFormVisible = true;
    },
    onSuccess(pic, iden) {
      this.edit_data[iden] = pic;
    },
    openEditCompany(item) {
      this.isEdit = true;
      let obj = JSON.parse(JSON.stringify(item));
      if (obj.company_latitude) {
        this.czJWD = obj.company_latitude + "," + obj.company_longitude;
      }
      obj.company_piclink_arr = [];
      if (obj.company_piclink) {
        obj.company_piclink.split("@").forEach((item, i) => {
          obj.company_piclink_arr.push({ piclink: item });
        });
      }
      this.edit_data = obj;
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
      this.$api.getJob.edit_company_list(params).then((res) => {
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
      this.$api.getJob.edit_company_list(params).then((res) => {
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
      if (this.czJWD) {
        var jwd_ar = this.czJWD.split(",");
        params.company_longitude = jwd_ar[1]; //经度
        params.company_latitude = jwd_ar[0]; //纬度
      }
      let piclinkArr = [];
      if (params.company_piclink_arr && params.company_piclink_arr.length > 0) {
        params.company_piclink_arr.forEach((item, i) => {
          piclinkArr.push(item.piclink);
        });
      }
      params.company_piclink = piclinkArr.join("@");
      delete params.company_piclink_arr;
      delete params.company_industry_cn;
      if (this.isEdit == false) {
        this.$api.getJob.add_company_list(params).then((res) => {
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
        params.id = params.uid;
        this.$api.getJob.edit_company_list(params).then((res) => {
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
      this.$api.getJob.get_company_list(obj).then((res) => {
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
        this.postList = res.data.result.data;
      }
    });
    this.$api.getJob.get_staff_size({}).then((res) => {
      if (res.data.code == 200) {
        this.staffSize = res.data.result.data;
      }
    });

    this.$api.getSettings.findConfig({ iden: "company_types" }).then((res) => {
      if (res.data.code == 200 && res.data.result) {
        this.companyTypes = [...res.data.result.split("@")];
      }
    });
  },
  computed: {},
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
</style>
