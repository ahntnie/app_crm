<template>
  <div>
    <tableComponents v-if="searchDataInfo" :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="receive_search" :searchData="searchDataInfo" :isHaveExport="false" @toAdd="openAdd">
      <!-- <template v-slot:searchBottom>
        <el-form class="search_prod search_prod1" label-width="94px">
          <el-form-item label="类型">
            <el-row class="tl mar_bottom_15">
              <el-radio-group v-model="isCheck" size="small" class="tl money-group" @change="checkChange">
                <el-radio-button v-for="(item, i) in checkOption" :label="item.iden" :key="i">{{ item.title }}</el-radio-button>
              </el-radio-group>
            </el-row>
          </el-form-item>
        </el-form>
      </template> -->
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" stripe v-loading="tableLoading" header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%" @selection-change="handleSelectionChange">

          <el-table-column type="selection" class="tc" width="35"></el-table-column>
          <el-table-column label="用户信息" min-width="80">
            <template slot-scope="scope">
              <el-tag v-if="scope.row.types == 0">话题动态</el-tag>
              <el-tag type="warning" v-else-if="scope.row.types == 1">圈子动态</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="用户信息" min-width="140">
            <template slot-scope="scope">
              <div style="display:flex;justify-content: flex-start;align-items: center;">
                <div class="img_bor_tx" style="margin-right:10px">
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
          <el-table-column label="动态信息" min-width="120">
            <template slot-scope="scope">
              <div class="tab_div">
                <div v-if="scope.row.types == 0">
                  <span>类别：</span>
                  <span>{{scope.row.cid_cn}}</span>
                </div>
                <div>
                  <span>分数：</span>
                  <span>{{Number(scope.row.fraction)}}</span>
                </div>
                <div>
                  <span>浏览量：</span>
                  <span>{{scope.row.view}}</span>
                </div>
                <div>
                  <span>分享数：</span>
                  <span>{{scope.row.share}}</span>
                </div>
                <div>
                  <span>评论数：</span>
                  <span>{{scope.row.comment}}</span>
                </div>
                <div>
                  <span>是否上热搜：</span>
                  <span>{{scope.row.is_hot == 1 ?  '是':'否'}}</span>
                </div>
                <div v-if="scope.row.hot_time > 0">
                  <span>热搜时间：</span>
                  <span>{{scope.row.hot_time  | getTimeFormat  }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="动态信息" min-width="180">
            <template slot-scope="scope">
              <div class="tab_div" v-if="scope.row.types == 0">
                <div v-if="scope.row.title">
                  <span>标题：</span>
                  <span>{{ scope.row.title }}</span>
                </div>
                <div v-if="scope.row.content">
                  <span>内容：</span>
                  <span>{{ scope.row.content }}</span>
                </div>
                <div v-if="`${scope.row.province || '' }${scope.row.city || '' }${scope.row.area || '' }${scope.row.town || '' }${scope.row.add || '' }`">
                  <span>位置：</span>
                  <span>{{ `${scope.row.province || '' }${scope.row.city || '' }${scope.row.area || '' }${scope.row.town || '' }${scope.row.add || '' }`}}</span>
                </div>
                <div>
                  <span>发布时间：</span>
                  <span>{{ scope.row.created_time | getTimeFormat }}</span>
                </div>
              </div>
              <div class="tab_div" v-else-if="scope.row.types == 1">
                <div>
                  <span>内容：</span>
                  <span>{{ scope.row.content }}</span>
                </div>
                <div>
                  <span>位置：</span>
                  <span>{{ `${scope.row.province || '' }${scope.row.city || '' }${scope.row.area || '' }${scope.row.town || '' }${scope.row.add || '' }`}}</span>
                </div>
                <div>
                  <span>发布时间：</span>
                  <span>{{ scope.row.created_time | getTimeFormat }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="picture" min-width="220" label="图片">
            <template slot-scope="scope">
              <div v-if="toArr(scope.row.piclink).length > 0">
                <el-image v-for="(piclink,p) in toArr(scope.row.piclink)" :key="p" style="width: 60px; height: 60px;margin-right:10px" fit="cover" :src="piclink" :preview-src-list=" toArr(scope.row.piclink)">
                </el-image>
              </div>
            </template>
          </el-table-column>
          <!-- <el-table-column label="激活" min-width="65">
            <template slot-scope="scope">
              <el-switch class="zdySwith" :width="82" v-model="scope.row.show" active-color="#1aad19" inactive-color="#ffffff" active-text="on" inactive-text="off" active-value="1" @change="handleSwitch($event, scope.row)" inactive-value="0"></el-switch>
            </template>
          </el-table-column> -->

          <el-table-column label="操作" min-width="180">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button :loading="$store.state.isLoading" size="mini" @click="openEdit(scope.row)" type="primary">编辑</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" @click="showCommentList(scope.row.comment_ar)" type="primary">查看评论</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="openDelete(scope.row.id)">删除</el-button>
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
        <el-form-item label="选择用户：">
          <el-col :span="16">
            <el-input type="text" :rows="6" clearable placeholder="请输入" disabled v-model="edit_data.username" autocomplete="off"></el-input>
          </el-col>
          <el-col :span="4" :offset="1">
            <el-button :loading="$store.state.isLoading" size="medium" type="primary" @click="xzshop('xzuser')">选择用户</el-button>
          </el-col>
        </el-form-item>
        <el-form-item label="类别：" prop="cid ">
          <el-col :span="20">
            <el-select v-model="edit_data.cid" placeholder="请选择" style="width: 100%">
              <el-option v-for="item in trendsCateList" :key="item.id" :label="item.title" :value="item.id"></el-option>
            </el-select>
          </el-col>
        </el-form-item>
        <el-form-item label="动态内容：">
          <el-col :span="20">
            <el-input type="textarea" :rows="6" clearable placeholder="请输入" v-model="edit_data.content" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="动态图片" prop="piclink">
          <el-col :span="24">
            <uploadpic :file="fileList" :width="150" :height="150" :real_width="150" :real_height="150" :is_more="true" @send_pic="onSuccessFileList" @del_pic="delFileList"></uploadpic>
          </el-col>
        </el-form-item>
        <el-form-item label="所在省市区：" prop="province">
          <el-col :span="20">
            <city-cascader size="large" :placeholder="`${edit_data.province || ''}${edit_data.city || ''}${edit_data.area || ''}${edit_data.town || ''}`" :level="1" @change="handleChange" />
          </el-col>
        </el-form-item>

        <el-form-item label="是否上热搜：">
          <el-col :span="20">
            <el-radio-group v-model="edit_data.is_hot">
              <el-radio label="1">是</el-radio>
              <el-radio label="0">否</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>
        <el-form-item label="热搜到期时间" prop="hot_time" v-if="edit_data.is_hot == 1">
          <el-col :span="20">
            <el-date-picker v-model="edit_data.hot_time_cn" type="datetime" value-format="timestamp" placeholder="选择到期时间" style="width:100%"></el-date-picker>

          </el-col>
        </el-form-item>
        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="saveEdit(edit_data)">保 存</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

    <el-dialog :close-on-click-modal="false" title="评论信息" class="tl size_13" width="85%" :visible.sync="dialogCommentVisible">
      <el-table :data="commentList" stripe header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%" row-key="id">
        <el-table-column label="回复" width="80">
        </el-table-column>
        <el-table-column label="用户信息" min-width="180">
          <template slot-scope="scope">
            <div style="display:flex;justify-content: flex-start;align-items: center;">
              <div class="img_bor_tx" style="margin-right:10px">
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
        <el-table-column label="评论信息" min-width="500">
          <template slot-scope="scope">
            <div class="tab_div">
              <div>
                <span>内容：</span>
                <span>{{ scope.row.content || "----" }}</span>
              </div>
              <div>
                <span>发布时间：</span>
                <span>{{ scope.row.created_time | getTimeFormat }}</span>
              </div>
            </div>
          </template>
        </el-table-column>

      </el-table>
    </el-dialog>
    <keep-alive>
      <component :is="'xzuser'" :show="shows" :isAll="false" showType="list" @sendShop="getSend" @isshow="getShow"></component>
    </keep-alive>
  </div>
</template>
<script>
import xzuser from "@/components/currency/xz_user.vue";
import uploadpic from "@/components/page/pic/up_pic";
import cityCascader from "@/components/currency/cityCascader/cityCascader";
export default {
  data() {
    return {
      isCheck: "0",
      checkOption: [
        // { iden: "", title: "全部" },
        { iden: "0", title: "话题动态" },
        { iden: "1", title: "圈子动态" },
      ],

      trendsCateList: [],
      searchDataInfo: null,
      commentList: [],
      dialogCommentVisible: false,
      fileList: [],
      queryObj: {},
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
    xzuser,
    uploadpic,
    cityCascader,
  },
  methods: {
    showCommentList(list) {
      list.forEach((comment, c) => {
        comment.children = comment.z;
        delete comment.z;
        // if (comment.children && comment.children.length > 0) {
        //   comment.hasChildren = true;
        // } else {
        //   comment.hasChildren = false;
        // }
      });
      console.log(list);
      this.commentList = list;
      //   this.commentList = [
      //     {
      //       id: 1,
      //       date: "2016-05-02",
      //       name: "王小虎",
      //       address: "上海市普陀区金沙江路 1518 弄",
      //     },
      //     {
      //       id: 2,
      //       date: "2016-05-04",
      //       name: "王小虎",
      //       address: "上海市普陀区金沙江路 1517 弄",
      //     },
      //     {
      //       id: 3,
      //       date: "2016-05-01",
      //       name: "王小虎",
      //       address: "上海市普陀区金沙江路 1519 弄",
      //       children: [
      //         {
      //           id: 31,
      //           date: "2016-05-01",
      //           name: "王小虎",
      //           address: "上海市普陀区金沙江路 1519 弄",
      //         },
      //         {
      //           id: 32,
      //           date: "2016-05-01",
      //           name: "王小虎",
      //           address: "上海市普陀区金沙江路 1519 弄",
      //         },
      //       ],
      //     },
      //     {
      //       id: 4,
      //       date: "2016-05-03",
      //       name: "王小虎",
      //       address: "上海市普陀区金沙江路 1516 弄",
      //     },
      //   ];
      this.dialogCommentVisible = true;
    },
    handleChange(value) {
      this.edit_data.province = "";
      this.edit_data.city = "";
      this.edit_data.area = "";
      this.edit_data.town = "";
      if (value) {
        for (var i = 0; i < value.length; i++) {
          if (i == 0) this.edit_data.province = value[i];
          if (i == 1) this.edit_data.city = value[i];
          if (i == 2) this.edit_data.area = value[i];
          if (i == 3) this.edit_data.town = value[i];
        }
      }
    },
    onSuccessFileList(shop_list) {
      this.fileList = this.fileList.concat(shop_list);
    },
    delFileList(val) {
      this.fileList.splice(val, 1);
    },
    toArr(piclink) {
      if (piclink) {
        return piclink.split("@");
      } else {
        return [];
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
            this.$api.getPage.del_trends_list({ id_str: str }).then((res) => {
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
          this.$api.getPage.del_trends_list({ id_str: id }).then((res) => {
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
      this.fileList = [];
      this.isEdit = false;
      this.dialogFormVisible = true;
    },
    onSuccess(pic) {
      this.edit_data.piclink = pic;
    },
    openEdit(item) {
      this.isEdit = true;

      let obj = JSON.parse(JSON.stringify(item));
      if (obj.hot_time_cn) {
        obj.hot_time_cn = new Date(Number(obj.hot_time) * 1000);
      } else {
        obj.hot_time_cn = "";
      }
      this.edit_data = obj;
      this.fileList = [];
      if (this.edit_data.piclink) {
        this.edit_data.piclink.split("@").forEach((item, i) => {
          this.fileList.push({
            piclink: item,
          });
        });
      }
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
      this.$api.getPage.edit_trends_list(params).then((res) => {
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
      this.$api.getPage.edit_trends_list(params).then((res) => {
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
      if (params.is_hot == 1) {
        params.hot_time = params.hot_time_cn / 1000;
      }
      if (this.fileList && this.fileList.length > 0) {
        let piclinkArr = [];
        this.fileList.forEach((son, s) => {
          piclinkArr.push(son.piclink);
        });
        params.piclink = piclinkArr.join("@");
      } else {
        params.piclink = "";
      }
      delete params.comment_ar;
      if (this.isEdit == false) {
        this.$api.getPage.add_trends_list(params).then((res) => {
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
        this.$api.getPage.edit_trends_list(params).then((res) => {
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
      // obj.types = this.isCheck;
      this.$api.getPage.get_trends_list(obj).then((res) => {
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
    checkChange(val) {
      this.currentPage = 1;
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

    this.$api.getPage.get_trends_cate({}).then((res) => {
      if (res.data.code == 200) {
        this.trendsCateList = res.data.result;
        let arr = [
          {
            title: "条件筛选",
            type: "1",
            data: [
              {
                type: "date",
                arr: [],
                key: ["created_time_begin", "created_time_end"],
                placeholder: "添加时间",
              },
            ],
          },
          {
            title: "",
            type: "2",
            data: [
              {
                type: "text",
                key: "username",
                placeholder: "请输入用户名",
              },
              {
                type: "text",
                key: "nickname",
                placeholder: "请输入昵称",
              },
              {
                type: "select",
                key: "cid",
                option: this.trendsCateList,
                placeholder: "请选择话题分类",
                onChange: () => {},
              },
              {
                type: "city",
                is_id: false,
                level: 1,
                key: ["province", "city"],
                placeholder: "请选择地区",
              },
            ],
          },
        ];
        this.searchDataInfo = (vm) => {
          return arr;
        };
      }
    });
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
