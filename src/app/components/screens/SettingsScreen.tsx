'use client';
import React, { useState } from 'react';
import { SettingsData } from '@/lib/types';
import { seedSettings } from '@/lib/seed';
import { uid } from '@/lib/helpers';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Field from '../ui/Field';
import TextInput from '../ui/TextInput';
import TextArea from '../ui/TextArea';
import Select from '../ui/Select';

const SettingsScreen = () => {
  const [settings, setSettings] = useState<SettingsData>(seedSettings);
  const [tab, setTab] = useState("Branding");
  
  const updateSettings = (patch: Partial<SettingsData>) => { 
      setSettings(prev => ({...prev, ...patch}));
  };
  const updateUser = (id: string, patch: Partial<{name: string, email: string, role: string}>) => { 
      const newUsers = settings.users.map(u => u.id === id ? {...u, ...patch} : u); 
      updateSettings({ users: newUsers }); 
  };
  const addUser = () => updateSettings({ users: [...settings.users, { id: uid(), name: "New Admin", role: "Admin", email: "admin@domain.com" }] });
  const removeUser = (id: string) => updateSettings({ users: settings.users.filter(u=>u.id!==id) });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-xl font-semibold">Settings</h2>
        <div className="flex gap-2 flex-wrap">
          {['Branding','Primary CTA','Contact','Social','SEO Defaults','Users'].map(t=> (<Button key={t} variant={tab===t?"primary":"outline"} onClick={()=>setTab(t)}>{t}</Button>))}
        </div>
      </div>
      {tab === 'Branding' && (<Card title="Branding"><div className="grid gap-4 md:grid-cols-2"><Field label="Site Name"><TextInput value={settings.branding.siteName} onChange={(e)=>updateSettings({ branding: { ...settings.branding, siteName: e.target.value } })} /></Field><Field label="Logo (light)"><input type="file" /></Field><Field label="Favicon"><input type="file" /></Field></div></Card>)}
      {tab === 'Primary CTA' && (<Card title="Global Primary CTA"><div className="grid gap-4 md:grid-cols-2"><Field label="Label"><TextInput value={settings.primaryCta.label} onChange={(e)=>updateSettings({ primaryCta: { ...settings.primaryCta, label: e.target.value } })} /></Field><Field label="URL"><TextInput value={settings.primaryCta.url} onChange={(e)=>updateSettings({ primaryCta: { ...settings.primaryCta, url: e.target.value } })} /></Field></div></Card>)}
      {tab === 'Contact' && (<Card title="Contact Info"><div className="grid gap-4 md:grid-cols-2"><Field label="Phone"><TextInput value={settings.contact.phone} onChange={(e)=>updateSettings({ contact: { ...settings.contact, phone: e.target.value } })} /></Field><Field label="Email"><TextInput value={settings.contact.email} onChange={(e)=>updateSettings({ contact: { ...settings.contact, email: e.target.value } })} /></Field><div className="md:col-span-2"><Field label="Address"><TextArea value={settings.contact.address} onChange={(e)=>updateSettings({ contact: { ...settings.contact, address: e.target.value } })} /></Field></div></div></Card>)}
      {tab === 'Social' && (<Card title="Social Links"><div className="grid gap-4 md:grid-cols-3"><Field label="Facebook URL"><TextInput value={settings.social.facebook} onChange={(e)=>updateSettings({ social: { ...settings.social, facebook: e.target.value } })} /></Field><Field label="Twitter URL"><TextInput value={settings.social.twitter} onChange={(e)=>updateSettings({ social: { ...settings.social, twitter: e.target.value } })} /></Field><Field label="Instagram URL"><TextInput value={settings.social.instagram} onChange={(e)=>updateSettings({ social: { ...settings.social, instagram: e.target.value } })} /></Field></div></Card>)}
      {tab === 'SEO Defaults' && (<Card title="SEO Defaults"><div className="grid gap-4 md:grid-cols-2"><Field label="Title Pattern"><TextInput value={settings.seoDefaults.titlePattern} onChange={(e)=>updateSettings({ seoDefaults: { ...settings.seoDefaults, titlePattern: e.target.value } })} /></Field><Field label="Default Description"><TextArea value={settings.seoDefaults.description} onChange={(e)=>updateSettings({ seoDefaults: { ...settings.seoDefaults, description: e.target.value } })} /></Field><Field label="Default Share Image"><input type="file" /></Field></div></Card>)}
      {tab === 'Users' && (<Card title="User Management"><div className="mb-3 text-right"><Button variant="outline" onClick={addUser}>+ Add User</Button></div><div className="overflow-auto rounded-xl border"><table className="w-full text-left text-sm"><thead className="bg-slate-50 text-slate-600"><tr><th className="p-3">Name</th><th className="p-3">Email</th><th className="p-3">Role</th><th className="p-3">Actions</th></tr></thead><tbody>{settings.users.map((u)=> (<tr key={u.id} className="border-t"><td className="p-3"><TextInput value={u.name} onChange={(e)=>updateUser(u.id, {name: e.target.value})} /></td><td className="p-3"><TextInput value={u.email} onChange={(e)=>updateUser(u.id, {email: e.target.value})} /></td><td className="p-3"><Select value={u.role} onChange={(e)=>updateUser(u.id, {role: e.target.value})} options={[{label:'Super Admin', value: 'Super Admin'}, {label: 'Admin', value: 'Admin'}]} /></td><td className="p-3"><Button variant="danger" onClick={()=>removeUser(u.id)}>Delete</Button></td></tr>))}</tbody></table></div></Card>)}
    </div>
  );
}

export default SettingsScreen;
