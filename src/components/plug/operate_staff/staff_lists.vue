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
      <template v-slot:searchBottom>
        <el-form class="search_prod search_prod1" label-width="94px">
          <el-form-item label="所属店铺">
            <el-row class="tl mar_bottom_15">
              <el-radio-group
                v-model="extract_id"
                size="small"
                class="tl money-group"
                @change="getNewsAll(searchAll)"
              >
                <el-radio-button label=""> 全部 </el-radio-button>
                <el-radio-button label="0"> 总部 </el-radio-button>
                <el-radio-button
                  :label="item.id"
                  v-for="(item, i) in extract_list"
                  :key="i"
                >
                  {{ item.title }}
                </el-radio-button>
              </el-radio-group>
            </el-row>
          </el-form-item>
        </el-form>
      </template>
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
          <el-table-column label="员工信息" min-width="120">
            <template slot-scope="scope">
              <div class="user_table">
                <p>
                  <span>真实姓名：</span>
                  <small>{{ scope.row.name }}</small>
                </p>
                <p>
                  <span>联系方式：</span>
                  <small>{{ scope.row.tel }}</small>
                </p>
                <p>
                  <span>入职时间：</span>
                  <small>{{ scope.row.entry_time | getTimeFormat2 }}</small>
                </p>
                <p>
                  <span>下级员工：</span>
                  <small>{{ scope.row.staff_num || "0" }} 名</small>
                </p>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="薪资信息" min-width="120">
            <template slot-scope="scope">
              <div class="user_table">
                <p>
                  <span>本月薪资：</span>
                  <small>{{ scope.row.byxz }}</small>
                </p>
                <p>
                  <span>上月薪资：</span>
                  <small>{{ scope.row.syxz }}</small>
                </p>
                <p>
                  <span>累计薪资：</span>
                  <small>{{ scope.row.ljxz }}</small>
                </p>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="线索信息" min-width="140">
            <template slot-scope="scope">
              <div class="user_table">
                <p>
                  <span>总线索量：</span>
                  <small>{{ scope.row.xs_num || 0 }}</small>
                </p>
                <p>
                  <span>当前跟进量：</span>
                  <small>{{ scope.row.gj_num || 0 }}</small>
                </p>
                <p>
                  <span>总成交量：</span>
                  <small>{{ scope.row.cj_num || 0 }}</small>
                </p>
                <p>
                  <span>转化率：</span>
                  <small>{{ scope.row.zhl_num || 0 }}%</small>
                </p>
                <p>
                  <span>平均跟进时效：</span>
                  <small>{{ scope.row.gjsx_num | keepTwoNum }}分钟</small>
                </p>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="回访信息" min-width="140">
            <template slot-scope="scope">
              <div class="user_table">
                <p>
                  <span>本月回访数：</span>
                  <small>{{ scope.row.byhfs || 0 }}</small>
                </p>
                <p>
                  <span>上月回访数：</span>
                  <small>{{ scope.row.syhfs || 0 }}</small>
                </p>
                <p>
                  <span>今年回访数：</span>
                  <small>{{ scope.row.jnhfs || 0 }}</small>
                </p>
                <p>
                  <span>本月流失数：</span>
                  <small>{{ scope.row.bylss || 0 }}</small>
                </p>
                <p>
                  <span>上月流失数：</span>
                  <small>{{ scope.row.sylss || 0 }}</small>
                </p>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="关联账号" min-width="180">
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
                  <span style="white-space: nowrap; min-width: 60px">{{
                    scope.row.rating_cn || "---"
                  }}</span>
                </div>
                <div class="user_table">
                  <p>
                    <span>账号/手机号：</span>
                    <br />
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

          <el-table-column label="所属主管" min-width="180">
            <template slot-scope="scope">
              <div
                class="fx"
                style="justify-content: flex-start"
                v-if="scope.row.director > 0"
              >
                <div class="tc" style="margin-right: 20px">
                  <img
                    style="width: 50px; height: 50px"
                    :src="imgError(scope.row.director_ava)"
                    class="user_img"
                  />
                  <span style="white-space: nowrap">{{
                    scope.row.director_rat || "---"
                  }}</span>
                </div>
                <div class="user_table">
                  <p>
                    <span>账号/手机号：</span>
                    <br />
                    <small>{{ scope.row.director_user || "---" }}</small>
                  </p>
                  <p>
                    <span>昵称：</span>
                    <small>{{ scope.row.director_nick || "---" }}</small>
                  </p>
                </div>
              </div>
              <div class="user_table" v-else>暂未关联</div>
            </template>
          </el-table-column>

          <el-table-column label="所属店铺" min-width="140">
            <template slot-scope="scope">
              <div class="user_table" v-if="scope.row.extract_id > 0">
                <p>
                  <span>店铺名称：</span>
                  <small>{{ scope.row.extract_title || "---" }}</small>
                </p>
                <p>
                  <span>店铺区域：</span>
                  <small>
                    {{ scope.row.extract_province }}{{ scope.row.extract_city
                    }}{{ scope.row.extract_area }}{{ scope.row.extract_town }}
                  </small>
                </p>
              </div>
              <div v-else>总部</div>
            </template>
          </el-table-column>

          <el-table-column label="是否在职" min-width="100">
            <template slot-scope="scope">
              <el-switch
                class="zdySwith"
                :width="82"
                v-model="scope.row.show"
                active-color="#1aad19"
                inactive-color="#ffffff"
                active-text="on"
                inactive-text="off"
                active-value="1"
                @change="handleSwitch($event, scope.row)"
                inactive-value="0"
              ></el-switch>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="140">
            <template slot-scope="scope">
              <el-button
                :loading="$store.state.isLoading"
                type="success"
                size="mini"
                @click="infoBtn(scope.row)"
              >
                详情
              </el-button>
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
                type="warning"
                size="mini"
                @click="equity(scope.row)"
              >
                权益送券
              </el-button>
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                @click="deleteNew(scope.row.id)"
                type="danger"
                :disabled="scope.row.is_dz == 1"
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
      width="700px"
    >
      <el-form
        label-width="120px"
        :rules="rules"
        :model="editInfo"
        ref="ruleForm"
      >
        <el-form-item label="关联账号" prop="username">
          <el-col :span="18">
            <el-input
              placeholder="请选择关联用户的账号"
              v-model="editInfo.username"
              disabled
              size="small"
            ></el-input>
          </el-col>
          <el-col :span="4" :offset="1">
            <el-button
              :loading="$store.state.isLoading"
              size="small"
              type="primary"
              :disabled="editInfo.is_dz == 1"
              @click="xzshop('xzuser')"
            >
              选择
            </el-button>
          </el-col>
        </el-form-item>

        <el-form-item label="所属店铺">
          <el-col :span="16">
            <el-input
              v-model="editInfo.extract_title"
              size="small"
              disabled
            ></el-input>
          </el-col>
          <el-col :span="3" :offset="1">
            <el-button
              :loading="$store.state.isLoading"
              size="small"
              type="primary"
              :disabled="editInfo.is_dz == 1"
              @click="xzshop('xz_extract')"
            >
              选择
            </el-button>
          </el-col>
          <el-col :span="2">
            <el-button
              :loading="$store.state.isLoading"
              size="small"
              type="warning"
              :disabled="editInfo.is_dz == 1"
              @click="
                editInfo.extract_title = '总部';
                editInfo.extract_id = 0;
              "
            >
              总部
            </el-button>
          </el-col>
        </el-form-item>

        <el-form-item label="真实姓名" prop="name">
          <el-col :span="18">
            <el-input v-model="editInfo.name" size="small"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="联系方式" prop="tel">
          <el-col :span="18">
            <el-input v-model="editInfo.tel" size="small"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="电子邮箱">
          <el-col :span="18">
            <el-input v-model="editInfo.email" size="small"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="身份证号码">
          <el-col :span="18">
            <el-input v-model="editInfo.card" size="small"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="家庭住址">
          <el-col :span="18">
            <el-input v-model="editInfo.address" size="small"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="学历">
          <el-col :span="18">
            <el-input v-model="editInfo.education" size="small"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="生日">
          <el-col :span="18">
            <el-date-picker
              v-model="editInfo.birthday"
              type="date"
              value-format="timestamp"
              size="small"
            ></el-date-picker>
          </el-col>
        </el-form-item>

        <el-form-item label="入职时间">
          <el-col :span="18">
            <el-date-picker
              v-model="editInfo.entry_time"
              type="date"
              value-format="timestamp"
              size="small"
            ></el-date-picker>
          </el-col>
        </el-form-item>

        <el-form-item label="公司职位：">
          <el-col :span="18">
            <el-input v-model="editInfo.position" size="small"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="底薪工资">
          <el-col :span="18">
            <el-input
              type="number"
              v-model="editInfo.base_salary"
              size="small"
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="微信号">
          <el-col :span="18">
            <el-input v-model="editInfo.wx_num" size="small"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="微信二维码">
          <el-col :span="18">
            <el-input v-model="editInfo.wx_ewm" size="small"></el-input>
            <compressimgUpload
              :onSuccess="onSuccess"
              :pic="editInfo.wx_ewm"
              :isOneImg="true"
              :isCropper="false"
              :files="[]"
            ></compressimgUpload>
          </el-col>
        </el-form-item>

        <el-form-item label="名片图片">
          <el-col :span="18">
            <el-input v-model="editInfo.piclink" size="small"></el-input>
            <compressimgUpload
              :onSuccess="onSuccess_piclink"
              :pic="editInfo.piclink"
              :isOneImg="true"
              :isCropper="false"
              :files="[]"
            ></compressimgUpload>
          </el-col>
        </el-form-item>

        <el-form-item label="所属主管">
          <el-col :span="18">
            <el-input
              v-model="editInfo.director_user"
              size="small"
              disabled
            ></el-input>
          </el-col>
          <el-col :span="4" :offset="1">
            <el-button
              :loading="$store.state.isLoading"
              size="small"
              type="primary"
              @click="xzshop('xz_operate_staff')"
            >
              选择
            </el-button>
          </el-col>
        </el-form-item>

        <div class="tc">
          <el-button
            :loading="$store.state.isLoading"
            size="small"
            @click="addBtn"
          >
            确定
          </el-button>
        </div>
      </el-form>
    </el-dialog>

    <keep-alive v-if="show_xz">
      <component
        :is="current"
        :show="show_xz"
        :isAll="false"
        showType="list"
        @sendShop="getSend"
        @isshow="getShow"
      ></component>
    </keep-alive>

    <el-drawer
      :visible.sync="show_info"
      direction="rtl"
      :modal="true"
      size="40%"
      class="user_edit_drawer"
    >
      <staffinfo :editInfo="editInfo" v-if="show_info" />
    </el-drawer>
  </div>
</template>

<script>
import compressimgUpload from "@/components/currency/compressimgUpload.vue";
import staffinfo from "@/components/plug/operate_staff/staff_info.vue";
import xzuser from "@/components/currency/xz_user.vue";
import xz_operate_staff from "@/components/currency/xz_operate_staff.vue";
import xz_extract from "@/components/currency/xz_extract.vue";
import { staffListsSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: staffListsSearchData,
      searchAll: {},
      loading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      editInfo: {},
      show_edit: false,
      current: "",
      show_xz: false,
      show_info: false,
      extract_list: [],
      extract_id: this.$route.query.extract_id || "",
      rules: {
        username: [
          { required: true, message: "请选择关联账号", trigger: "change" },
        ],
        name: [{ required: true, message: "请输入真实姓名", trigger: "blur" }],
        tel: [
          {
            min: 11,
            max: 11,
            required: true,
            message: "请输入联系方式",
            trigger: "blur",
          },
        ],
      },
    };
  },
  components: {
    xzuser,
    xz_operate_staff,
    xz_extract,
    staffinfo,
    compressimgUpload,
  },
  created() {
    this.getExtractListAll();
    this.getNewsAll();
  },
  methods: {
    getExtractListAll() {
      this.$api.getShops.getExtractListAll({}).then((res) => {
        if (res.data.code == 200) {
          this.extract_list = res.data.result;
        }
      });
    },
    onSuccess_piclink(pic) {
      this.editInfo.piclink = pic;
    },
    equity(val) {
      this.$store.commit("addbreadcrumbs", {
        title: "权益送券",
        url: `/index/operate_staff/equity_list?id=${val.uid}&username=${val.name}`,
      });
      this.$router.push({
        path: "/index/operate_staff/equity_list",
        query: { id: val.uid, username: val.name },
      });
    },
    onSuccess(pic) {
      this.editInfo.wx_ewm = pic;
    },
    xzshop(str) {
      this.current = str;
      this.show_xz = true;
    },
    getShow(val) {
      this.show_xz = val;
    },
    getSend(row) {
      if (this.current == "xzuser") {
        this.editInfo.username =
          row.username + (row.tel ? " (" + row.tel + ")" : "");
        this.editInfo.uid = row.id;
      } else if (this.current == "xz_operate_staff") {
        if (row.uid == this.editInfo.uid) {
          this.$fnc.alertError("所属主管不能是员工自己");
          return;
        } else if (row.uid == 0) {
          this.$fnc.alertError("该员工未关联账号");
          return;
        }
        this.editInfo.director_user = row.username;
        this.editInfo.director = row.uid;
      } else if (this.current == "xz_extract") {
        this.editInfo.extract_title = row.title;
        this.editInfo.extract_id = row.id;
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
          var data = { id: id };
          this.$api.getStation.operate_staff_del(data).then((res) => {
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
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          var params = JSON.parse(JSON.stringify(this.editInfo));
          if (params.entry_time) {
            params.entry_time = this.$fnc.phptime(params.entry_time);
          }
          if (params.birthday) {
            params.birthday = this.$fnc.phptime(params.birthday);
          }
          if (params.id) {
            this.$api.getStation.operate_staff_saveedit(params).then((res) => {
              if (res.data.code == 200) {
                this.$fnc.alertSuccess({ text: "操作成功" });
                this.getNewsAll(this.searchAll);
                this.show_edit = false;
              } else {
                this.$fnc.alertError(res.data.code_desc, res.data.result);
              }
            });
          } else {
            this.$api.getStation.operate_staff_saveadd(params).then((res) => {
              if (res.data.code == 200) {
                this.$fnc.alertSuccess({ text: "操作成功" });
                this.getNewsAll(this.searchAll);
                this.show_edit = false;
              } else {
                this.$fnc.alertError(res.data.code_desc, res.data.result);
              }
            });
          }
        }
      });
    },
    handleSwitch(val, item) {
      var params = {};
      params = item || {};
      val == true ? (params["show"] = 1) : (params["show"] = 0);
      this.$api.getStation.operate_staff_show(params).then((res) => {
        if (res.data.code == 200) {
          this.getNewsAll(this.searchAll);
        } else {
          this.$swal("修改失败！", res.data.result, "error");
        }
      });
    },
    infoBtn(item) {
      this.editInfo = JSON.parse(JSON.stringify(item));
      this.show_info = true;
    },
    editBtn(item) {
      if (item) {
        this.editInfo = JSON.parse(JSON.stringify(item));
        if (this.editInfo.birthday) {
          this.editInfo.birthday = this.$fnc.vuetime(this.editInfo.birthday);
        }
        if (this.editInfo.entry_time) {
          this.editInfo.entry_time = this.$fnc.vuetime(
            this.editInfo.entry_time
          );
        }
      } else {
        this.editInfo = {
          piclink: "",
          wx_ewm: "",
          extract_title: "",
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
      params.extract_id = this.extract_id;
      this.$api.getStation.operate_staff_lists(params).then((res) => {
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