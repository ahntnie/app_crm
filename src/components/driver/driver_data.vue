<template>
  <div>
    <div class="twobox">
      <div class="index_part_title">
        <span> <i class="el-icon-s-custom"></i>代驾数据统计</span>
        <i class="el-icon-refresh refresh" @click="refresh('1')"></i>
      </div>
      <div class="index_two_body">
        <el-row :span="24" :gutter="20" style="width: 100%;">
          <el-col :span="3" v-for="(item, i) in list1" :key="i">
            <div class="index_three">
              <img :src="
                  require(`./../../assets/img/index/three${(i % 7) + 1}.png`)
                " alt="" />
              <p>{{ item[1] }}</p>
              <p>{{ item[0] }}</p>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>

    <div class="fourbox">
      <div class="index_part_title">
        <span> <i class="el-icon-s-custom"></i>订单趋势分析</span>
        <i class="el-icon-refresh refresh" @click="refresh('2')"></i>
      </div>
      <div class="index_four" @click="$router.push('/index/driver/driver_orderlist')">
        <div style="width:100%;height:100%;" id="indexfour"></div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "driver_data",
  data () {
    return {
      list1: []
    };
  },
  components: {},
  created () {
    this.getdata1();
    this.getdata2();
  },
  methods: {
    refresh (val) {
      if (val == 1) {
        this.getdata1();
        this.$fnc.alertSuccess("刷新成功");
      } else {
        this.getdata2();
        this.$fnc.alertSuccess("刷新成功");
      }
    },
    getdata1 () {
      this.$api.getDriver.get_driving_agentlist({}).then(res => {
        if (res.data.code == 200) {
          this.list1 = res.data.result;
        }
      });
    },
    getdata2 () {
      this.$api.getDriver.get_driving_agentorder({}).then(res => {
        if (res.data.code == 200) {
          var arr = res.data.result.date;
          var date = [];
          var count = [];
          var sum = [];
          arr.forEach((item, i) => {
            date.push(item);
            count.push(res.data.result.amount[i].all_count);
            sum.push(res.data.result.amount[i].all_sum);
          });
          console.log(date, count, sum);
          this.get_count(date, count, sum);
        }
      });
    },
    get_count (date, count, sum) {
      var dataIPSxAxis = date;
      var all_count = count;
      var all_sum = sum;
      var option = {
        backgroundColor: "#ffffff",
        tooltip: {
          trigger: "axis"
        },
        color: ["#e76e67", "#5ca3ff"],
        toolbox: {},
        grid: {
          left: "8%",
          right: "5%",
          top: "8%",
          bottom: "20%",
          containLabel: false
        },
        legend: {
          color: ["#f3545d", "#fdaf4b"],
          data: ["订单数量", "订单金额"],
          bottom: "5%",
          textStyle: {
            color: "#8d949a"
          }
        },
        xAxis: [
          {
            type: "category",
            boundaryGap: false,
            data: dataIPSxAxis,
            axisLabel: {
              show: true,
              textStyle: {
                color: "#7f7f7f",
                fontSize: 12
              }
            },
            axisLine: {
              lineStyle: {
                color: "#7f7f7f",
                width: 0.5 //这里是为了突出显示加上的
              }
            }
          }
        ],
        yAxis: [
          {
            type: "value",
            axisLine: {
              onZero: false,
              lineStyle: {
                color: "#7f7f7f",
                width: 1 //这里是为了突出显示加上的
              }
            },
            axisLabel: {
              formatter: function (val) {
                return val + "";
              },
              show: true,
              textStyle: {
                color: "#7f7f7f" //字体颜色
              }
            },
            splitLine: {
              show: true,
              lineStyle: {
                type: "dashed"
              }
            }
          }
        ],
        series: [
          {
            name: "订单数量",
            type: "line",
            smooth: true,
            //  symbol: "none", //去掉折线点
            stack: 100,
            itemStyle: {
              normal: {
                //颜色渐变函数 前四个参数分别表示四个位置依次为左、下、右、上
                color: this.$echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 0,
                    color: "#CB8993" // 0% 处的颜色
                  },
                  {
                    offset: 0.5,
                    color: "#CB8993" // 100% 处的颜色
                  },
                  {
                    offset: 1,
                    color: "#CC56CB" // 100% 处的颜色
                  }
                ]), //背景渐变色
                lineStyle: {
                  // 系列级个性化折线样式
                  width: 0.5,
                  type: "solid",
                  color: "#CC56CB"
                }
              },
              emphasis: {
                color: "#02675f",
                lineStyle: {
                  // 系列级个性化折线样式
                  width: 0.5,
                  type: "dotted",
                  color: "#02675f" //折线的颜色
                }
              }
            }, //线条样式
            symbolSize: 5, //折线点的大小
            areaStyle: {
              normal: {}
            },
            data: all_count
          },

          {
            name: "订单金额",
            type: "line",
            smooth: true,
            //  symbol: "none", //去掉折线点
            stack: 100,
            itemStyle: {
              normal: {
                //颜色渐变函数 前四个参数分别表示四个位置依次为左、下、右、上
                color: this.$echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 0,
                    color: "#64CAFA" // 0% 处的颜色
                  },
                  {
                    offset: 0.5,
                    color: "#64CAFA" // 100% 处的颜色
                  },
                  {
                    offset: 1,
                    color: "#0078D7" // 100% 处的颜色
                  }
                ]), //背景渐变色
                lineStyle: {
                  // 系列级个性化折线样式
                  width: 0.5,
                  type: "solid",
                  color: "#0078D7"
                }
              },
              emphasis: {
                color: "#02675f",
                lineStyle: {
                  // 系列级个性化折线样式
                  width: 0.5,
                  type: "dotted",
                  color: "#02675f" //折线的颜色
                }
              }
            }, //线条样式
            symbolSize: 5, //折线点的大小
            areaStyle: {
              normal: {}
            },
            data: all_sum
          }
        ]
      };

      var myChart = this.$echarts.init(document.getElementById("indexfour"));
      // 使用刚指定的配置项和数据显示图表。
      myChart.setOption(option);
      window.addEventListener("resize", function () {
        myChart.resize();
      });
    }
  }
};
</script>
<style lang="less" scoped>
.twobox {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0px 5px 20px #e4e4e4;
  border-radius: 5px;
  overflow: auto;
  margin-bottom: 25px;
}
.index_three {
  // width: 12%;
  height: 126px;
  padding-right: 10px;
  margin-bottom: 15px;
  // padding: 0 46px;
  display: flex;
  flex-flow: column;
  justify-content: center;
  align-items: center;
  background-color: #ffffff;
  border-radius: 5px;
  box-shadow: 0px 5px 20px #e4e4e4;
  > img {
    width: 40px;
    height: 40px;
  }
  > p:nth-of-type(1) {
    font-size: 28px;
    font-weight: 400;
    color: #515a6e;
  }
  > p:nth-of-type(2) {
    font-size: 15px;
    color: #798090;
  }
}
.index_three:last-of-type {
  margin-right: auto;
}

.index_two_body {
  width: 100%;
  padding: 15px;
  background-color: #ffffff;
  display: flex;
  flex-wrap: nowrap;
  justify-content: flex-start;
  .index_two_item:not(:last-child) {
    margin-right: 15px;
  }
  .index_two_item {
    flex: 1;
    height: 110px;
    display: flex;
    flex-flow: column;
    justify-content: center;
    background-color: #fbfbfb;
    padding: 0 15px;
    > div {
      width: 100%;
      flex: 1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      // border-bottom: 1px solid #e8eaec;
      > img {
        width: 45px;
      }
      > div {
        display: flex;
        flex-flow: column;
        justify-content: flex-start;
        align-items: flex-start;
        > p:nth-of-type(1) {
          font-size: 30px;
          font-weight: 400;
          color: #515a6e;
          line-height: 50px;
        }
        > p:nth-of-type(2) {
          font-size: 15px;
          color: #212121;
        }
      }
    }
    > p {
      width: 100%;
      height: 40px;

      font-size: 16px;
      color: #8c8c8c;
      display: flex;
      justify-content: flex-start;
      align-items: center;
      > span {
        font-size: 15px;
        margin-right: auto;
      }
    }
  }
}
.fourbox {
  width: 100%;
  border-radius: 5px;
  overflow: hidden;
  box-shadow: 0px 5px 20px #e4e4e4;
}

.index_four {
  width: 100%;
  height: 600px;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
