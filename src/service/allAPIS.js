import { commanAPI } from "./commanAPI"
import { server_url } from "./serverUrl"

// add a menu
export const addMenuAPI = async(menu) => {
    return await commanAPI('POST',`${server_url}/addmenu`,menu,"")
}

// get all menus
export const getAllMenusAPI = async() => {
    return await commanAPI('GET',`${server_url}/getAllMenus`,"","")
}

// edit a menu
export const editMenuAPI = async(menu) => {
    return await commanAPI('PUT',`${server_url}/editMenu/${menu.id}`,menu,"")
}

// delete a menu 
export const deleteMenuAPI = async(id) => {
    return await commanAPI('DELETE',`${server_url}/deleteAMenu/${id}`,{},"")
}

// add a item on menu
export const addItemAPI =  async(id,item) => {
    return await commanAPI('POST',`${server_url}/additem/${id}`,item,"")
}

// get all items on a menu
export const getAllItemsAPI = async(id) => {
    return await commanAPI('GET',`${server_url}/getAllItems/${id}`,"","")
}

// edit a item on a menu
export const editItemAPI = async(menuId,itemId,item) => {
    return await commanAPI('PUT',`${server_url}/edititem/${menuId}/${itemId}`,item,"")
}

// delete a item on a menu
export const deleteItemAPI = async(menuId,itemId) => {
    return await commanAPI('DELETE',`${server_url}/deleteItem/${menuId}/${itemId}`,{},"")
}