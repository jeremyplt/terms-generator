"use client";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    appName: "", companyName: "", email: "", website: "", jurisdiction: "France",
    hasSubscription: true, hasRefunds: true, refundDays: 30,
  });

  const generate = () => {
    const name = form.appName || "Our App";
    const company = form.companyName || "Our Company";
    const date = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

    let tos = `# Terms of Service for ${name}\n\n`;
    tos += `**Last updated:** ${date}\n\n`;
    tos += `## 1. Agreement to Terms\n\nBy accessing or using ${name}, you agree to be bound by these Terms of Service. If you do not agree, do not use the Service.\n\n`;
    tos += `## 2. Description of Service\n\n${company} provides ${name}, a software application. We reserve the right to modify or discontinue the Service at any time.\n\n`;
    tos += `## 3. User Accounts\n\nYou are responsible for maintaining the confidentiality of your account credentials. You agree to accept responsibility for all activities that occur under your account.\n\n`;
    tos += `## 4. Acceptable Use\n\nYou agree not to:\n- Use the Service for any illegal purpose\n- Attempt to gain unauthorized access to any part of the Service\n- Interfere with the proper working of the Service\n- Copy, modify, or distribute any part of the Service\n\n`;

    if (form.hasSubscription) {
      tos += `## 5. Subscriptions and Payments\n\nSome features of the Service require a paid subscription. Subscriptions automatically renew unless cancelled before the renewal date. Prices are subject to change with notice.\n\n`;
    }

    if (form.hasRefunds) {
      tos += `## 6. Refund Policy\n\nRefund requests must be made within ${form.refundDays} days of purchase. Refunds are processed through the original payment method (App Store or Google Play).\n\n`;
    }

    tos += `## 7. Intellectual Property\n\nThe Service and its original content, features, and functionality are owned by ${company} and are protected by international copyright, trademark, and other intellectual property laws.\n\n`;
    tos += `## 8. Termination\n\nWe may terminate or suspend your access immediately, without prior notice, for any breach of these Terms.\n\n`;
    tos += `## 9. Limitation of Liability\n\nIn no event shall ${company} be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the Service.\n\n`;
    tos += `## 10. Governing Law\n\nThese Terms shall be governed by the laws of ${form.jurisdiction || "France"}, without regard to its conflict of law provisions.\n\n`;
    tos += `## 11. Changes to Terms\n\nWe reserve the right to modify these Terms at any time. We will provide notice of significant changes.\n\n`;
    tos += `## 12. Contact\n\nQuestions about these Terms? Contact us at ${form.email || "support@example.com"}${form.website ? ` or visit ${form.website}` : ""}.\n`;

    return tos;
  };

  const output = generate();

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">📜 Terms of Service Generator</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          {[
            { key: "appName", label: "App Name" },
            { key: "companyName", label: "Company Name" },
            { key: "email", label: "Contact Email" },
            { key: "website", label: "Website" },
            { key: "jurisdiction", label: "Jurisdiction" },
          ].map((f) => (
            <div key={f.key}>
              <label className="text-xs text-gray-400">{f.label}</label>
              <input value={(form as any)[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm mt-1" />
            </div>
          ))}
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.hasSubscription} onChange={(e) => setForm({ ...form, hasSubscription: e.target.checked })} /> Has Subscriptions</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.hasRefunds} onChange={(e) => setForm({ ...form, hasRefunds: e.target.checked })} /> Has Refund Policy</label>
          {form.hasRefunds && (
            <div>
              <label className="text-xs text-gray-400">Refund Period (days)</label>
              <input type="number" value={form.refundDays} onChange={(e) => setForm({ ...form, refundDays: Number(e.target.value) })} className="w-full bg-gray-800 rounded-lg px-3 py-2 text-sm mt-1" />
            </div>
          )}
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Generated Terms</span>
            <button onClick={() => { navigator.clipboard.writeText(output); alert("Copied!"); }} className="bg-blue-600 hover:bg-blue-500 px-3 py-1.5 rounded-lg text-sm">📋 Copy</button>
          </div>
          <pre className="bg-gray-900 rounded-xl p-5 border border-gray-800 text-sm whitespace-pre-wrap overflow-auto max-h-[600px]">{output}</pre>
        </div>
      </div>
    </main>
  );
}
