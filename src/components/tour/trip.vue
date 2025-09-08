<template>
  <div class="bg_write" style="position:relative">
    <el-row>
      <el-col :span="24" class="content_title">
        <el-col :span="12">
          <HeadTitle></HeadTitle>
        </el-col>
      </el-col>
    </el-row>
    <el-row class="home">
      <el-col :span="24" class="home_box">
        <div class="phone">
          <div class="phone_header">
            <img src="./../../assets/img/home/phone_header.png" alt />
          </div>
          <div class="phone_body">
            <div class="phone_part" v-for="(part,k) in trip_list" :key="k">
              <div class="stroke_content" @click="edit_trip_btn(part,k)">
                <p class="stroke_title">
                  <span>D{{part.trip_day}}</span>
                  {{part.trip_title}}
                </p>
                <div v-if="part.today !== undefined && part.today.length >0">
                  <div class="stroke_box" v-for="(item,i) in part.today" :key="i">
                    <div class="stroke_box_top">
                      <i class="el-icon-bookmark"></i>
                      <p>{{item.trip_time}}</p>
                    </div>
                    <div class="stroke_box_bottom">
                      <div class="stroke_box_bottom_content">
                        <p>{{item.trip_title}}</p>
                        <p class="stroke_box_bottom_content_time" v-html="item.trip_content">
                         
                        </p>
                        <div class="stroke_box_bottom_content_img" v-if="item.trip_pic">
                          <img :src="$fnc.getImgUrl(item.trip_pic)" alt />
                          <div style="clear:both"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="stroke_control" v-show="part.is_show">
                  <div class="control_item control_sanjiao on">
                    <el-row
                      style="padding-top:10px;
                                            padding:  20px 0;
                                            background-color: rgb(243, 243, 243);
                                            border-radius: 10px;
                                            margin-bottom: 50px;"
                      v-if="part.today !== undefined && part.today.length >0"
                      v-for="(item,i) in part.today"
                      :key="i"
                    >
                      <el-col :span="18">
                        <addtrip @addtrip="rectrip($event,part)" :edit_form="item"></addtrip>
                      </el-col>
                      <el-col :span="6">
                        <el-col :span="24" class="tr pd_right_15 sizeColor_red">
                          <el-button
                            :loading="$store.state.isLoading"
                            type="danger"
                            size="small"
                            @click="del_part(item.id)"
                          >删除</el-button>
                        </el-col>
                      </el-col>
                    </el-row>
                    <el-row>
                      <div class="bg_con add_banner" @click="add_trip(k)">
                        <i class="el-icon-plus"></i>
                      </div>
                    </el-row>
                    <el-form></el-form>
                  </div>
                </div>
              </div>
              <p>
                <i class="el-icon-circle-close" style="font-size: 22px;color: #333333;" @click="del_part(part.id)"></i>
              </p>
            </div>
          </div>
          <div class="bg_con add_banner" @click="add_part">
            <i class="el-icon-plus"></i>
          </div>
        </div>
      </el-col>
    </el-row>
    <el-dialog
      :close-on-click-modal="false"
      title="添加行程日"
      class="rich_dia"
      center
      width="800px"
      :append-to-body="true"
      :visible.sync="dia_add_day"
    >
      <addday @addday_success="rec_addday"></addday>
    </el-dialog>
  </div>
</template>
<script>
import HeadTitle from "@/components/currency/HeadTitle.vue";
import addtrip from "@/components/tour/trip/add_trip";
import addday from "@/components/tour/trip/add_day";
export default {
  name: "tour_trip",
  data() {
    return {
      edit_form: {},
      dia_add_day: false,
      formLabelWidth: "120px",
      trip_list: []
    };
  },
  components: {
    addtrip,
    HeadTitle,
    addday
  },
  created() {
    this.get_trip();
  },
  methods: {
    rectrip(event, part) {
      console.log(event, part);
      var params = {};

      if (event.is_edit == true) {
        console.log("編輯 ");
        params.id = event.id;
        params.trip_id = part.id;
        params.pid = this.$route.query.id;
        params.trip_title = event.trip_title;
        params.trip_content = event.trip_content;
        params.trip_pic = event.trip_pic;
        params.trip_time = event.trip_time;
        this.$api.getPage.edit_triplist(params).then(res => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess("编辑成功");
            this.get_trip();
          } else {
            this.$fnc.alertError(res.data.result);
          }
        });
      } else {
        console.log("添加");
        params.trip_id = part.id;
        // params.trip_day = part.trip_day;
        params.pid = this.$route.query.id;
        params.trip_title = event.trip_title;
        params.trip_content = event.trip_content;
        params.trip_pic = event.trip_pic;
        params.trip_time = event.trip_time;
        this.$api.getPage.add_triplist(params).then(res => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess("添加成功");
            this.get_trip();
          } else {
            this.$fnc.alertError(res.data.result);
          }
        });
      }
    },
    add_trip(k) {
      this.trip_list[k].today.push({
        trip_time: "",
        trip_title: "",
        trip_content: "",
        trip_pic: ""
      });
    },
    edit_trip_btn(part, k) {
      this.trip_list.forEach(item => {
        item.is_show = false;
      });
      this.trip_list[k].is_show = true;
      this.trip_list.splice();
      this.part = this.edit_form;
    },
    rec_addday() {
      this.dia_add_day = false;
      this.get_trip();
    },
    add_part() {
      this.dia_add_day = true;
    },
    del_part(id) {
      var params = {};
      params.id = {};
      this.$swal({
        title: "您确定要删除这条信息吗",
        text: "删除后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要删除",
        cancelButtonText: "容我三思"
      }).then(willDelete => {
        if (willDelete.value) {
          this.$api.getPage.del_triplist({ id_str: id }).then(res => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了这条信息。", "success");
              this.get_trip();
            } else {
              this.$swal("删除失败！", res.data.result, "success");
              this.$fnc.alertError(res.data.result);
            }
          });
        }
      });
    },
    get_trip() {
      this.$api.getPage.get_triplist({ id: this.$route.query.id }).then(res => {
        if (res.data.code == 200) {
          this.trip_list = res.data.result;
          if (this.trip_list != undefined && this.trip_list.length > 0) {
            this.trip_list.forEach((item, i) => {
              if (i == 0) {
                item.is_show = true;
              } else {
                item.is_show = false;
              }
            });
            this.trip_list.splice();
          }
        } else {
          this.$fnc.alertError(res.data.result);
        }
      });
    }
  }
};
</script>
<style scoped>
.home {
  padding: 20px 20px 22px;
  background: #fff;
  margin-bottom: 80px;
}
.home_box {
  width: 100%;
  display: flex;
  flex-flow: column;
  justify-content: flex-start;
  min-height: 90vh;
}
.phone {
  width: 375px;
  background-color: #f4f4f4;
  margin-left: 50px;
  margin-top: 50px;
  position: relative;
  border: 1px solid #e2e2e2;
}
.phone_top {
  width: 100%;
  /* height: auto !important; */
}
.phone_header {
  width: 100%;
  height: 75px;
  position: relative;
  border: 1px solid transparent;
}

.phone_header img {
  width: 100%;
}
.phone_part {
  width: 100%;
  position: relative;
  background-color: #ffffff;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  border: 1px solid transparent;
  padding-bottom: 15px;
}

.stroke_content {
  width: 92%;
  padding-left: 15px;
}
.phone_part:hover {
  border: 1px dashed red;
}
.phone_part > p {
  width: 5%;
  display: flex;
  justify-content: flex-start;
  align-items: center;
}
.stroke_title {
  width: 100%;
  font-size: 14px;
  color: #222222;
  line-height: 24px;
  padding-bottom: 5px;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  text-align: left;
}
.stroke_title span {
  font-size: 20px;
  font-weight: bold;
  color: #222222;
  padding-right: 5px;
}
.stroke_box {
  width: 100%;
  display: flex;
  flex-flow: column;
  justify-content: flex-start;
  align-items: center;
  position: relative;
}
.stroke_box_top {
  width: 100%;
  display: flex;
  flex-wrap: nowrap;
  justify-content: flex-start;
  align-items: center;
}


.stroke_box_top > p {
  width: 90%;
  font-size: 14px;
  padding-left: 10px;
  font-weight: bold;
  line-height: 22px;
  text-align: left;
}
.stroke_box_bottom {
  width: 94%;
  border-left: 1px dashed #bccfeb;
  display: flex;
  justify-content: flex-end;
}
.stroke_box_bottom_content {
  width: 94%;
  font-size: 12px;
  color: #666666;
  padding-bottom: 15px;
  text-align: left;
}
.stroke_box_bottom_content p {
  width: 100%;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  line-height: 22px;
}
.stroke_box_bottom_content_time {
  font-size: 10px;
}

.stroke_box_bottom_content_img {
  width: auto;
  padding-top: 10px;
}
.stroke_box_bottom_content_img img {
  min-width: 30%;
  max-width: 100%;
  /* background-color: #f5f8fe; */
  /* border: 1px solid #a4c0f9; */
  border-radius: 5px;
  /* padding: 10px; */
  float: left;
}
.stroke_control {
  position: absolute;
  left: 400px;

  top: 0;
}
.control_item {
  position: absolute;
  width: 630px;
  padding: 30px 30px 80px 30px;
  background-color: #f8f8f8;
  border: 1px solid #e2e2e2;

  border-radius: 5px;
  /* margin-top: 65px; */
}
.control_sanjiao::after {
  position: absolute;
  content: " ";
  top: 16px;
  left: -16px;
  display: block;
  width: 0;
  height: 0;
  border: 8px solid #f8f8f8;
  border-color: transparent #e0dbdb transparent transparent;
  z-index: 111;
}
.transitionBody > div {
  overflow: auto !important;
}
</style>
