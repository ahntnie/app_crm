const HardSourceWebpackPlugin = require("hard-source-webpack-plugin");
// const threadLoader = require('thread-loader');
const path = require("path");

function resolve(dir) {
  return path.join(__dirname, dir);
}

module.exports = {
  assetsDir: "assets",
  lintOnSave: false,
  runtimeCompiler: false,
 
  productionSourceMap: false,
  outputDir: process.env.outputDir,

  chainWebpack: (config) => {
    config.resolve.symlinks(true); // 修复热更新失效
    config.resolve.alias.set("@", resolve("src"));
    config.performance.set("hints", false);

    config.plugin("xcCache").use(HardSourceWebpackPlugin); //提升编译速度  不能跟speed-measure-webpack-plugin同时使用
    
    // // 配置 thread-loader
    // const jsWorkerPool = {
    //   workers: 2, // 线程数量
    //   poolTimeout: 2000 // 闲置超时时间
    // };
    
    // // 预热线程池
    // threadLoader.warmup(jsWorkerPool, ['babel-loader']);
    
    // // 为 js 文件配置 thread-loader
    // config.module
    //   .rule('js')
    //   .use('thread-loader')
    //   .loader('thread-loader')
    //   .options(jsWorkerPool)
    //   .before('babel-loader');

    // config.output.filename("[name].[hash].js").end();
    return config;
  },
  
  configureWebpack: (config) => {
   
  },

  devServer: {
    // host: "localhost",
    port: 80, // 端口号
    https: false, // https:{type:Boolean}
    open: false, //配置自动启动浏览器
    // proxy: 'http://localhost:4000' // 配置跨域处理,只有一个代理
    // 配置多个代理
    proxy: {
      "/api": {
        target: "http://www.moowee.vn/api",
        changeOrigin: true,
        pathRewrite: {
          "^/api": "/",
        },
      },
    },
  },
};
