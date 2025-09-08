<template>
  <div class="notice_box">
    <el-dropdown @visible-change="visibleChange">
      <el-badge :value="readNumber" :hidden="readNumber == 0" style="height: 30px;line-height: 30px;">
        <i @click="gotoNoticePage" class="el-icon-bell notice_box_icon"></i>
      </el-badge>
      <el-dropdown-menu slot="dropdown" class="notice_box_menu" v-loading="noticeLoading">
        <div class="notice_menu">
          <div class="notice_header">
            <div>通知<span>(未读{{ readNumber }}条)</span></div>
            <div @click="readAllNotice">全部已读</div>
          </div>

          <div class="notice_list">
            <el-empty description="暂无通知" v-if="!noticeLoading && noticeList && noticeList.length == 0"></el-empty>
            <div class="notice_item" v-for="(item, i) in noticeList" :key="i" @click="gotoNoticeDetail(item)">
              <div class="notice_item_top">
                <i class="el-icon-message-solid"></i>
                <span> {{ item.title }}</span>
                <span>{{ item.created_time | getTimeFormat }}</span>
              </div>
              <div class="notice_item_content">
                {{ item.content }}
              </div>
            </div>
          </div>
          <div class="notice_footer" @click="gotoNoticePage">
            前往通知中心
          </div>
        </div>
      </el-dropdown-menu>
    </el-dropdown>
  </div>
</template>

<script>
export default {
  data() {
    return {
      noticeLoading: false,
      noticeList: [],
      readNumber: 0,
      formerId: -1,
      audioObj: null,
      timer: null,
    }
  },
  components: {

  },
  mounted() {
    this.startTimer();
  },
  created() {

    this.audioObj = new Audio();
    this.audioObj.src = require("@/assets/audio/audio-message.mp3");
    this.getNoticeInfo();
  },
  methods: {
    gotoNoticeDetail(info) {
      if (info.links) {
        this.$router.push({ path: info.links });
      }
    },
    readAllNotice() {
      var params = {};
      this.$api.getNewss.read_all(params).then((res) => {
        if (res.data.code == 200) {
          this.readNumber = 0;
          this.noticeList = [];
        }
      });
    },
    gotoNoticePage() {
      this.$router.push({ path: "/index/news/newss", });
    },
    getNoticeInfo() {
      var params = {};
      this.$api.getNewss.read_num(params).then((res) => {
        if (res.data.code == 200) {

          this.readNumber = res.data.result.num;
          if (this.formerId == -1) {
            this.formerId = res.data.result.id;
          } else {
            if (res.data.result.id > this.formerId) {
              this.audioObj.play();
            }
            this.formerId = res.data.result.id;
          }
        }

      });
    },
    getNoticeList() {
      this.noticeLoading = true;
      var params = {
        page: 1,
        page_size: 3,
      };
      this.$api.getNewss.read_lists(params).then((res) => {
        if (res.data.code == 200) {
          // this.noticeList = res.data.result.slice(0, 3) || [];
          this.noticeList = res.data.result || [];
        }
        this.noticeLoading = false;
      });
    },
    visibleChange(flag) {
      console.log(flag)
      if (flag) {
        this.getNoticeList();
      }
    },
    startTimer() {
      this.timer = setInterval(() => {
        this.getNoticeInfo();
      }, 1000 * 60);
    },
  },
  beforeDestroy() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  },
  beforeRouteUpdate(to, from, next) {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    next();
  }
}

</script>
<style scoped lang='less'>
.notice_box {
  padding-right: 30px;

  .notice_box_icon {
    font-size: 22px;
    color: #ffffff;
    cursor: pointer;
  }

}

.notice_box_menu {
  padding: 0 !important;

  .notice_menu {
    width: 500px;
    background-color: #fff;

    .notice_header {
      display: flex;
      flex-wrap: nowrap;
      justify-content: space-between;
      align-items: center;
      padding: 20px 15px 10px 15px;

      >div:nth-of-type(1) {
        font-size: 16px;
        color: #000;

        >span {
          font-size: 14px;
          color: #a9a9a9;
          letter-spacing: 1px;
          margin-left: 5px;
        }
      }

      >div:nth-of-type(2) {
        font-size: 14px;
        padding: 2px 10px;
        color: #348df1;
        border-radius: 5px;
        border: 1px solid #348df1;
        cursor: pointer;
      }
    }

    .notice_list {
      padding: 0 15px;
      max-height: 500px;
      overflow: auto;

      .notice_item {
        width: 100%;
        background-color: #fbfbfb;
        padding: 15px;
        color: #232323;
        margin-top: 10px;
        border-radius: 5px;
        cursor: pointer;

        .notice_item_top {
          display: flex;
          flex-wrap: nowrap;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;

          i {
            background-color: #2085f1;
            color: #fff;
            border-radius: 50%;
            font-size: 14px;
            padding: 2px;
            width: 20px;
            height: 20px;
            display: flex;
            justify-content: center;
            align-items: center;
            margin-right: 10px;
          }

          font-size: 14px;

          >span:nth-of-type(1) {
            margin-right: auto;
          }

          >span:nth-of-type(2) {
            font-size: 14px;
            color: #a3a3a3;
          }
        }

        .notice_item_content {
          font-size: 13px;
          color: #232323;
          line-height: 1.5;
          text-align: left;
          word-break: break-all;
        }
      }
    }

    .notice_footer {
      width: 100%;
      height: 50px;
      background-color: #f7f7f7;
      display: flex;
      justify-content: center;
      align-items: center;
      color: #3492f2;
      cursor: pointer;
      margin-top: 15px;

    }
  }

}
</style>