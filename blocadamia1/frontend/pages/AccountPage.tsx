import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AccountInfo } from "@/components/AccountInfo";
import { NetworkInfo } from "@/components/NetworkInfo";

export const AccountPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          <span className="text-slate-100">Account Overview</span>
        </h1>

    <div className="space-y-6">
      <Card className="overflow-hidden relative group backdrop-blur-xl bg-white/60 border border-white/30 rounded-2xl transition-shadow">
            <div className="relative z-10">
              <CardHeader>
        <CardTitle className="text-xl font-semibold text-slate-800">Account Information</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700">
                <AccountInfo />
              </CardContent>
            </div>
          </Card>

      <Card className="overflow-hidden relative group backdrop-blur-xl bg-white/60 border border-white/30 rounded-2xl transition-shadow">
            <div className="relative z-10">
              <CardHeader>
        <CardTitle className="text-xl font-semibold text-slate-800">Network Status</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700">
                <NetworkInfo />
              </CardContent>
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
};
