import ChatbotIcon from './ChatbotIcon';

const ChatMessage = ({ chat, key }) => {
  return chat.hideInChat ? null : (
    <div
      key={key}
      className={`message ${chat.role === 'model' ? 'bot' : 'user'}-message ${
        chat.isError ? 'error' : ''
      }`}
    >
      {chat.role === 'model' ? <ChatbotIcon /> : ''}
      <p className='message-text'>{chat.text}</p>
    </div>
  );
};

export default ChatMessage;
