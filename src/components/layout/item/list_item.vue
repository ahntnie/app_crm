<template>
  <div class="my-site-site-card-with-options">
    <div class="site-card-container">
      <div class="site-card-container-thumbnail">
        <el-image
          style="width: 100%"
          v-if="item.piclink"
          :src="item.piclink"
          fit="fill"
        ></el-image>
        <img
          v-else
          class="vi vi-image-load-img"
          src="https://wutong.bj.bcebos.com/toolKit/empty_site_snap.png"
        />

        <div class="site-card-container-preview">
          <div class="site-card-container-preview-qr">
            <canvas
              class="QRCode"
              :id="'QRCode' + item.id"
              style="width: 150px; height: 150px"
            ></canvas>
            <p class="p1">扫描二维码预览</p>
            <div class="fx">
              <p class="p2" @click="copyText">复制链接</p>
              <p class="p2" @click="openText">打开链接</p>
            </div>
          </div>
        </div>
      </div>
      <div class="site-card-container-site-footer-wrap">
        <div class="site-card-container-site-footer-wrap-top">
          <div class="site-card-container-site-footer-wrap-site">
            <span
              class="site-card-container-site-name"
              :title="item.title"
              style="width: 100%"
              >{{ item.title }}</span
            >
          </div>
        </div>
        <div class="site-card-container-site-footer-wrap-top">
          <div class="site-card-container-site-footer-wrap-site">
            <span
              class="site-card-container-site-name"
              :title="item.iden"
              style="width: 100%"
            >
              iden：{{ item.iden }}
            </span>
          </div>
        </div>
        <div class="site-card-container-site-footer-wrap-top">
          <div class="site-card-container-site-footer-wrap-site">
            <span
              class="site-card-container-site-name"
              :title="item.name"
              style="width: 100%"
              >技术：{{ item.name }}</span
            >
          </div>
        </div>
      </div>
    </div>
    <div class="my-site-options-container">
      <span class="my-site-options-item" @click="toEdit">
        <span class="fa fa-edit"></span>编辑
      </span>
      <span class="my-site-options-item" @click="copy(item)">
        <span class="fa fa-copy"></span>复制
      </span>
      <span class="my-site-options-item" @click="toDel">
        <span class="fa fa-close"></span>删除
      </span>
    </div>
  </div>
</template>

<script>
import QRCode from "qrcode";
export default {
  props: {
    item: {
      type: Object,
      default: () => {},
    },
    urlHeader: {
      type: String,
      default: "",
    },
  },
  components: {},
  data() {
    return {
      srcList: [],
      url: "",
    };
  },
  created() {},
  mounted() {
    this.refresh();
  },
  methods: {
    openText() {
      let url =
        this.urlHeader +
        "/pages/layout/index/index?iden=" +
        this.item.iden +
        (this.item.url ? "&" + this.item.url : "");
      window.open(url, "_blank");
    },
    copyText() {
      let url =
        this.urlHeader +
        "/pages/layout/index/index?iden=" +
        this.item.iden +
        (this.item.url ? "&" + this.item.url : "");

      var span = url;
      var oInput = document.createElement("input");
      oInput.value = span;
      document.body.appendChild(oInput);
      oInput.select();
      document.execCommand("Copy");
      oInput.className = "oInput";
      oInput.style.display = "none";
      this.$message.success("复制成功");
    },
    refresh() {
      this.$nextTick(() => {
        let url =
          this.urlHeader +
          "/pages/layout/index/index?iden=" +
          this.item.iden +
          (this.item.url ? "&" + this.item.url : "");
        let ops = {
          width: 150, //二维码的宽
          height: 150,
          margin: 0, //设置白边宽度为0，默认是有白边的
        };
        var msg = document.getElementById("QRCode" + this.item.id);
        QRCode.toCanvas(msg, url, ops, function (error) {
          console.log(error);
        });
      });
    },
    copy(item) {
      this.$emit("copymodule", item, "copy");
    },
    toDel() {
      this.$emit("sendDel", this.item.id);
    },
    toEdit() {
      let routeData = this.$router.resolve({
        path: "/index/layout/layout_index",
        query: { id: this.item.id, iden: this.item.iden },
      });
      window.open(routeData.href, "_blank");
    },
  },
};
</script>

<style scoped lang="less">
.my-site-options-item-img {
  position: absolute;
  // opacity: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
}
.my-site-site-card-with-options {
  display: inline-block;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 4px;
  // overflow: hidden;
  margin: 0 15px 15px 0;
}
.site-card-container {
  position: relative;
  display: inline-block;
  width: 260px;
}
.site-card-container-header {
  position: absolute;
  width: 100%;
  top: 0;
  left: 0;
  z-index: 1;
}
.site-card-container-thumbnail {
  width: 100%;
  height: 400px;
  overflow: hidden;
  position: relative;
}
.site-card-container-site-footer-wrap {
  display: flex;
  flex-direction: column;
  padding: 5px 10px 10px;
  line-height: 28px;
  border-top: 1px solid #eee;
  border-bottom: 1px solid #eee;
}
.site-card-container-header .client-type,
.site-card-container-header .status {
  position: absolute;
  top: 10px;
  display: inline-block;
  height: 28px;
  padding: 0 10px;
  line-height: 28px;
  border-radius: 3px;
  font-size: 12px;
  color: #fff;
  font-family: PingFangSC-Regular, serif;
}
.site-card-container-header .client-type {
  left: 10px;
  background: #63ce81;
}
.site-card-container-header .status.draft {
  background: #ff9473;
}
.site-card-container-header .status {
  right: 10px;
}
.vi-image-load-img {
  font-weight: 300;
  line-height: 2;
  text-align: center;
  width: 100%;
  height: auto;
  display: inline-block;
  position: relative;
}
.site-card-container-thumbnail img {
  max-width: 100%;
  position: static;
}
.site-card-container-site-footer-wrap-site {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.site-card-container-site-name {
  display: block;
  font-family: PingFangSC-Regular;
  color: #333;
  width: 110px;
  text-overflow: ellipsis;
  // overflow: hidden;
  word-break: break-all;
  white-space: nowrap;
  font-size: 14px;
}
.my-site-options-container {
  background: #f9f9f9;
  height: 40px;
  display: flex;
  justify-content: space-around;
  font-family: PingFangSC-Regular;
  font-size: 14px;
  color: #333;
  line-height: 40px;
}
.my-site-options-container .my-site-options-item {
  cursor: pointer;
  position: relative;
}
.my-site-options-container .my-site-options-item span {
  margin-right: 5px;
}
.my-site-options-container .my-site-bianji,
.my-site-options-container .my-site-chakan {
  font-size: 10px;
  color: #666;
  position: relative;
  z-index: 1;
}
.site-card-container:hover .delicon {
  display: flex;
}
.delicon {
  width: 100%;
  position: absolute;
  right: 0;
  top: 0;
  color: #ffffff;
  font-size: 30px;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.3);
  display: flex;
  justify-content: flex-end;
  display: none;

  cursor: pointer;
}
.delicon i {
  // padding-right: 10px;
  // padding-top: 10px;
}
.delicon :hover {
  cursor: pointer;
}
.delicon > span {
  height: 24px;
  line-height: 1;
  background-color: #359eff;
  color: #ffffff;
  font-size: 14px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2px 5px;
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;
  z-index: 999;
}
.indextag {
  position: absolute;
  left: 0;
  top: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2px 5px;
  font-size: 14px;
  background-color: #359eff;
  color: #ffffff;
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
}

.my-site-site-card-with-options:hover .site-card-container-preview {
  display: flex;
}
.site-card-container-preview {
  width: 100%;
  height: 100%;
  position: absolute;
  display: none;
  align-items: center;
  justify-content: center;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  margin: 0;
  background: rgba(0, 0, 0, 0.3);
}

.site-card-container-preview-qr {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #fff;
  padding: 10px;
  border-radius: 10px;

  .p1 {
    font-size: 14px;
    font-weight: normal;
    line-height: 20px;
    color: #636669;
    padding-top: 10px;
  }

  .p2 {
    font-size: 14px;
    font-weight: normal;
    line-height: 20px;
    color: #2d8cf0;
    cursor: pointer;
    margin: 0 5px;
  }
}
</style>
