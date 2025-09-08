<template>
  <div>
    <el-dialog
      title="图标库"
      :close-on-click-modal="false"
      :append-to-body="true"
      @close="show = false"
      :visible.sync="show"
      top="10vh"
      width="1000px"
    >
      <el-col :span="8" style="padding: 0 0 10px 0">
        <el-input
          size="small"
          placeholder="请输入标题"
          clearable
          v-model="title"
          @input="searchIcon"
        ></el-input>
      </el-col>

      <div class="iconsBox">
        <div v-for="(item, i) in iconsList" :key="i" @click="selIocn(item, i)">
          <u-icon :name="item" />
          <p>{{ item }}</p>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import icons from "./icons";
export default {
  data() {
    return {
      title: "",
      show: false,
      oldIcons: icons,
      iconsList: {},
    };
  },
  methods: {
    selIocn(item) {
      this.show = false;
      this.$emit("select", item);
    },
    searchIcon(e) {
      if (e) {
        let arr = {};
        for (let i in this.oldIcons) {
          if (i.indexOf(e) > -1 || this.oldIcons[i].indexOf(e) > -1) {
            arr[i] = this.oldIcons[i];
          }
        }
        this.iconsList = arr;
      } else {
        this.iconsList = this.oldIcons;
      }
    },
    open() {
      this.show = true;
      this.title = "";
      this.iconsList = this.oldIcons;
    },
    icon(name) {
      // 如果内置的图标中找不到对应的图标，就直接返回name值，因为用户可能传入的是unicode代码
      return icons["uicon-" + name] || name;
    },
  },
};
</script>

<style lang="less" scoped>
.iconsBox {
  width: 100%;
  max-height: 600px;
  overflow: auto;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  flex-wrap: wrap;
  flex-direction: row;
  cursor: pointer;

  > div {
    width: 25%;
    text-align: center;
    margin-bottom: 25px;

    > p {
      font-size: 14px;
      margin-top: 10px;
      line-height: 1;
    }
  }
}
</style>