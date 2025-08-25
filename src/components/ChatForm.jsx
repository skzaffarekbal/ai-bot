import { useRef } from 'react';

const ChatForm = ({ isLoading, setIsLoading, chatHistory, setChatHistory, generateBotResponse }) => {
  const inputRef = useRef();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if(isLoading) return;
    const userMessage = inputRef.current.value.trim();
    if (!userMessage) return;
    inputRef.current.value = '';

    setChatHistory((prevHistory) => [...prevHistory, { role: 'user', text: userMessage }]);

    setTimeout(() => {
      setChatHistory((prevHistory) => [...prevHistory, { role: 'model', text: 'Thinking...' }]);
      setIsLoading(true);
      generateBotResponse([...chatHistory, { role: 'user', text: userMessage }]);
    }, 600);
  };

  return (
    <form action='#' className='chat-form' onSubmit={handleFormSubmit}>
      <input
        ref={inputRef}
        type='text'
        className='message-input'
        required
        placeholder='Message...'
      />
      <button disabled={isLoading} className='material-symbols-rounded'>arrow_upward</button>
    </form>
  );
};

export default ChatForm;
