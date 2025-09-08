import base from "./base"; // 导入接口域名列表
import axios from "../http"; // 导入http中创建的axios实例
import qs from "qs"; // 根据需求是否导入qs模块

const getNovel = {
  //获取小说分类列表
  getNovelClassify(params){
    return axios.post(`${base.bd}/admin/fiction_cate/lists`, qs.stringify(params));
  },
  //添加小说分类列表
  addNovelClassify(params){
    return axios.post(`${base.bd}/admin/fiction_cate/saveadd`, qs.stringify(params));
  },
  //编辑小说分类列表
  editNovelClassify(params){
    return axios.post(`${base.bd}/admin/fiction_cate/saveedit`, qs.stringify(params));
  },
  //删除小说分类列表
  delNovelClassify(params){
    return axios.post(`${base.bd}/admin/fiction_cate/del`, qs.stringify(params));
  },
  //获取小说列表
  getNovel(params){
    return axios.post(`${base.bd}/admin/fiction/lists`, qs.stringify(params));
  },
  //添加小说列表
  addNovel(params){
    return axios.post(`${base.bd}/admin/fiction/saveadd`, qs.stringify(params));
  },
  //根据 id 查询单条小说
  getNovelById(params){
    return axios.post(`${base.bd}/admin/fiction/edit`, qs.stringify(params));
  },
  //编辑小说列表
  editNovel(params){
    return axios.post(`${base.bd}/admin/fiction/saveedit`, qs.stringify(params));
  },
  //删除小说列表
  delNovel(params){
    return axios.post(`${base.bd}/admin/fiction/del`, qs.stringify(params));
  },
  //获取小说章节列表
  getChapter(params){
    return axios.post(`${base.bd}/admin/fiction_stage/lists`, qs.stringify(params));
  },
  //添加小说章节列表
  addChapter(params){
    return axios.post(`${base.bd}/admin/fiction_stage/saveadd`, qs.stringify(params));
  },
  //编辑小说章节列表
  editChapter(params){
    return axios.post(`${base.bd}/admin/fiction_stage/saveedit`, qs.stringify(params));
  },
  //删除小说章节列表
  delChapter(params){
    return axios.post(`${base.bd}/admin/fiction_stage/del`, qs.stringify(params));
  },
  
  //获取音频分类列表
  getAudioClassify(params){
    return axios.post(`${base.bd}/admin/audio_cate/lists`, qs.stringify(params));
  },
  //添加音频分类列表
  addAudioClassify(params){
    return axios.post(`${base.bd}/admin/audio_cate/saveadd`, qs.stringify(params));
  },
  //编辑音频分类列表
  editAudioClassify(params){
    return axios.post(`${base.bd}/admin/audio_cate/saveedit`, qs.stringify(params));
  },
  //删除音频分类列表
  delAudioClassify(params){
    return axios.post(`${base.bd}/admin/audio_cate/del`, qs.stringify(params));
  },
  //获取音频
  getAudio(params){
    return axios.post(`${base.bd}/admin/audio/lists`, qs.stringify(params));
  },
  //添加音频
  addAudio(params){
    return axios.post(`${base.bd}/admin/audio/saveadd`, qs.stringify(params));
  },
  //根据 id 查询单条音频
  getAudioById(params){
    return axios.post(`${base.bd}/admin/audio/edit`, qs.stringify(params));
  },
  //编辑音频
  editAudio(params){
    return axios.post(`${base.bd}/admin/audio/saveedit`, qs.stringify(params));
  },
  //删除音频
  delAudio(params){
    return axios.post(`${base.bd}/admin/audio/del`, qs.stringify(params));
  },
  //获取音频列表
  getAudioList(params){
    return axios.post(`${base.bd}/admin/audio_stage/lists`, qs.stringify(params));
  },
  //添加音频列表
  addAudioList(params){
    return axios.post(`${base.bd}/admin/audio_stage/saveadd`, qs.stringify(params));
  },
  //编辑音频列表
  editAudioList(params){
    return axios.post(`${base.bd}/admin/audio_stage/saveedit`, qs.stringify(params));
  },
  //删除音频列表
  delAudioList(params){
    return axios.post(`${base.bd}/admin/audio_stage/del`, qs.stringify(params));
  },
}

export default getNovel;