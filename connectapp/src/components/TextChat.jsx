import React, { useState ,useRef, useEffect} from "react";
import "./ChatUI.css";
import { BsPaperclip } from "react-icons/bs";
import textimg from "../assets/find.png";
import { Card } from "react-bootstrap";
const protocol = window.location.protocol === "https:" ? "wss" : "ws";
const wsUrl = `${protocol}://${window.location.host}/signal`;
//const wsUrl="wss://192.168.1.7:8080/signal";
export default function TextChat() {
  const [text, setText] = useState("");
  const [msg, setMsg] = useState([]);
  const fileInputRef = useRef(null);
  const dataChannel=useRef(null);
   const pcRef = useRef(null);
    const wsRef = useRef(null);
  const [input,setInput]=useState('');
  const [Connection, setConnection]=useState('find');



  const sendMsg = () => {
    if (!text.trim()) return;
    setMsg([...msg, { sender: "me", text }]);
    dataChannel.current.send(text);
    setText("");
  };

 const Attachment=()=>{
  
  fileInputRef.current.click();
 };
 const handleFileChange = (event) => {
   const file = event.target.files;

};






//create peer connection
const createPeerConnection = async () => {
   
    const configuration = {
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    };
    
    pcRef.current = new RTCPeerConnection(configuration);

    const channel=await pcRef.current.createDataChannel("chat");
    dataChannel.current=channel;
    dataChannel.current.onmessage = handleChatMessage;

    pcRef.current.ondatachannel=(event)=>{
      dataChannel.current=event.channel;
     
    }
    pcRef.current.onicecandidate = (event) => {
      if (event.candidate && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.send(
          JSON.stringify({ type: "candidate", candidate: event.candidate })
        );
      }
    };
    await Promise.resolve();

  };
//handle signal 

const handleSignalMessage = async (event) => {
    const data = JSON.parse(event.data);

    switch (data.type) {
      case "chatoffer":
       
      
        setConnection('peer');
        await pcRef.current.setRemoteDescription(
          new RTCSessionDescription(data.offer)
        );

        const answer = await pcRef.current.createAnswer();
        await pcRef.current.setLocalDescription(answer);

        wsRef.current.send(JSON.stringify({ type: "answer", answer }));
        break;

      case "answer":
        
      
        setConnection('peer');
        await pcRef.current.setRemoteDescription(
          new RTCSessionDescription(data.answer)
        );
        
        break;

      case "candidate":
        if (data.candidate) {
          try {
            await pcRef.current.addIceCandidate(data.candidate);
          } catch (err) {
            console.error("ICE error:", err);
          }
        }
        break;

      case "match":
        break;

      case "partner-left":
        setConnection('find');
        break;

      default:
       
    }
  };
  //useeffect 

useEffect(()=>{
     wsRef.current = new WebSocket(wsUrl);
     //console.log(wsUrl);
     wsRef.current.onopen = () => console.log("✅ WebSocket connected");
     wsRef.current.onmessage = handleSignalMessage;
      createPeerConnection();
      wsRef.current.onclose = () => console.log("❌ WebSocket disconnected");


     return () => {
     

      if (wsRef.current) wsRef.current.close();

      if (pcRef.current) pcRef.current.close();

    };


},[]);

//find partner
const findPatner= async()=>{
  setMsg([]);
   if (!pcRef.current) return;
   if (wsRef.current.readyState !== WebSocket.OPEN) return;
   setConnection('waiting');
   



   await createPeerConnection();
   const offer = await pcRef.current.createOffer();
   await pcRef.current.setLocalDescription(offer);

   wsRef.current.send(JSON.stringify({ type: "chatoffer", offer }));


};
// handle message 

const handleChatMessage =async (event)=>{
    
      const text=event.data;
       setMsg(prev => [...prev, {text, sender: "them" }]);
      
      
  }

  const sendChat=()=>{
    if (!dataChannel.current || dataChannel.current.readyState !== "open") {
    return;
     }
     setMsg(prev => [...prev, {text: input, sender: "me" }]);
     dataChannel.current.send(input);
  
     setInput('');
  }


  const handleStopChat= async()=>{
     setMsg([]);
    // Close and replace PeerConnection
     setConnection('find');
    if (pcRef.current) {
     

      pcRef.current.close();
      
    }
    wsRef.current.send(JSON.stringify({type: "partner-left"}));
    
    


  };
  const handleNextPartner=async ()=>
  {
       await handleStopChat();
       await findPatner();

  };

  return (
    <div >
   {Connection==='peer'?(<div className="chat-container">
      {/* Header */}
      <div className="chat-header">
           
           <div style={{ float: "right" }}>
           <button onClick={handleStopChat}>Stop Chat</button>
           <button onClick={handleNextPartner}>Next Partner</button>
          </div>
         
      </div>

      {/* Chat Area */}
      <div className="chat-body">
         {msg.map((m, i) => (
                <div key={i} className={`d-flex mb-2 ${m.sender === "me" ? "justify-content-end" : ""}`} >
                   <div className={`p-2 rounded ${m.sender === "me"? "bg-primary text-white" : "bg-light" }`}>
                     {m.text}
                   </div>
                </div>
              ))}
      </div>

      {/* Input Area */}

      <div className={`chat-input-area`}>
        <div className="input-box">
          <input
            type="text"
            placeholder="message type"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <BsPaperclip className="attach-icon" onClick={Attachment} />
          <input type="file" accept="*" webkitdirectory="true" directory="true" ref={fileInputRef} style={{ display: "none" }} onChange={handleFileChange} />

          <button className="send-btn" onClick={sendMsg}>
            <span className="send-arrow">&#x27A4;</span>
          </button> 
       
        </div>
      </div>
      
    </div>
    
   ): (Connection==='waiting'?(
      <div>
         <div className="waiting-screen">
         <div className="loading-spinner"></div>

         <p className="waiting-text">Looking for a partner...</p>

       <button className="waiting-cancel-btn" onClick={handleStopChat}>
           Cancel
        </button>
     </div>
      </div>


     ):(
      <div className="no-connection card mx-auto" style={{ maxWidth: "900px",minHeight: "400px", padding: "30px", textAlign: "center", background: "white", margin: "20px"}}>
        <Card.Img  className="chat-card-img" variant="top" src={textimg} alt="Text Chat" />
        <p className="card-text" style={{ fontSize: "1.1rem", lineHeight: "1.6", padding: "20px" }}>
         This is a one-on-one random chat room. You can safely start chat and share pics without registration! 
         This is a great omegle random text chat alternative. By starting random chat you agree to the 
         <a href="/terms" style={{ marginLeft: "4px" }}>Terms of Use</a> and 
        <a href="/privacy" style={{ marginLeft: "4px" }}>Privacy Policy</a>. 
         You can also have a good time on chat rooms and talk to strangers.
         We recommend you read our <a href="/safe-chatting-guide">Safe Chatting Guide</a> to ensure a secure and enjoyable experience.
       </p>

         <button onClick={findPatner} className="btn btn-primary" style={{ padding: "4px 10px", fontSize: "0.8rem", maxWidth: "100px",alignSelf: "center"}}>
         Find Partner
        </button>
        </div>
   ))}
    </div>
  );
}
