package com.example.demo.handler;

import java.util.ArrayDeque;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Queue;
import java.util.Set;

import org.apache.catalina.mapper.Mapper;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;



public class SignalingHandler extends TextWebSocketHandler {
    
    private final Set<WebSocketSession> liveusers = new HashSet<>();
    private final Map<WebSocketSession, WebSocketSession> pairs = new HashMap<>();
    private final ObjectMapper mapper = new ObjectMapper();
    private final Queue<HashMap<WebSocketSession, TextMessage>> queue=new ArrayDeque<>();
    private final Queue<HashMap<WebSocketSession, TextMessage>> chatqueue=new ArrayDeque<>();
   
    @Override
    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
    
  
            
           
            try {
                session.sendMessage(new TextMessage("{\"type\":\"waiting\"}"));
            } catch (Exception e) {
                System.err.println("Failed to send waiting message: " + e.getMessage());
            }
       
    }

    @Override
    protected void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {
    	 
      
       JsonNode json = mapper.readTree(message.getPayload());
       //System.out.println(json);
       String type = json.get("type").asText();
      // System.out.println(type);
       
       
       
       
       
       if(type.equals("offer"))
       {    HashMap<WebSocketSession,TextMessage> h=new HashMap<>();
	        h.put(session, message);
	        queue.offer(h);
	        
    	   if(queue.size()<2)
    	   {
    		  
    	   }else 
    	   {  
    		   HashMap<WebSocketSession,TextMessage> partner1=new HashMap<>();
    		   HashMap<WebSocketSession,TextMessage>partner2=new HashMap<>();
    		  // System.out.println(partner1);
    		  // System.out.println(partner1);
    		   synchronized(queue) {
    	   	        partner1 = queue.poll();
    	   	        partner2 = queue.poll();
    	   	        }
    	   		    if (partner1 == null || partner2 == null || partner1.isEmpty() || partner2.isEmpty()) {
    	   	           return; // One of the partners left
    	   	       }
    		   
    		   WebSocketSession p1,p2;
    		   p1=partner1.keySet().iterator().next();
    		   p2=partner2.keySet().iterator().next();
    		   pairs.put(p1, p2);
    		   pairs.put(p2, p1);
    		   p1.sendMessage(new TextMessage("{\"type\":\"match\"}"));
    		   p2.sendMessage(new TextMessage("{\"type\":\"match\"}"));
    		   p1.sendMessage(partner2.get(p2));
    		   
    		  
    		   
    		   
    	   }
       }else if(type.equals("chatoffer"))
       {
    	   
    	   HashMap<WebSocketSession,TextMessage> h=new HashMap<>();
	        h.put(session, message);
	        chatqueue.offer(h);
	       
   	        if(chatqueue.size()<2)
   	        {
   		  
   	       }else 
   	       {  
   		     HashMap<WebSocketSession,TextMessage> partner1=new HashMap<>();
   		      HashMap<WebSocketSession,TextMessage>partner2=new HashMap<>();
   		  // System.out.println(partner1);
   		  // System.out.println(partner1);
   		   synchronized(chatqueue) {
   	        partner1 = chatqueue.poll();
   	        partner2 = chatqueue.poll();
   	        }
   		    if (partner1 == null || partner2 == null || partner1.isEmpty() || partner2.isEmpty()) {
   	           return; // One of the partners left
   	       }
   		   WebSocketSession p1,p2;
   		   p1=partner1.keySet().iterator().next();
   		   p2=partner2.keySet().iterator().next();
   		   
   		   pairs.put(p1, p2);
   		   pairs.put(p2, p1);
   		   p1.sendMessage(new TextMessage("{\"type\":\"match\"}"));
   		   p2.sendMessage(new TextMessage("{\"type\":\"match\"}"));
   		   p1.sendMessage(partner2.get(p2));
   	       }
    	   
       }else if(type.equals("candidate"))
       {   if(pairs.get(session)!=null && session.isOpen())
    	   {pairs.get(session).sendMessage(message);
    	    
    	   }
    	   
       }else if(type.equals("answer"))
       {
    	   if(pairs.get(session)!=null && session.isOpen())
    	   {pairs.get(session).sendMessage(message);
    	   }
       }else if(type.equals("partner-left")){
    	   afterConnectionClosed(session, null);
       }
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) throws Exception {
    WebSocketSession partner = pairs.remove(session);
   if (partner != null) {
            pairs.remove(partner);
            if (partner.isOpen()) {
                try {
                    partner.sendMessage(new TextMessage("{\"type\":\"partner-left\"}"));
                } catch (IllegalStateException e) {
                    System.out.println("Cannot send message: partner session already closed");
                }
            }
        }else 
        {   if(!queue.isEmpty())
        	{  queue.forEach(n->{
        		 if(n.containsKey(session))
        		 {
        			 n.remove(session);
        		 }
        	   });
        	}
            
        if(!chatqueue.isEmpty())
    	{  chatqueue.forEach(n->{
    		 if(n.containsKey(session))
    		 {
    			 n.remove(session);
    		 }
    	   });
    	}
        }
        
    

}
}