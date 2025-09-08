<template>
  <div>
    <el-row>
      <el-col :span="24" class="content_title clearfix">
        <el-col :span="12">
          <HeadTitle></HeadTitle>
        </el-col>
      </el-col>
    </el-row>

    <div class="content_edit">
      <div class="black" style="margin: 0px 20px 0 20px">
        <h5>基本信息</h5>
        <div class="add_con_form info">
          <ul style="width: 1300px">
            <li>
              <span>会员账号：</span>
              {{ info.username }}
            </li>
            <li>
              <span>会员昵称：</span>
              {{ info.nickname }}
            </li>

            <li>
              <span>电话：</span>
              {{ info.tel }}
            </li>
            <li>
              <span>姓名：</span>
              {{ info.name }}
            </li>
            <li>
              <span>身份证：</span>
              {{ info.card }}
            </li>
            <li>
              <span>所在省市：</span>
              {{
                $fnc.deleteNumber(
                  info.province || "" + info.city || "" + info.area || ""
                )
              }}
            </li>
            <li>
              <span>地址：</span>
              {{ info.address }}
            </li>
            <li>
              <span>驾龄：</span>
              {{ info.experience }}
            </li>
            <li>
              <span>是否开启：</span>
              {{ info.is_show == 0 ? "未开启" : "已开启" }}
            </li>
            <li>
              <span>是否参保：</span>
              {{ info.is_insured == 0 ? "否" : "是" }}
            </li>
            <li>
              <span>上下班状态：</span>
              {{ info.is_insured == 0 ? "下班离线" : "上班在线" }}
            </li>

            <li>
              <span>接单状态：</span>
              {{ info.is_insured == 0 ? "空闲" : "接单" }}
            </li>
            <li>
              <span>审核状态：</span>
              {{
                info.is_check == 0
                  ? "正在审核"
                  : info.is_check == 1
                  ? "审核通过"
                  : "审核驳回"
              }}
            </li>

            <li>
              <span>经纬度：</span>
              {{ info.latitude + info.longitude }}
            </li>
            <li>
              <span>距离：</span>
              {{ info.distance }}
            </li>
            <li>
              <span>添加时间：</span>
              {{ info.created_time | getTimeFormat }}
            </li>
            <li>
              <span>更新时间：</span>
              {{ info.update_time | getTimeFormat }}
            </li>

            <li>
              <span>备注：</span>
              {{ info.remark }}
            </li>
          </ul>
        </div>
      </div>
      <div class="box" style="margin: 0 20px">
        <div class="sups_tub clearfix mgt15" style="position: initial">
          <div class="tabs j-tab clearfix mgt10 mgb20 tl ">
            <a @click="getInfo('1')" class="tabs_a f_l" :class="{ template_active: acIndex == '1' }">
              数据统计</a>
            <a @click="getInfo('2')" class="tabs_a f_l" :class="{ template_active: acIndex == '2' }">上班时间</a>
            <a @click="goOther('3')" class="tabs_a f_l" :class="{ template_active: acIndex == '3' }">司机订单</a>
            <a @click="getInfo('4')" class="tabs_a f_l" :class="{ template_active: acIndex == '4' }">资质信息</a>
            <!-- <a @click="getInfo('5')"
                        class=" tabs_a f_l "
                        :class="{template_active:acIndex=='5'}">
                        积分变动记录
          </a>-->
            <a @click="goOther('6')" class="tabs_a f_l" :class="{ template_active: acIndex == '6' }">用户数据</a>
          </div>
          <el-row>
            <div class="black" style="display: flex; flex-flow: column" v-show="acIndex == '1'">
              <div class="">
                <el-form :inline="true" :model="searchAll" class="search_prod tl" @submit.native.prevent>
                  <el-form-item label="筛选时间：">
                    <el-date-picker v-model="value1" type="datetimerange" clearable value-format="timestamp" start-placeholder="开始日期" size="small"
                        end-placeholder="结束日期" range-separator="-" @change="onChangeTime($event)">
                    </el-date-picker>
                  </el-form-item>
                  <el-button :loading="$store.state.isLoading" size="small" class="top_weiy" type="primary" value-format="timestamp"
                      @click="getSearch(1)">查询</el-button>
                  <el-button :loading="$store.state.isLoading" size="small" class="top_weiy" type="primary" @click="delSubmit(1)">一键清除</el-button>
                </el-form>
              </div>

              <div class="index_two_body" style="box-shadow: none">
                <el-row :span="24" :gutter="20" style="width: 100%">
                  <el-col :span="3" v-for="(item, i) in datalist" :key="i">
                    <div class="index_three">
                      <img :src="
                          require(`./../../assets/img/index/three${(i % 7) +
                            1}.png`)
                        " alt="" />
                      <p>{{ item[1] }}</p>
                      <p>{{ item[0] }}</p>
                    </div>
                  </el-col>
                </el-row>
              </div>
            </div>
            <div class="black" style="display: flex; flex-flow: column" v-show="acIndex == '2'">
              <div class="">
                <el-form :inline="true" :model="searchAll" class="search_prod tl" @submit.native.prevent>
                  <el-form-item label="上班时间：">
                    <el-date-picker v-model="value1" type="datetimerange" clearable value-format="timestamp" start-placeholder="开始日期" size="small"
                        end-placeholder="结束日期" range-separator="-" @change="onChangeTime($event)">
                    </el-date-picker>
                  </el-form-item>
                  <el-button :loading="$store.state.isLoading" size="small" class="top_weiy" type="primary" value-format="timestamp"
                      @click="getSearch(2)">查询</el-button>
                  <el-button :loading="$store.state.isLoading" size="small" class="top_weiy" type="primary" @click="delSubmit(2)">一键清除</el-button>
                </el-form>
              </div>

              <!-- <tableComponents :isHaveExport="false" @handleSizeChange="handleSizeChange" @handleCurrentChange="handleCurrentChange" :pagination="{ currentPage, pageSize, total: list.all_num }" @sendUserSearch="getNewsSearch" :searchData="userSearchData"></tableComponents> -->
              <div class="add_con_form">
                <el-table ref="multipleTable" :data="list.data" stripe header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%">
                  <el-table-column label="日期" min-width="80">
                    <template slot-scope="scope">
                      {{ scope.row.day | getTimeFormat2 }}
                    </template>
                  </el-table-column>
                  <el-table-column label="上班时间" min-width="80">
                    <template slot-scope="scope">
                      {{ scope.row.open_time | getTimeFormat }}
                    </template>
                  </el-table-column>
                  <el-table-column label="下班时间" min-width="80">
                    <template slot-scope="scope">
                      {{ scope.row.end_time | getTimeFormat }}
                    </template>
                  </el-table-column>
                  <el-table-column label="总时间" min-width="80">
                    <template slot-scope="scope">
                      {{ formatSeconds(scope.row.times) }}
                    </template>
                  </el-table-column>

                  <el-table-column label="提交时间" min-width="190">
                    <template slot-scope="scope">
                      {{ scope.row.created_time | getTimeFormat }}
                    </template>
                  </el-table-column>
                </el-table>

                <el-col :span="24" class="table_bottom">
                  <el-col :span="4" class="tl">
                    <a class="aBtn"></a>
                  </el-col>
                  <el-col :span="20" class="tr">
                    <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page.sync="currentPage"
                        :page-sizes="[5, 10, 15, 20]" :page-size="pageSize" layout="total, sizes, prev, pager, next, jumper" :total="list.all_num">
                    </el-pagination>
                  </el-col>
                </el-col>
              </div>
            </div>

            <div class="black" v-show="acIndex == '4'">
              <h5>资质信息</h5>
              <div class="add_con_form info">
                <ul style="width: 1300px">
                  <li>
                    <span>身份证正面</span>
                    <p>
                      <el-image style="width: 200px; height: 100px" :src="info.card_face" @click="getImg(info.card_face)" fit="fit"></el-image>
                    </p>
                  </li>
                  <li>
                    <span>身份证反面</span>
                    <p>
                      <el-image style="width: 200px; height: 100px" :src="info.card_bg" @click="getImg(info.card_bg)" fit="fit"></el-image>
                    </p>
                  </li>
                  <li>
                    <span>驾照正面</span>
                    <p>
                      <el-image style="width: 200px; height: 100px" :src="info.license_face" @click="getImg(info.license_face)" fit="fit"></el-image>
                    </p>
                  </li>
                  <li>
                    <span>驾照背面</span>
                    <p>
                      <el-image style="width: 200px; height: 100px" :src="info.license_bg" @click="getImg(info.license_bg)" fit="fit"></el-image>
                    </p>
                  </li>
                </ul>
                <div class="blank"></div>
              </div>
            </div>
          </el-row>
        </div>
      </div>
    </div>
    <el-dialog title="图片信息" :visible.sync="dio">
      <img :src="$fnc.getImgUrl(piclink)" alt />
    </el-dialog>
  </div>
</template>

<script>
import { workSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
import driverOrderlist from "@/components/driver/driver_orderlist.vue";
import driverData from "@/components/driver/driver_data.vue";
import HeadTitle from "@/components/currency/HeadTitle.vue";
import TableComponent from "../table-component/table-component.vue";
export default {
  components: {
    HeadTitle,
    driverData,
    driverOrderlist,
    TableComponent
  },
  data () {
    return {
      datalist: [],
      pageSize: 10,
      currentPage: 1,
      list: [],
      info: {},
      piclink: "",
      dio: false,
      acIndex: "1",
      searchAll: {},
      value1: "",
      userSearchData: workSearchData,
      created_time_begin: "",
      created_time_end: ""
    };
  },
  mounted () {
    this.getDetails();
  },
  created () { },
  methods: {
    onChangeTime (e) {
      if (e) {
        this.created_time_begin = this.$fnc.phptime(e[0]);
        this.created_time_end = this.$fnc.phptime(e[1]);
      } else {
        this.created_time_begin = "";
        this.created_time_end = "";
      }
    },
    getSearch (val) {
      if (val == 1) {
        this.getdatalist(params);
      } else {
        var params = {};
        params.created_time_begin = this.created_time_begin;
        params.created_time_end = this.created_time_end;
        this.getWorklist(params);
      }
    },
    delSubmit (val) {
      this.value1 = "";
      if (val == 1) {
        this.getdatalist({});
      } else {
        this.getWorklist({});
      }
    },
    getInfo (index) {
      this.searchAll = {};
      this.value1 = "";
      this.acIndex = index;
      // if (index == 3) {
      //   // this.$router.push(
      //   //   "/index/driver/driver_orderlist?tel=" + this.info.tel
      //   // );
      //  let routeData = this.$router.resolve({
      //     path: "/index/driver/driver_orderlist",
      //     query: { tel: this.info.tel },
      //   });
      //   window.open(routeData.href, "_blank");
      //    var aa = this;
      //       window.setTimeout(function(){
      //           aa.getDetails();
      //       },1000);
      // }
      // if (index == 6) {
      //   // this.$router.push("/index/user/user_info?id="+this.info.uid);
      //    let routeData = this.$router.resolve({
      //     path: "/index/user/user_info",
      //     query: { id: this.info.uid },
      //   });
      //   window.open(routeData.href, "_blank");
      // }
    },
    goOther (index) {
      if (index == 3) {
        // this.$router.push(
        //   "/index/driver/driver_orderlist?tel=" + this.info.tel
        // );
        let routeData = this.$router.resolve({
          path: "/index/driver/driver_orderlist",
          query: { d_username: this.info.username }
        });
        window.open(routeData.href, "_blank");
      }
      if (index == 6) {
        // this.$router.push("/index/user/user_info?id="+this.info.uid);
        let routeData = this.$router.resolve({
          path: "/index/user/user_info",
          query: { id: this.info.uid }
        });
        window.open(routeData.href, "_blank");
      }
    },
    getdatalist (params) {
      params = params || {};
      params.id = this.info.uid || "";
      params.open_time = this.created_time_begin || "";
      params.end_time = this.created_time_end || "";
      this.$api.getDriver.get_motordata(params).then(res => {
        if (res.data.code == 200) {
          this.datalist = res.data.result;
        }
      });
    },
    formatSeconds (value) {
      let result = parseInt(value);
      let h =
        Math.floor(result / 3600) < 10
          ? "0" + Math.floor(result / 3600)
          : Math.floor(result / 3600);
      let m =
        Math.floor((result / 60) % 60) < 10
          ? "0" + Math.floor((result / 60) % 60)
          : Math.floor((result / 60) % 60);
      let s =
        Math.floor(result % 60) < 10
          ? "0" + Math.floor(result % 60)
          : Math.floor(result % 60);

      let res = "";
      if (h !== "00") res += `${h}小时`;
      if (m !== "00") res += `${m}分钟`;
      res += `${s}秒`;
      return res;
    },
    handleSizeChange (val) {
      var params = this.searchAll || {};
      params.page = "";
      params.page_size = val;
      this.getWorklist(params);
      this.pageSize = val;
    },
    handleCurrentChange (val) {
      this.currentPage = val;
      var params = this.searchAll || {};
      params.page = val;
      params.page_size = this.pageSize;
      this.getWorklist(params);
    },

    getWorklist (params) {
      params = params || {};
      params.id = this.info.uid || "";

      this.$api.getDriver.get_driving_employee_work(params).then(res => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
      });
    },
    getImg (src) {
      this.piclink = src;
      this.dio = true;
    },
    getDetails () {
      var id = this.$route.query.id || "";
      this.$api.getDriver.single_driving_employee({ id }).then(res => {
        if (res.data.code == 200) {
          this.info = res.data.result;

          this.getWorklist();
          this.getdatalist();
        }
      });
    }
  }
};
</script>

<style lang="less" scoped>
ul {
  overflow: hidden;
}
li p {
  margin-top: 10px;
}
.black {
  padding-bottom: 10px;
}
.index_two_body {
  width: 100%;
  background-color: #ffffff;
  box-shadow: 0px 5px 20px #e4e4e4;
  display: flex;
  flex-wrap: nowrap;
  justify-content: flex-start;
  .index_two_item:not(:last-child) {
    margin-right: 15px;
  }
  .index_two_item {
    flex: 1;
    height: 110px;
    display: flex;
    flex-flow: column;
    justify-content: center;
    background-color: #fbfbfb;
    padding: 0 15px;
    > div {
      width: 100%;
      flex: 1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      // border-bottom: 1px solid #e8eaec;
      > img {
        width: 45px;
      }
      > div {
        display: flex;
        flex-flow: column;
        justify-content: flex-start;
        align-items: flex-start;
        > p:nth-of-type(1) {
          font-size: 30px;
          font-weight: 400;
          color: #515a6e;
          line-height: 50px;
        }
        > p:nth-of-type(2) {
          font-size: 15px;
          color: #212121;
        }
      }
    }
    > p {
      width: 100%;
      height: 40px;

      font-size: 16px;
      color: #8c8c8c;
      display: flex;
      justify-content: flex-start;
      align-items: center;
      > span {
        font-size: 15px;
        margin-right: auto;
      }
    }
  }
}
.index_three {
  // width: 12%;
  height: 126px;
  padding-right: 10px;
  margin-bottom: 15px;
  // padding: 0 46px;
  display: flex;
  flex-flow: column;
  justify-content: center;
  align-items: center;
  background-color: #ffffff;
  border-radius: 5px;
  box-shadow: 0px 5px 20px #e4e4e4;
  > img {
    width: 40px;
    height: 40px;
  }
  > p:nth-of-type(1) {
    font-size: 28px;
    font-weight: 400;
    color: #515a6e;
  }
  > p:nth-of-type(2) {
    font-size: 15px;
    color: #798090;
  }
}
.index_three:last-of-type {
  margin-right: auto;
}
.search_prod {
  display: flex;
  align-items: center;
  margin-top: 10px;
  margin-bottom: 20px;
  .el-range-editor.el-input__inner {
    width: 427px !important;
  }
}
</style>
