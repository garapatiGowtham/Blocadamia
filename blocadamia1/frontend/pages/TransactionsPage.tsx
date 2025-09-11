import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Tx = {
  id: string;
  date: string; // ISO
  type: "send" | "receive" | "loan" | "repay";
  counterparty: string;
  amount: number; // APT
  status: "pending" | "success" | "failed";
};

const sample: Tx[] = [
  { id: "1", date: "2024-09-18", type: "send", counterparty: "0x1a2b…3c", amount: 2.15, status: "success" },
  { id: "2", date: "2024-09-19", type: "receive", counterparty: "0x9f8e…7d", amount: 4.0, status: "success" },
  { id: "3", date: "2024-09-20", type: "loan", counterparty: "Blocadamia", amount: 25, status: "pending" },
  { id: "4", date: "2024-09-22", type: "repay", counterparty: "Blocadamia", amount: 3.5, status: "success" },
];

const statusChip = (s: Tx["status"]) => {
  const map = {
    success: "bg-emerald-100 text-emerald-700",
    pending: "bg-amber-100 text-amber-700",
    failed: "bg-rose-100 text-rose-700",
  } as const;
  return <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${map[s]}`}>{s}</span>;
};

export const TransactionsPage = () => {
  const [q, setQ] = useState("");
  const [type, setType] = useState<string>("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const filtered = useMemo(() => {
    return sample.filter((t) => {
      const matchQ = q ? (t.counterparty.toLowerCase().includes(q.toLowerCase()) || t.id.includes(q)) : true;
      const matchType = type === "all" ? true : t.type === type;
      const ts = new Date(t.date).getTime();
      const fromOk = from ? ts >= new Date(from).getTime() : true;
      const toOk = to ? ts <= new Date(to).getTime() : true;
      return matchQ && matchType && fromOk && toOk;
    });
  }, [q, type, from, to]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Filters */}
        <Card className="backdrop-blur-xl bg-white/60 border border-white/30">
          <CardHeader>
            <CardTitle className="text-slate-800">Transactions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label className="text-slate-600">Search</Label>
              <Input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search by address or ID" />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-600">Type</Label>
              <select value={type} onChange={(e)=>setType(e.target.value)} className="h-11 w-full rounded-xl border border-slate-200 bg-white/95 px-3 text-sm">
                <option value="all">All</option>
                <option value="send">Send</option>
                <option value="receive">Receive</option>
                <option value="loan">Loan</option>
                <option value="repay">Repay</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label className="text-slate-600">Date From</Label>
              <input type="date" value={from} onChange={(e)=>setFrom(e.target.value)} className="h-11 w-full rounded-xl border border-slate-200 bg-white/95 px-3 text-sm" />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-600">Date To</Label>
              <input type="date" value={to} onChange={(e)=>setTo(e.target.value)} className="h-11 w-full rounded-xl border border-slate-200 bg-white/95 px-3 text-sm" />
            </div>
          </CardContent>
        </Card>

        {/* List */}
        <Card className="backdrop-blur-xl bg-white/60 border border-white/30">
          <CardContent className="p-0">
            {/* Desktop table */}
            <div className="hidden md:block">
              <div className="grid grid-cols-6 px-6 py-3 text-xs uppercase tracking-wide text-slate-500 border-b border-slate-200"> 
                <div>ID</div><div>Date</div><div>Type</div><div>Counterparty</div><div className="text-right">Amount (APT)</div><div className="text-right">Status</div>
              </div>
              <div>
                {filtered.map((t)=> (
                  <div key={t.id} className="grid grid-cols-6 px-6 py-4 items-center border-b border-slate-100 hover:bg-slate-50/60 transition">
                    <div className="font-mono text-sm text-slate-700">{t.id}</div>
                    <div className="text-slate-700">{t.date}</div>
                    <div className="text-slate-700 capitalize">{t.type}</div>
                    <div className="text-slate-700">{t.counterparty}</div>
                    <div className="text-right text-slate-800 font-medium">{t.amount.toFixed(2)}</div>
                    <div className="text-right">{statusChip(t.status)}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden p-3 space-y-3">
              {filtered.map((t)=> (
                <div key={t.id} className="rounded-xl border border-slate-200 bg-white/80 p-3">
                  <div className="flex items-center justify-between">
                    <div className="text-slate-800 font-medium capitalize">{t.type}</div>
                    {statusChip(t.status)}
                  </div>
                  <div className="text-slate-600 text-sm">{t.date}</div>
                  <div className="text-slate-700 mt-1">{t.counterparty}</div>
                  <div className="text-slate-900 font-semibold mt-2 text-right">{t.amount.toFixed(2)} APT</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
};
