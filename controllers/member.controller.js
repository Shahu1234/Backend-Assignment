import { success } from "zod";
import Member from "../models/member.model.js";
import userModel from "../models/user.model.js";

export const createMember=async(req,res)=>{
    try{
        const {name,userId,Type}=req.body;
        if(!name || !userId){
            return res.status(400).json({
                success:false,
                message:"Name and UserId are required"
            });
        }
        const user= await userModel.findById(userId);
        if(!user){
            return res.status(404).json({
                success:false,
                message:"User Not Found"
            });
        }
        const newMember=new Member({
            name,
            userId,
            Type
        });
        await newMember.save();
        res.status(201).json({
            success:true,
            message:"Member Created Successfully",
            data:{member:newMember}
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:"Server Error",
            error:error.message
        });
    }
};

export const getAllMembers=async(req,res)=>{
    try{
        const members=await Member.find();
        res.status(200).json({
            success:true,
            message:"All members are Fetched",
            data:{members}
        })
    }catch(error){
        res.status(200).json({
            success:false,
            message:"Server Error",
            error:error.message
        })
    }
};

export const getMemberById=async(req,res)=>{
    try {
        const memberId=req.params.id;
        const member= await Member.findById(memberId).populate('userId','name email role');
        if(!member){
            return res.status(404).json({
                success:false,
                message:"Member Not Found"
            })
        }
        res.status(200).json({
            success:true,
            message:"Member Fetched Successfully",
            data:{member:{
                id:member._id,
                userId:member.userId,
                name:member.name,
                type:member.Type
            }}
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"Server Error",
            error:error.message
        })
    }
};

export const searchMember=async(req,res)=>{
    try {
        const { name, type } = req.query;
        let query = {};
        if (name) {
            query.name = { $regex: name, $options: 'i' };
        }
        if (type) {
            query.type = type.toLowerCase();
        }
        const members = await Member.find(query).populate("userId", "name email");
        res.status(200).json({
            success: true,
            message: "Members searched successfully",
            data: { members }
        });
    } catch (error) {
        const search=req.params.id;
        console.log(search);
        res.status(500).json({
            success: false,
            message: "Server Error",
            error: error.message
        })
    }
};

export const updateMemberStatus=async(req,res)=>{
    try {
        const memberId=req.params.id;
        const member=await Member.findById(memberId);
        if(!member){
            return res.status(404).json({
                success:false,
                message:"Member Not Found"
            })
        }
        const { Type }=req.body;
        if(!Type){
            return res.status(400).json({
                success:false,
                message:"Define Status"
            })
        }
        member.Type=Type.toLowerCase();
        await member.save();
        res.status(200).json({
            success:true,
            message:"Member Status Updated Successfully",
            data:{member}
        })

    } catch (error) {
        res.status(500).json({
            success:false,
            message:"Server Error",
            error:error.message
        })
    }
};