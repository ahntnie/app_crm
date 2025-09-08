<template>
    <div>
        <p class="p1">
            <span>使用 BOSS直聘 APP 扫码登录</span>
            <em>扫码帮助</em>
            <i class=""></i>
        </p>
        <div class="qrcodeimg-box">
            <div class="invalid-box">
                <p>请重新刷新二维码</p>
                <button>点击刷新</button>
            </div>
            <img src="../../assets/img/1.png" alt="">
        </div>
    </div>
</template>
<style lang="less" scoped>
.p1 {
  padding: 32px 0 38px;
  text-align: center;
  color: #9fa3af;
  span {
    vertical-align: middle;
  }
  em {
    font-style: normal;
    color: #3a76ff;
    display: inline-block;
    margin-left: 20px;
    vertical-align: middle;
  }
}
.qrcodeimg-box {
  display: block;
  width: 200px;
  height: 200px;
  margin: 0 auto;
  position: relative;
  img {
    display: block;
    width: 200px;
    height: 200px;
    margin: 0 auto;
  }
}
.invalid-box {
  display: none;
  width: 200px;
  height: 200px;
  margin: 0 auto;
  text-align: center;
  background: rgba(255, 255, 255, 0.9);
  position: absolute;
  left: 0;
  top: 0;
  p {
    padding: 50px 0 25px;
    color: #333;
    text-align: center;
  }
  button {
    display: inline-block;
    min-width: 100px;
    box-sizing: content-box;
    height: 36px;
    line-height: 36px;
    border: 1px #5dd5c8 solid;
    font-size: 13px;
    color: #fff;
    letter-spacing: 1px;
    background: #5dd5c8;
    text-align: center;
    cursor: pointer;
  }
}
</style>
