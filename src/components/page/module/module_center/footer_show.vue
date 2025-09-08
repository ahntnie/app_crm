<template>
  <div class="phone_bottom"  v-if="footerList && footerList.length > 0">
    <div class="phone_bottom_box">
      <div class="phone_bottom_item" v-for="(footer, i) in footerList" :key="i">
        <img :src="$fnc.getImgUrl(footer.piclink)" alt="" style="width: 25px;height: 25px;object-fit: cover;">
        <p>{{ footer.title }}</p>
      </div>
    </div>
   
  </div>
</template>

<script>
import { mapState } from "vuex";
export default {
  data() {
    return {};
  },
  components: {
  },
  computed: {
    ...mapState({
      footerList: state => state.modulePage.moduledata.footer
    })
  },
  created() {},
  mounted() {},
  methods: {}
};
</script>

<style scoped lang="less">
.phone_bottom {
  width: 100%;
  background-color: white;
  height: 50px;
  position: relative;
  > div {
    width: 100%;
  }
}

.phone_bottom_box {
  display: flex;
  height: 100%;
  flex-wrap: nowrap;
  justify-content: space-evenly;
  align-items: center;
}
.phone_bottom_item {
  display: flex;
  flex-flow: column;
  justify-content: center;
  align-items: center;
  flex: 1;
  height: 100%;
}

.phone_bottom_item_img {
  width: 25px;
}
.phone_bottom_item_img img {
  width: 100%;
}
.phone_bottom_item p {
  font-size: 12px;
  color: #7c7e82;
}
</style>
