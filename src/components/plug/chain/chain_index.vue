<template>
  <div class="fx" style="flex-direction: column; height: 100%; width: 100%">
    <el-row class="content-head" style="width: 100%">
      <el-col :span="24" class="content_title">
        <el-col :span="12">
          <HeadTitle></HeadTitle>
        </el-col>
        <el-col :span="12" class="tr fx head-right-box"> </el-col>
      </el-col>
    </el-row>

    <el-row
      class="fx_3"
      style="overflow-x: hidden; overflow-y: auto; width: 100%"
    >
      <div style="height: 20px; width: 100%; background: #f4f5f9"></div>

      <el-row class="chain">
        <div class="chain_phone">
          <!-- 顶部轮播 -->
          <div
            class="chain_carousel hover_border"
            @click="control_show('carousel_show')"
            :style="carousel_show ? 'border: 1px dashed #4169e1;' : ''"
          >
            <el-carousel
              style="width: 100%"
              height="238px"
              arrow="never"
              indicator-position="none"
              v-if="
                index_data.slide &&
                index_data.slide.banner &&
                index_data.slide.banner.length > 0
              "
            >
              <el-carousel-item
                v-for="(item, i) in index_data.slide.banner"
                :key="i"
                style="width: 100%; hight: 100%"
              >
                <img
                  style="width: 100%; height: 100%; object-fit: fill"
                  :src="$fnc.getImgUrl(item.piclink)"
                />
              </el-carousel-item>
            </el-carousel>
            <div v-else>
              <i class="el-icon-plus"></i>
              <p>点击添加轮播图</p>
            </div>
          </div>

          <!-- 会员卡片 -->
          <div
            class="chain_card"
            @click="control_show('card_show')"
            :style="card_show ? 'border: 1px dashed #4169e1;' : ''"
          >
            <img src="@/assets/img/plane/member_card.png" />
          </div>

          <!-- banner展示 -->
          <template v-if="module_lists && module_lists.length > 0">
            <div
              v-for="(modules, m) in module_lists"
              :key="m"
              :style="modules.part_show ? 'border: 1px dashed #4169e1;' : ''"
              @click="control_show('banner_show', m)"
            >
              <BannerShow :index="m" :info="modules" />
            </div>
          </template>
          <!-- 添加banner -->
          <div
            class="chain_banner hover_border"
            @click="control_show('banner_show', -1)"
          >
            <div>
              <i class="el-icon-plus"></i>
              <p>点击添加广告图</p>
            </div>
          </div>
        </div>

        <!-- 设置banner -->
        <template v-if="module_lists && module_lists.length > 0">
          <div v-for="(modules, m) in module_lists" :key="m">
            <div
              class="chain_control"
              v-show="modules.part_show"
              style="margin-top: 620px"
            >
              <el-button
                :loading="$store.state.isLoading"
                type="danger"
                size="small"
                class="del_modules"
                @click="del_part(modules.id, m)"
              >
                删除
              </el-button>
              <el-form class="tl" label-width="120px">
                <el-form-item label="是否显示：">
                  <el-switch
                    v-model="modules.is_show"
                    active-color="#13ce66"
                    inactive-color="#999999"
                    class="hone_switch"
                    :width="70"
                    active-value="1"
                    inactive-value="0"
                  ></el-switch>
                </el-form-item>

                <el-form-item label="标题：">
                  <el-col :span="18">
                    <el-input v-model="modules.title" placeholder="请输入标题">
                    </el-input>
                  </el-col>
                </el-form-item>

                <el-form-item label="副标题：">
                  <el-col :span="18">
                    <el-input
                      v-model="modules.title_en"
                      placeholder="请输入副标题"
                    >
                    </el-input>
                  </el-col>
                </el-form-item>

                <el-form-item label="跳转链接：">
                  <el-col :span="18">
                    <el-input
                      v-model="modules.desc"
                      placeholder="请选择点击副标题的跳转链接"
                    >
                    </el-input>
                  </el-col>
                  <el-col :span="4" class="tr">
                    <LinkMenu :index="m" @sendRow="getSendRow_1($event, m)">
                    </LinkMenu>
                  </el-col>
                </el-form-item>

                <el-form-item label="展示模式：">
                  <el-col :span="18">
                    <el-select
                      v-model="modules.style"
                      placeholder="请选择展示模式"
                    >
                      <el-option label="单图" value="0"></el-option>
                      <el-option label="双图" value="1"></el-option>
                      <el-option label="三图" value="2"></el-option>
                      <el-option label="四图" value="6"></el-option>
                      <el-option label="1+2模式" value="3"></el-option>
                      <el-option label="1+3模式" value="4"></el-option>
                      <el-option label="2+3模式" value="5"></el-option>
                      <el-option label="1+2+2模式" value="8"></el-option>
                      <el-option label="2+4模式" value="9"></el-option>
                    </el-select>
                  </el-col>
                </el-form-item>

                <el-form-item label="排序：">
                  <el-col :span="18">
                    <el-input
                      v-model="modules.sort"
                      placeholder="按从大到小排序"
                    >
                    </el-input>
                  </el-col>
                </el-form-item>

                <el-divider></el-divider>

                <template v-if="modules.banner && modules.banner.length > 0">
                  <div
                    class="chain_module"
                    v-for="(item, i) in modules.banner"
                    :key="i"
                  >
                    <i
                      class="el-icon-close chain_module_del"
                      @click="del_banneritem(m, i, item.id)"
                      title="删除"
                    ></i>
                    <div>
                      <el-tooltip
                        effect="dark"
                        :content="i == 0 ? '第一个无法上移' : '上移'"
                        placement="top-start"
                        style="font-size: 15px"
                      >
                        <i
                          class="el-icon-top turn-up"
                          @click="toCheckArrIndex(m, i, 'up')"
                        ></i>
                      </el-tooltip>
                      <el-tooltip
                        style="font-size: 15px; margin-left: 5px"
                        effect="dark"
                        :content="
                          i == modules.banner.length - 1
                            ? '最后一个无法下移'
                            : '下移'
                        "
                        placement="top-start"
                      >
                        <i
                          class="el-icon-bottom turn-down"
                          @click="toCheckArrIndex(m, i, 'down')"
                        ></i>
                      </el-tooltip>
                    </div>

                    <div class="fx" style="margin-left: 14px; flex: 1">
                      <uploadpic
                        :piclink="item.piclink"
                        :width="100"
                        :height="100"
                        :is_tip="false"
                        :real_width="100"
                        :real_height="160"
                        :is_more="false"
                        @send_pic="set_piclink($event, m, i)"
                      ></uploadpic>

                      <div class="chain_module_1" v-if="item.links == ''">
                        <LinkMenu
                          :index="i"
                          @sendRow="getSendRow($event, m, i)"
                          style="position: absolute; z-index: 1; opacity: 0"
                        >
                        </LinkMenu>
                        <div class="el-icon-plus"></div>
                        添加链接
                      </div>
                      <div class="chain_module_2" v-else>
                        <el-input
                          placeholder="请输入内容"
                          v-model="item.links"
                          size="mini"
                          style="width: 90%"
                        >
                          <template slot="prepend">{{
                            item.introduction
                          }}</template>
                        </el-input>
                        <p @click="del_links(m, i)">删除链接</p>
                      </div>
                    </div>
                  </div>
                </template>
                <div class="chain_module_add" @click="add_part(m)">
                  <i class="el-icon-plus"></i>
                </div>
              </el-form>
            </div>
          </div>
        </template>

        <!-- 会员卡片提示 -->
        <div class="chain_control" v-show="card_show" style="margin-top: 270px">
          <p>注：该区域为固定样式，如需修改请与客服沟通具体的修改内容</p>
        </div>

        <!-- 设置轮播 -->
        <div
          class="chain_control"
          v-show="carousel_show"
          style="margin-top: 30px"
        >
          <el-form class="tl" label-width="120px">
            <el-form-item label="是否显示：">
              <el-switch
                v-model="index_data.slide.is_show"
                active-color="#13ce66"
                inactive-color="#999999"
                class="hone_switch"
                :width="70"
                active-value="1"
                inactive-value="0"
              ></el-switch>
            </el-form-item>
            <upcard
              class="banner"
              @send_baner_id="get_banner_id"
              :data="index_data.slide.banner"
              cart="list_card"
            >
            </upcard>
          </el-form>
        </div>
      </el-row>
    </el-row>
    <div class="chain_add">
      <el-button :loading="$store.state.isLoading" @click="save_index">
        保存
      </el-button>
    </div>
  </div>
</template>

<script>
import upcard from "@/components/currency/IndexSet_upload.vue";
import HeadTitle from "@/components/currency/HeadTitle.vue";
import BannerShow from "@/components/plug/chain/index/banner_show";
import uploadpic from "@/components/page/pic/up_pic";
import LinkMenu from "@/components/currency/Link_menu.vue";
export default {
  components: {
    HeadTitle,
    upcard,
    BannerShow,
    uploadpic,
    LinkMenu,
  },
  data() {
    return {
      index_data: {
        slide: {
          banner: [],
        },
      },
      module_lists: [],
      del_banner: "",
      del_module: "",
      carousel_show: false,
      card_show: false,
    };
  },
  created() {
    this.get_index();
  },
  methods: {
    toCheckArrIndex(index, i, status) {
      var index2 = "";
      if (status == "up") {
        index2 = i - 1;
      } else {
        index2 = i + 1;
      }
      this.module_lists[index].banner[i] = this.module_lists[
        index
      ].banner.splice(index2, 1, this.module_lists[index].banner[i])[0];
    },
    set_piclink(pic, index, i) {
      this.$set(this.module_lists[index].banner[i], "piclink", pic);
    },
    del_links(index, i) {
      this.module_lists[index].banner[i].introduction = "";
      this.module_lists[index].banner[i].links = "";
    },
    getSendRow_1(row, index) {
      this.$store.dispatch("getShopsAll", { page: 1, page_size: 10 });
      var result = this.$fnc.getSendRow(row);
      if (result.title == "自定义链接") {
        this.module_lists[index].desc = "";
      } else {
        this.module_lists[index].desc = result.links;
      }
    },
    getSendRow(row, index, i) {
      this.$store.dispatch("getShopsAll", { page: 1, page_size: 10 });
      var result = this.$fnc.getSendRow(row);

      this.module_lists[index].banner[i].introduction = result.desc;
      if (result.title == "自定义链接") {
        this.module_lists[index].banner[i].links = "/";
      } else {
        this.module_lists[index].banner[i].links = result.links;
      }
    },
    del_part(id, i) {
      if (id != 0 && id != undefined) {
        this.del_module += id + "@";
      }
      this.module_lists.splice(i, 1);
    },
    del_banneritem(index, i, id) {
      if (id != 0 && id != undefined) {
        this.del_banner += id + "@";
      }
      this.module_lists[index].banner.splice(i, 1);
    },
    get_banner_id(item) {
      if (item.id != 0 && item.id != undefined) {
        this.del_banner += item.id + "@";
      }
    },
    control_show(item, i) {
      this.card_show = false;
      this.carousel_show = false;
      this.module_lists.forEach(function (item) {
        item.part_show = false;
      });

      if (item == "banner_show") {
        if (i == -1) {
          this.module_lists.push({
            id: "0",
            is_show: "1",
            part_show: true,
            title: "",
            title_en: "",
            style: "0",
            types: "module",
            sort: "10",
            banner: [],
          });
        } else {
          this.module_lists[i].part_show = true;
        }
      } else {
        this.$set(this, item, true);
      }
    },
    add_part(index) {
      this.module_lists[index].banner.push({
        id: "",
        cate: "",
        title: "",
        piclink: "",
        links: "",
        desc: "",
        sort: "0",
      });
    },
    get_index() {
      this.$api.getStation.chain_page_index({}).then((res) => {
        if (res.data.code == 200) {
          if (res.data.result.info && res.data.result.info.slide) {
            this.index_data.slide = res.data.result.info.slide;
          }
          if (res.data.result.module) {
            this.module_lists = res.data.result.module;
          }
        }
      });
    },
    save_index() {
      var temp = {};
      temp.slide = JSON.stringify(this.index_data.slide);
      temp.module = JSON.stringify(this.module_lists);
      temp.del_banner = this.del_banner;
      temp.del_module = this.del_module;
      this.$api.getStation.chain_page_saveedit(temp).then((res) => {
        if (res.data.code == 200) {
          this.$fnc.alertSuccess("修改成功");
          this.get_index();
        } else {
          this.$fnc.alertError(res.data.result);
        }
      });
    },
  },
};
</script>
<style lang="less" scoped>
.chain {
  min-height: 90%;
  padding: 20px 20px 80px;
  background: #fff;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
}
.chain_phone {
  width: 375px;
  min-height: 667px;
  background-color: #f4f4f4;
  margin-left: 50px;
  margin-top: 20px;
  position: relative;
  border: 1px solid #e2e2e2;
}
.hover_border {
  border: 1px dashed transparent;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}
.hover_border:hover {
  border: 1px dashed red;
}
.chain_control {
  margin-left: 20px;
  display: block;
  width: 650px;
  padding: 10px 10px 50px 10px;
  background-color: #f8f8f8;
  border: 1px solid #e2e2e2;
  border-radius: 5px;
  position: relative;
}
.chain_control::after {
  position: absolute;
  content: " ";
  top: 16px;
  left: -16px;
  display: block;
  width: 0;
  height: 0;
  border: 8px solid #f8f8f8;
  border-color: transparent #e0dbdb transparent transparent;
  z-index: 10;
}
.chain_carousel {
  width: 100%;
  height: 240px;
  i {
    font-size: 40px;
    color: #999;
    font-weight: bold;
    margin-bottom: 10px;
  }
  p {
    color: #999;
  }
}
.chain_card {
  width: 100%;
  padding: 10px 12px;
}
.chain_banner {
  width: 100%;
  min-height: 100px;
  i {
    font-size: 40px;
    color: #999;
    font-weight: bold;
    margin-bottom: 10px;
  }
  p {
    color: #999;
  }
}
.chain_module {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  font-size: 13px;
  margin: 15px auto;
  position: relative;
  .chain_module_1 {
    width: 100%;
    margin-left: 14px;
  }
  .chain_module_2 {
    width: 100%;
    margin-left: 14px;
    p {
      margin-top: 10px;
    }
  }
  .chain_module_del {
    position: absolute;
    top: 0;
    right: 5px;
    font-size: 20px;
  }
}
.chain_module_add {
  width: 90%;
  margin: 20px auto;
  height: 50px;
  background-color: #ddd;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 24px;
  color: #ffffff;
}
.del_modules {
  position: absolute;
  top: 12px;
  right: 16px;
  z-index: 1;
}
.chain_add {
  width: 100%;
  padding: 20px 0;
  background: #fff;
  border: 1px solid #e2e2e2;
}
</style>