<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange"
        @handleSizeChange="handleSizeChange" :isHaveExport="false" @toAdd="add_data" :searchData="userSearchData" @sendUserSearch="receive_search">
      <template v-slot:searchBottom>
        <el-form class="search_prod search_prod1" label-width="94px">
          <el-form-item label="司机管理">
            <el-row class="tl mar_bottom_15">
              <el-radio-group v-model="is_check" size="small" class="tl money-group">
                <el-radio-button v-for="(item, i) in typeOption" :label="item.iden" :key="i">{{ item.title }}</el-radio-button>
              </el-radio-group>
            </el-row>
          </el-form-item>
        </el-form>
      </template>
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" stripe v-loading="loading" header-row-class-name="head_color" tooltip-effect="dark"
            style="width: 99.8%" @selection-change="handleSelectionChange">
          <el-table-column type="selection" class="tc" width="35"></el-table-column>

          <el-table-column label="头像" min-width="50">
            <template slot-scope="scope">
              <div class="img_bor_tx">
                <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
              </div>
            </template>
          </el-table-column>
          <el-table-column label="用户信息" min-width="180">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>用户昵称：</span>
                  <span>{{ scope.row.nickname || "----" }}</span>
                </div>
                <div>
                  <span>用户名：</span>
                  <span>{{ scope.row.username || "----" }}</span>
                </div>
                <div>
                  <span>姓名：</span>
                  <span>{{ scope.row.name || "----" }}</span>
                </div>
                <div>
                  <span>电话：</span>
                  <span>{{ scope.row.tel || "----" }}</span>
                </div>
                <div v-if="scope.row.sid == 0">
                  <span>所属代理商：</span>
                  <span>自营</span>
                </div>
                <div v-if="scope.row.sid != 0">
                  <span>所属代理商昵称：</span>
                  <span>{{ scope.row.s_nickname || "----" }}</span>
                </div>
                <div v-if="scope.row.sid != 0">
                  <span>所属代理商用户名：</span>
                  <span>{{ scope.row.s_username || "----" }}</span>
                </div>
                <div>
                  <span>紧急联系人：</span>
                  <span>{{ scope.row.contact || "----" }}</span>
                </div>
                <div>
                  <span>身份证：</span>
                  <span>{{ scope.row.card || "----" }}</span>
                </div>
                <div>
                  <span>所在省市区：</span>
                  <span>{{
                    `${scope.row.province || ""}${scope.row.city || ""}${scope
                      .row.area || ""}` || "----"
                  }}</span>
                </div>
                <div>
                  <span>地址：</span>
                  <span>{{ scope.row.address || "----" }}</span>
                </div>
                <div>
                  <span>经纬度：</span>
                  <span>{{ scope.row.latitude + scope.row.longitude }}</span>
                </div>

                <div>
                  <span>是否团队长：</span>
                  <span>{{ scope.row.is_captain == 0 ? "否" : "是" }}</span>
                </div>
                <div>
                  <span>团队长到期时间：</span>
                  <span>{{ scope.row.captain_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>团队长昵称：</span>
                  <span>{{ scope.row.c_nickname }}</span>
                </div>
                <div>
                  <span>团队长用户名：</span>
                  <span>{{ scope.row.c_username }}</span>
                </div>
                <div>
                  <span>备注：</span>
                  <span>{{ scope.row.remark || "----" }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="身份证正面" min-width="130" v-if="is_check != 1">
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover">
                <img :src="scope.row.card_face" style="width:500px;" />
                <img slot="reference" :src="scope.row.card_face" :alt="scope.row.card_face" style="width:100px" />
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column label="身份证反面" min-width="130" v-if="is_check != 1">
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover">
                <img :src="scope.row.card_bg" style="width:500px;" />
                <img slot="reference" :src="scope.row.card_bg" :alt="scope.row.card_bg" style="width:100px" />
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column label="驾照正面" min-width="130" v-if="is_check != 1">
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover">
                <img :src="scope.row.license_face" style="width:500px;" />
                <img slot="reference" :src="scope.row.license_face" :alt="scope.row.license_face" style="width:100px" />
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column label="驾照背面" min-width="130" v-if="is_check != 1">
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover">
                <img :src="scope.row.license_bg" style="width:500px;" />
                <img slot="reference" :src="scope.row.license_bg" :alt="scope.row.license_bg" style="width:100px" />
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column label="时间信息" min-width="150">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>封号时间：</span>
                  <span>{{ scope.row.seal_return | getTimeFormat }}</span>
                </div>
                <div>
                  <span>申请时间：</span>
                  <span>{{ scope.row.created_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>修改时间：</span>
                  <span>{{ scope.row.update_time | getTimeFormat }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" min-width="150">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button :loading="$store.state.isLoading" size="mini" @click="editbtn(scope.row)" type="primary" v-if="is_check == 1">编辑
                </el-button>
                <el-button :loading="$store.state.isLoading" size="mini" @click="editcaptain(scope.row)" type="primary" v-if="is_check == 1">升级团队长
                </el-button>
                <el-button :loading="$store.state.isLoading" size="mini" @click="editcaptain2(scope.row)" type="primary" v-if="is_check == 1">设置团队长
                </el-button>
                <el-button :loading="$store.state.isLoading" size="mini" @click="checkbtn(scope.row)" type="primary"
                    v-if="is_check == 0 || is_check == 2">审核
                </el-button>
                <el-button :loading="$store.state.isLoading" size="mini" @click="toDetail(scope.row.id)" type="primary">详情
                </el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="deletebtn(scope.row.id)">删除</el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" title="编辑" class="tl size_13" width="800px" :visible.sync="dialogFormVisible">
      <el-form :model="edit_form" ref="form" label-width="120px">
        <el-form-item label="姓名：" v-if="is_edit == false">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入姓名" v-model="edit_form.name" autocomplete="off">
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="身份证：" v-if="is_edit == false">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入身份证" v-model="edit_form.card" autocomplete="off">
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="电话：" v-if="is_edit == false">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入电话" v-model="edit_form.tel" autocomplete="off">
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="驾龄：" v-if="is_edit == false">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入驾龄" v-model="edit_form.experience" autocomplete="off">
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="订单范围：" v-if="is_edit == false">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入订单范围" v-model="edit_form.distance" autocomplete="off">
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="用户：" prop="uid" v-if="is_edit == false">
          <el-col :span="9">
            <el-input placeholder="请选择用户" v-model="edit_form.username" style="width:220px" :disabled="true" clearable></el-input>
          </el-col>
          <el-button :loading="$store.state.isLoading" size="medium" type="primary" @click="xzshop('xzuser')">选择用户</el-button>
        </el-form-item>
        <el-form-item label="图片地址" prop="photo">
          <el-col :span="12" class="tl">
            <el-input v-model="edit_form.photo" autocomplete="off" clearable class="mar_bottom_5"></el-input>
            <uploadpic :piclink="edit_form.photo" :width="150" :height="150" :real_width="150" :real_height="150" :is_more="false"
                @send_pic="onSuccess">
            </uploadpic>
          </el-col>
        </el-form-item>
        <el-form-item label="所在省市：" prop="province">
          <el-col :span="16">
            <city-cascader size="large" :placeholder="plad" :level="2" @change="handleChange" />
          </el-col>
        </el-form-item>

        <el-form-item label="地址：" prop="address">
          <el-col :span="16">
            <el-input placeholder v-model="edit_form.address" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="封号时间：" prop="seal_return_cn" v-if="is_edit == true">
          <el-date-picker v-model="edit_form.seal_return_cn" type="datetime" value-format="timestamp" placeholder="选择封号时间"></el-date-picker>
        </el-form-item>
        <!-- <el-form-item label="经纬度">
          <el-col :span="16">
            <el-input placeholder v-model="JWD" clearable>
              <template slot="append">
                <a target="_blank" :href="'https://lbs.qq.com/tool/getpoint/index.html'">
                  <el-button :loading="$store.state.isLoading" size="mini">查看经纬度</el-button>
                </a>
              </template>
            </el-input>
          </el-col>
        </el-form-item> -->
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
            <el-radio-group v-model="edit_form.is_check">
              <el-radio label="0">未审核</el-radio>
              <el-radio label="1">已审核</el-radio>
              <el-radio label="2">驳回</el-radio>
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
    <el-dialog :close-on-click-modal="false" title="升级团队长" class="tl size_13" width="800px" :visible.sync="dialogcaptainVisible">
      <el-form :model="edit_form" ref="form" label-width="120px">
        <el-form-item label="审核：">
          <el-col :span="14">
            <el-radio-group v-model="edit_form.is_captain">
              <el-radio label="0">否</el-radio>
              <el-radio label="1">是</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>
        <el-form-item label="到期时间" prop="rating" v-if="edit_form.is_captain == 1">
          <el-date-picker v-model="edit_form.captain_time_cn" type="datetime" value-format="timestamp" placeholder="选择到期时间"></el-date-picker>
        </el-form-item>
        <el-form-item class="tc">
          <el-button :loading="$store.state.isLoading" type="primary" @click="savecaptain(edit_form)">编 辑</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <el-dialog :close-on-click-modal="false" title="设置团队长" class="tl size_13" width="800px" :visible.sync="dialogcaptainVisible2">
      <el-form :model="edit_form" ref="form" label-width="120px">
        <el-form-item label="用户：" prop="uid" v-if="is_check == 1">
          <el-col :span="9">
            <el-input placeholder="请选择用户" v-model="edit_form.c_username" style="width:220px" :disabled="true" clearable></el-input>
          </el-col>
          <el-button :loading="$store.state.isLoading" size="medium" type="primary" @click="xzshop('xzcaptainy')">选择用户</el-button>
        </el-form-item>
        <el-form-item class="tc">
          <el-button :loading="$store.state.isLoading" type="primary" @click="savecaptain2(edit_form)">编 辑</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <keep-alive>
      <component :is="current" :show="shows" :isAll="false" showType="list" @sendShop="getSend" @isshow="getShow"></component>
    </keep-alive>
  </div>
</template>
<script>
import { driverEmployeeSearchData } from "../../assets/js/searchData/searchData"; //引入搜索的数据
import xzuser from "@/components/currency/xz_user.vue";
import xzcaptainy from "@/components/currency/xz_captainy.vue";
import cityCascader from "@/components/currency/cityCascader/cityCascader";
import uploadpic from "@/components/page/pic/up_pic";
export default {
  name: "driver_agent",
  data () {
    return {
      dialogcaptainVisible2: false,
      dialogcaptainVisible: false,
      dialogcheckVisible: false,
      JWD: "",
      plad: "",
      is_check: 1,
      typeOption: [
        { iden: 1, title: "司机管理" },
        { iden: 0, title: "未审核" },
        { iden: 2, title: "审核不通过" }
      ],
      userSearchData: driverEmployeeSearchData,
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
  components: {
    xzuser,
    cityCascader,
    xzcaptainy,
    uploadpic
  },

  methods: {
    editcaptain2 (item) {
      this.edit_form.id = item.id;
      this.edit_form.c_username = item.c_username;
      this.edit_form.cid = item.cid;
      this.dialogcaptainVisible2 = true;
    },
    savecaptain2 () {
      var params = {};
      params.id = this.edit_form.id;
      params.cid = this.edit_form.cid;
      this.$api.getDriver.save_driving_captain2(params).then(res => {
        if (res.data.code == 200) {
          this.dialogcaptainVisible2 = false;
          this.$fnc.alertSuccess(res.data.result);
          this.getNewsAll(this.searchAll);
        } else {
          this.$fnc.alertError(res.data.result);
        }
      });
    },
    savecaptain () {
      var params = {};
      params.id = this.edit_form.id;
      params.is_captain = this.edit_form.is_captain;
      params.captain_time = this.edit_form.captain_time_cn / 1000;
      this.$api.getDriver.save_driving_captain(params).then(res => {
        if (res.data.code == 200) {
          this.dialogcaptainVisible = false;
          this.$fnc.alertSuccess(res.data.result);
          this.getNewsAll(this.searchAll);
        } else {
          this.$fnc.alertError(res.data.result);
        }
      });
    },
    editcaptain (item) {
      this.edit_form = JSON.parse(JSON.stringify(item));
      this.$set(
        this.edit_form,
        "captain_time_cn",
        new Date(Number(item.captain_time) * 1000)
      );
      this.dialogcaptainVisible = true;
    },
    toDetail (id) {
      this.$store.commit("addbreadcrumbs", {
        title: "司机详情",
        url: "/index/driver/driver_employee_detail?id=" + id
      });
      this.$router.push("/index/driver/driver_employee_detail?id=" + id);
    },

    checklive (item) {
      var params = this.edit_form;
      this.$api.getDriver.check_driving_employee(params).then(res => {
        if (res.data.code == 200) {
          this.dialogcheckVisible = false;
          this.$fnc.alertSuccess(res.data.result);
          this.getNewsAll(this.searchAll);
        } else {
          this.$fnc.alertError(res.data.result);
        }
      });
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
      console.log(row);
      if (this.current == "xzcaptainy") {
        this.edit_form.c_username = row.username;
        this.edit_form.cid = row.uid;
      } else {
        this.edit_form.username = row.c_username;
        this.edit_form.uid = row.id;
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
            this.$api.getDriver.del_driving_employee({ id: str }).then(res => {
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
          this.$api.getDriver.del_driving_employee({ id: id }).then(res => {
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
      this.edit_form.photo = pic;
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
      var JWD = this.JWD;
      var jwd_ar = JWD.split(",");
      this.edit_form.longitude = jwd_ar[1]; //经度
      this.edit_form.latitude = jwd_ar[0]; //纬度
      params = item;
      params.fftime = item.fftime / 1000;
      if (item.seal_return_cn != 0) {
        params.seal_return = item.seal_return_cn / 1000;
      }

      if (this.is_edit == false) {
        this.$api.getDriver.add_driving_employee(params).then(res => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.dialogcheckVisible = false;
            this.$fnc.alertSuccess(res.data.result);
            this.getNewsAll(this.searchAll);
          } else {
            this.$fnc.alertError(res.data.result);
          }
        });
      } else {
        params.id = item.id;
        this.$api.getDriver.save_driving_employee(params).then(res => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.dialogcheckVisible = false;
            this.$fnc.alertSuccess(res.data.result);
            this.getNewsAll(this.searchAll);
          } else {
            this.$fnc.alertError(res.data.result);
          }
        });
      }
    },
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

      if (this.edit_form.seal_return == 0) {
        this.$set(this.edit_form, "seal_return", "");
        this.$set(this.edit_form, "seal_return_cn", "");
      } else {
        this.$set(
          this.edit_form,
          "seal_return_cn",
          this.edit_form.seal_return * 1000
        );
      }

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
      params.is_check = this.is_check;
      // var query=this.$route.query||{}
      // var obj=Object.assign(query,params)
      this.$api.getDriver.get_driving_employee(params).then(res => {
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
    is_check (val) {
      this.getNewsAll(this.searchAll);
    }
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
