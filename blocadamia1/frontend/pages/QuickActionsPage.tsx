import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WalletDetails } from "@/components/WalletDetails";
import { QRPayment } from "@/components/QRPayment";

export const QuickActionsPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          <span className="text-slate-100">Quick Actions</span>
        </h1>

        <div className="space-y-6">
          <Card className="overflow-hidden relative group backdrop-blur-xl bg-white/60 border border-white/30 rounded-2xl transition-shadow">
            <div className="relative z-10">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-slate-800">Wallet Details</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700">
                <WalletDetails />
              </CardContent>
            </div>
          </Card>

          <Card className="overflow-hidden relative group backdrop-blur-xl bg-white/60 border border-white/30 rounded-2xl transition-shadow">
            <div className="relative z-10">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-slate-800">QR Payment</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700">
                <QRPayment />
              </CardContent>
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
};
