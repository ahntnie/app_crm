<template>
  <div class='message_item'>
    <div class="message_item_time" v-if="date">
      {{ date }}
    </div>
    <div class="message_item_tip" v-if="info.isRevoked == true">
      {{ info.flow == 'out' ? '我' : profile.nick }}撤回了一条消息
    </div>
    <div class="message_item_person" v-else :class="[info.flow == 'out' ? 'mymes' : 'hemes']">
      <div class="person_avatar">
        <img :src="$fnc.getImgUrl(info.avatar || 'https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/avatar_1.png')"
          alt="">
      </div>
      <div class="person_content">
        <div class="content_title" v-if="conversationProfile.type === 'GROUP'">
          {{ info.nick }}
        </div>
        <div class="content_box">
          <messageText :message="info" v-if="info.type === $TUIKitTIM.TYPES.MSG_TEXT"></messageText>
          <messagePiclink :message="info" v-else-if="info.type === $TUIKitTIM.TYPES.MSG_IMAGE"></messagePiclink>
          <messageAudio :message="info" v-else-if="info.type === $TUIKitTIM.TYPES.MSG_AUDIO"></messageAudio>
          <messageVideo :message="info" v-else-if="info.type === $TUIKitTIM.TYPES.MSG_VIDEO"></messageVideo>
          <messageProduct :message="info"
            v-else-if="info.type === $TUIKitTIM.TYPES.MSG_CUSTOM && info.payload && info.payload.data == 'product'">
          </messageProduct>
          <messageOrder :message="info"
            v-else-if="info.type === $TUIKitTIM.TYPES.MSG_CUSTOM && info.payload && info.payload.data == 'order'">
          </messageOrder>
          <messagePiclinkCustom :message="info"
            v-else-if="info.type === $TUIKitTIM.TYPES.MSG_CUSTOM && info.payload && info.payload.data == 'piclink_custom'">
          </messagePiclinkCustom>
          <messageVideoCustom :message="info"
            v-else-if="info.type === $TUIKitTIM.TYPES.MSG_CUSTOM && info.payload && info.payload.data == 'video_custom'">
          </messageVideoCustom>
          <messageUndefined :message="info" v-else></messageUndefined>
        </div>
        <div class="content_footer">

          <span class="content_revoke" style="color: #979797;cursor: pointer;" v-if="isRetract"
            @click="revokeMessage">撤回</span>

          <span class="content_read" v-if="info.flow == 'out' && info.isPeerRead != 2"
            :style="{ color: info.isPeerRead ? '#409EFF' : '#979797' }">{{ info.isPeerRead
              ? '已读' : '未读' }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import imSdk from "@/components/chat/im.js"
import { mapState } from 'vuex'
import messageText from '@/components/chat/components/message_text.vue'
import messagePiclink from '@/components/chat/components/message_piclink.vue'
import messageAudio from '@/components/chat/components/message_audio.vue'
import messageVideo from '@/components/chat/components/message_video.vue'
import messageProduct from '@/components/chat/components/message_product.vue'
import messageOrder from '@/components/chat/components/message_order.vue'
import messagePiclinkCustom from '@/components/chat/components/message_piclink_custom.vue'
import messageVideoCustom from '@/components/chat/components/message_video_custom.vue'
import messageUndefined from '@/components/chat/components/message_undefined.vue'
export default {
  data() {
    return {

    }
  },
  computed: {
    isRetract() {
      //60秒内撤回
      let currentTime = new Date().getTime();
      let infoTime = this.info.time * 1000;
      if ((Number(currentTime) - infoTime) >= 60000 || this.info.flow != 'out') {
        return false
      } else {
        return true
      }
    },
    ...mapState({
      conversationProfile: state => state.chat.conversationProfile || {}
    }),
    date() {
      if (this.info.type === this.$TUIKitTIM.TYPES.MSG_GRP_TIP) {
        //如果是群提示信息，则不显示时间
        return '';
      }
      const date = (this.info.lastShowTimeStamp * 1000);
      if (date) {
        return imSdk.wxTime(date, true);
      } else {
        return '';
      }
    },
    profile() {
      if (this.conversationProfile.type == 'C2C') {
        return this.conversationProfile.userProfile
      } else {
        return {}
      }
    }
  },
  props: {
    info: {
      type: Object,
      default: () => ({
        payload: {
          description: ''
        }
      })
    },
    descriptionVal: {
      type: [String, Number],
      default: ''
    },
  },
  components: {
    messageText,
    messagePiclink,
    messageAudio,
    messageVideo,
    messageProduct,
    messageOrder,
    messagePiclinkCustom,
    messageVideoCustom,
    messageUndefined
  },
  mounted() {

  },
  methods: {
    revokeMessage() {
      this.$confirm('确定要撤回吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        let promise = this.$TUIKit.revokeMessage(this.info);
        promise.then((imResponse) => {
          this.$message.success('撤回成功')
          // 消息撤回成功 
        }).catch((imError) => {
          // 消息撤回失败
          this.$message.error(imError)
        });
      })
    }
  },
}

</script>
<style scoped lang='less'>
.message_item {
  width: 100%;
  display: flex;
  flex-flow: column;
  justify-content: center;
  align-items: center;

  .message_item_time {
    width: 100%;
    text-align: center;
    font-size: 14px;
    color: #7A7F99;
    margin-bottom: 20px;
  }

  .message_item_tip {
    background: #F0F2F6;
    font-size: 12px;
    color: #7A7F99;
    border-radius: 25px;
    padding: 5px 15px;
  }

  .mymes {
    flex-direction: row-reverse !important;

    /deep/.content_title {
      text-align: right;
    }

    .person_avatar {
      margin-left: 10px;
    }

    /deep/.message_text {
      // background-color: #f56c6c;
      // background: linear-gradient(to right, #ff3763, #ff7c5e);
      // color: #fff;
    }

    /deep/.content_footer {
      text-align: right !important;

      >span {
        padding-left: 10px;
        padding-right: 0px !important;
      }
    }
  }

  .hemes {
    .person_avatar {
      margin-right: 10px;
    }
  }

  .message_item_person {
    width: 100%;
    display: flex;
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-items: flex-start;

    .person_avatar {
      >img {
        width: 36px;
        height: 36px;
        border-radius: 50%;
      }
    }

    .person_content {

      .content_title {
        color: #979797;
        font-size: 12px;
      }

      .content_box {}

      .content_footer {
        font-size: 12px;

        >span {
          padding-top: 5px;
          display: inline-flex;
          padding-right: 10px;
        }
      }
    }
  }
}
</style>