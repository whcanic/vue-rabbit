//封装购物车模块

import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { useUserStore } from "./user";
import { insertCartAPI, findNewCartListAPI, delCartAPI } from "@/apis/cart";

export const useCartStore = defineStore('cart', () => {
  const userStore = useUserStore()
  const isLogin = computed(() => userStore.userInfo.token)


  //抽象获取最新购物车列表action
  const updateNewList = async () => {
    const res = await findNewCartListAPI()
    cartlist.value = res.result
  }

  //1.定义state--cartlist
  const cartlist = ref([])
  //2.定义action addcart
  const addCart = async (goods) => {
    const { skuId, count } = goods
    if (isLogin.value) {
      //登录之后的加入购物车逻辑
      await insertCartAPI({ skuId, count })
      updateNewList()
    } else {
      //添加购物车操作
      //已添加过count+1 没有加过直接push
      //思路：通过匹配传达过来的skuId能不能在cartlist中找到
      const item = cartlist.value.find((item) => goods.skuId === item.skuId)
      if (item) {
        //找到了
        item.count++
      } else {
        cartlist.value.push(goods)
      }
    }
  }
  //删除购物车
  const delCart = async (skuId) => {
    if (isLogin.value) {
      //调用接口实现接口购物车中的删除
      await delCartAPI([skuId])
      updateNewList()
    } else {
      //思路：1.找到要删除的下标值 - splice
      // 2.使用数组的过滤方法--filter
      const idx = cartlist.value.findIndex((item) => skuId === item.skuId)
      cartlist.value.splice(idx, 1)
    }
  }

  //清除购物车
  const clearCart = () => {
    cartlist.value = []
  }


  //单选功能
  const singleCheck = (skuId, selected) => {
    //通过skuid找到要修改的，然后把selected修改为传来的selected
    const item = cartlist.value.find((item) => item.skuId === skuId)
    item.selected = selected
  }

  //全选功能
  const allCheck = (selected) => {
    //把cartlist中每一项selected 都设置为全选状态
    cartlist.value.forEach(item => item.selected = selected)
  }

  //计算属性
  //1.总额的数量 所有项的count之和
  const allCount = computed(() => cartlist.value.reduce((a, c) => a + c.count, 0))
  //2.总价 所有项的count*price和
  const allPrice = computed(() => cartlist.value.reduce((a, c) => a + c.count * c.price, 0))

  //已选择数量
  const selectedCount = computed(() => cartlist.value.filter(item => item.selected).reduce((a, c) => a + c.count, 0))
  //已选择商品价钱总和
  const selectedPrice = computed(() => cartlist.value.filter(item => item.selected).reduce((a, c) => a + c.count * c.price, 0))


  //是否全选isAll
  const isAll = computed(() => cartlist.value.every((item) => item.selected))
  return {
    cartlist,
    addCart,
    delCart,
    clearCart,
    isAll,
    allCount,
    allPrice,
    singleCheck,
    allCheck,
    selectedCount,
    selectedPrice,
    updateNewList
  }

}, {
  persist: true,
})