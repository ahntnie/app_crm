<template>
  <div>
    <tableComponents
      :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="getSearch"
      :searchData="searchData"
      :isHaveExport="false"
      @toAdd="saveBtn()"
    >
      <template slot="table">
        <el-table
          ref="multipleTable"
          :data="list.data"
          header-row-class-name="head_color"
          stripe
          v-loading="loading"
          tooltip-effect="dark"
          style="width: 99.9%"
          row-key="id"
        >
          <el-table-column label="班次名称" min-width="130">
            <template slot-scope="scope">
              {{ scope.row.title }}
            </template>
          </el-table-column>

          <el-table-column label="排班月份" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.month | getTimeFormat3 }}
            </template>
          </el-table-column>

          <el-table-column label="排班日期" min-width="100">
            <template slot-scope="scope">
              <!-- <div v-for="(item, i) in toArr(scope.row.day)" :key="i">
                <p>{{ item }}</p>
              </div> -->
              <el-button
                size="mini"
                :loading="$store.state.isLoading"
                type="primary"
                @click="saveBtn2(scope.row)"
              >
                查看
              </el-button>
            </template>
          </el-table-column>

          <el-table-column label="上下班时间" min-width="100">
            <template slot-scope="scope">
              <div v-for="(item, i) in toArr(scope.row.clock)" :key="i">
                <p>{{ item }}</p>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="排班人员" min-width="120">
            <template slot-scope="scope">
              <div v-if="scope.row.user_name">
                {{ scope.row.user_name }}
              </div>
              <div v-else>无</div>
            </template>
          </el-table-column>

          <el-table-column label="补卡" min-width="120">
            <template slot-scope="scope">
              <p>是否允许补卡：{{ scope.row.is_repair == 1 ? "是" : "否" }}</p>
              <p>允许补卡次数：{{ scope.row.repair_num }}</p>
            </template>
          </el-table-column>

          <el-table-column label="生效时间" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.effect_time | getTimeFormat2 }}
            </template>
          </el-table-column>

          <el-table-column label="添加时间" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.created_time | getTimeFormat }}
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="160">
            <template slot-scope="scope">
              <el-button
                size="mini"
                :loading="$store.state.isLoading"
                type="primary"
                @click="saveBtn(scope.row)"
              >
                编辑
              </el-button>
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                @click="deleteNews(scope.row.id)"
                type="danger"
              >
                删除
              </el-button>
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                @click="saveBtn1(scope.row)"
                type="warning"
              >
                复制
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog
      :close-on-click-modal="false"
      :title="editInfo.id ? '编辑' : '添加'"
      class="tl size_13"
      width="800px"
      :visible.sync="show_edit"
    >
      <el-form label-width="120px">
        <el-form-item label="班次名称：">
          <el-col :span="18">
            <el-input
              v-model="editInfo.title"
              size="small"
              placeholder="例：【2022-6】白班班次"
            >
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="排班月份：">
          <el-col :span="18">
            <el-date-picker
              v-model="editInfo.month"
              type="month"
              value-format="timestamp"
              size="small"
              placeholder="请选择班次月份"
            >
            </el-date-picker>
          </el-col>
        </el-form-item>

        <el-form-item label="排班日期：">
          <el-col :span="20">
            <el-button size="small" @click="setCalendar">编辑排班</el-button>
          </el-col>
        </el-form-item>

        <el-form-item label="上下班时间：">
          <el-col :span="24" v-for="(clock, c) in editInfo.clock" :key="c">
            <el-col :span="16">
              <el-time-picker
                is-range
                style="width: 100%"
                size="small"
                v-model="clock.tiem"
                range-separator="-"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                placeholder="请选择上下班时间"
                value-format="HH:mm"
              >
              </el-time-picker>
            </el-col>
            <el-col :span="4" :offset="1">
              <el-button size="mini" type="danger" @click="delClock(c)">
                删除
              </el-button>
            </el-col>
          </el-col>
          <el-col :span="24">
            <el-button size="small" @click="setClock">添加时间</el-button>
          </el-col>
        </el-form-item>

        <el-form-item label="排班人员">
          <el-col :span="18">
            <el-select v-model="editInfo.user" multiple size="small">
              <el-option
                v-for="(item, i) in operate_staff"
                :key="i"
                :label="item.name + '[' + item.tel + ']'"
                :value="item.id"
              >
              </el-option>
            </el-select>
          </el-col>
        </el-form-item>

        <el-form-item label="WIFI名称：">
          <el-col :span="18">
            <el-input
              v-model="editInfo.wifi"
              size="small"
              placeholder="请填写打卡的WIFI名称"
            >
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="IP地址：">
          <el-col :span="18">
            <el-input
              v-model="editInfo.ip"
              size="small"
              placeholder="请填写打卡的IP地址"
            >
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="是否允许补卡：">
          <el-col :span="18">
            <el-radio-group v-model="editInfo.is_repair">
              <el-radio label="0">否</el-radio>
              <el-radio label="1">是</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>

        <el-form-item label="允许补卡次数：" v-if="editInfo.is_repair == 1">
          <el-col :span="18">
            <el-input
              v-model="editInfo.repair_num"
              size="small"
              placeholder="请填写允许补卡次数"
            >
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="生效时间：">
          <el-col :span="18">
            <el-radio-group v-model="editInfo.effect">
              <el-radio label="0">即刻生效</el-radio>
              <el-radio label="1">次日生效</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>

        <div class="tc">
          <el-button
            :loading="$store.state.isLoading"
            size="small"
            type="primary"
            @click="subBtn"
          >
            确定
          </el-button>
        </div>
      </el-form>
    </el-dialog>

    <el-dialog
      :close-on-click-modal="false"
      title="设置排班日期"
      class="tl size_13"
      width="800px"
      :visible.sync="show_edits1"
    >
      <el-row v-if="show_edits1">
        <el-col :span="20">
          <Calendar
            :now="false"
            ref="calendar"
            :responsive="true"
            :multi="true"
            :events="calendarDate"
            :begin="begin_time"
            :value="editInfo.day"
            :end="end_time"
            @select="select"
          ></Calendar>
        </el-col>
      </el-row>
      <div class="tc" style="margin-top: 20px">
        <el-button
          :loading="$store.state.isLoading"
          size="small"
          type="primary"
          @click="subBtn"
        >
          确定
        </el-button>
      </div>
    </el-dialog>

    <el-dialog
      :close-on-click-modal="false"
      title="设置排班日期"
      class="tl size_13"
      width="800px"
      :visible.sync="show_edits"
    >
      <el-row v-if="show_edits">
        <el-col :span="20">
          <Calendar
            :now="false"
            ref="calendar"
            :responsive="true"
            :multi="true"
            :events="calendarDate"
            :begin="begin_time"
            :value="editInfo.day"
            :end="end_time"
            @select="select"
          ></Calendar>
        </el-col>
      </el-row>
      <div class="tc" style="margin-top: 20px">
        <el-button
          :loading="$store.state.isLoading"
          size="small"
          type="primary"
          @click="show_edits = false"
        >
          确定
        </el-button>
      </div>
    </el-dialog>

    <el-dialog
      :close-on-click-modal="false"
      title="设置排班人员"
      class="tl size_13"
      width="700px"
      :visible.sync="show_xz"
    >
      <el-row>
        <el-col :span="24">
          <el-checkbox-group v-model="editInfo.user">
            <el-checkbox
              style="margin: 10px"
              :label="item.id"
              border
              v-for="(item, i) in operate_staff"
              :key="i"
            >
              <p>{{ item.name }}[{{ item.tel }}]</p>
            </el-checkbox>
          </el-checkbox-group>
        </el-col>
      </el-row>
      <div class="tc" style="margin-top: 20px">
        <el-button
          :loading="$store.state.isLoading"
          size="small"
          type="primary"
          @click="show_xz = false"
        >
          确定
        </el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import Calendar from "mpvue-calendar";
import "mpvue-calendar/src/browser-style.css";
import { workTimeSearchData } from "../../../assets/js/searchData/searchData";
export default {
  data() {
    return {
      searchData: workTimeSearchData,
      loading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      searchAll: {},
      editInfo: {},
      show_edit: false,
      //日历
      show_edits: false,
      show_edits1: false,
      calendarDate: {},
      begin_time: [],
      end_time: [],
      calendar_days: [],
      show_xz: false,
      operate_staff: [],
    };
  },
  components: {
    Calendar,
  },
  methods: {
    toArr(val) {
      try {
        if (val) {
          var vals = JSON.parse(JSON.stringify(val));
          console.log("xxxx", vals.split("@"));
          return vals.split("@");
        }
        return [];
      } catch (error) {
        return [];
      }
    },
    setCalendar() {
      if (
        !this.editInfo.month ||
        this.editInfo.month == "" ||
        this.editInfo.month == 0
      ) {
        this.$fnc.alertError("请选择排班月份");
        return;
      }

      var selTime = this.getTimeFormat(this.editInfo.month);
      if (!this.editInfo.day || this.editInfo.day.length == 0) {
        this.editInfo.day = [[selTime.Y, selTime.M, selTime.D]];
      }
      this.begin_time = [selTime.Y, selTime.M, 1];
      this.end_time = [
        selTime.Y,
        selTime.M,
        new Date(selTime.Y, selTime.M, 0).getDate(),
      ];
      console.log(this.editInfo);
      this.show_edits = true;
    },
    getTimeFormat(time) {
      time = time + "";
      var date = "";
      if (time.length >= 13) {
        date = new Date(parseInt(time));
      } else {
        date = new Date(parseInt(time + "000"));
      }
      var Y = date.getFullYear();
      var M = date.getMonth() + 1;
      var D = date.getDate();
      return {
        Y: Y,
        M: M,
        D: D,
      };
    },
    select(val) {
      console.log(val);
      this.editInfo.day = val;
    },
    subBtn() {
      var params = JSON.parse(JSON.stringify(this.editInfo)) || {};
      if (params.day) {
        params.day = params.day.join("@");
      }
      if (params.month) {
        params.month = this.$fnc.phptime(params.month);
      }
      if (params.clock) {
        var clock = [];
        for (let i of params.clock) {
          if (i.tiem) {
            clock.push(i.tiem.join("-"));
          }
        }
        if (clock) {
          params.clock = clock.join("@");
        }
      }
      if (params.user) {
        params.user = JSON.stringify(params.user);
      }
      console.log(params);
      if (params.id) {
        this.$api.getStation.work_time_saveedit(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "修改成功" });
            this.show_edit = false;
            this.show_edits1 = false;
            this.getNewsAll();
          } else {
            this.$fnc.alertError(res.data.result);
          }
        });
      } else {
        this.$api.getStation.work_time_saveadd(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "添加成功" });
            this.show_edit = false;
            this.getNewsAll();
          } else {
            this.$fnc.alertError(res.data.result);
          }
        });
      }
    },
    delClock(i) {
      this.editInfo.clock.splice(i, 1);
    },
    setClock() {
      this.editInfo.clock.push({ tiem: "" });
    },
    saveBtn1(val) {
      this.editInfo = JSON.parse(JSON.stringify(val));
      if (this.editInfo.id) {
        delete this.editInfo.id;
      }
      if (this.editInfo.day) {
        var days = this.editInfo.day.split("@");
        var day = [];
        for (let i of days) {
          var arr = i.split(",");
          for (let a in arr) {
            arr[a] = Number(arr[a]);
          }
          console.log(arr);
          day.push(arr);
        }
        this.editInfo.day = day;
      } else {
        this.editInfo.day = [];
      }
      if (this.editInfo.user) {
        this.editInfo.user = JSON.parse(this.editInfo.user);
      } else {
        this.editInfo.user = [];
      }
      if (this.editInfo.month) {
        this.editInfo.month = this.$fnc.vuetime(this.editInfo.month);
      }
      if (this.editInfo.clock) {
        var news = [];
        var clock = this.editInfo.clock.split("@");
        if (clock) {
          for (let c in clock) {
            if (clock[c]) {
              var arr = clock[c].split("-");
              news.push({ tiem: arr });
            }
          }
          this.editInfo.clock = news;
        }
      } else {
        this.editInfo.clock = [];
      }
      this.show_edit = true;
    },
    saveBtn2(val) {
      this.editInfo = JSON.parse(JSON.stringify(val));
      this.editInfo = JSON.parse(JSON.stringify(val));
      if (this.editInfo.day) {
        var days = this.editInfo.day.split("@");
        var day = [];
        for (let i of days) {
          var arr = i.split(",");
          for (let a in arr) {
            arr[a] = Number(arr[a]);
          }
          console.log(arr);
          day.push(arr);
        }
        this.editInfo.day = day;
      } else {
        this.editInfo.day = [];
      }
      if (this.editInfo.user) {
        this.editInfo.user = JSON.parse(this.editInfo.user);
      } else {
        this.editInfo.user = [];
      }
      if (this.editInfo.month) {
        this.editInfo.month = this.$fnc.vuetime(this.editInfo.month);
      }
      if (this.editInfo.clock) {
        var news = [];
        var clock = this.editInfo.clock.split("@");
        if (clock) {
          for (let c in clock) {
            if (clock[c]) {
              var arr = clock[c].split("-");
              news.push({ tiem: arr });
            }
          }
          this.editInfo.clock = news;
        }
      } else {
        this.editInfo.clock = [];
      }
      var selTime = this.getTimeFormat(this.editInfo.month);
      if (!this.editInfo.day || this.editInfo.day.length == 0) {
        this.editInfo.day = [[selTime.Y, selTime.M, selTime.D]];
      }
      this.begin_time = [selTime.Y, selTime.M, 1];
      this.end_time = [
        selTime.Y,
        selTime.M,
        new Date(selTime.Y, selTime.M, 0).getDate(),
      ];
      console.log(this.editInfo);
      this.show_edits1 = true;
    },
    saveBtn(val) {
      if (val) {
        this.editInfo = JSON.parse(JSON.stringify(val));
        if (this.editInfo.day) {
          var days = this.editInfo.day.split("@");
          var day = [];
          for (let i of days) {
            var arr = i.split(",");
            for (let a in arr) {
              arr[a] = Number(arr[a]);
            }
            console.log(arr);
            day.push(arr);
          }
          this.editInfo.day = day;
        } else {
          this.editInfo.day = [];
        }
        if (this.editInfo.user) {
          this.editInfo.user = JSON.parse(this.editInfo.user);
        } else {
          this.editInfo.user = [];
        }
        if (this.editInfo.month) {
          this.editInfo.month = this.$fnc.vuetime(this.editInfo.month);
        }
        if (this.editInfo.clock) {
          var news = [];
          var clock = this.editInfo.clock.split("@");
          if (clock) {
            for (let c in clock) {
              if (clock[c]) {
                var arr = clock[c].split("-");
                news.push({ tiem: arr });
              }
            }
            this.editInfo.clock = news;
          }
        } else {
          this.editInfo.clock = [];
        }
      } else {
        this.editInfo = {
          clock: [],
          user: [],
          day: [],
        };
      }
      console.log(this.editInfo);
      this.show_edit = true;
    },
    deleteNews(id) {
      this.$swal({
        title: "您确定要删除这条信息吗",
        text: "删除后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要删除",
        cancelButtonText: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          var data = { id };
          this.$api.getStation.work_time_del(data).then((res) => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了这条信息。", "success");
              this.getNewsAll();
            } else {
              this.$swal("删除失败！", res.data.result, "error");
            }
          });
        }
      });
    },
    getSearch(obj) {
      this.searchAll = obj;
      this.getNewsAll(obj);
    },
    handleSizeChange(val) {
      var params = this.searchAll;
      params.page = "";
      params.page_size = val;
      this.getNewsAll(params);
      this.pageSize = val;
    },
    handleCurrentChange(val) {
      var params = this.searchAll;
      params.page = val;
      params.page_size = this.pageSize;
      this.getNewsAll(params);
    },
    getNewsAll(data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;

      this.$api.getStation.work_time_lists(params).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
      });
      this.loading = false;
    },
  },
  created() {
    this.getNewsAll();

    this.$api.getStation.operate_staff_lists_all({}).then((res) => {
      if (res.data.code == 200) {
        this.operate_staff = res.data.result;
      }
    });
  },
};
</script>

<style lang="less" scoped>
/deep/.remark-text {
  overflow: unset !important;
}
</style>
