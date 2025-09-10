const {senderrorResponse, sendResponse} = require("../utils/response");
exports.getUsers=(req,res,next)=>{
 const user=req.params.id;//simulating that no user was not found
 if(user>10){
    return senderrorResponse(res,{message:"user not found",statusCode:404});
 }
 return sendResponse(res,user,200);
}
exports.postUsers=(req,res,next)=>{
  const {name,email}=req.body;
  if(!name || !email){
    return senderrorResponse(res,{message:"Name and email are required",statusCode:400});
  }
  //simulate the creation
  const user={id:1,name,email};
  return sendResponse(res,user,201);
}
