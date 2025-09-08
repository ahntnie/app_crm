<template>
  <div class="new_phone_title_shop" v-if="info.title">
    <div class="new_phone_title_left">
      <p>
        {{ info.title }}
        <span>{{ info.title_en }}</span>
      </p>
    </div>
    <div class="new_phone_title_right">
      <p class="new_phone_subtitle"></p>
    </div>
  </div>
</template>
<script>
export default {
  name: "component_name",
  data () {
    return {};
  },
  props: {
    info: {
      type: Object,
      default: () => ({})
    }
  },
  components: {},
  methods: {}
};
</script>
<style lang="less" scoped>

</style>
