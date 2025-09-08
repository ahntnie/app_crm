<template>
  <div class="pic">
    <tableComponents :pagination="{ currentPage, pageSize: pageSize, total: piclinkList.all_num }"
      @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="receive_search"
      :searchData="userSearchData" :isHaveExport="false" @toAdd="up_btn" addText="上传图片">
      <template v-slot:table>

        <div class="piclink_box">
          <el-row>
            <el-col :span="3" :md="4" :sm="6" v-for="(piclink, p) in piclinkList.data" :key="p">
              <div class="piclink_item">
                <el-image :src="piclink.image" style="  width: 150px;
      height: 150px;border-radius: 5px;" fit="cover" :preview-src-list="getImageArr(piclinkList.data)">
                </el-image>
                <div class="piclink_item_title">{{ piclink.title }}</div>

                <div class="piclink_item_hover">
                  <el-select v-model="piclink.cate_id" style="width:100px" size="mini"
                    @change="changeCate($event, piclink.id)" placeholder="请选择">
                    <el-option v-for="item in cateList.data" :key="item.id" :label="item.title"
                      :value="item.id"></el-option>
                  </el-select>

                  <el-popconfirm title="确定删除这张图片吗？" @confirm="openDelete(piclink.id)">
                    <el-button slot="reference" size="mini" type="danger"
                      style="padding-left: 10px;padding-right: 10px;margin-left: 10px;">删除</el-button>
                  </el-popconfirm>

                </div>
              </div>
            </el-col>
          </el-row>

        </div>

      </template>
    </tableComponents>

    <uploadpic :show="up_show" v-if="up_show" ref="uploadpic" :is_more="true" @send_pic="get_pic" @closedia="closeDDD">
    </uploadpic>
  </div>
</template>
<script>
import { picSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
import uploadpic from "@/components/page/pic/up_pic";
export default {
  name: "pic_must",
  data() {
    return {
      queryObj: {},
      userSearchData: picSearchData,
      cateList: {
        data: [],
        sum_number: 0
      },
      up_show: false,
      searchAll: {},
      is_search: false,
      loading: false,
      piclinkList: {},
      currentPage: 1, //初始页
      pageSize: 24 //    每页的数据
    };
  },

  components: {
    uploadpic
  },
  created() {
    if (this.$route.query) {
      this.queryObj = this.$route.query;
      if (this.$route.query.page) {
        this.currentPage = Number(this.$route.query.page);
        delete this.queryObj.page;
      }
    }
    this.getCateList();
  },
  mounted() {
  },
  methods: {
    truncateString(str, maxLength = 20) {
      // 判断字符串长度是否超过最大长度
      if (str.length > maxLength) {
        return str.substring(0, maxLength) + '2'; // 截取前 maxLength 个字符并加上省略号
      } else {
        return str; // 如果没有超过，返回原始字符串
      }
    },
    getImageArr(arr) {
      return arr.map(item => item.image)
    },
    closeDDD() {
      this.up_show = false
    },
    get_pic(pic) {
      this.up_show = false;
    },
    changeCate(value, id) {
      var params = {};
      params.cate_id = value;
      params.id_str = id;
      this.$api.getPage.pic_move(params).then(res => {
        if (res.data.code == 200) {
          this.$message.success("修改成功");
        } else {
          this.$message.error(res.data.result);
        }
      });
    },

    up_btn() {
      // this.$refs.uploadpic.getCateList();
      // this.up_show = true;
      this.$fnc.selectFile("image/*", "/api/common/upload/gallery/", { cate_id: 1 }).then(url=>{
 
        this.getDataList();
      })
    },
    openDelete(id) {
      var data = { id_str: id };
      this.$api.getPage.pic_del_list(data).then(res => {
        if (res.data.code == 200) {
          this.$message.success("删除成功！");
          this.getDataList();
        } else {
          this.$swal("删除失败！", res.data.result, "success");
          this.getDataList();
        }
      });
    },
    receive_search(obj) {
      this.currentPage = 1;
      this.searchAll = obj;
      this.getDataList();
    },
    handleSizeChange(val) {
      this.currentPage = 1;
      this.pageSize = val;
      this.getDataList();
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      this.getDataList();
    },

    getCateList() {
      //获取分类
      this.$api.getPage.pic_get_cate({}).then(res => {
        if (res.data.code == 200) {
          this.cateList = res.data.result;
          this.getDataList()
          this.$store.commit('setPicTypeList', this.cateList.data)
        } else {
          this.$message.error(res.data.result);
        }
      });
    },
    getDataList(page) {
      this.loading = true;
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
      this.$api.getPage.pic_get_list(obj).then(res => {
        if (res.data.code == 200) {
          res.data.result.data.forEach(item => {
            // item.title = item.title.split(".")[0]
            // item.title = this.truncateString(item.title, 10)
          });
          this.piclinkList = res.data.result;
          this.loading = false;
        } else {
          this.$message.error(res.data.result);
          this.loading = false;
        }
      });
    }
  }
};
</script>
<style lang="less" scoped>
.piclink_box {

  .piclink_item {
    width: 180px;
    height: 220px;
    margin: 0 auto;
    display: flex;
    flex-flow: column;
    justify-content: center;
    align-items: center;
    margin-bottom: 20px;

    .piclink_item_img {}

    .piclink_item_title {
      font-size: 12px;
      color: #000000;
      padding: 10px 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100px;
      /* 允许最大宽度适应父容器 */
    }

  }

}
</style>
