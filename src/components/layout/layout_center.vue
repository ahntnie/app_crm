<template>
  <div
    class="layout_center_box"
    :style="backgroundStyle"
    id="htmlCanvas"
    ref="htmlCanvas"
  >
    <div class="quick_actions">
      <div class="quick_content_right">
        <div class="quick_content">
          <div
            @click.stop="sortInfo(nowIndex, 'up')"
            :class="
              nowIndex > -1 &&
              nowIndex != 0 &&
              infoList.length != 1 &&
              active != ''
                ? ''
                : 'quickDisabled'
            "
          >
            <el-tooltip effect="dark" content="组件上移" placement="left-start">
              <i class="el-icon-arrow-up"></i>
            </el-tooltip>
          </div>
          <div
            @click.stop="sortInfo(nowIndex, 'down')"
            :class="
              nowIndex >= 0 && infoList.length != nowIndex + 1 && active != ''
                ? ''
                : 'quickDisabled'
            "
          >
            <el-tooltip effect="dark" content="组件下移" placement="left-start">
              <i class="el-icon-arrow-down"></i>
            </el-tooltip>
          </div>
          <div
            @click.stop="copyInfo"
            :class="nowIndex >= 0 ? '' : 'quickDisabled'"
          >
            <el-tooltip effect="dark" content="复制组件" placement="left-start">
              <i class="el-icon-copy-document"></i>
            </el-tooltip>
          </div>
          <div @click.stop="toActive('setting', 1)">
            <el-tooltip effect="dark" content="页面设置" placement="left-start">
              <i class="el-icon-setting"></i>
            </el-tooltip>
          </div>
        </div>
      </div>
      <div class="quick_content_left" v-if="popupList.length > 0">
        <div class="info_popup_box">
          <div
            v-for="(item, i) in popupList"
            :key="i"
            @click="setPopupIndex(item.iden, item.index)"
          >
            <el-tooltip
              effect="dark"
              :content="`${item.index}-${item.iden}`"
              placement="left-start"
            >
              <i class="el-icon-s-tools"></i>
            </el-tooltip>
          </div>
        </div>
      </div>
    </div>

    <div
      ref="settingBox"
      :class="{ activeBorder: active == 'setting' }"
      @click="toActive('setting', 1)"
    >
      <setting></setting>
    </div>

    <div
      v-for="(item, i) in infoList"
      :key="i"
      @click="setInfoIndex(item.iden, i)"
      :class="{
        activeBorder: nowIndex == i,
        noRelative:
          item.iden.indexOf('pendant') >= 0 || item.iden.indexOf('popup') >= 0,
      }"
      :ref="'layout-' + i"
    >
      <component
        :is="item.iden"
        :index="i"
        :ref="'layout' + i"
        @delInfo="delInfo"
      ></component>
      <div
        class="info_right_box"
        v-show="nowIndex == i && item.iden.indexOf('pendant') == -1"
      >
        <i
          class="el-icon-close"
          style="background-color: #ff1f2c"
          @click.stop="delInfo(i, item.id)"
        ></i>
      </div>
    </div>

    <div ref="bottomBox"></div>
  </div>
</template>

<script>
import { mapState } from "vuex";
export default {
  components: {
    // 动态注册局部组件
    ...(() => {
      // 1. 使用 require.context 获取所有组件
      const context = require.context(
        "@/components/layout/center", // 组件目录路径
        false, // 递归子目录
        /\.vue$/ // 匹配 .vue 文件
      );
      // 2. 转换为 { 组件名: 组件配置 } 的对象
      const components = {};
      context.keys().forEach((fileName) => {
        const componentConfig = context(fileName);
        const componentName = fileName
          .split("/") // 拆分路径
          .pop() // 取文件名部分
          .replace(/\.\w+$/, ""); // 移除扩展名
        components[componentName] = componentConfig.default || componentConfig;
      });
      return components;
    })(),
  },
  computed: {
    ...mapState({
      pageObj: (state) => state.layout.moduleData,
      active: (state) => state.layout.active,
      nowIndex: (state) => state.layout.nowIndex,
      infoList: (state) => state.layout.infoList,
    }),
    backgroundStyle() {
      let str = `background:${this.pageObj.background_colors || "#f3f3f3"}`;
      if (this.pageObj.background_pic) {
        str = `background:url(${this.$fnc.getImgUrl(
          this.pageObj.background_pic
        )}) ${
          this.pageObj.background_colors || "#f3f3f3"
        } no-repeat center top/100%`;
      }
      return str;
    },
    popupList() {
      let arr = [];
      let obj = {};
      for (let i in this.infoList) {
        obj = {};
        if (this.infoList[i].iden.indexOf("popup") > -1) {
          obj = JSON.parse(JSON.stringify(this.infoList[i]));
          obj.index = Number(i);
          arr.push(obj);
        }
      }
      return arr;
    },
  },
  methods: {
    delInfo(i, id) {
      this.$confirm("是否要删除该模块？删除后无法恢复，请谨慎！", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.$store.dispatch("layout/delUnit", { index: i, id: id || 0 });
      });
    },
    sortInfo(i, status) {
      //排序
      var index2 = "";
      if (status == "up") {
        if (
          this.nowIndex > -1 &&
          this.nowIndex != 0 &&
          this.infoList.length != 1 &&
          this.active != ""
        ) {
          this.$store.commit("layout/setNowIndex", i - 1);
          index2 = i - 1;
          this.$store.commit("layout/sortInfo", {
            index1: i,
            index2: index2,
            status: status,
          });
        }
      } else {
        if (
          this.nowIndex >= 0 &&
          this.infoList.length != this.nowIndex + 1 &&
          this.active != ""
        ) {
          this.$store.commit("layout/setNowIndex", i + 1);
          index2 = i + 1;
          this.$store.commit("layout/sortInfo", {
            index1: i,
            index2: index2,
            status: status,
          });
        }
      }
    },
    copyInfo() {
      if (this.nowIndex >= 0) {
        this.$store.commit("layout/copyInfo", this.nowIndex);
      }
    },
    setPopupIndex(type, index) {
      if (this.nowIndex == index) {
        this.$store.commit("layout/setActive", { iden: "", base: 1 });
      } else {
        this.$store.commit("layout/setNowIndex", index);
        this.$store.commit("layout/setActive", { iden: type, base: 2 });
      }
    },
    setInfoIndex(type, index) {
      this.$store.commit("layout/setNowIndex", index);
      this.$store.commit("layout/setActive", { iden: type, base: 2 });
    },
    toActive(types, base = 0) {
      //base 0 添加组件 1固定组件 2编辑组件
      if (this.$store.state.layout.active != "" && base != 1) {
        return;
      }
      this.$store.commit("layout/setActive", { iden: types, base: base });
    },
    scroolTopOrBottom() {
      setTimeout(() => {
        if (
          this.active == "setting" ||
          this.active.indexOf("pendant") >= 0 ||
          this.active.indexOf("popup") >= 0
        ) {
          const container = this.$refs.settingBox;
          container.scrollIntoView({ behavior: "instant", block: "end" });
        } else if (this.$refs["layout-" + this.nowIndex]) {
          const element = this.$refs["layout-" + this.nowIndex][0];
          element.scrollIntoView({ behavior: "instant", block: "end" });
        } else {
          const container = this.$refs.bottomBox;
          container.scrollIntoView({ behavior: "instant", block: "end" });
        }
      }, 100);
    },
  },
};
</script>

<style lang="less" scoped>
.layout_center_box {
  width: 375px;
  min-height: 667px;
  margin: 20px auto;
  height: auto;
  background: #f3f3f3;
  position: relative;
  box-shadow: 0px 4px 14px rgba(133, 148, 162, 0.2);
  > div:not(.noRelative) {
    position: relative;
  }
}

.quick_actions {
  width: 375px;
  height: 100%;
  position: fixed !important;
  top: 0;
  bottom: 0;
  margin: auto;
  z-index: 0;

  .quick_content_right {
    position: absolute;
    top: 300px;
    left: 405px;
  }

  .quick_content_left {
    position: absolute;
    top: 300px;
    left: -90px;
  }

  .quick_content {
    background-color: #ffffff;
    border: 1px solid #e9edef;
    border-radius: 36px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    padding: 6px;

    > div {
      width: 40px;
      height: 40px;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;

      > i {
        font-size: 22px;
        color: #999;
      }
    }
    .quickDisabled {
      opacity: 0.5;
      cursor: not-allowed !important;
    }
  }
  .info_popup_box {
    background-color: #ffffff;
    border: 1px solid #e9edef;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    padding: 6px;

    > div {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      position: relative;
      margin-bottom: 10px;

      &:last-child {
        margin-bottom: 0;
      }

      > i {
        font-size: 22px;
        color: #222;
      }

      .info_right_box {
        top: 8px;
        right: -8px;
      }
    }
  }
}
/deep/.activeBorder:not(.noRelative) {
  border: 1px dashed #2d8cf0;
}
/deep/.info_right_box {
  position: absolute;
  top: 0;
  right: 0;
  transform: translateX(110%);
  font-size: 14px;
  z-index: 99;
  > i {
    color: #fff;
    background-color: #55a6fd;
    margin-right: 10px;
    padding: 5px;
  }
}
.empty_box {
  width: 100%;
  height: 50px;
  margin: 0 auto;
  border: 1px dashed #2d8cf0;
  color: #333;
  font-size: 14px;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>