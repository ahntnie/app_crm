<template>
    <div >
        <el-col :span="24" class="content_title">
          <el-col :span="12">
              <HeadTitle></HeadTitle>
          </el-col>
          <el-col :span="12">
          </el-col>
      </el-col> 
    </div>
</template>
<script>
import HeadTitle from "@/components/currency/HeadTitle.vue"
export default {
    components:{
        HeadTitle
    },
    data(){
        return {
            
        }
    },
    methods:{
       
    },
    mounted(){
      
    }
}
</script>
