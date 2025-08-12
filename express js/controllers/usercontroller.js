import { usersList } from "../models/usermodel.js";

export function handleUsers(req,resp) {
const usersData= usersList()
resp.render('user',{users:usersData});
}