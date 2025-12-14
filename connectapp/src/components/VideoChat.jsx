import React, { useEffect, useRef } from "react";
import { useState } from "react";
import Spinner from 'react-bootstrap/Spinner';
const protocol = window.location.protocol === "https:" ? "wss" : "ws";
const wsUrl = `${protocol}://${window.location.host}/signal`;
//const wsUrl="https://192.168.1.7:8080/signal";
function VideoChat() {
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const pcRef = useRef(null);
  const wsRef = useRef(null);
  const localStreamRef = useRef(null);
  const dataChannel=useRef(null);
  const [input,setInput]=useState('');
  const [msg,setMsg]=useState([]);
  const [loading, setLoading] = useState(false);
  const [isPhone, setIsPhone] = useState(false);


  /** --------------------------------------------------
   *  Create NEW PeerConnection (used for start/stop/next)
   * -------------------------------------------------- */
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
    pcRef.current.ontrack = (event) => {
      console.log("🎥 Remote stream received");
      remoteVideoRef.current.srcObject = event.streams[0];
      
      
  

          
    };

    pcRef.current.onicecandidate = (event) => {
      if (event.candidate && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.send(
          JSON.stringify({ type: "candidate", candidate: event.candidate })
        );
      }
    };

    
  };

  /** -----------------------------------------
   *  SETUP WEBSOCKET + CAMERA ONCE
   * ----------------------------------------- */
  useEffect(() => {
    // Connect WebSocket
    console.log(wsUrl);
    wsRef.current = new WebSocket(wsUrl);
    wsRef.current.onopen = () => console.log("✅ WebSocket connected");

    wsRef.current.onmessage = handleSignalMessage;
  
    // Create first PeerConnection
    createPeerConnection();
    
    // Start local camera
    navigator.mediaDevices
      .getUserMedia({ video: true, audio: true })
      .then((stream) => {
        localStreamRef.current = stream;
        localVideoRef.current.srcObject = stream;

        stream.getTracks().forEach((track) => {
          pcRef.current.addTrack(track, stream);
        });
      })
      .catch((err) => console.error("Media error:", err));
      const checkIsPhone = () => {
    setIsPhone(window.innerWidth <= 768);
     };

      checkIsPhone();
      window.addEventListener('resize', checkIsPhone);



    return () => {
      

      if (wsRef.current) wsRef.current.close();

      if (pcRef.current) pcRef.current.close();

      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((t) => t.stop());
      }
      window.removeEventListener('resize', checkIsPhone);
    };
     


  }, []);

  /** -----------------------------------------
   *  HANDLE SIGNALING MESSAGES
   * ----------------------------------------- */
  const handleSignalMessage = async (event) => {
    const data = JSON.parse(event.data);

    switch (data.type) {
      case "offer":
        
        setLoading(false);

        await pcRef.current.setRemoteDescription(
          new RTCSessionDescription(data.offer)
        );

        const answer = await pcRef.current.createAnswer();
        await pcRef.current.setLocalDescription(answer);

        wsRef.current.send(JSON.stringify({ type: "answer", answer }));
        break;

      case "answer":
        
        setLoading(false);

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
        
        await stopCall();
        break;

      default:
        
    }
  };
  const handleChatMessage =async (event)=>{
    
      const text=event.data;
       setMsg(prev => [...prev, {text, sender: "them" }]);
      console.log(event.data);
      
  }
  const sendChat=()=>{
    if (!dataChannel.current || dataChannel.current.readyState !== "open") {
    console.log("DataChannel not ready");
    return;
  }
  setMsg(prev => [...prev, {text: input, sender: "me" }]);
  dataChannel.current.send(input);
  
  setInput('');
  }
  /** -----------------------------------------
   *  SEND OFFER (FIND BUTTON)
   * ----------------------------------------- */
  const startCall = async () => {
    if (!pcRef.current) return;
    if (wsRef.current.readyState !== WebSocket.OPEN) return;
  
    
    setLoading(true);
    

    const offer = await pcRef.current.createOffer();
    await pcRef.current.setLocalDescription(offer);

    wsRef.current.send(JSON.stringify({ type: "offer", offer }));
    
    
  };

  /** -----------------------------------------
   *  STOP CALL (RESET EVERYTHING)
   * ----------------------------------------- */
  const stopCall = async () => {
    
     setMsg([]);
    // Close and replace PeerConnection
    setLoading(false);
    if (pcRef.current) {
     pcRef.current.getSenders().forEach((s) => pcRef.current.removeTrack(s));

      pcRef.current.close();
      
    }

    remoteVideoRef.current.srcObject = null;
    wsRef.current.send(JSON.stringify({type: "partner-left"}));

    // Create NEW PeerConnection
    createPeerConnection();

    // Re-add local tracks
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((track) => {
        pcRef.current.addTrack(track, localStreamRef.current);
      });
    }

    console.log("✔ Call stopped & PeerConnection reset");
  };

  /** -----------------------------------------
   *  NEXT (STOP + START AGAIN)
   * ----------------------------------------- */
  const nextCall = async () => {
    await stopCall();
    await startCall();
  };

  return (
    <div className="container-fluid vh-100 d-flex flex-column bg-light p-3">
      <div className="row flex-grow-1 g-0">
        <div className="col-md-8 position-relative bg-dark remote-container"   style={{ height: isPhone ? '400px' : '700px'}} >
            {loading && (
                <div className="position-absolute top-50 start-50 translate-middle" style={{ zIndex: 10 }} >
                  <Spinner animation="border" variant="primary" style={{ width: "6rem", height: "6rem" }} />
                </div>
            )}
            <video className="w-100  object-fit-cover remote-video" ref={remoteVideoRef} autoPlay playsInline  style={{ height: isPhone ? '400px' : '700px'}} ></video>

            <div className="position-absolute bottom-0 end-0 m-3 border border-light rounded overflow-hidden" style={{ width: "200px", height: "120px" }} >
               <video
                  className="w-100 h-100 object-fit-cover"
                  ref={localVideoRef}
                   autoPlay
                   muted
                   playsInline
                ></video>
            </div>

            <div className="position-absolute bottom-0 start-50 translate-middle-x mb-4 d-flex gap-3">
                <button className="btn btn-primary px-4" onClick={startCall}>
                   Find
                </button>
                <button className="btn btn-danger px-4" onClick={stopCall}>
                 Stop
                </button>
                <button className="btn btn-secondary px-4" onClick={nextCall}>
                 Next
                </button>
            </div>
        </div>

        <div className="col-md-4 d-flex flex-column border-start bg-white">
          <div className="flex-grow-1 p-3 overflow-auto " style={{ height: "20vh" }}>
              
              {msg.map((m, i) => (
                <div key={i} className={`d-flex mb-2 ${m.sender === "me" ? "justify-content-end" : ""}`} >
                   <div className={`p-2 rounded ${m.sender === "me"? "bg-primary text-white" : "bg-light" }`}>
                     {m.text}
                   </div>
                </div>
              ))}
          </div>

          <div className="p-3 border-top d-flex">
            <input
              type="text"
              className="form-control me-2"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="btn btn-primary" onClick={sendChat}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoChat;
