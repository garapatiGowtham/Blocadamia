import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { motion } from "framer-motion";
import { ArrowRight, Wallet, Blocks, ArrowLeftRight, PieChart, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const LandingPage = () => {
  const { connect, connected, account, wallets } = useWallet();
  const [isConnecting, setIsConnecting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (connected && account) {
      navigate("/home");
    }
  }, [connected, account, navigate]);

  const connectPetra = async () => {
    try {
      setIsConnecting(true);
      const petraWallet = wallets.find(w => w.name === "Petra");
      if (petraWallet) {
        await connect(petraWallet.name);
      }
    } catch (error) {
      console.error("Failed to connect:", error);
    } finally {
      setIsConnecting(false);
    }
  };

  const features = [
    {
      icon: <Wallet className="w-6 h-6 text-white" />, 
      title: "Digital Wallet",
      description: "Connect securely with Petra to manage your on-campus funds."
    },
    {
      icon: <ArrowLeftRight className="w-6 h-6 text-white" />, 
      title: "P2P Transfers",
      description: "Send and receive instantly with low fees and QR support."
    },
    {
      icon: <PieChart className="w-6 h-6 text-white" />, 
      title: "Smart Budgets",
      description: "Plan spending and track categories with helpful insights."
    },
    {
      icon: <Star className="w-6 h-6 text-white" />, 
      title: "Reputation",
      description: "Build trust with a transparent, on-chain reputation profile."
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-soft overflow-hidden relative">
      {/* Subtle Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full filter blur-[120px] animate-gentle-float opacity-10"
          style={{ 
            background: "linear-gradient(135deg, rgba(var(--accent-start), 0.4), rgba(var(--accent-end), 0.1))"
          }}
        />
        <div 
          className="absolute -bottom-32 right-1/4 w-96 h-96 rounded-full filter blur-[120px] animate-gentle-float opacity-10"
          style={{ 
            background: "linear-gradient(135deg, rgba(var(--accent-start), 0.2), rgba(var(--accent-end), 0.4))",
            animationDelay: "-3s"
          }}
        />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02] mix-blend-overlay" />
      </div>

      <div className="container mx-auto px-4 py-20 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Column - Hero Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <h1 className="text-5xl md:text-7xl font-bold">
                <span className="bg-gradient-to-r from-blue-500 via-violet-500 to-pink-500 text-transparent bg-clip-text inline-flex items-center gap-3">
                  Blocademia
                  <span className="relative inline-flex">
                    <span className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></span>
                  </span>
                </span>
              </h1>
              
              <p className="text-xl text-white/80 leading-relaxed">
                The future of campus payments. Secure, decentralized, and designed for students.
              </p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    size="lg"
                    onClick={connectPetra}
                    disabled={isConnecting}
                    variant="brand"
                    className="px-6 py-5 group"
                  >
                    {isConnecting ? "Connecting..." : "Connect Wallet"}
                    <ArrowRight className="w-5 h-5 ml-2 opacity-90 group-hover:translate-x-0.5 transition-transform" />
                  </Button>
                  <Button
                    size="lg"
                    variant="secondaryWhite"
                    className="px-6 py-5"
                    onClick={() => navigate("/home")}
                  >
                    Continue as Guest
                  </Button>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column - Features */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Hero Image / Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                <Card className="backdrop-blur-xl bg-white/40 border border-white/30 rounded-2xl shadow-[0_20px_60px_rgba(99,102,241,0.25)]">
                  <CardContent className="h-48 md:h-64 flex items-center justify-center">
                    <Blocks className="w-10 h-10 text-indigo-600 opacity-80" />
                  </CardContent>
                </Card>
              </motion.div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 + 0.2 }}
                  >
                    <Card className="backdrop-blur-xl bg-white/60 border border-white/30 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                      <CardContent className="flex items-center gap-4 p-5">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-blue-600 via-violet-600 to-pink-500 text-white">
                          {feature.icon}
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-slate-900">
                            {feature.title}
                          </h3>
                          <p className="mt-1 text-slate-600 text-sm">
                            {feature.description}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {[{label:'Students', value:'10K+'}, {label:'Units Processed', value:'2M+'}, {label:'Uptime', value:'99.9%'}].map(s => (
              <Card key={s.label} className="backdrop-blur-xl bg-white/60 border border-white/30 rounded-2xl shadow-sm">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-violet-600 to-pink-500 text-transparent bg-clip-text">{s.value}</div>
                  <div className="mt-1 text-slate-600">{s.label}</div>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
