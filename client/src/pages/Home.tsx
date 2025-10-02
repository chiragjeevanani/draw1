import { useState } from "react";
import { AuthCard } from "@/components/AuthCard";
import { motion } from "framer-motion";

export default function Home() {
  const [, setIsAuthenticated] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(220,90%,12%)] to-[hsl(270,75%,15%)]" />
      
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-pink rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 w-36 h-36 bg-purple rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-4 mb-8"
        >
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-pink to-purple bg-clip-text text-transparent">
            DrawGuess
          </h1>
          <p className="text-lg text-gray-300 max-w-md mx-auto">
            Draw, guess, and compete with friends in this exciting multiplayer game
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <AuthCard
            onLogin={(email, password) => {
              console.log("Login:", email, password);
              setIsAuthenticated(true);
            }}
            onSignup={(email, username, password) => {
              console.log("Signup:", email, username, password);
              setIsAuthenticated(true);
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}
