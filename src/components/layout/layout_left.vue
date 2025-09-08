<template>
  <div>
    <div class="layout_left_search">
      <el-input
        placeholder="搜索组件名称 模糊搜索"
        v-model="search"
        clearable
        @input="searchBtns"
      >
        <i slot="prefix" class="el-input__icon el-icon-search"></i>
      </el-input>
    </div>
    <!-- 组件 -->
    <div class="fx" style="align-items: flex-start">
      <el-tabs tab-position="left" v-model="aIndex" @tab-click="getUnit">
        <el-tab-pane label="全部" name="-1" v-if="this.search"> </el-tab-pane>
        <el-tab-pane
          :label="item.title"
          v-for="(item, index) in unitList"
          :key="index"
          :name="index + ''"
        >
        </el-tab-pane>
      </el-tabs>

      <div class="layout_left_box" v-if="list && list.length > 0">
        <div
          v-for="(ch, c) in list"
          :key="c"
          class="home_module_left_menu"
          @click="tabclick(ch)"
        >
          <img :src="$fnc.getImgUrl(ch.piclink)" />
          <p>{{ ch.title }}</p>
        </div>
      </div>
      <div style="flex: 1; text-align: center" v-else>
        <el-empty :image-size="100" description="暂无组件"></el-empty>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
export default {
  data() {
    return {
      search: "",
      cateList: [],
      list: [],
      aIndex: "0",
    };
  },
  computed: {
    ...mapState({
      unitDate: (state) => state.layout.unitDate,
      unitActive: (state) => state.layout.unitActive,
      active: (state) => state.layout.active,
      nowIndex: (state) => state.layout.nowIndex,
    }),
    activeName() {
      let arr = this.unitActive;
      return arr;
    },
    unitList() {
      let arr = this.unitDate;
      if (this.search != "") {
        arr = [];
        let arr1 = [];
        this.unitDate.forEach((item, i) => {
          arr1 = JSON.parse(JSON.stringify(item));
          arr1.child = [];
          if (item.child) {
            item.child.forEach((ch) => {
              if (ch.title.indexOf(this.search) > -1) {
                arr1.child.push(ch);
              }
            });
          }
          arr[i] = arr1;
        });
      }
      return arr;
    },
  },
  created() {
    this.getUnitCate();
  },
  methods: {
    searchBtns() {
      if (this.search) {
        this.aIndex = "-1";
        this.list = [];
        this.$api.getLayout
          .unit_lists({ title: this.search, page_size: 999 })
          .then((res1) => {
            if (res1.data.code == 200) {
              this.list = res1.data.result.data;
            }
          });
      } else {
        this.aIndex = "0";
        this.getUnit();
      }
    },
    getUnitCate() {
      this.$api.getLayout.unit_cate_lists({}).then((res) => {
        if (res.data.code == 200) {
          this.cateList = res.data.result;
          if (this.cateList[0]) {
            this.getUnit();
          }
        }
      });
    },
    getUnit() {
      this.list = [];
      this.$api.getLayout
        .unit_lists({ cid: this.cateList[this.aIndex].id, page_size: 999 })
        .then((res1) => {
          if (res1.data.code == 200) {
            this.list = res1.data.result.data;
          }
        });
    },
    tabclick(item, base = 0) {
      //base 0 添加组件 1固定组件 2编辑组件
      let obj = item;
      obj.base = base;
      this.$store.commit("layout/setActive", obj);
      this.$emit("scroolTopOrBottom");
    },
  },
};
</script>

<style lang="less" scoped>
.layout_left_search {
  width: 100%;
  padding: 10px;
}

.layout_left_title {
  width: 100%;
  text-align: left;
  padding-left: 15px;
  font-weight: bold;
  font-size: 14px;
  line-height: 20px;
  color: #262b30;
}
.layout_left_box {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: flex-start;

  .home_module_left_menu {
    margin: 10px 10px 10px 0;
    cursor: pointer;
    width: 100%;
    height: auto;
    border-radius: 8px;
    text-align: center;
    font-weight: bold;
    font-size: 14px;
    line-height: 20px;
    border: 2px solid #ececec;
    color: #222;
    display: flex;
    flex-direction: column;
    user-select: none;
    padding-bottom: 5px;
    img {
      width: 100%;
      height: 100%;
      border-radius: 8px;
      margin: 0 auto 10px;
      object-fit: cover;
    }

    i {
      line-height: 24px;
      font-size: 24px;
      margin: 11px auto;
      color: #2d8cf0;
    }

    &:hover:not(.home_module_left_menu_disabled) {
      border-color: #2d8cf0;
    }
  }

  .home_module_left_menu_active {
    border-color: #c9e9ff;
  }
  .home_module_left_menu_disabled {
    opacity: 0.5;
    cursor: not-allowed;
    background: #f4f4f4;
  }
}

/deep/.el-tabs {
  margin-top: 10px;
  .el-tabs__item {
    height: 60px;
    line-height: 60px;
  }
}
</style>