import api from "./../../assets/js/request/api/index";
import axios from "./../../assets/js/request/mobile"; // 导入http中创建的axios实例
import qs from "qs"; // 根据需求是否导入qs模块
import Vue from "vue";
const layout = {
  namespaced: true,
  state: {
    active: null, //当前选中项
    nowIndex: -1,//组件选择项
    moduleData: {},//基础信息
    infoList: [],//所有组件模块
    actionInfo: null,//页面接口数据
  },
  mutations: {
    // 组件模块 Begin
    addInfoList(state, obj) {
      //添加组件
      state.infoList.push(obj);
    },
    setInfoList(state, obj) {
      //设置组件属性
      Vue.set(state.infoList[obj.key], obj.name, obj.val);
    },
    setNowIndex(state, index) {
      //设置当前组件的位置
      state.nowIndex = index;
    },
    delInfoList(state, obj) {
      //删除组件
      state.nowIndex = -1;
      state.active = "";
      state.infoList.splice(obj.index, 1);
    },
    insertInfo(state, obj) {
      //插入组件 废弃
      if (obj.index == -1) {
        state.infoList.push(obj.val);
        state.nowIndex = state.infoList.length - 1;
      } else {
        state.infoList.splice(obj.index + 1, 0, obj.val);
        state.nowIndex = obj.index + 1;
      }
      state.active = "";
    },
    copyInfo(state, index) {
      //复制组件
      let newObj = JSON.parse(JSON.stringify(state.infoList[state.nowIndex]))
      if (newObj) {
        if (newObj.id) {
          delete newObj.id
        }
        state.active = newObj.iden;
        state.infoList.splice(index + 1, 0, newObj);
        state.nowIndex = index + 1;
      }
    },
    sortInfo(state, obj) {
      //排序组件
      state.infoList[obj.index1] = state.infoList.splice(
        obj.index2,
        1,
        state.infoList[obj.index1]
      )[0];
    },
    setInfoItem(state, obj) {
      //组件模块设置
      Vue.set(state.infoList[obj.key][obj.name][obj.index], obj.field, obj.val);
    },
    addInfoItem(state, obj) {
      //组件模块添加
      state.infoList[obj.key][obj.name].push(obj.date);
    },
    delInfoItem(state, obj) {
      //组件模块删除
      state.infoList[obj.key][obj.name].splice(obj.index, 1);
    },
    //组件模块 End
    setActive(state, data) {
      // console.log(data)
      // 设置当前组件的类型
      let oldActive = state.active;
      let base = data.base || 0;//0 添加组件 1固定组件 2编辑组件
      state.active = data.iden || "";
      if (base == 2) {
        // state.infoList[state.nowIndex].iden = data.iden;
      } else if (base == 0) {
        let newObj = {
          iden: data.iden, // 选择组件 （admin/unit/lists ，加搜索）
          action: "", //组件请求接口
          parameter: [], //组件请求参数，json数据
          style: [], //组件样式，json数据
          value: [], //组件值，json数据
          show: "1",
          sort: "10",
        }
        if (data.is_post == 0) {
          newObj.action = "-1"
        }
        let def = JSON.parse(data.default || "{}")

        // c：类型 1固定，2可以修改颜色，3上传背景图，4既有颜色又有背景图
        // d：iden
        // v：值
        // v1：值2
        // b：最大值
        // s：最小值
        // m：默认值
        newObj.style.push({
          d: 'bg', c: data.background, v: def.bg || '', v1: '', m: def.bg
        })
        if (def.mtMax > 0) {
          newObj.style.push({
            d: 'mt', v: Number(def.mt || 0), b: Number(def.mtMax || 100), s: Number(def.mtMin || 0),
          })
        }
        if (def.mbMax > 0) {
          newObj.style.push({
            d: 'mb', v: Number(def.mb || 0), b: Number(def.mbMax || 100), s: Number(def.mbMin || 0),
          })
        }
        if (def.mlrMax > 0) {
          newObj.style.push({
            d: 'mlr', v: Number(def.mlr || 0), b: Number(def.mlrMax || 100), s: Number(def.mlrMin || 0),
          })
        }
        if (def.brMax > 0) {
          newObj.style.push({
            d: 'br', v: Number(def.br || 0), b: Number(def.brMax || 100), s: Number(def.brMin || 0),
          })
        }
        // console.log(newObj, def)
        //其他参数
        if (data.val && data.val != '') {
          let arr = JSON.parse(data.val)
          let valueObj = {}
          // types 1文本框 2上传图片 3icon图标 4搜索 5按钮 6弹窗
          arr.forEach((item, i) => {
            valueObj = {
              t: item.title,//标题
              d: item.iden,//英文标识
              c: item.types,//类型
              s: item.style || [],//样式
              r: item.remark,//备注
              isl: item.is_link,//是否链接
              iss: item.is_show,//是否显示
              isc: item.contact,//是否关联组件
              l: '',//链接 根据is_link判断
              b: '',//关联组件 根据contact判断
              v: '',//值
              w: '1',//是否显示
            }
            if (item.style) {
              for (let s of item.style) {
                valueObj[s] = "";//样式的值
              }
            }
            if (item.types == 4) {
              valueObj.h = 'title'//搜索参数名称
            } else if (item.types == 5 || item.types == 7) {
              valueObj.v = [] //数组
            } else if (item.types == 6) {
              valueObj.v = [] //选项数组
              valueObj.h = 'status'//搜索参数名称
            }
            // console.log(valueObj)
            newObj.value.push(valueObj)
          })
        }

        if (oldActive == 'setting') {
          state.infoList.unshift(newObj);
          state.nowIndex = 0;
        } else if (state.nowIndex == -1) {
          state.infoList.push(newObj);
          state.nowIndex = state.infoList.length - 1;
        } else {
          state.infoList.splice(state.nowIndex + 1, 0, newObj);
          state.nowIndex = state.nowIndex + 1;
        }
      } else {
        state.nowIndex = -1;
      }
    },
    addParameter(state, data) {
      //添加请求参数
      state.moduleData.parameter.push(data)
    },
    delParameter(state, index) {
      //添加请求参数
      state.moduleData.parameter.splice(index, 1)
    },
    updateParameter(state, obj) {
      //修改请求参数
      Vue.set(state.moduleData.parameter[obj.index], obj.name, obj.val);
    },
    setModule(state, data) {
      //页面主数据
      state.moduleData = data;
    },
    setActionInfo(state, data) {
      //页面接口主数据
      state.actionInfo = data;
    },
    setBaseEdit(state, obj) {
      Vue.set(state.moduleData, obj.label, obj.val);
    },
    clearObjData(state) {
      state.moduleData = {};
      state.infoList = [];
      state.nowIndex = -1;
    },
  },
  actions: {
    getModule(context, obj) {
      context.commit("clearObjData");
      api.getLayout.layout_edit(obj).then((res) => {
        if (res.data.code == 200) {
          let data = res.data.result
          if (data.background_colors == '') {
            data.background_colors = "#f3f3f3"
          }
          if (data.parameter != '') {
            data.parameter = JSON.parse(data.parameter)
          } else {
            data.parameter = []
          }
          context.commit("setModule", data);
          context.dispatch("getActionInfo", data);
          data.info.forEach((item, i) => {
            if (item.parameter != '') {
              item.parameter = JSON.parse(item.parameter)
            } else {
              item.parameter = []
            }
            if (item.value != '') {
              item.value = JSON.parse(item.value)
            } else {
              item.value = []
            }
            if (item.style != '') {
              item.style = JSON.parse(item.style)
            } else {
              item.style = []
            }
            context.commit("addInfoList", item);
          })
        }
      });
    },
    getActionInfo(context, data) {
      if (data.action) {
        let params = {}
        //处理参数
        if (data.parameter) {
          let queryObj = {}
          if (data.url != '') {
            let queryObj1 = data.url.split("&");
            for (let i of queryObj1) {
              let queryObj2 = i.split("=");
              queryObj[queryObj2[0]] = queryObj2[1]
            }
          }
          let parArr = []; //&
          let parArr1 = []; //=
          data.parameter.forEach((par) => {
            if (par.t == 0) {
              parArr = par.v.split("&");
              for (let i of parArr) {
                parArr1 = i.split("=");
                params[parArr1[0]] = parArr1[1]
              }
            } else {
              params[par.v] = queryObj[par.v] || ""
            }
          })
        }
        axios.post(`/api${data.action}`, qs.stringify(params)).then(res => {
          if (res.data.code == 200) {
            context.commit("setActionInfo", res.data.result);
          }
        })
      }
    },
    delUnit(context, obj) {
      if (obj.id > 0) {
        api.getLayout.layout_del_info({ id: obj.id }).then((res) => {
          if (res.data.code == 200) {
            context.commit("delInfoList", obj);
          }
        });
      } else {
        context.commit("delInfoList", obj);
      }
    },
  }
}
export default layout;