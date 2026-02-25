//封装购物车模块

import { defineStore } from "pinia";
import { ref } from "vue";

export const useCartStore = defineStore('cart', () => {
  //1.定义state--cartlist
  const cartlist = ref([])
  //2.定义action addcart
  const addCart = (goods) => {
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
  return {
    cartlist,
    addCart,
  }

}, {
  persist: true,
})