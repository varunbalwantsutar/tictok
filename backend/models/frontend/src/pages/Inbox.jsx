import React, { useState } from 'react';
import './Inbox.css';
import { AiOutlinePlus, AiOutlineLeft, AiOutlineSend, AiOutlineCheck, AiOutlineCamera, AiOutlinePicture, AiOutlinePlayCircle, AiOutlineHeart, AiOutlineUser } from "react-icons/ai";
import { BsFillCameraVideoFill, BsChatDots } from "react-icons/bs";
import { useNavigate } from 'react-router-dom';

// Mock Data
const NOTIFICATIONS = [
    { id: 1, type: "like", user: "neon_girl", userAvatar: "https://i.pravatar.cc/150?u=neon", text: "liked your video", time: "2m", read: false, thumbnail: "https://picsum.photos/100/100?random=201" },
    { id: 2, type: "comment", user: "fitness_pro", userAvatar: "https://i.pravatar.cc/150?u=fit", text: "commented: 'Awesome!'", time: "1h", read: true, thumbnail: "https://picsum.photos/100/100?random=202" },
    { id: 3, type: "follow", user: "chef_master", userAvatar: "https://i.pravatar.cc/150?u=chef", text: "started following you", time: "5h", read: false },
    { id: 4, type: "mention", user: "travel_bug", userAvatar: "https://i.pravatar.cc/150?u=travel", text: "mentioned you in a comment", time: "1d", read: true, thumbnail: "https://picsum.photos/100/100?random=203" },
];

const CONVERSATIONS = [
  { id: 1, name: "neon_girl", lastMsg: "Loved your new video! 🔥", time: "2m", unread: 2, avatar: "https://i.pravatar.cc/150?u=neon" },
  { id: 2, name: "fitness_pro", lastMsg: "Check out this challenge", time: "1h", unread: 0, avatar: "https://i.pravatar.cc/150?u=fit" },
  { id: 3, name: "chef_master", lastMsg: "Recipe link?", time: "2d", unread: 0, avatar: "https://i.pravatar.cc/150?u=chef" },
];

const MESSAGES = {
    1: [
        { id: 1, text: "Hey! Nice content.", sender: "them", type: "text" },
        { id: 2, text: "Thanks! Trying out new styles.", sender: "me", type: "text" },
        { id: 3, text: "Loved your new video! 🔥", sender: "them", type: "text" },
        { id: 4, type: "video", thumbnail: "https://picsum.photos/200/300?random=50", sender: "me" }
    ]
};

// ... Mock Users for Group Creation
const FRIENDS = [
    { id: 1, name: "neon_girl", avatar: "https://i.pravatar.cc/150?u=neon" },
    { id: 2, name: "fitness_pro", avatar: "https://i.pravatar.cc/150?u=fit" },
    { id: 3, name: "chef_master", avatar: "https://i.pravatar.cc/150?u=chef" },
    { id: 4, name: "travel_bug", avatar: "https://i.pravatar.cc/150?u=travel" },
];

function ChatInterface({ chatPartner, initialMessages, onBack }) {
    const [input, setInput] = useState("");
    const [chatHistory, setChatHistory] = useState(initialMessages);

    const sendMessage = () => {
        if(!input.trim()) return;
        setChatHistory([...chatHistory, { id: Date.now(), text: input, sender: 'me', type: 'text' }]);
        setInput("");
    };

    return (
        <div className="chat">
            <div className="chat__header">
                <AiOutlineLeft className="chat__back" onClick={onBack} />
                <div className="chat__headerInfo">{chatPartner?.name || "Chat"}</div>
                <BsFillCameraVideoFill />
            </div>
            <div className="chat__messages">
                {chatHistory.map(msg => (
                    <div 
                        key={msg.id} 
                        className={`chat__bubble ${msg.sender === 'me' ? 'sent' : 'received'} ${msg.type === 'video' ? 'video-msg' : ''}`}
                    >
                        {msg.type === 'text' ? (
                            msg.text
                        ) : (
                            <div className="chat__videoCard">
                                <img src={msg.thumbnail} alt="video thumb" />
                                <div className="chat__playOverlay"><AiOutlinePlayCircle /></div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <div className="chat__inputBar">
                <AiOutlineCamera className="chat__iconAction" />
                <AiOutlinePicture className="chat__iconAction" />
                <textarea 
                    className="chat__input" 
                    placeholder="Send a message..." 
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            sendMessage();
                        }
                    }}
                    style={{ resize: 'none', height: '40px', paddingTop: '10px' }}
                />
                <AiOutlineSend className="chat__sendBtn" onClick={sendMessage} />
            </div>
        </div>
    );
}

function NewGroupChat({ onCancel, onCreate }) {
    const [groupName, setGroupName] = useState("");
    const [selectedUsers, setSelectedUsers] = useState([]);

    const toggleUser = (id) => {
        if(selectedUsers.includes(id)) {
            setSelectedUsers(selectedUsers.filter(u => u !== id));
        } else {
            setSelectedUsers([...selectedUsers, id]);
        }
    };

    return (
        <div className="inbox">
            <div className="inbox__header">
                <AiOutlineLeft style={{position: 'absolute', left: 15, cursor:'pointer'}} onClick={onCancel} />
                Create Group
                <span 
                    style={{position: 'absolute', right: 15, fontSize: '14px', color: '#fe2c55', cursor:'pointer'}}
                    onClick={() => onCreate(groupName)}
                >
                    Create
                </span>
            </div>
            
            <div style={{padding: '15px'}}>
                 <input 
                    type="text" 
                    placeholder="Group Name (Optional)"
                    className="chat__input" 
                    style={{width: '100%', marginBottom: '20px', backgroundColor: '#222'}}
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                 />

                 <div style={{fontWeight: 600, marginBottom: '10px'}}>Select Friends</div>
                 
                 {FRIENDS.map(user => (
                     <div key={user.id} className="inbox__item" onClick={() => toggleUser(user.id)}>
                         <img src={user.avatar} className="inbox__avatar" alt="avatar" />
                         <div className="inbox__content">
                             <div className="inbox__name">{user.name}</div>
                         </div>
                         <div style={{
                             width: 20, height: 20, 
                             borderRadius: '50%', 
                             border: '1px solid #666',
                             backgroundColor: selectedUsers.includes(user.id) ? '#fe2c55' : 'transparent',
                             display: 'flex', justifyContent: 'center', alignItems: 'center'
                         }}>
                             {selectedUsers.includes(user.id) && <AiOutlineCheck color="white" size={12}/>}
                         </div>
                     </div>
                 ))}
            </div>
        </div>
    );
}



function Inbox() {
  const navigate = useNavigate();
  const [activeChat, setActiveChat] = useState(null); // ID of chat or null
  const [isCreatingGroup, setIsCreatingGroup] = useState(false);
  const [activeTab, setActiveTab] = useState("Activity"); // Activity or Messages

  // Chat View
  if (activeChat) {
      const chatPartner = CONVERSATIONS.find(c => c.id === activeChat);
      const messages = MESSAGES[activeChat] || [];
      return (
        <ChatInterface 
            chatPartner={chatPartner} 
            initialMessages={messages} 
            onBack={() => setActiveChat(null)} 
        />
      );
  }

  // Create Group View
  if (isCreatingGroup) {
      return (
          <NewGroupChat 
            onCancel={() => setIsCreatingGroup(false)} 
            onCreate={(name) => {
                alert(`Group "${name || 'New Group'}" Created!`);
                setIsCreatingGroup(false);
            }} 
          />
      );
  }

  // Inbox Main View
  return (
    <div className="inbox">
       <div className="inbox__header">
           <div style={{flex:1, textAlign:'center', fontSize:'16px', fontWeight:700}}>Inbox</div>
           <AiOutlinePlus className="inbox__newChat" onClick={() => setIsCreatingGroup(true)}/>
       </div>

       <div className="inbox__tabs">
           <div className={`inbox__tab ${activeTab === 'Activity' ? 'active' : ''}`} onClick={() => setActiveTab('Activity')}>Activity</div>
           <div className={`inbox__tab ${activeTab === 'Messages' ? 'active' : ''}`} onClick={() => setActiveTab('Messages')}>Messages</div>
       </div>

       <div className="inbox__list">
           {activeTab === 'Messages' ? (
               // Messages List
               CONVERSATIONS.map(convo => (
                   <div className="inbox__item" key={convo.id} onClick={() => setActiveChat(convo.id)}>
                       <img src={convo.avatar} className="inbox__avatar" alt="avatar" />
                       <div className="inbox__content">
                           <div className="inbox__name">{convo.name}</div>
                           <div className="inbox__preview">{convo.lastMsg}</div>
                       </div>
                       <div className="inbox__meta">
                           <span>{convo.time}</span>
                           {convo.unread > 0 && <div className="inbox__badge">{convo.unread}</div>}
                       </div>
                   </div>
               ))
           ) : (
               // Notifications List
               NOTIFICATIONS.map(note => (
                   <div className="inbox__item" key={note.id}>
                       <div className="inbox__avatarContainer">
                           <img src={note.userAvatar} className="inbox__avatar" alt="avatar" />
                           <div className={`inbox__iconBadge ${note.type}`}>
                               {note.type === 'like' && <AiOutlineHeart />}
                               {note.type === 'comment' && <BsChatDots />}
                               {note.type === 'follow' && <AiOutlineUser />}
                               {note.type === 'mention' && <span style={{fontSize:10}}>@</span>}
                           </div>
                       </div>
                       <div className="inbox__content">
                           <div className="inbox__notificationText">
                               <span style={{fontWeight:700, marginRight: 4}}>{note.user}</span>
                               {note.text}
                               <span style={{fontSize:11, color:'#888', marginLeft: 6}}>{note.time}</span>
                           </div>
                       </div>
                       {note.thumbnail ? (
                           <div className="inbox__thumbnail">
                               <img src={note.thumbnail} alt="thumb" />
                           </div>
                       ) : (
                           note.type === 'follow' ? (
                               <button className="inbox__followBtn">Follow back</button>
                           ) : null
                       )}
                       {!note.read && <div className="inbox__dot"></div>}
                   </div>
               ))
           )}
       </div>
    </div>
  );
}

export default Inbox;
