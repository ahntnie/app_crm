<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange"
        @handleSizeChange="handleSizeChange" :isHaveExport="false" @toAdd="add_data" :searchData="userSearchData" @sendUserSearch="receive_search">
      <template v-slot:searchBottom>
        <el-form class="search_prod search_prod1" label-width="94px">
          <el-form-item label="类型">
            <el-row class="tl mar_bottom_15">
              <el-radio-group v-model="is_check" size="small" class="tl money-group">
                <el-radio-button v-for="(item, i) in typeOption" :label="item.iden" :key="i">{{ item.title }}</el-radio-button>
              </el-radio-group>
            </el-row>
          </el-form-item>
        </el-form>
      </template>
      <template v-slot:headRight>
        <div>
          <div class="fx head-right-icon" @click="toControl()">
            <p><i class="el-icon-s-help"></i>&nbsp;&nbsp;自营调度中心</p>
          </div>
        </div>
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
          <el-table-column label="用户信息" min-width="150">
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
                <div>
                  <span>身份证：</span>
                  <span>{{ scope.row.card || "----" }}</span>
                </div>
                <!-- <div>
                  <span>所在省市：</span>
                  <span>{{ scope.row.province }}{{ scope.row.city }}
                    {{ scope.row.area }}</span>
                </div> -->
                <div>
                  <span>地址：</span>
                  <span>{{ scope.row.address || "----" }}</span>
                </div>
                <!-- <div>
                  <span>经纬度：</span>
                  <span>{{ scope.row.latitude + scope.row.longitude }}</span>
                </div> -->
                <div>
                  <span>备注：</span>
                  <span>{{ scope.row.remark || "----" }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="代理区域" min-width="150">
            <template slot-scope="scope">
              <div style="display: flex; flex-flow: column;justify-content: flex-start;align-items: flex-start;">
                <el-tag v-for="(item, i) in scope.row.region" :key="i" effect="dark" style="margin-bottom:10px">
                  {{ item.province }} - {{ item.city }} - {{ item.area }}
                </el-tag>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="身份证正面" min-width="100" v-if="is_check == 0 || is_check == 2">
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover">
                <img :src="scope.row.card_face" style="width:500px;" />
                <img slot="reference" :src="scope.row.card_face" :alt="scope.row.card_face" style="width:120px" />
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column label="身份证反面" min-width="100" v-if="is_check == 0 || is_check == 2">
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover">
                <img :src="scope.row.card_bg" style="width:500px;" />
                <img slot="reference" :src="scope.row.card_bg" :alt="scope.row.card_bg" style="width:120px" />
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column label="营业执照" min-width="100" v-if="is_check == 0 || is_check == 2">
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover">
                <img :src="scope.row.license" style="width:500px;" />
                <img slot="reference" :src="scope.row.license" :alt="scope.row.license" style="width:120px" />
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column label="时间信息" min-width="150">
            <template slot-scope="scope">
              <div class="tab_div">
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
                <el-button :loading="$store.state.isLoading" size="mini" @click="checkbtn(scope.row)" type="primary"
                    v-if="is_check == 0 || is_check == 2">审核
                </el-button>
                <el-button :loading="$store.state.isLoading" size="mini" @click="toDetail(scope.row.id)" type="primary">详情
                </el-button>
                <el-button :loading="$store.state.isLoading" size="mini " @click="toControl(scope.row.uid)" type="danger" v-if="is_check == 1">调度中心
                </el-button>
                <el-button :loading="$store.state.isLoading" size="mini " @click="rolebtn(scope.row)" type="danger" v-if="is_check == 1">权限设置
                </el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="deletebtn(scope.row.id)">删除</el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog title="权限设置" :modal-append-to-body="false" :close-on-click-modal="false" :visible.sync="dialogRoleVisible" class="tl size_13"
        width="800px">
      <el-form :model="edit_form" ref="data" class="mar_top" label-width="120px">
        <el-form-item label="用户权限管理：" prop="role_id">
          <el-checkbox :indeterminate="isIndeterminate" v-model="checkAll" @change="handleCheckAllChange">全选</el-checkbox>
          <el-checkbox-group v-model="checkList">
            <el-checkbox :label="item" v-for="(item, k) in options" :key="k"></el-checkbox>
          </el-checkbox-group>
        </el-form-item>

        <div class="mar_bottom_15">
          <span class="sizeColor size_13 sp_style"></span>
          <el-button :loading="$store.state.isLoading" size="medium" type="primary" @click.prevent="rolelive(edit_form)">确定</el-button>
        </div>
      </el-form>
    </el-dialog>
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

        <el-form-item label="用户：" prop="uid" v-if="is_edit == false">
          <el-col :span="12">
            <el-input placeholder="请选择用户" v-model="edit_form.username" :disabled="true" clearable></el-input>
          </el-col>
          <el-col :span="5" :offset="1">
            <el-button :loading="$store.state.isLoading" size="medium" type="primary" @click="xzshop('xzuser')">选择用户</el-button>
          </el-col>
        </el-form-item>
        <!-- <el-form-item label="所在省市：" prop="province">
          <el-col :span="12">
            <city-cascader size="large" :placeholder="plad" :level="1" @change="handleChange" />
          </el-col>
        </el-form-item> -->

        <el-form-item label="地址：" prop="address">
          <el-col :span="12">
            <el-input placeholder v-model="edit_form.address" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="代理区域：" prop="address">
          <el-col :span="24" v-for="(item,i) in regionOption" :key="i" style="margin-bottom:15px">
            <el-col :span="12">
              <el-input placeholder disabled :value="`${item.province || ''}${item.city || ''}${item.area || ''}`" clearable></el-input>
            </el-col>
            <el-col :span="8">
              <el-button type="danger" icon="el-icon-delete" @click="delregion(item,i)"></el-button>
            </el-col>
          </el-col>
          <el-col :span="24">
            <el-col :span="12">
              <city-cascader size="large" :placeholder="plad" :level="2" @change="handleChange" />
            </el-col>
            <el-col :span="8">
              <el-button type="primary" icon="el-icon-folder-add" @click="addregion"></el-button>
            </el-col>
          </el-col>

        </el-form-item>

        <!-- <el-form-item label="经纬度">
          <el-col :span="12">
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
          <el-col :span="12">
            <el-input placeholder v-model="edit_form.remark" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item>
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
          <el-col :span="12">
            <el-input placeholder v-model="edit_form.remark" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="checklive(edit_form)">编 辑</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <keep-alive>
      <component :is="current" :show="shows" :isAll="false" showType="list" @sendShop="getSend" @isshow="getShow"></component>
    </keep-alive>
  </div>
</template>
<script>
import { driverAgentSearchData } from "../../assets/js/searchData/searchData"; //引入搜索的数据
import xzuser from "@/components/currency/xz_user.vue";
import cityCascader from "@/components/currency/cityCascader/cityCascader";
export default {
  name: "driver_agent",
  data () {
    return {
      regionOption: [],
      checkAll: false,
      checkList: [],
      options: [
        "代理商信息",
        "资金流水",
        "司机管理",
        "乘客管理",
        "代驾订单",
        "调度中心",
        "短信报警",
        "订单模式",
        "计费模式管理",
        "包时计费模式管理",
        "发票管理",
        // "发票设置",
        "代驾接单奖励",
        "团队长申请",
        "红包列表",
        "红包发放"
      ],
      isIndeterminate: true,
      dialogRoleVisible: false,
      dialogcheckVisible: false,
      JWD: "",
      plad: "",
      is_check: 1,
      typeOption: [
        { iden: 1, title: "代理商管理" },
        { iden: 0, title: "未审核" },
        { iden: 2, title: "审核不通过" }
      ],
      userSearchData: driverAgentSearchData,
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
    cityCascader
  },

  methods: {
    addregion (val) {
      console.log(this.edit_form);
      var flag = false;
      this.regionOption.forEach((item, i) => {
        if (item.province == this.edit_form.province && item.city == this.edit_form.city && item.area == this.edit_form.area) {
          flag = true;
        }
      })
      if (flag) {
        this.$fnc.alertError('该地区已存在')
      } else {
        let obj = {};
        obj.province = this.edit_form.province;
        obj.city = this.edit_form.city;
        obj.area = this.edit_form.area;
        this.regionOption.push(obj);
        this.$fnc.alertSuccess('添加成功');
      }

    },
    delregion (item, i) {
      this.regionOption.splice(i, 1)
    },
    rolelive (val) {
      let str = "";
      if (this.checkList != undefined && this.checkList.length > 0) {
        this.checkList.forEach(item => {
          str = str + item + "@";
        });
      }
      var params = {};
      params.id = val.id;
      params.role = str;
      this.$api.getDriver.save_driving_agent(params).then(res => {
        if (res.data.code == 200 && res.data.result != null) {
          this.$fnc.alertSuccess({
            text: "修改成功"
          }); //成功弹出框
          this.edit_form = {};
          this.dialogRoleVisible = false;
          this.getNewsAll();
        } else {
          this.$fnc.alertError(res.data.result); //失败弹出框
        }
      });
    },
    rolebtn (info) {
      this.edit_form.id = info.id;
      this.checkList = info.role.split("@");
      this.checkList = this.checkList.filter(item => {
        return item;
      });
      this.dialogRoleVisible = true;
    },
    handleCheckAllChange (val) {
      this.checkList = val ? this.options : [];
      this.isIndeterminate = false;
    },
    toControl (id) {
      var url = "";
      if (id) {
        url = "/index/driver/driver_control?id=" + id;
      } else {
        url = "/index/driver/driver_control";
      }
      this.$store.commit("addbreadcrumbs", {
        title: "调度中心",
        url: url
      });
      this.$router.push(url);
    },
    toDetail (id) {
      this.$store.commit("addbreadcrumbs", {
        title: "代理商详情",
        url: "/index/driver/driver_agent_detail?id=" + id
      });
      this.$router.push("/index/driver/driver_agent_detail?id=" + id);
    },

    checklive (item) {
      // var params = this.edit_form;
      // params.region = JSON.stringify(params.region);
      var params = {
        id: this.edit_form.id,
        is_check: this.edit_form.is_check,
      }
      this.$api.getDriver.check_driving_agent(params).then(res => {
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
            this.$api.getDriver.del_countlist({ id: str }).then(res => {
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
          this.$api.getDriver.del_driving_agent({ id: id }).then(res => {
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

    editlive (item) {
      var params = {};
      var JWD = this.JWD;
      var jwd_ar = JWD.split(",");
      this.edit_form.longitude = jwd_ar[1]; //经度
      this.edit_form.latitude = jwd_ar[0]; //纬度
      params = item;
      params.fftime = item.fftime / 1000;
      var region_str = [];
      this.regionOption.forEach((son, i) => {
        region_str.push({
          province: son.province,
          city: son.city,
          area: son.area,
        })
      })
      params.region = JSON.stringify(region_str);
      if (this.is_edit == false) {
        this.$api.getDriver.add_driving_agent(params).then(res => {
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
        this.$api.getDriver.save_driving_agent(params).then(res => {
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
      this.dialogFormVisible = true;
      this.regionOption = item.region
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
      params.is_check = this.is_check;
      this.$api.getDriver.get_driving_agent(params).then(res => {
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
