<template>
  <div class="layout_right_box">
    <component
      :is="current"
      v-if="current != ''"
      @getAction="getAction"
    ></component>
  </div>
</template>

<script>
import { mapState } from "vuex";
export default {
  data() {
    return {};
  },
  components: {
    // 动态注册局部组件
    ...(() => {
      // 1. 使用 require.context 获取所有组件
      const context = require.context(
        "@/components/layout/right", // 组件目录路径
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
      active: (state) => state.layout.active,
      nowIndex: (state) => state.layout.nowIndex,
    }),
    current() {
      var active = this.active;
      if (this.nowIndex == -1 || active == "setting") {
        return "setting";
      } else if (active == "" || active == null) {
        return "";
      } else {
        return "general"; //通用编辑，特殊的组件单独另外写
      }
    },
  },
  methods: {
    getAction(i) {
      this.$emit("getAction", i);
    },
  },
};
</script>

<style lang="less" scoped>
.layout_right_box {
  width: 100%;
  padding: 0 20px 0 0;
  /deep/.layout_right_title {
    padding: 14px 0 14px 16px;
    line-height: 1;
    display: flex;
    justify-content: flex-start;
    align-items: center;

    > i {
      margin-right: 6px;
      font-size: 24px;
      color: rgb(45, 140, 240);
    }

    > span {
      font-weight: bold;
      font-size: 18px;
    }

    > div {
      margin-left: auto;
    }
  }
}
/deep/.el-collapse-item__header {
  justify-content: flex-start;
  padding-left: 40px;
  font-weight: bold;
  font-size: 14px;
  line-height: 20px;
  color: #262b30;

  .el-collapse-item__arrow {
    margin: 0 5px;
  }
}
</style>