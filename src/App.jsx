import React, { useEffect, useRef, useState } from 'react';
import ChatbotIcon from './components/ChatbotIcon';
import ChatForm from './components/ChatForm';
import ChatMessage from './components/ChatMessage';
import { companyInfo } from './companyInfo';

const App = () => {
  const [chatHistory, setChatHistory] = useState([
    { role: 'model', text: companyInfo, hideInChat: true },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [aiProvider, setAiProvider] = useState('gemini'); // 'gemini', 'openai', or 'grok'

  const chatBodyRef = useRef();

  useEffect(() => {
    chatBodyRef.current.scrollTo({ top: chatBodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [chatHistory]);

  const updateHistory = (text, isError = false) => {
    setChatHistory((prevHistory) => {
      const updatedHistory = [...prevHistory];
      if (updatedHistory[updatedHistory.length - 1]?.text === 'Thinking...') {
        updatedHistory[updatedHistory.length - 1] = {
          role: 'model',
          text: text,
          isError: isError,
        };
      } else {
        updatedHistory.push({ role: 'model', text: text, isError: isError });
      }
      return updatedHistory;
    });
  };

  const generateBotResponseWithGrok = async (history) => {
    const apiKey = import.meta.env.VITE_GROK_API_KEY;

    if (!apiKey) {
      updateHistory('Grok API key not configured.', true);
      setIsLoading(false);
      return;
    }

    const messages = history.map((chat) => ({
      role: chat.role === 'model' ? 'system' : 'user',
      content: chat.text,
    }));

    try {
      const response = await fetch('https://api.x.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          messages: messages,
          model: 'grok-beta',
          stream: false,
          temperature: 0,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || 'Grok API error');

      const botMessage = data.choices[0].message.content.trim();
      updateHistory(botMessage);
    } catch (error) {
      console.error('Grok Error:', error);
      updateHistory(`Grok Error: ${error.message}`, true);
    } finally {
      setIsLoading(false);
    }
  };

  const generateBotResponseWithOpenAI = async (history) => {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

    if (!apiKey) {
      updateHistory('OpenAI API key not configured.', true);
      setIsLoading(false);
      return;
    }

    const messages = history.map((chat) => ({
      role: chat.role === 'model' ? 'assistant' : 'user',
      content: chat.text,
    }));

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: messages,
          max_tokens: 500,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || 'OpenAI API error');

      const botMessage = data.choices[0].message.content.trim();
      updateHistory(botMessage);
    } catch (error) {
      console.error('OpenAI Error:', error);
      updateHistory(`OpenAI Error: ${error.message}`, true);
    } finally {
      setIsLoading(false);
    }
  };

  const generateBotResponseWithGemini = async (history) => {
    const apiUrl = import.meta.env.VITE_GEMINI_API;
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

    if (!apiUrl || !apiKey) {
      updateHistory('Gemini API not configured.', true);
      setIsLoading(false);
      return;
    }

    const geminiHistory = history.map((chat) => ({
      role: chat.role,
      parts: [{ text: chat.text }],
    }));

    try {
      const response = await fetch(`${apiUrl}?key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ contents: geminiHistory }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error.message || 'Gemini API error');

      const botMessage = data.candidates[0].content.parts[0].text
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .trim();
      updateHistory(botMessage);
    } catch (error) {
      console.error('Gemini Error:', error);
      updateHistory(`Gemini Error: ${error.message}`, true);
    } finally {
      setIsLoading(false);
    }
  };

  const generateBotResponse = () => {
    switch (aiProvider) {
      case 'grok':
        return generateBotResponseWithGrok;
      case 'openai':
        return generateBotResponseWithOpenAI;
      default:
        return generateBotResponseWithGemini;
    }
  };

  return (
    <div className={'container' + (isChatbotOpen ? ' show-chatbot' : '')}>
      <button onClick={() => setIsChatbotOpen(!isChatbotOpen)} id='chatbot-toggler'>
        {!isChatbotOpen ? (
          <span className='material-symbols-rounded'>mode_comment</span>
        ) : (
          <span className='material-symbols-rounded'>close</span>
        )}
      </button>

      <div className='chatbot-popup'>
        <div className='chat-header'>
          <div className='header-info'>
            <ChatbotIcon />
            <h2 className='logo-text'>Chatbot</h2>
          </div>
          <select
            value={aiProvider}
            onChange={(e) => setAiProvider(e.target.value)}
            style={{
              marginRight: '10px',
              padding: '5px',
              borderRadius: '5px',
              border: '1px solid #ccc',
            }}
          >
            <option value='gemini'>Gemini</option>
            <option value='openai'>OpenAI</option>
            <option value='grok'>Grok</option>
          </select>
          <button
            onClick={() => setIsChatbotOpen(!isChatbotOpen)}
            className='material-symbols-rounded'
          >
            keyboard_arrow_down
          </button>
        </div>

        <div ref={chatBodyRef} className='chat-body'>
          <div key={null} className={`message bot-message`}>
            <ChatbotIcon />
            <p className='message-text'>
              Hey there! 👋
              <br /> I'm your friendly chatbot. How can I assist you today?
            </p>
          </div>
          {chatHistory.map((chat, index) => (
            <ChatMessage key={index} chat={chat} />
          ))}
        </div>

        <div className='chat-footer'>
          <ChatForm
            isLoading={isLoading}
            setIsLoading={setIsLoading}
            chatHistory={chatHistory}
            setChatHistory={setChatHistory}
            generateBotResponse={generateBotResponse()}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
