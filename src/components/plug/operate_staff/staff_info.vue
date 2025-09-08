<template>
  <div style="
      padding: 0px 20px 20px;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
    " class="tl">
    <div class="fx user_edit_card">
      <img style="
          width: 50px;
          height: 50px;
          margin-right: 12px;
          border-radius: 50%;
        " :src="imgError(info.avatar)" />
      <div>
        <p class="mar_bottom_5">
          <b style="font-size: 16px">{{ info.name }}</b>
          <el-tag type="" effect="plain" size="mini" class="mar_lf_10">
            所属店铺：{{ info.extract_title }}
          </el-tag>
          <el-tag type="warning" effect="plain" size="mini" class="mar_lf_10">
            {{ info.work_time || "A" }}班
          </el-tag>
          <el-tag type="success" effect="plain" size="mini" class="mar_lf_10">
            下级员工{{ info.staff_num || 0 }}名
          </el-tag>
          <el-tag type="danger" effect="plain" size="mini" class="mar_lf_10" v-if="info.director > 0">
            所属主管：{{
              director_name || info.director_nick || info.director_user
            }}
          </el-tag>
          <el-tag type="danger" effect="plain" size="mini" class="mar_lf_10" v-else>
            无所属主管
          </el-tag>
        </p>
        <p style="color: #999999">
          <span>
            联系方式：<span id="tel">{{ info.tel || "---" }}</span>
            <i class="el-icon-document-copy" style="font-size: 14px; padding-left: 6px" @click="copy_tjm('tel')"></i>
          </span>
          <span class="mar_lf_15">关联账号：{{ info.username || "---" }}</span>
          <span class="mar_lf_15">关联昵称：{{ info.nickname || "---" }}</span>
        </p>
      </div>
      <div class="fx user_edit_card_1">
        <p v-if="info.entry_time > 0">入职时间：{{ info.entry_time | getTimeFormat2 }}</p>
        <p v-else>入职时间：---</p>
        <p v-if="info.birthday > 0">生日：{{ info.birthday | getTimeFormat2 }}</p>
        <p v-else>生日：---</p>
      </div>
    </div>

    <el-tabs v-model="acIndex" @tab-click="handleClick">
      <el-tab-pane label="员工信息" name="1"></el-tab-pane>
      <el-tab-pane label="本月薪资明细" name="2"></el-tab-pane>
      <el-tab-pane label="累计薪资" name="3"></el-tab-pane>
      <el-tab-pane label="线索信息" name="4"></el-tab-pane>
    </el-tabs>

    <div class="usr_edit_over">
      <!-- 员工信息 -->
      <template v-if="acIndex == 1">
        <div class="fx" style="margin: 10px 0 20px">
          <div class="user_edit_tit">员工信息</div>
          <div></div>
        </div>

        <el-row class="tl user_edit_info">
          <el-form label-width="140px">
            <el-col :span="12">
              <el-form-item label="身份证号码：">
                {{ info.card || "----" }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="学历：">
                {{ info.education || "----" }}
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="家庭住址：">
                {{ info.address || "----" }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="本月业绩总额：">
                {{ info.yeji_1 || 0 }}
                <template v-if="info.yeji_1 > 0 || info.yeji_2 > 0">
                  <span class="mar_lf_10" style="color: #67c23a" v-if="info.yeji_1 >= info.yeji_2">
                    <i class="el-icon-caret-top"></i>
                    <small>
                      {{
                        (((info.yeji_1 - info.yeji_2) / info.yeji_1) * 100)
                        | keepTwoNum
                      }}%
                    </small>
                  </span>
                  <span class="mar_lf_10" style="color: #f56c6c" v-else>
                    <i class="el-icon-caret-bottom"></i>
                    <small>
                      {{
                        (((info.yeji_2 - info.yeji_1) / info.yeji_2) * 100)
                        | keepTwoNum
                      }}%
                    </small>
                  </span>
                </template>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="上月业绩总额：">
                {{ info.yeji_2 || 0 }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="本月薪资：">
                {{ info.wages_1 || 0 }}
                <template v-if="info.wages_1 > 0 || info.wages_2 > 0">
                  <span class="mar_lf_10" style="color: #67c23a" v-if="info.wages_1 >= info.wages_2">
                    <i class="el-icon-caret-top"></i>
                    <small>
                      {{
                        (((info.wages_1 - info.wages_2) / info.wages_1) * 100)
                        | keepTwoNum
                      }}%
                    </small>
                  </span>
                  <span class="mar_lf_10" style="color: #f56c6c" v-else>
                    <i class="el-icon-caret-bottom"></i>
                    <small>
                      {{
                        (((info.wages_2 - info.wages_1) / info.wages_2) * 100)
                        | keepTwoNum
                      }}%
                    </small>
                  </span>
                </template>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="上月薪资：">
                {{ info.wages_2 || 0 }}
              </el-form-item>
            </el-col>
          </el-form>
        </el-row>
      </template>
      <!-- 本月薪资明细 -->
      <template v-if="acIndex == 2">
        <div class="fx" style="margin: 10px 0 20px">
          <div class="user_edit_tit">本月薪资明细</div>
          <div></div>
        </div>
        <el-row class="tl user_edit_info">
          <el-form>
            <el-col :span="12">
              <el-form-item label="底薪工资：">
                {{ info.base_salary | keepTwoNum }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="绩效薪资：">
                {{ wages_lists.all_money | keepTwoNum }}
              </el-form-item>
            </el-col>
          </el-form>
        </el-row>
        <el-row class="tl user_edit_info">
          <el-table ref="multipleTable" :data="wages_lists.data" stripe v-loading="loading_1" tooltip-effect="dark"
            style="width: 99%">
            <el-table-column label="订单号" min-width="120">
              <template slot-scope="scope">
                {{ scope.row.oid_cn || "----" }}
              </template>
            </el-table-column>
            <el-table-column label="类型" min-width="120">
              <template slot-scope="scope">
                {{ scope.row.iden_cn }}
              </template>
            </el-table-column>
            <el-table-column label="金额" min-width="120">
              <template slot-scope="scope">
                {{ scope.row.types == 1 ? "+" : "-" }}
                {{ scope.row.money | keepTwoNum }}
              </template>
            </el-table-column>
            <el-table-column label="时间" min-width="130">
              <template slot-scope="scope">
                {{ scope.row.created_time | getTimeFormat }}
              </template>
            </el-table-column>
          </el-table>
          <el-col :span="24" class="tr mar_top_15">
            <el-pagination small :hide-on-single-page="true" layout="prev, pager, next" :total="wages_lists.all_num"
              @current-change="current_wages">
            </el-pagination>
          </el-col>
        </el-row>
      </template>
      <!-- 累计薪资 -->
      <template v-if="acIndex == 3">
        <div class="fx" style="margin: 10px 0 20px">
          <div class="user_edit_tit">累计薪资</div>
          <div></div>
        </div>
        <el-row class="tl user_edit_info">
          <el-form>
            <el-col :span="12">
              <el-form-item label="累计薪资：">
                {{ wages_lists.all_money | keepTwoNum }}
              </el-form-item>
            </el-col>
          </el-form>
        </el-row>
        <el-row class="tl user_edit_info">
          <el-table ref="multipleTable" :data="wages_lists.data" stripe v-loading="loading_1" tooltip-effect="dark"
            style="width: 99%">
            <el-table-column label="订单号" min-width="120">
              <template slot-scope="scope">
                {{ scope.row.oid_cn || "----" }}
              </template>
            </el-table-column>
            <el-table-column label="类型" min-width="120">
              <template slot-scope="scope">
                {{ scope.row.iden_cn }}
              </template>
            </el-table-column>
            <el-table-column label="金额" min-width="120">
              <template slot-scope="scope">
                {{ scope.row.types == 1 ? "+" : "-" }}
                {{ scope.row.money | keepTwoNum }}
              </template>
            </el-table-column>
            <el-table-column label="备注" min-width="120">
              <template slot-scope="scope">
                {{ scope.row.remark || "----" }}
              </template>
            </el-table-column>
            <el-table-column label="时间" min-width="130">
              <template slot-scope="scope">
                {{ scope.row.created_time | getTimeFormat }}
              </template>
            </el-table-column>
          </el-table>
          <el-col :span="24" class="tr mar_top_15">
            <el-pagination small :hide-on-single-page="true" layout="prev, pager, next" :total="wages_lists.all_num"
              @current-change="current_wages">
            </el-pagination>
          </el-col>
        </el-row>
      </template>
      <!-- 线索信息 -->
      <template v-if="acIndex == 4">
        <div class="fx" style="margin: 10px 0 20px">
          <div class="user_edit_tit">线索信息</div>
          <div></div>
        </div>
        <el-row class="tl user_edit_info">
          <el-form label-width="140px">
            <el-col :span="12">
              <el-form-item label="总线索量：">
                {{ info.zxsl }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="当前跟进量：">
                {{ info.dqgjl }}
              </el-form-item>
            </el-col>

            <el-col :span="12">
              <el-form-item label="跟进备注量：">
                {{ info.gjbzl }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="客均跟进次数：">
                {{ info.kjgc }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="平均跟进周期：">
                {{ info.gjzq }}
              </el-form-item>
            </el-col>
          </el-form>
        </el-row>
        <el-row class="tl user_edit_info">
          <el-table ref="multipleTable" :data="wages_lists.data" stripe v-loading="loading_1" tooltip-effect="dark"
            style="width: 99%">
            <el-table-column label="用户信息" min-width="180">
              <template slot-scope="scope">
                <div class="fx" style="justify-content: flex-start">
                  <div class="tc" style="margin-right: 20px">
                    <img style="width: 50px; height: 50px" :src="imgError(scope.row.avatar)" class="user_img" />
                    <span>{{ scope.row.rating_cn || "---" }}</span>
                  </div>
                  <div class="user_table">
                    <p>
                      <span>账号/手机号：</span>
                      <small>{{ scope.row.username || "---" }}</small>
                    </p>
                    <p>
                      <span>昵称：</span>
                      <small>{{ scope.row.nickname || "---" }}</small>
                    </p>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="推荐人信息" min-width="120">
              <template slot-scope="scope">
                <p v-if="scope.row.tid > 0">{{ scope.row.tid_cn || "---" }}</p>
                <p v-else>无推荐人</p>
              </template>
            </el-table-column>
            <el-table-column label="跟进次数" min-width="80">
              <template slot-scope="scope">
                {{ scope.row.gjcs }}
                <el-tag size="mini" class="mar_lf_10" @click="showRecord(scope.row)"
                  v-if="scope.row.gjcs > 0">查看</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="注册时间" min-width="130">
              <template slot-scope="scope">
                {{ scope.row.created_time | getTimeFormat }}
              </template>
            </el-table-column>
          </el-table>
          <el-col :span="24" class="tr mar_top_15">
            <el-pagination small :hide-on-single-page="true" layout="prev, pager, next" :total="wages_lists.all_num"
              @current-change="current_wages">
            </el-pagination>
          </el-col>
        </el-row>
      </template>
    </div>

    <el-dialog :close-on-click-modal="false" title="跟进备注" :modal-append-to-body="false" :visible.sync="show_record"
      class="tl size_13" width="800px" :modal="false">
      <el-row class="tl user_edit_info">
        <el-table ref="multipleTable" :data="record_lists.data" stripe v-loading="loading_2" tooltip-effect="dark"
          style="width: 99%">
          <el-table-column label="跟进备注" min-width="160">
            <template slot-scope="scope">
              {{ scope.row.record }}
            </template>
          </el-table-column>
          <el-table-column label="跟进时间" min-width="130">
            <template slot-scope="scope">
              {{ scope.row.created_time | getTimeFormat }}
            </template>
          </el-table-column>
        </el-table>
        <el-col :span="24" class="tr mar_top_15">
          <el-pagination small :hide-on-single-page="true" layout="prev, pager, next" :total="record_lists.all_num"
            @current-change="current_record">
          </el-pagination>
        </el-col>
      </el-row>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props: {
    editInfo: Object,
  },
  data() {
    return {
      info: {},
      acIndex: "1",
      loading_1: false,
      page_1: 1,
      wages_lists: [],
      show_record: false,
      record_info: {},
      loading_2: false,
      record_lists: [],
    };
  },
  mounted() {
    this.getDetails();
  },
  methods: {
    current_record(val) {
      this.loading_2 = true;
      var params = {};
      params.id = this.record_info.uid;
      params.staff_id = this.record_info.operator_id;
      params.page = val;

      this.$api.getStation.staff_record_lists(params).then((res) => {
        if (res.data.code == 200) {
          this.record_lists = res.data.result;
          this.show_record = true;
        } else {
          this.$fnc.alertError(res.data.result);
        }
        this.loading_2 = false;
      });
    },
    showRecord(val) {
      this.record_info = val;

      this.loading_2 = true;
      var params = {};
      params.id = this.record_info.uid;
      params.staff_id = this.record_info.operator_id;
      params.page = 1;

      this.$api.getStation.staff_record_lists(params).then((res) => {
        if (res.data.code == 200) {
          this.record_lists = res.data.result;
          this.show_record = true;
        } else {
          this.$fnc.alertError(res.data.result);
        }
        this.loading_2 = false;
      });
    },
    current_wages(val) {
      this.page_1 = val;
      this.staff_wages_lists();
    },
    staff_wages_lists() {
      this.loading_1 = true;
      var params = {};
      params.id = this.editInfo.uid || this.info.uid;
      params.page = this.page_1;
      params.page_size = this.page_size_1;

      var apiNmae = "staff_wages_lists";
      if (this.acIndex == 3) {
        apiNmae = "staff_money_lists";
      } else if (this.acIndex == 4) {
        apiNmae = "staff_operator_lists";
      }

      this.$api.getStation[apiNmae](params).then((res) => {
        if (res.data.code == 200) {
          this.wages_lists = res.data.result;
        } else {
          this.$fnc.alertError(res.data.result);
        }
        this.loading_1 = false;
      });
    },
    handleClick(tab) {
      if (tab.name == 2 || tab.name == 3 || tab.name == 4) {
        this.page_1 = 1;
        this.staff_wages_lists();
      }
    },
    copy_tjm(id) {
      var dom = document.getElementById(id);
      var span = dom.innerText;
      var oInput = document.createElement("input");
      oInput.value = span;
      document.body.appendChild(oInput);
      oInput.select();
      document.execCommand("Copy");
      oInput.className = "oInput";
      oInput.style.display = "none";
      this.$message.success("复制成功");
    },
    imgError(item) {
      if (!item) {
        return require("@/assets/img/default_head.png");
      }
      if (item.indexOf("http") >= 0) {
        return item;
      } else if (item.indexOf("api") >= 0) {
        return item;
      } else {
        return "/api/" + item;
      }
    },
    getDetails() {
      if (!this.editInfo.id) {
        this.$fnc.alertError("ID缺失！");
        return false;
      }
      var params = {};
      params.id = this.editInfo.id;
      this.$api.getStation.operate_staff_edit(params).then((res) => {
        if (res.data.code == 200) {
          this.info = res.data.result;
        } else {
          this.$fnc.alertError(res.data.result);
        }
      });
    },
  },
};
</script>

<style lang="less" scoped>
.user_edit_card {
  width: 100%;
  margin-bottom: 15px;
  justify-content: flex-start;
  background: #f9f9f9;
  border-radius: 8px;
  padding: 12px;
  flex-wrap: wrap;

  .user_edit_card_1 {
    width: 100%;
    margin-top: 15px;
    padding: 10px 0 0;
    border-top: 1px dashed #d1d1d1;
    font-size: 13px;
  }
}

.user_edit_tit {
  font-size: 15px;
  font-weight: bold;
  border-left: 4px solid #409eff;
  padding-left: 6px;
}

.user_edit_icon {
  font-size: 13px;
  color: #409eff;
  margin-left: 20px;
  cursor: pointer;

  i {
    margin-right: 6px;
  }
}

.user_edit_icon:hover {
  color: #59698d;
}

.user_edit_info {
  width: 100%;

  /deep/.el-form-item__label {
    color: #999999;
    font-size: 13px;
    padding: 0 5px 0 0;
    line-height: 20px;
  }

  /deep/.el-form-item__content {
    font-size: 13px;
    color: #000000;
    line-height: 20px;
  }

  .el-form-item {
    margin-bottom: 15px;
  }
}

.user_edit_edit {
  width: 100%;

  /deep/.el-form-item__label {
    color: #999999;
    font-size: 13px;
    padding: 0 5px 0 0;
  }

  /deep/.el-form-item__content {
    font-size: 13px;
    color: #000000;
  }

  .el-form-item {
    margin-bottom: 10px;
  }
}

.user_edit_timeline {
  width: 100%;

  >div {
    width: 100%;
    justify-content: flex-start;
    align-items: flex-start;
    padding-bottom: 30px;
    position: relative;
    z-index: 1;

    .timeline_line {
      position: absolute;
      border-left: 2px solid #cecece;
      bottom: -60px;
      height: 100%;
      left: 26px;
      z-index: 0;
    }

    .timeline_dot {
      width: 60px;
      height: 60px;
      background: #ffffff;
      border: 1px dashed #cecece;
      flex-direction: column;
      justify-content: center;
      border-radius: 6px;

      >p:nth-of-type(1) {
        font-size: 24px;
        font-weight: bold;
        color: #409eff;
      }

      >p:nth-of-type(2) {
        font-size: 12px;
        color: #999999;
      }
    }

    .timeline_con {
      width: 100%;
      padding-left: 20px;
      min-height: 60px;

      >p {
        width: 100%;
        justify-content: flex-start;

        >img {
          width: 26px;
          height: 26px;
          border-radius: 100%;
          margin-right: 10px;
        }

        >small {
          margin-left: 10px;
        }
      }

      >img {
        width: 100px;
        height: 100px;
        object-fit: cover;
        margin-top: 15px;
      }
    }
  }
}

.tab_div {
  font-size: 12px;
}

.usr_edit_over {
  width: 100%;
  overflow-y: auto;
}

.usr_edit_over::-webkit-scrollbar {
  display: none;
}

.user_edit_staff {
  width: 100%;
  border: 1px solid #dedede;

  >p {
    width: 100%;
    padding: 10px 14px;
    font-size: 17px;
    font-weight: bold;
    border-bottom: 1px solid #dedede;
  }

  >div {
    width: 100%;
    padding: 10px 0;
    position: relative;

    .line {
      position: absolute;
      border-top: 1px dashed #c0c4cc;
      top: 22px;
      left: 14px;
      right: 10px;
      z-index: 0;
    }

    >div {
      align-items: flex-start;
      justify-content: center;
      line-height: 1.6;
      position: relative;
      z-index: 1;
      padding: 0 10px;
      background: #ffffff;

      &:first-child {
        justify-content: flex-start;
      }

      &:last-child {
        justify-content: flex-end;
      }

      img {
        width: 22px;
        height: 22px;
        border-radius: 50%;
      }

      >div {
        padding-left: 8px;

        p:nth-of-type(1) {
          font-size: 15px;
          font-weight: bold;
        }

        p:nth-of-type(2) {
          font-size: 12px;
          color: #999999;
        }
      }
    }
  }
}
</style>