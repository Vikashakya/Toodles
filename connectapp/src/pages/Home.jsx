import React from "react";
import { Link } from "react-router-dom";
import { Card, Button, Row, Col, Accordion } from "react-bootstrap";
import videoChatImg from "../assets/3708508.jpg";
import textChatImg from "../assets/text.png";
const Home = () => (
  <div className="text-center home-page">
    <h2 className="my-4">Talk to Strangers!</h2>
    <Row className="justify-content-center">
      <Col md={6}>
        <Card className="p-4 shadow-sm chat-card">
          <Card.Img  className="chat-card-img" variant="top" src={textChatImg} alt="Text Chat" />
          <Card.Body>
           <p className="mt-2 text-muted">Chat with random people instantly! Make new friends and see where the conversation goes.
             Share your thoughts, jokes, or secrets—anything goes. It's safe, easy, and super fun</p>
            <Button as={Link} to="/textchat" variant="outline-primary" className="mt-3 rounded-pill">
              Text Chat
            </Button>
            
          </Card.Body>
        </Card>
      </Col>
      <Col md={6}>
        <Card className="p-4 shadow-sm chat-card">
          <Card.Img  className="chat-card-img" variant="top" src={videoChatImg} alt="Text Chat" />
          <Card.Body>
             <p className="mt-2 text-muted">Start a live video call with someone new! Meet, smile, and connect in real time. See faces, hear voices, and make conversations more personal. Every call is a chance to meet someone interesting!</p>
            <Button as={Link} to="/videochat" variant="outline-primary" className="mt-3 rounded-pill">
              Video Chat
            </Button>
           
          </Card.Body>
        </Card>
      </Col>
    </Row>

   <div className="justify-content-center py-5">
    <Row className="justify-content-center py-1">
      <Col>
      <Accordion defaultActiveKey={null}>
      <Accordion.Item eventKey="0" className="faq">
        <Accordion.Header className="faq-header">Is this platform appropriate for minors?</Accordion.Header>
        <Accordion.Body>
         This platform is designed for users who are 18 years and older. We value the safety 
         and well-being of our users. It is strongly advised that minors should use age-appropriate
          platforms for online communications.
        </Accordion.Body>
      </Accordion.Item>
    </Accordion>
      </Col>
      </Row>

    <Row className="justify-content-center py-1">
      <Col>
      <Accordion defaultActiveKey={null}>
      <Accordion.Item eventKey="0" className="faq">
        <Accordion.Header className="faq-header">Can I use Toodles on a global scale?</Accordion.Header>
        <Accordion.Body>
          Definately, this platform allow users to make new friends around the world,
           experience different cultures and meet people from different walks of life.
        </Accordion.Body>
      </Accordion.Item>
    </Accordion>
      
      </Col>
    </Row>

    <Row className="justify-content-center py-1">

      <Col>
      <Accordion defaultActiveKey={null}>
      <Accordion.Item eventKey="0" className="faq">
        <Accordion.Header className="faq-header">How fast is the matching process on this platform?</Accordion.Header>
        <Accordion.Body>
         The matching process on this platform is fast and easy! User can match someone 
         seamlessly with a stable internet connection
        </Accordion.Body>
      </Accordion.Item>
    </Accordion>
      
      </Col>
    </Row>
    <Row className="justify-content-center py-1">

      <Col>
      <Accordion defaultActiveKey={null}>
      <Accordion.Item eventKey="0" className="faq">
        <Accordion.Header  >Is Toodles free to use?</Accordion.Header>
        <Accordion.Body>
         Yes, users can use Toodles free of charge. Dive into random video chats, talk to strangers, 
         and enjoy fun experience with cool people without any subscription fees!
        </Accordion.Body>
      </Accordion.Item>
    </Accordion>
      </Col>
    </Row>

    </div>
   

  </div>
);

export default Home;
