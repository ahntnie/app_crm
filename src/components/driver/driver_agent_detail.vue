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
      <div class="black">
        <h5>基本信息</h5>
        <div class="add_con_form info">
          <ul style="width:1300px">
            <li>
              <span>会员账号：</span>
              {{ info.username }}
            </li>
            <li>
              <span>会员昵称：</span>
              {{ info.nickname }}
            </li>
            <li>
              <span>姓名：</span>
              {{ info.name }}
            </li>
            <li>
              <span>电话：</span>
              {{ info.tel }}
            </li>

            <li>
              <span>身份证：</span>
              {{ info.card }}
            </li>
            <!-- <li>
              <span>所在省市：</span>
              {{ $fnc.deleteNumber(info.province + info.city) }}
            </li> -->
            <li>
              <span>地址：</span>
              {{ info.address }}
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
              <span>申请时间：</span>
              {{ info.created_time | getTimeFormat }}
            </li>
            <li style="width:100%">
              <span>备注：</span>
              {{ info.remark }}
            </li>
          </ul>
        </div>
      </div>
      <div class="black">
        <h5>代理区域</h5>
        <div class="add_con_form info">
          <div>
            <el-tag v-for="(item, i) in info.region" :key="i" effect="dark" style="margin-bottom:10px;margin-right:10px">
              {{ item.province }} - {{ item.city }} - {{ item.area }}
            </el-tag>
          </div>
        </div>
      </div>
      <div class="black">
        <h5>资质信息</h5>
        <div class="add_con_form info">
          <ul style="width:1300px">
            <li>
              <span>身份证正面</span>
              <p>
                <el-image style="width: 200px; height: 100px" :src="info.cardpositive" @click="getImg(info.cardpositive)" fit="fit"></el-image>
              </p>
            </li>
            <li>
              <span>身份证反面</span>

              <p>
                <el-image style="width: 200px; height: 100px" :src="info.cardnegative" @click="getImg(info.cardnegative)" fit="fit"></el-image>
              </p>
            </li>
            <li>
              <span>营业执照</span>
              <p>
                <el-image style="width: 200px; height: 100px" :src="info.license" @click="getImg(info.license)" fit="fit"></el-image>
              </p>
            </li>
          </ul>
          <div class="blank"></div>
        </div>
      </div>

      <div class="black" style="display: flex;flex-flow: column;padding-left: 20px;padding-right: 20px;">
        <h5 style="margin-left:0">数据统计</h5>

        <div class="">
          <el-form :inline="true" :model="searchAll" class="search_prod tl" @submit.native.prevent>
            <el-form-item label="筛选时间：">
              <el-date-picker v-model="value1" type="datetimerange" clearable value-format="timestamp" start-placeholder="开始日期" size="small"
                  end-placeholder="结束日期" range-separator="-" @change="onChangeTime($event)">
              </el-date-picker>
            </el-form-item>
            <el-button :loading="$store.state.isLoading" size="small" class="top_weiy" type="primary" value-format="timestamp" @click="getlist()">
              查询</el-button>
            <el-button :loading="$store.state.isLoading" size="small" class="top_weiy" type="primary" @click="
                value1 = '';
                created_time_begin = '';
                created_time_end = '';
                getlist();
              ">一键清除</el-button>
          </el-form>
        </div>

        <div class="index_two_body">
          <el-row :span="24" :gutter="20" style="width: 100%;">
            <el-col :span="3" v-for="(item, i) in list" :key="i">
              <div class="index_three">
                <img :src="
                    require(`./../../assets/img/index/three${(i % 7) + 1}.png`)
                  " alt="" />
                <p>{{ item[1] }}</p>
                <p>{{ item[0] }}</p>
              </div>
            </el-col>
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
import HeadTitle from "@/components/currency/HeadTitle.vue";
export default {
  components: {
    HeadTitle
  },
  data () {
    return {
      created_time_begin: "",
      created_time_end: "",
      value1: "",
      searchAll: {},
      list: [],
      info: {},
      piclink: "",
      dio: false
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
    getlist (params) {
      params = params || {};
      params.id = this.info.uid || "";
      params.open_time = this.created_time_begin || "";
      params.end_time = this.created_time_end || "";
      this.$api.getDriver.get_agentdata(params).then(res => {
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
      this.$api.getDriver.single_driving_agent({ id }).then(res => {
        if (res.data.code == 200) {
          this.info = res.data.result;
          this.getlist();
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
