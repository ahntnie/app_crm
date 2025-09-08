<template>
  <div id="app">
    <router-view></router-view>
  </div>
</template>

<script>
import { mapState } from "vuex";
import Cookies from "js-cookie";
import imSdk from "@/components/chat/im.js"
export default {
  name: "App",
  data() {
    return {
      index: 0,
    };
  },
  methods: {
    getPhoneAddress() {
      this.$api.getSettings.getSettingsList({ cate: "wx" }).then((res) => {
        if (res.data.code == 200 && res.data.status == 1) {
          res.data.result.forEach((item) => {
            if (item.title == "手机端网址") {
              this.$store.commit("setPhoneAddress", item.value);
            }
          });
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },

    getUserInfo() {
      var params = {};
      params.id = localStorage.getItem("adminuid");
      this.$api.getUser.getHeadUserInfo(params).then((res) => {
        if (res.data.code == 200) {
          this.$store.commit("setmanageInfo", res.data.result);
          if (res.data.result.service == 1) {
            imSdk.login()
          }
        }
      });
    },

  },
  components: {},
  beforeCreate() { },
  created() {
    this.$store.commit("setIsLoading", false);
    const uid = localStorage.getItem("adminuid") || "";
    const admin_key = localStorage.getItem("admin_key") || "";
    if (uid && admin_key) {
      this.getUserInfo();
      this.$store.dispatch("getHeadInfo");
      this.$store.dispatch("getMenu");
      this.$store.dispatch("getPlugin");
    } else if (location.href.indexOf("plugin-index") >= 0) {
      this.$router.push("/plugin-index");
    } else {
      this.$router.push("/login");
    }

    localStorage.getItem("store") && this.$store.replaceState(Object.assign({}, this.$store.state, JSON.parse(localStorage.getItem("store"))));
    //在页面刷新时将vuex里的信息保存到sessionStorage里
    window.addEventListener("beforeunload", (e) => {
      let storeInfo = JSON.parse(JSON.stringify(this.$store.state))
      delete storeInfo.chat
      localStorage.setItem("store", JSON.stringify(storeInfo));
    });
  },
  watch: {
    $route(to) {
      if (this.$store.state.adminTitle) {
        document.title = this.$store.state.adminTitle;
      }
      var adminuid = Cookies.get("adminuid") || "";
      if (adminuid) {
        if (this.$store.state.ratting.length == 0) {
          this.$store.dispatch("getRatting");
        }
        if (this.$store.state.phoneAddress == "") {
          this.getPhoneAddress();
        }
      }
      this.$store.commit("setIsLoading", false);
      if (JSON.stringify(this.$store.state.plugin) == "{}") {
        this.$store.dispatch("getPlugin");
      }

      var obj = this.$store.state.menuList;
      var path = this.$route.fullPath;
      const admin_key = localStorage.getItem("admin_key") || "";
      const uid = localStorage.getItem("adminuid") || "";
      if (
        path.indexOf("/login") == -1 &&
        obj == "" &&
        uid != "" &&
        admin_key != "" &&
        path.indexOf("plugin-index") == -1
      ) {
        this.getUserInfo();
        this.$store.dispatch("getMenu");
      }
      if (
        path != "/redirect" &&
        path.indexOf("/login") == -1 &&
        path.indexOf("plugin-index") == -1
      ) {
        console.log(path);
        for (var i in obj) {
          if (
            typeof obj[i].z == "object" &&
            obj[i].z.length > 0 &&
            (path == obj[i].url || path == obj[i].z[0].url)
          ) {
            this.$store.commit("setParentTtile", obj[i].title);
            sessionStorage.setItem("parentTitle", obj[i].title);
            this.$store.commit("setTitle", obj[i].z[0].title);
            sessionStorage.setItem("title", obj[i].z[0].title);
            if (obj[i].z[0].z) {
              this.$store.commit("setTitle2", obj[i].z[0].z[0].title);
              this.$store.commit("showTitle2", true);
            }
            break;
          }
        }
      }
    },
  },
  computed: {
    ...mapState({
    }),
    getMenu() {
      return this.$store.state.menuList;
    },
  },
  mounted() {
    window.vue = this;
    if (sessionStorage.getItem("parentTitle")) {
      this.$store.commit(
        "setParentTtile",
        sessionStorage.getItem("parentTitle")
      );
      this.$store.commit("setTitle", sessionStorage.getItem("title"));
    }
  },
};
</script>
<style lang="less">
@font-face {
  font-family: "gilroy";
  src: url("./assets/fonts/gilroy-regular.otf");
}

#app {
  font-family:"gilroy", "微软雅黑", "Avenir";
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  // height: 100%;
  display: flex;
  // overflow: auto;
  height: 100%;
}
</style>
