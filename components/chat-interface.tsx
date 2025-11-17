"use client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Brain, Link, Folder, Send } from "lucide-react";
import { LiquidMetal, PulsingBorder } from "@paper-design/shaders-react";
import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface Message {
  id: string;
  content: string;
  role: "user" | "assistant";
  timestamp: Date;
}

export function ChatInterface() {
  const [isFocused, setIsFocused] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState<string>("");
  const [isCollectionHovered, setIsCollectionHovered] = useState(false);
  const [promptCollection, setPromptCollection] = useState<string>("");
  const [promptBook, setPromptBook] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [usedPrompts, setUsedPrompts] = useState<string[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (message.trim()) {
      // Adiciona a mensagem do usuário
      const newMessage: Message = {
        id: Date.now().toString(),
        content: message,
        role: "user",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, newMessage]);
      
      // Limpa a mensagem e reseta os prompts usados
      setMessage("");
      setUsedPrompts([]);
      setPromptCollection("");
      setPromptBook("");
      
      // Simulação de resposta da assistente (você pode conectar com a API depois)
      setTimeout(() => {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: "Olá! Recebi sua mensagem. Como posso ajudar?",
          role: "assistant",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      }, 1000);
    }
  };

  return (
    <div className="flex flex-col h-screen p-4 overflow-hidden">
      <div className="w-full max-w-4xl mx-auto flex flex-col h-full relative">
        {messages.length > 0 && (
          <div 
            className="overflow-y-auto space-y-4 pr-2 mb-6 pt-4 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gradient-to-b [&::-webkit-scrollbar-thumb]:from-[#6663FD] [&::-webkit-scrollbar-thumb]:to-[#5C029B] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-transparent hover:[&::-webkit-scrollbar-thumb]:from-[#5C029B] hover:[&::-webkit-scrollbar-thumb]:to-[#372156]"
            style={{
              flexGrow: 1,
              flexShrink: 1,
              minHeight: 0
            }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    msg.role === "user"
                      ? "bg-gradient-to-br from-[#6663FD] to-[#5C029B] text-white"
                      : "bg-[#372156] text-white"
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}

        <div className={`flex-shrink-0 ${messages.length > 0 && isFocused ? 'mt-0' : ''}`}>
        <div className="flex flex-row items-center mb-2">
          <motion.div
            id="circle-ball"
            className="relative flex items-center justify-center z-10"
            animate={{
              y: isFocused ? 50 : 0,
              opacity: isFocused ? 0 : 100,
              filter: isFocused ? "blur(4px)" : "blur(0px)",
              rotate: isFocused ? 180 : 0,
            }}
            transition={{
              duration: 0.5,
              type: "spring",
              stiffness: 200,
              damping: 20,
            }}
          >
            <div className="z-10 absolute bg-[#5C029B]/20 h-11 w-11 rounded-full backdrop-blur-[3px]">
              <div className="h-[2px] w-[2px] bg-[#6663FD] rounded-full absolute top-4 left-4  blur-[1px]" />
              <div className="h-[2px] w-[2px] bg-[#6663FD] rounded-full absolute top-3 left-7  blur-[0.8px]" />
              <div className="h-[2px] w-[2px] bg-[#6663FD] rounded-full absolute top-8 left-2  blur-[1px]" />
              <div className="h-[2px] w-[2px] bg-[#6663FD] rounded-full absolute top-5 left-9 blur-[0.8px]" />
              <div className="h-[2px] w-[2px] bg-[#6663FD] rounded-full absolute top-7 left-7  blur-[1px]" />
            </div>
            <LiquidMetal
              style={{
                height: 80,
                width: 80,
                filter: "blur(14px)",
                position: "absolute",
              }}
              colorBack="hsl(0, 0%, 0%, 0)"
              colorTint="#5C029B"
              repetition={4}
              softness={0.5}
              shiftRed={0.3}
              shiftBlue={0.3}
              distortion={0.1}
              contour={1}
              shape="circle"
              offsetX={0}
              offsetY={0}
              scale={0.58}
              rotation={50}
              speed={5}
            />
            <LiquidMetal
              style={{ height: 80, width: 80 }}
              colorBack="hsl(0, 0%, 0%, 0)"
              colorTint="#5C029B"
              repetition={4}
              softness={0.5}
              shiftRed={0.3}
              shiftBlue={0.3}
              distortion={0.1}
              contour={1}
              shape="circle"
              offsetX={0}
              offsetY={0}
              scale={0.58}
              rotation={50}
              speed={5}
            />
          </motion.div>

          <motion.p
            className="text-white/40 text-sm font-light z-10"
            animate={{
              y: isFocused ? 50 : 0,
              opacity: isFocused ? 0 : 100,
              filter: isFocused ? "blur(4px)" : "blur(0px)",
            }}
            transition={{
              duration: 0.5,
              type: "spring",
              stiffness: 200,
              damping: 20,
            }}
          >
            Olá! Sou a Lyra, a assistente virtual da Solis. Como posso ajudar
            você?{" "}
          </motion.p>
        </div>

        <motion.div
          className="flex flex-wrap gap-2 mb-4"
          animate={{
            y: isFocused ? 50 : 0,
            opacity: isFocused ? 0 : 100,
            filter: isFocused ? "blur(4px)" : "blur(0px)",
          }}
          transition={{
            duration: 0.5,
            type: "spring",
            stiffness: 200,
            damping: 20,
          }}
        >
          {!usedPrompts.includes("oi-lyra") && (
            <button
              onClick={() => {
                setMessage((prev) => prev ? `${prev} Oi Lyra` : "Oi Lyra");
                setUsedPrompts((prev) => [...prev, "oi-lyra"]);
              }}
              className="px-4 py-2 bg-[#372156] hover:bg-[#5C029B] text-white text-sm rounded-full transition-colors"
            >
              Oi Lyra
            </button>
          )}
          
          {!usedPrompts.includes("colecao") && (
            <div className="relative">
              <Select
                value={promptCollection}
                onValueChange={(value) => {
                  setPromptCollection(value);
                  const collectionName = value === "inova-tech" ? "Inova Tech" : "";
                  const text = `Preciso de ajuda com a coleção ${collectionName}`;
                  setMessage((prev) => {
                    if (prev && prev.trim()) {
                      return `${prev} ${text}`;
                    }
                    return text;
                  });
                  setUsedPrompts((prev) => [...prev, "colecao"]);
                }}
              >
                <SelectTrigger className="px-4 py-2 bg-[#372156] hover:bg-[#5C029B] text-white text-sm rounded-full border-[#5C029B] focus:ring-0 focus:ring-offset-0">
                  Preciso de ajuda com a coleção
                </SelectTrigger>
                <SelectContent className="bg-[#372156] border-[#5C029B] rounded-xl">
                  <SelectItem
                    value="inova-tech"
                    className="text-white rounded-lg focus:bg-[#5C029B] focus:text-white"
                  >
                    Inova Tech
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {!usedPrompts.includes("livro") && (
            <div className="relative">
              <Select
                value={promptBook}
                onValueChange={(value) => {
                  setPromptBook(value);
                  const bookName = value === "programacao-web" ? "Programação Web" : "";
                  const text = `Com o conteúdo do Livro ${bookName}`;
                  setMessage((prev) => {
                    if (prev && prev.trim()) {
                      return `${prev} ${text}`;
                    }
                    return text;
                  });
                  setUsedPrompts((prev) => [...prev, "livro"]);
                }}
              >
                <SelectTrigger className="px-4 py-2 bg-[#372156] hover:bg-[#5C029B] text-white text-sm rounded-full border-[#5C029B] focus:ring-0 focus:ring-offset-0">
                  Com o conteúdo do Livro
                </SelectTrigger>
                <SelectContent className="bg-[#372156] border-[#5C029B] rounded-xl">
                  <SelectItem
                    value="programacao-web"
                    className="text-white rounded-lg focus:bg-[#5C029B] focus:text-white"
                  >
                    Programação Web
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </motion.div>

        <div className="relative">
          <motion.div
            className="absolute w-full h-full z-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: isFocused ? 1 : 0 }}
            transition={{
              duration: 0.8,
            }}
          >
            <PulsingBorder
              style={{ height: "146.5%", minWidth: "143%" }}
              colorBack="#000000"
              roundness={0.18}
              thickness={0}
              softness={0}
              intensity={0.3}
              bloom={2}
              spots={2}
              spotSize={0.25}
              pulse={0}
              smoke={0.35}
              smokeSize={0.4}
              scale={0.7}
              rotation={0}
              offsetX={0}
              offsetY={0}
              speed={1}
              colors={[
                "#5C029B",
                "#6663FD",
                "#372156",
                "#5C029B",
                "rgba(245, 220, 0, 0.3)",
              ]}
            />
          </motion.div>

          <motion.div
            className="relative bg-[#000000] rounded-2xl p-4 z-10"
            animate={{
              borderColor: isFocused ? "#6663FD" : "#372156",
            }}
            transition={{
              duration: 0.6,
              delay: 0.1,
            }}
            style={{
              borderWidth: "1px",
              borderStyle: "solid",
            }}
          >
            <div className="relative mb-6">
              <Textarea
                placeholder=""
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                className="min-h-[60px] resize-none bg-transparent border-none text-white text-base placeholder:text-zinc-500 focus:ring-0 focus:outline-none focus-visible:ring-0 focus-visible:outline-none [&:focus]:ring-0 [&:focus]:outline-none [&:focus-visible]:ring-0 [&:focus-visible]:outline-none"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{
                    width: selectedCollection ? "auto" : "36px",
                  }}
                  transition={{
                    duration: 0.3,
                    ease: "easeInOut",
                  }}
                  className="overflow-hidden"
                >
                  <Select
                    value={selectedCollection}
                    onValueChange={setSelectedCollection}
                  >
                    <SelectTrigger className="bg-[#372156] border-[#5C029B] text-white text-xs rounded-full h-9 focus:ring-0 focus:ring-offset-0 px-3 w-full">
                      <div className="flex items-center gap-2">
                        <Link className="h-4 w-4 flex-shrink-0" />
                        {selectedCollection && (
                          <span className="whitespace-nowrap">
                            <SelectValue placeholder="Selecionar coleção" />
                          </span>
                        )}
                      </div>
                    </SelectTrigger>
                    <SelectContent className="bg-[#372156] z-30 border-[#5C029B] rounded-xl">
                      <SelectItem
                        value="inova-tech"
                        className="text-white rounded-lg focus:bg-[#5C029B] focus:text-white"
                      >
                        Inova Tech
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </motion.div>
                <div className="flex items-center">
                  <Select defaultValue="lyra" value="lyra">
                    <SelectTrigger className="bg-[#372156] border-[#5C029B] text-white text-xs rounded-full px-2 h-8 min-w-[150px] focus:ring-0 focus:ring-offset-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs">⚡</span>
                        <SelectValue />
                      </div>
                    </SelectTrigger>
                    <SelectContent className="bg-[#372156] z-30 border-[#5C029B] rounded-xl z-30">
                      <SelectItem
                        value="lyra"
                        className="text-white rounded-lg focus:bg-[#5C029B] focus:text-white"
                      >
                        Lyra - Beta 1.0
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendMessage}
                  className="h-12 w-12 rounded-full bg-gradient-to-br from-[#6663FD] to-[#5C029B] hover:from-[#5C029B] hover:to-[#372156] text-white p-0 flex items-center justify-center shadow-lg shadow-[#5C029B]/50 transition-all duration-300"
                >
                  <motion.div
                    animate={{
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Send className="h-5 w-5" />
                  </motion.div>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
        </div>
      </div>
    </div>
  );
}
