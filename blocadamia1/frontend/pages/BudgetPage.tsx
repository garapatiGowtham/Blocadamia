import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BudgetPlanner } from "@/components/BudgetPlanner";

export const BudgetPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          <span className="text-slate-100">Budget Planning</span>
        </h1>

  <Card className="overflow-hidden relative group backdrop-blur-xl bg-white/60 border border-white/30 rounded-2xl transition-shadow">
          <div className="relative z-10">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800">Your Budget Allocation</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-700">
              <BudgetPlanner />
            </CardContent>
          </div>
        </Card>
      </div>
    </motion.div>
  );
};
