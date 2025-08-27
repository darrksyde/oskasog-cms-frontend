'use client';
import React, { useState } from 'react';
import { SupportData } from '@/lib/types';
import { seedSupport } from '@/lib/seed';
import Card from '../ui/Card';
import Field from '../ui/Field';
import TextArea from '../ui/TextArea';
import TextInput from '../ui/TextInput';
import Button from '../ui/Button';

const SupportScreen = () => {
    const [data, setData] = useState<SupportData>(seedSupport);
    
    const updateData = (patch: Partial<SupportData>) => {
        setData(prev => ({...prev, ...patch}));
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="text-xl font-semibold">Support</h2>
                <div className="flex items-center gap-2">
                    <Button>+ New Support</Button>
                </div>
            </div>
            <Card title="Contact Page Settings" subtitle="Controls the public contact page">
                <div className="grid gap-4 md:grid-cols-2">
                    <Field label="Intro Text"><TextArea value={data.intro} onChange={(e)=>updateData({ intro: e.target.value })} /></Field>
                    <Field label="Recipient Email" required><TextInput value={data.recipientEmail} onChange={(e)=>updateData({ recipientEmail: e.target.value })} /></Field>
                </div>
            </Card>
            <Card title="Form Submissions" subtitle="Incoming enquiries are stored here">
                <div className="overflow-auto rounded-xl border">
                    <table className="w-full text-left text-sm"><thead className="bg-slate-50 text-slate-600"><tr><th className="p-3">Name</th><th className="p-3">Email</th><th className="p-3">Subject</th><th className="p-3">Message</th><th className="p-3">Date</th></tr></thead><tbody>{data.submissions.map((row)=> (<tr key={row.id} className="border-t"><td className="p-3">{row.name}</td><td className="p-3">{row.email}</td><td className="p-3">{row.subject}</td><td className="p-3 max-w-[420px] truncate" title={row.message}>{row.message}</td><td className="p-3 whitespace-nowrap">{row.date}</td></tr>))}</tbody></table>
                </div>
            </Card>
        </div>
    );
}

export default SupportScreen;
