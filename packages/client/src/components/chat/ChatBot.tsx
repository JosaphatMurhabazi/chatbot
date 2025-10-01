import { useRef, useState } from 'react';
import axios from 'axios';
import TypingIndicator from '@/components/chat/TypingIndicator.tsx';
import ChatMessages, { type Message } from '@/components/chat/ChatMessages.tsx';
import ChatInput, { type ChatFormData } from '@/components/chat/ChatInput.tsx';
import popSound from '@/assets/sounds/pop.mp3';
import notificationSound from '@/assets/sounds/notification.mp3';

const popAudio = new Audio(popSound);
popAudio.volume = 0.2;

const notificationAudion = new Audio(notificationSound);
notificationAudion.volume = 0.2;

type ChatResponse = {
   message: string;
};

const ChatBot = () => {
   const [messages, setMessages] = useState<Message[]>([]);
   const [isBotTyping, setBotTyping] = useState<boolean>(false);
   const [error, setError] = useState('');
   const conversationId = useRef(crypto.randomUUID());

   const onSubmit = async ({ prompt }: ChatFormData) => {
      try {
         setMessages((prev) => [...prev, { content: prompt, role: 'user' }]);
         setBotTyping(true);
         setError('');
         await popAudio.play();

         const { data } = await axios.post<ChatResponse>('api/chat', {
            prompt,
            conversationId: conversationId.current,
         });
         setMessages((prev) => [
            ...prev,
            { content: data.message, role: 'bot' },
         ]);
         setBotTyping(false);
         await notificationAudion.play();
      } catch (error) {
         console.log(error);
         setError('Something went wrong, try again!');
      } finally {
         setBotTyping(false);
      }
   };

   return (
      <div className="flex flex-col h-full">
         <div className="flex flex-col flex-1 gap-3 mb-10 overflow-y-auto">
            <ChatMessages messages={messages} />
            {isBotTyping && <TypingIndicator />}
            {error && <p className="text-red-500">{error}</p>}
         </div>
         <ChatInput onSubmit={onSubmit} />
      </div>
   );
};
export default ChatBot;
