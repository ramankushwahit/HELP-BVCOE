import {Items} from "../models/Items.js";
import {User}  from "../models/User.js";

export const report = async(req , res)=>{
try{

    const userId = req.user.userId;
    const{type , itemname , description , location , image , foundOn , contact , reportStatus , reportedBy} = req.body;
    
    if(!userId){
        return res.status(400).json({
            message : "User not found"
        })
    }

     if(!type || !itemname || !description || !location || !image || !foundOn || !contact || !reportStatus || !reportedBy){
        return res.status(404).json({
            message : 'some missing value',
            success : false
        });
     }

     const Tosave = {
        type : type,
        itemname : itemname,
        description : description,
        location : location,
        image   : image,
        foundOn : foundOn,
        contact : contact,
        reportStatus : reportStatus,
        reportedBy  : reportedBy
     }
     
     const createdItem = await Items.create(Tosave)
     const user = await User.findById(userId);

     user.reports.push(createdItem._id);
     await user.save();
     
     if(!createdItem){
        return res.status(404).json({
            message : 'error creating',
            success : false
        });
     }
     
     return res.status(200).json({
        reports:createdItem,
        success : true
     });


    }catch(error){
        console.log(error);

    }

}

export const allReports = async(req , res) => {
     try{
         
        const report = await Items.find().populate({
              path : 'reportedBy'
        });
          return res.status(200).json({
                 reports : report,
                 success : true
          })

     }catch(error){
         console.log(error)
     }

}


export const ReportById = async(req , res) => {
       try{
           
            const reportId = req.params.id;

            const found = await Items.findById(reportId).populate({
                  path : "reportedBy"
            });

            if(!found){
                return res.status(404).json({
                    message : "item not found"
                })
            }
            
            return res.status(200).json({
                report : found,
                success : true
            })

       }catch(error){
             console.log(error);
       }
}












