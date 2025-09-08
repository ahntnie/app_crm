const md5 = require("md5");
import getDz from "./request/api/dz";
import getSettings from "./request/api/settings";
import Cookies from "js-cookie";
import { Loading, Message } from "element-ui";
import axios from "axios";

// const APPNAME = store.state.config.shop.live_url;

const video = {
  AccessKeyId: "LTAI5t73KXvfjDLwQoq3N6da",
  BASEKEY: "erEayFbVWJSgvZLDxjKrsYjLTzKdUk&",
  BASEURL: "http://media.vi5.cn",

  // StreamName  --直播间ID       推流
  pushUrl: function (StreamName, APPNAME) {
    const pull_url = "rtmp://vidt.inexcn.cn";
    const pull_key = "W5IrZWgCXx";
    let part_url = "/" + APPNAME + "/" + StreamName;
    let time = Date.parse(new Date()) / 1000 + 180 * 60;
    let concatStr = part_url + "-" + time + "-0-0-" + pull_key;
    let md5str = md5(concatStr);
    let authKey = time + "-0-0-" + md5str;
    let final_url = pull_url + part_url + "?auth_key=" + authKey;
    return final_url;
  },

  //StreamName --直播间ID   拉流
  playUrl: function (StreamName, type, APPNAME) {
    const HOST = "vid.inexcn.cn";
    const pull_key = "mB9QTchDyZ";
    let time = Date.parse(new Date()) / 1000 + 180 * 60;
    let strRtmp =
      "/" + APPNAME + "/" + StreamName + "-" + time + "-0-0-" + pull_key;
    let strFlv =
      "/" + APPNAME + "/" + StreamName + ".flv-" + time + "-0-0-" + pull_key;
    let strm3u8 =
      "/" + APPNAME + "/" + StreamName + ".m3u8-" + time + "-0-0-" + pull_key;
    let urlRtmp = `rtmp://${HOST}/${APPNAME}/${StreamName}?auth_key=${time}-0-0-${md5(
      strRtmp
    )}`;
    let urlFlv = `http://${HOST}/${APPNAME}/${StreamName}.flv?auth_key=${time}-0-0-${md5(
      strFlv
    )}`;
    2;
    let urlm3u8 = `http://${HOST}/${APPNAME}/${StreamName}.m3u8?auth_key=${time}-0-0-${md5(
      strm3u8
    )}`;
    if (type == "rtmp") {
      return urlRtmp;
    } else if (type == "flv") {
      return urlFlv;
    } else {
      return urlm3u8;
    }
  },

  uploadVideo: () => {


    return new Promise((resolve, reject) => {


      let loadingInstance = null;
      let file = null;

      let getSign = (params) => {
        //获取上传凭证
        return new Promise((resove, reject) => {
          var url = "";
          if (params.Action == 'CreateUploadVideo') {
            url = `${window.location.origin}/api/common/applets_pay/getToken`
          } else if (params.Action == 'RefreshUploadVideo') {
            url = `${window.location.origin}/api/common/applets_pay/refresh`
          }
          axios.get(url, { params: params }).then(res => {
            console.log(res)
            if (res.data.code == 200) {
              resove(res.data.result)
            } else {
              Message.error("获取凭证错误");
              reject();
            }
          }).catch(err => {
            reject(err);
            Message.error(err);
          })
        })
      };
      let uploader = new AliyunUpload.Vod({
        timeout: 60000,
        region: "cn-shanghai",
        userId: "1916570388667663",
        // 添加文件成功
        addFileSuccess: (uploadInfo) => {

        },
        // 开始上传
        onUploadstarted: (uploadInfo) => {
          console.log('文件开始上传...', uploadInfo);
          loadingInstance = Loading.service({
            lock: true,
            text: "上传中，请稍后",
            background: "rgba(0, 0, 0, 0.7)",
          });
          let params = {
            Action: "CreateUploadVideo",
            title: file.name,
            fileName: file.name,
          }
          getSign(params).then(res => {
            uploader.setUploadAuthAndAddress(uploadInfo, res.UploadAuth, res.UploadAddress, res.VideoId);
          })


        },
        // 文件上传成功
        onUploadSucceed: (uploadInfo) => {
          // console.log('文件上传成功!', uploadInfo)

          getSettings.findConfig({ iden: 'video_url' }).then(res => {
            if (res.data.code == 200) {
              let videoUrl = res.data.result;
              let videoInfo = {
                id: uploadInfo.videoId,
                url: `${videoUrl}/${uploadInfo.object}`,
                cover: `${videoUrl}/${uploadInfo.object}?x-oss-process=video/snapshot,t_1000,f_jpg`,
                size: file.size
              }
              loadingInstance.close();
              Message.success('上传成功')

              resolve(videoInfo);
            }
          })

        },
        // 文件上传失败
        onUploadFailed: (uploadInfo, code, message) => {

          loadingInstance.close();
          Message.error('上传失败')
          uploader.stopUpload();
          console.log('上传失败!', code, message)
        },
        // 取消文件上传
        onUploadCanceled: (uploadInfo, code, message) => {
          loadingInstance.close();
          Message.warning('已暂停上传')
          uploader.stopUpload();
          console.log('文件已暂停上传!', code, message)
        },
        // 文件上传进度，单位：字节, 可以在这个函数中拿到上传进度并显示在页面上
        onUploadProgress: (uploadInfo, totalSize, progress) => {
          var progressPercent = Math.ceil(progress * 100) / 100
          // uploadPercent.value = progressPercent //`文件上传中${progressPercent}%`
          // // #ifdef APP-PLUS
          // showLoading.setTitle(`文件上传中${progressPercent}%`);
          // // #endif
          // // #ifndef APP-PLUS
          // uni.showLoading({
          //     title: `文件上传中${progressPercent}%`
          // });
          // // #endif
        },
        // 上传凭证超时
        onUploadTokenExpired: (uploadInfo) => {
          loadingInstance.close();
          Message.warning('上传失败')
          let params = {};
          params.Action = "RefreshUploadVideo";
          params.VideoId = uploadInfo.videoId;
          getSign(params).then(res => {
            uploader.resumeUploadWithAuth(res.UploadAuth);
          })

        },
        // 全部文件上传结束
        onUploadEnd: (uploadInfo) => {

          loadingInstance.close();
          // Message.success('上传成功')
          console.log("文件上传完毕 onUploadEnd: uploaded all the files")
        }
      });



      // 创建一个<input type="file">元素
      const input = document.createElement('input');
      input.type = 'file';
      // 设置选择的文件类型，例如图片
      input.accept = 'video/*';
      // 添加change事件监听器
      input.addEventListener('change', () => {
        file = input.files[0]; // 获取选择的文件对象
        if (file) {
          console.log(file)

          var userData = '{"Vod":{}}'
          uploader.addFile(file, null, null, null, userData)
          uploader.startUpload();

        } else {
          reject(new Error('No file selected'));
          Message.error("文件未选择");
        }
      });
      // 触发文件选择框
      console.log(111)
      input.click();
    });

  }
};
export default video;
