import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wallet, Send, BarChart2, ListOrdered } from "lucide-react";
import { getAccountAPTBalance } from "@/view-functions/getAccountBalance";

type Tx = { id: string; type: string; description: string; amount: number; status: "success" | "pending" | "failed"; date: string };

const sampleTx: Tx[] = [
	{ id: "1", type: "in", description: "Received from Alice", amount: 12.5, status: "success", date: "2025-09-10" },
	{ id: "2", type: "out", description: "Payment to Canteen", amount: -4.2, status: "success", date: "2025-09-09" },
	{ id: "3", type: "out", description: "Library Fees", amount: -1.0, status: "pending", date: "2025-09-08" },
];

export const DashboardPage = () => {
	const { account } = useWallet();
	const [apt, setApt] = useState<number>(0);

	useEffect(() => {
		let active = true;
		(async () => {
			try {
				if (!account?.address) return;
				const balance = await getAccountAPTBalance({ accountAddress: account.address.toStringLong() });
				if (active) setApt(balance / 1e8);
			} catch {
				// ignore
			}
		})();
		return () => { active = false; };
	}, [account?.address]);

	const balanceStr = useMemo(() => apt.toLocaleString(undefined, { maximumFractionDigits: 4 }), [apt]);

	return (
		<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
			<div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
				{/* Sidebar (desktop only) */}
				<aside className="hidden md:block md:col-span-3">
					<Card className="backdrop-blur-xl bg-white/60 border border-white/30">
						<CardHeader>
							<CardTitle className="text-slate-800 flex items-center gap-2"><ListOrdered className="w-4 h-4"/> Menu</CardTitle>
						</CardHeader>
						<CardContent className="p-0">
							<nav className="flex flex-col">
								{[
									{ name: "Overview", to: "/dashboard" },
									{ name: "Transactions", to: "/transactions" },
									{ name: "Profile", to: "/profile" },
									{ name: "Quick Actions", to: "/quick-actions" },
								].map((it) => (
									<Link key={it.to} to={it.to} className="px-4 py-3 hover:bg-white/50 transition-colors text-slate-700">
										{it.name}
									</Link>
								))}
							</nav>
						</CardContent>
					</Card>
				</aside>

				{/* Main */}
				<section className="md:col-span-9 space-y-6">
					{/* Balance Card */}
					<motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
						<Card className="bg-gradient-to-r from-blue-600 via-violet-600 to-pink-500 text-white border-0 shadow-[0_20px_60px_rgba(99,102,241,0.25)]">
							<CardContent className="p-6 flex items-center justify-between">
								<div>
									<div className="text-sm opacity-90">Wallet Balance</div>
									<div className="text-3xl font-bold mt-1">{balanceStr} APT</div>
								</div>
								<Wallet className="w-8 h-8 opacity-90" />
							</CardContent>
						</Card>
					</motion.div>

					{/* Quick Actions + Chart */}
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
						<Card className="backdrop-blur-xl bg-white/60 border border-white/30">
							<CardHeader>
								<CardTitle className="text-slate-800 flex items-center gap-2"><Send className="w-4 h-4"/> Quick Actions</CardTitle>
							</CardHeader>
							<CardContent className="flex gap-3 flex-wrap">
								<Button asChild variant="brand"><Link to="/quick-actions">Send Money</Link></Button>
								<Button asChild variant="secondaryWhite"><Link to="/budget">Update Budget</Link></Button>
								<Button asChild variant="secondaryWhite"><Link to="/loans">Request Loan</Link></Button>
							</CardContent>
						</Card>

						<Card className="backdrop-blur-xl bg-white/60 border border-white/30">
							<CardHeader>
								<CardTitle className="text-slate-800 flex items-center gap-2"><BarChart2 className="w-4 h-4"/> Spending Overview</CardTitle>
							</CardHeader>
							<CardContent>
								{/* Placeholder chart area */}
								<div className="h-40 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200" />
							</CardContent>
						</Card>
					</div>

					{/* Transactions List (compact) */}
					<Card className="backdrop-blur-xl bg-white/60 border border-white/30">
						<CardHeader>
							<CardTitle className="text-slate-800">Recent Transactions</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="hidden md:grid grid-cols-5 text-sm text-slate-500 px-3">
								<div>Date</div><div>Type</div><div>Description</div><div className="text-right">Amount</div><div className="text-right">Status</div>
							</div>
							<div className="divide-y divide-slate-200/70">
								{sampleTx.map(tx => (
									<div key={tx.id} className="grid grid-cols-1 md:grid-cols-5 items-center px-3 py-3">
										<div className="text-slate-700">{tx.date}</div>
										<div className="text-slate-700 md:text-center">{tx.type === 'in' ? 'Incoming' : 'Outgoing'}</div>
										<div className="text-slate-700">{tx.description}</div>
										<div className={`md:text-right ${tx.amount < 0 ? 'text-red-600' : 'text-green-700'}`}>{tx.amount} APT</div>
										<div className="md:text-right"><span className={`px-2 py-1 rounded-full text-xs ${tx.status==='success'?'bg-green-100 text-green-700':tx.status==='pending'?'bg-amber-100 text-amber-700':'bg-red-100 text-red-700'}`}>{tx.status}</span></div>
									</div>
								))}
							</div>
						</CardContent>
					</Card>
				</section>
			</div>

			{/* Floating CTA on mobile */}
			<div className="md:hidden fixed bottom-6 right-6">
				<Button asChild size="lg" variant="brand" className="shadow-lg"><Link to="/quick-actions">Send Money</Link></Button>
			</div>
		</motion.div>
	);
};

