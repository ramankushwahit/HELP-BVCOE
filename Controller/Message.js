import {Message} from "../models/Message.js";
import {ChatForum} from "../models/ChatForum.js";
import { Conversation } from "../models/Conversation.js";
import {getReceiverSocketId , io} from "../socket/Socket.js";


export const sendMessage = async(req , res) => {
     try{

         const senderId = req.user.userId;
         const receiverId = req.params.id;
         const {message} = req.body;
    console.log(senderId , receiverId);
         
         // It checks if there's already a conversation
         let gotconversation = await Conversation.findOne({
              participants : {$all : [senderId , receiverId]},
         })
         
         // If no conversation was found, it creates a new one with both users added to the participants array.

         if(!gotconversation){
            gotconversation = await Conversation.create({
                participants : [senderId , receiverId]
            })
         };
          
         // A new message is created and saved in the Message collection.
         const newMessage = await Message.create({
               senderId,
               receiverId,
               message
         })

         // If the message was successfully created, it's added to the messages array inside the conversation document.
         if(newMessage){
            gotconversation.messages.push(newMessage._id);
         }

         await Promise.all([gotconversation.save() , newMessage.save()]);
         
        // Looks up if the receiver is online by checking their socket ID
         const receiverSocketId = getReciverSocketId(receiverId);
         console.log(receiverSocketId);

        // if the receiver is online (receiverSocketId exists), it sends them the message in real time using io.emit to their specific socket.
         if(receiverSocketId){
             console.log("Hello message" , newMessage)
             io.to(receiverSocketId).emit("newPrivateMessage" , newMessage);
         }
          
         return res.status(201).json({
            newMessage,
            message : "all good"

        })

         
     }catch(error){
        console.log(error);
        return res.status(401).json({
            message : "Something went wrong",
            success : false
        })   

     }
}


export const getMessage  = async(req , res) => {
console.log("inside message");

  try{
     
    const receiverId = req.params.id;
    const senderId  = req.user.userId;

    // Looks in the Conversation collection for a conversation that includes both the sender and receiver. 
    const conversation  = await Conversation.findOne({
        participants : {$all : [senderId , receiverId]}
    }).populate("message");

    // if No Conversation Found
     if(!conversation){
        return res.status(200).json({
             message : "conversation not found",
             conversation : [],
             success : false
        });
     }
     
     //  If Conversation Exists
     return res.status(200).json({
        message : conversation.message,
        success : true
     });


  }catch(error){
     console.log(error);
     return res.status(500).json({
        message : "failed to retrieve message"
     });
  }

}


export const sendMessageToChatForum = async (req , res) => {
  try{
      
    const { content } = req.body;
    const senderId   = req.params.id;

    let chatForum = await ChatForum.findOneAndUpdate(
       {},
       {$push : {messages : {senderId , content}}},
       {new : true , upsert : true}
    ).populate({
        path : 'messages.senderId',
    });
    
    // Retrieves the last message from the messages array
    const latestMessage = chatForum.messages[chatForum.messages.length -1];

    // Broadcast to All Users in the openForum Room
    io.to('openForum').emit('openChatMessage' , latestMessage);

    res.status(201).json({
        message : "Message sent successfully",
        newmsg : latestMessage
    });


  }catch(error){
    console.error(error);
        res.status(500).json({
             message: "Failed to send message" 
            });
    }
}

export const getChatForumMessages = async(req , res) => {

    try{

         const chatForum = await ChatForum.findOne().populate({
            path : 'message.senderId',
         });

         if(!chatForum){
            return res.status(200).json({
                message : "chat forum not found",
                openChatmessages : {
                    messages : []
                }
            });
         }

         res.status(200).json({
            openChatmessages : chatForum
         });


    }catch(error){
        console.log(error);
        res.status(500).json({
            message : 'failed to retrieve message'
        });
    }
};

