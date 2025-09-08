<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="receive_search" :searchData="userSearchData" :isHaveExport="false" @toAdd="add_data">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" stripe v-loading="loading" header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%" @selection-change="handleSelectionChange">
          <el-table-column label="发布人信息" min-width="120">
            <template slot-scope="scope">
              <div style="display: flex; flex-flow: column;justify-content: flex-start;align-items: flex-start;">
                <div class="tab_div">
                  <div class="img_bor_tx">
                    <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
                  </div>
                </div>
                <div class="tab_div">
                  <div>
                    <span>用户账号：</span>
                    <span>{{ scope.row.username }}</span>
                  </div>
                  <div>
                    <span>用户名：</span>
                    <span>{{ scope.row.nickname }}</span>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="信息详情" min-width="160">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>信息编号：</span>
                  <span>{{ scope.row.info_number || "---" }}</span>
                </div>
                <div>
                  <span>信息标题：</span>
                  <span>{{ scope.row.title || "---" }}</span>
                </div>
                <div>
                  <span>联系人：</span>
                  <span>{{ scope.row.contacts_name || "---" }}</span>
                </div>
                <div>
                  <span>联系电话：</span>
                  <span>{{ scope.row.contacts_phone || "---" }}</span>
                </div>
                <!-- <div>
                  <span>详情描述：</span>
                  <span>{{ scope.row.remark || "---" }}</span>
                </div> -->
              </div>
            </template>
          </el-table-column>
          <el-table-column label="信息详情" min-width="160">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>位置信息：</span>
                  <span>{{ scope.row.address || "---" }}</span>
                </div>
                <div>
                  <span>信息标签：</span>
                  <span>{{ scope.row.label || "---" }}</span>
                </div>
                <div>
                  <span>回复数量：</span>
                  <span>{{ scope.row.reply_number }}</span>
                </div>
                <div>
                  <span>浏览数量：</span>
                  <span>{{ scope.row.visit_number }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="自定义字段" min-width="320">
            <template slot-scope="scope">
              <div class="tab_div">
                <div v-for="(item, i) in scope.row.field" :key="i">
                  <span>{{ item.title }}：</span>
                  <span v-if="item.types == 5">{{ item.value |getTimeFormat }}</span>
                  <span v-else>{{ item.value || "---" }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="220">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button :loading="$store.state.isLoading" size="mini" @click="editbtn(scope.row)" type="primary">编辑</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="deletebtn(scope.row.id, scope.row.cid)">删除</el-button>
                <el-button :loading="$store.state.isLoading" type="primary" size="mini" @click="gotolink(scope.row, '1')">查看评论</el-button>
                <el-button :loading="$store.state.isLoading" type="primary" size="mini" @click="gotolink(scope.row, '2')">查看预约</el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" title="编辑" class="tl size_13" width="80%" :visible.sync="dialogFormVisible">
      <el-row>
        <el-form :model="edit_form" ref="form" label-width="120px">
          <el-col :span="12">
            <el-form-item label="选择用户：">
              <el-col :span="15">
                <el-input type="text" :rows="6" clearable placeholder="请输入" disabled v-model="edit_form.username" autocomplete="off"></el-input>
              </el-col>
              <el-col :span="4" :offset="1">
                <el-button :loading="$store.state.isLoading" type="primary" @click="openUsername">选择用户</el-button>
              </el-col>
            </el-form-item>
            <el-form-item label="信息标题：">
              <el-col :span="20">
                <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_form.title" autocomplete="off"></el-input>
              </el-col>
            </el-form-item>
            <el-form-item label="信息标签：">
              <el-col :span="20">
                <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_form.label" autocomplete="off">
                  <span slot="append">请使用@间隔</span>
                </el-input>
              </el-col>
            </el-form-item>
            <el-form-item label="联系人：">
              <el-col :span="20">
                <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_form.contacts_name" autocomplete="off"></el-input>
              </el-col>
            </el-form-item>
            <el-form-item label="联系电话：">
              <el-col :span="20">
                <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_form.contacts_phone" autocomplete="off"></el-input>
              </el-col>
            </el-form-item>

            <el-form-item label="经纬度：">
              <el-col :span="20">
                <el-input placeholder v-model="edit_form.jwd" clearable>
                  <template slot="append">
                    <a target="_blank" :href="'https://lbs.qq.com/tool/getpoint/index.html'">
                      <el-button :loading="$store.state.isLoading" size="mini">查看经纬度</el-button>
                    </a>
                  </template>
                </el-input>
              </el-col>
            </el-form-item>
            <el-form-item label="地址：">
              <el-col :span="20">
                <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_form.address" autocomplete="off"></el-input>
              </el-col>
            </el-form-item>
            <el-form-item label="详情描述：">
              <el-col :span="20">
                <el-input type="textarea" :rows="6" clearable placeholder="请输入" v-model="edit_form.remark" autocomplete="off"></el-input>
              </el-col>
            </el-form-item>
            <el-form-item label="详情描述：">
              <el-col :span="20">
                <uploadpic :file="edit_form.img_arr" :width="150" :height="150" :real_width="150" :real_height="150" :is_more="true" @send_pic="successPiclink" @del_pic="deletePiclink"></uploadpic>
              </el-col>
            </el-form-item>
            <el-form-item>
              <el-button :loading="$store.state.isLoading" type="primary" @click="editlive(edit_form)">编 辑</el-button>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="所属类别">
              <el-col :span="20">
                <el-cascader :options="$store.state.cityinfoCate" :disabled="is_edit " :props="optionProps" :show-all-levels="false" v-model="edit_form.cid_arr" change-on-select style="width:100%" placeholder="请选择栏目添加" @change="cateChange"></el-cascader>
              </el-col>
            </el-form-item>
            <!-- <span v-if="scope.row.types == 1">文本框</span>
                <span v-else-if="scope.row.types == 2">单选</span>
                <span v-else-if="scope.row.types == 3">多选</span>
                <span v-else-if="scope.row.types == 4">下拉</span>
                <span v-else-if="scope.row.types == 5">时间</span>
                <span v-else-if="scope.row.types == 6">图片</span>
                <span v-else-if="scope.row.types == 7">文本域</span>
                <span v-else-if="scope.row.types == 8">地址</span> -->
            <el-form-item :label="`${item.title}：`" v-for="(item,i) in fieldList" :key="i">
              <!-- {{item.value}} -->
              <!-- 1文本框  7文本域-->
              <el-col :span="20" v-if="item.types == '1' || item.types == '7'">
                <el-input v-model="item.value" :placeholder="item.defalut" rows="6" :type="item.types == 7 ? 'textarea' : 'text'"></el-input>
              </el-col>
              <!-- 2 单选 4 下拉 -->
              <el-col :span="20" v-else-if="item.types == '2' || item.types == '4' ">
                <el-radio-group v-model="item.value">
                  <el-radio v-for="(choose, c) in parseStr(item.parameter)" :key="c" :label="choose"></el-radio>
                </el-radio-group>
              </el-col>
              <!-- 3多选 -->
              <el-col :span="20" v-else-if="item.types == '3' ">
                <el-checkbox-group v-model="item.value">
                  <el-checkbox v-for="(choose, c) in parseStr(item.parameter)" :key="c" :label="choose">{{ choose }}</el-checkbox>
                </el-checkbox-group>
              </el-col>
              <!-- 5时间 -->
              <el-col :span="20" v-else-if="item.types == '5' ">
                <el-date-picker size="large" v-model="item.value" style="width:100%" type="datetime" placeholder="选择时间"></el-date-picker>
              </el-col>

              <!-- 6图片 -->
              <el-col :span="20" v-else-if="item.types == '6' ">
                <el-input v-model="item.value" autocomplete="off" class="mar_bottom_5"></el-input>
                <uploadpic :index="i" :piclink="item.value" :width="150" :height="150" :is_more="false" @send_pic="piclinkChange($event, item, i)"></uploadpic>
              </el-col>
              <!-- 地址 -->
              <el-col :span="20" v-else-if="item.types == '8' ">
                <city-cascader :level="item.parameter - 1" v-if="dialogFormVisible" :placeholder="item.value" :checkStrictly="true" @change="addressChange($event, item, i)" />
              </el-col>
            </el-form-item>
          </el-col>
        </el-form>

      </el-row>

    </el-dialog>
    <keep-alive>
      <component :is="'xzuser'" :show="showUser" :isAll="false" showType="list" @sendShop="getUsername" @isshow="showUser = $event"></component>
    </keep-alive>
  </div>
</template>
<script>
import xzuser from "@/components/currency/xz_user.vue";
import uploadpic from "@/components/page/pic/up_pic";
import cityCascader from "@/components/currency/cityCascader/cityCascader";
import { classifyinfoSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      showUser: false,
      optionProps: {
        value: "id",
        label: "title",
        children: "z",
      },
      fieldList: [],
      userSearchData: classifyinfoSearchData,
      is_edit: false,
      dialogFormVisible: false,
      edit_form: {
        piclink: "",
      },
      current: "",
      loading: false,
      list: [],
      allPage: 0,
      allNum: 0,
      pageSize: 10,
      currentPage: 1,
      searchAll: {},
      row: {},
      multipleSelection: [],
      showCity: true,
      showUser: false,
    };
  },
  components: {
    xzuser,
    uploadpic,
    cityCascader,
  },
  methods: {
    deletePiclink(index) {
      this.edit_form.img_arr.splice(index, 1);
    },
    successPiclink(value) {
      this.edit_form.img_arr = [...this.edit_form.img_arr, ...value];
    },
    openUsername() {
      console.log(111);
      this.showUser = true;
    },
    getUsername(info) {
      this.edit_form.username = info.username;
      this.edit_form.uid = info.id;
    },
    addressChange(val, item, index) {
      // 选择地址
      this.fieldList[index].value = val.join("");
    },
    piclinkChange(pic, item, index) {
      //上传图片
      this.fieldList[index].value = pic;
    },
    parseStr(str) {
      if (str) {
        return str.split("@");
      } else {
        return [];
      }
    },
    getFieldList(id, oldData) {
      this.$api.getClassify.fieldPublished({ id: id }).then((res) => {
        if (res.data.code == 200) {
          if (oldData && oldData.length > 0) {
            //存在旧数据 填充数据
           res.data.result.forEach((item, i) => {
              let findInfo = oldData.find((son, s) => {
                return son.iden == item.iden;
              });
              if (findInfo.types == 3) {
                item.value = findInfo.value.split("@") || [];
              } else if (findInfo.types == 5 && findInfo.value) {
                item.value = new Date(findInfo.value * 1000);
              } else {
                item.value = findInfo.value;
              }
            });
          } else {
            res.data.result.forEach((item, i) => {
              if (item.types == 3) {
                item.value = [];
              } else {
                item.value = "";
              }
            });
          }

          this.fieldList = res.data.result;
        }
      });
    },
    cateChange(val) {
      this.edit_form.cid = val[val.length - 1];
      this.getFieldList(this.edit_form.cid);
    },
    findNodePathById(id, treeArray) {
      let path = [];
      function findNodeRecursive(node, id, currentPath) {
        if (node.id === id) {
          currentPath.push(node.id);
          path = currentPath;
          return;
        }
        if (node.z && node.z.length > 0) {
          currentPath.push(node.id);
          for (const child of node.z) {
            findNodeRecursive(child, id, [...currentPath]);
          }
        }
      }
      for (const node of treeArray) {
        findNodeRecursive(node, id, []);
      }

      return path;
    },
    gotolink(item, type) {
      var url =
        type == 1 ? "/index/classify/comments" : "/index/classify/reserve";
      var obj = {};
      obj.info_number = item.info_number;
      // if (type == 1) {
      //   obj.info_number = item.info_number;
      // } else {
      //   obj.bid = item.bid;
      //   obj.cid = item.cid;
      // }

      let routeData = this.$router.resolve({
        path: url,
        query: obj,
      });
      window.open(routeData.href, "_blank");
    },
    sorta(a, b) {
      return b - a;
    },
    sortNew(index, row) {
      var params = {};
      params = row;
      params.id = row.id;
      params.sort = row.sort;
      this.$api.getPage.edit_livepresent(params).then((res) => {
        if (res.data.code == 200 && res.data.result) {
          return;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result); //失败弹出框
        }
      });
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },

    deletebtn(id, bid) {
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
          this.$api.getClassify
            .delPublished({ id: id, bid: this.$route.query.id })
            .then((res) => {
              if (res.data.code == 200) {
                this.$swal("删除成功！", "您已经删除了这条信息。", "success");
                this.getNewsAll(this.searchAll);
              } else {
                this.$swal("删除失败！", res.data.result, "error");
                this.getNewsAll(this.searchAll);
              }
            });
        }
      });
    },

    onSuccess(pic) {
      console.log(pic);
      this.edit_form.piclink = pic;
    },
    getIs(val, row) {
      this.is_edit = true;
      var params = {};
      params = row;
      params.id = row.id;
      params.show = val;

      this.editlive(params);
    },

    editlive(item) {
      var params = JSON.parse(JSON.stringify(item));

      if (params.field) {
        delete params.field;
      }
      if (params.jwd) {
        var jwd_ar = params.jwd.split(",");
        params.longitude = jwd_ar[1]; //经度
        params.latitude = jwd_ar[0]; //纬度
      }
      let field = {};
      this.fieldList.forEach((item, i) => {
        if (item.types == 3 && item.value) {
          field[item.iden] = item.value.join("@");
        } else if (item.types == 5 && item.value) {
          field[item.iden] = parseInt(new Date(item.value).getTime() / 1000);
        } else {
          field[item.iden] = item.value || "";
        }
      });
      params.field = JSON.stringify(field);
      delete params.cid_arr;
      if (this.is_edit === false) {
        params.id = params.cid;
      }

      let img_arr = params.img_arr.map((item, i) => {
        return item.piclink;
      });
      params.img = JSON.stringify(img_arr || []);
      delete params.img_arr;

      if (this.is_edit == false) {
        this.$api.getClassify.addPublished(params).then((res) => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.$fnc.alertSuccess(res.data.result);
            this.getNewsAll(this.searchAll);
          } else {
            this.$fnc.alertError(res.data.result);
          }
        });
      } else {
        this.$api.getClassify.editPublished(params).then((res) => {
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
    add_data() {
      this.edit_form = {
        title: "",
        piclink: "",
        price: "0",
        cid: "",
        img_arr: [],
      };
      this.fieldList = [];
      this.is_edit = false;
      this.dialogFormVisible = true;
    },
    editbtn(item) {
      this.is_edit = true;
      let info = JSON.parse(JSON.stringify(item));
      if (info.latitude && info.longitude) {
        info.jwd = `${info.latitude},${info.longitude}`;
      }

      info.cid_arr = this.findNodePathById(
        info.cid,
        this.$store.state.cityinfoCate
      );

      let imgList = [];
      info.img_arr = [];
      if (info.img) {
        imgList = JSON.parse(info.img);
      }
      imgList.forEach((piclink, p) => {
        info.img_arr.push({ piclink: piclink });
      });
      this.getFieldList(info.cid, item.field);

      this.edit_form = info;
      this.dialogFormVisible = true;
    },

    receive_search(obj) {
      console.log(obj);
      this.searchAll = obj;
      this.getNewsAll(obj);
    },
    getNewsAll(data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;
      this.$api.getClassify.getPublished(params).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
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

    reload() {
      this.getNewsAll(this.searchAll);
    },
  },
  beforeCreate() {},
  created() {
    this.$store.dispatch("getcityinfoCate");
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
