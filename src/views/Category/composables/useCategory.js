//封装分类数据业务代码

import { useRoute } from 'vue-router';
import { onBeforeRouteUpdate } from 'vue-router';
import { onMounted, ref } from 'vue'
import { getCategoryAPI } from '@/apis/category';

export function useCategory() {
  const categoryData = ref({})
  const route = useRoute()
  const getCategory = async (id = route.params.id) => {
    const res = await getCategoryAPI(id)
    categoryData.value = res.result
  }
  onMounted(() => {
    getCategory()
  })

  //路由参数变化时，把分类接口重新发送
  onBeforeRouteUpdate((to) => {
    console.log('路由变化了');
    //存在问题：使用最新的路由参数请求最新的数据
    getCategory(to.params.id)
  })

  return {
    categoryData
  }
}