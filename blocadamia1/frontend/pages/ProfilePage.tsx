import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export const ProfilePage = () => {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [newsletter, setNewsletter] = useState(true);
	const [theme, setTheme] = useState("system");

	return (
		<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
			<div className="max-w-4xl mx-auto space-y-6">
				{/* Header */}
				<div className="flex items-center gap-4">
					<div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 via-violet-600 to-pink-500" />
					<div>
						<div className="text-2xl font-bold text-slate-100">Your Profile</div>
						<div className="text-slate-300 text-sm">Manage your info and preferences</div>
					</div>
				</div>

				{/* Info Card */}
				<Card className="backdrop-blur-xl bg-white/60 border border-white/30">
					<CardHeader>
						<CardTitle className="text-slate-800">Profile Information</CardTitle>
					</CardHeader>
					<CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="space-y-2">
							<Label className="text-slate-600">Name</Label>
							<Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" />
						</div>
						<div className="space-y-2">
							<Label className="text-slate-600">Email</Label>
							<Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@university.edu" />
						</div>
					</CardContent>
				</Card>

				{/* Preferences */}
				<Card className="backdrop-blur-xl bg-white/60 border border-white/30">
					<CardHeader>
						<CardTitle className="text-slate-800">Preferences</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-white/80">
							<div>
								<div className="text-slate-800 font-medium">Email Updates</div>
								<div className="text-slate-500 text-sm">Get product and status updates</div>
							</div>
							<input type="checkbox" checked={newsletter} onChange={(e)=>setNewsletter(e.target.checked)} className="h-5 w-5" />
						</label>

						<div className="space-y-2">
							<Label className="text-slate-600">Theme</Label>
							<select value={theme} onChange={(e)=>setTheme(e.target.value)} className="h-11 w-full rounded-xl border border-slate-200 bg-white/95 px-3 text-sm">
								<option value="system">System</option>
								<option value="light">Light</option>
								<option value="dark">Dark</option>
							</select>
						</div>
					</CardContent>
				</Card>

				<div className="flex justify-end">
					<Button variant="brand">Save Changes</Button>
				</div>
			</div>
		</motion.div>
	);
};

