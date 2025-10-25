import React from 'react';

const ChatbotButton = () => {
  const openChatbot = () => {
    window.open('https://app--medi-chat-ai-642be53f.base44.app', 'Chatbot', 'width=400,height=600');
  };

  return (
    <button onClick={openChatbot} className="btn " style={{backgroundColor: "rgba(107, 119, 227, 1)", color: "white", position: 'fixed', bottom: '20px', right: '20px', borderRadius: '50px', padding: '10px 20px', boxShadow: '0 4px 8px rgba(0,0,0,0.2)'}}>
      HEALTH  ASSISTANCE
    </button>
  );
};

export default ChatbotButton;
