'use client';
import React, { useState } from 'react';
import { Person } from '@/lib/types';
import { seedPeople } from '@/lib/seed';
import { uid } from '@/lib/helpers';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Field from '../ui/Field';
import Modal from '../ui/Modal';
import TextInput from '../ui/TextInput';
import TextArea from '../ui/TextArea';
import Select from '../ui/Select';
import Pill from '../ui/Pill';

const PeopleScreen = () => {
  const [people, setPeople] = useState<Person[]>(seedPeople);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Person | null>(null);
  const [preview, setPreview] = useState<Person | null>(null);
  const filtered = people.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.group.toLowerCase().includes(query.toLowerCase()));
  
  const save = () => { 
      if (!editing) return; 
      const { id } = editing; 
      if (people.some(u=>u.id===id)) { 
          setPeople(prev => prev.map(p => p.id === id ? editing : p));
      } else { 
          setPeople(prev => [...prev, editing]);
      } 
      setEditing(null); 
  };
  const remove = (id: string) => setPeople(prev => prev.filter(p => p.id !== id));
  const create = () => setEditing({ id: uid(), name: "", role: "", group: "Governing Board", photo: "", shortBio: "", fullProfile: "", links: { linkedin: "", website: "" }, order: (people.length+1) });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-xl font-semibold">People</h2>
        <div className="flex items-center gap-2">
          <Button onClick={create}>+ New Person</Button>
        </div>
      </div>
      <Card title="Roster"><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filtered.map((u)=> (<div key={u.id} className="rounded-2xl border p-4"><div className="mb-1 flex items-center justify-between"><h4 className="font-semibold">{u.name}</h4><Pill>{u.group}</Pill></div><p className="text-sm text-slate-600">{u.role}</p><div className="mt-3 flex gap-2"><Button variant="outline" onClick={()=>setPreview(u)}>Preview Bio</Button><Button variant="outline" onClick={()=>setEditing(u)}>Edit</Button><Button variant="danger" onClick={()=>remove(u.id)}>Delete</Button></div></div>))}</div></Card>
      <Modal open={!!editing} onClose={()=>setEditing(null)} title={editing?.id && people.some(p=>p.id===editing.id)?"Edit Person":"Create Person"} footer={<><Button variant="ghost" onClick={()=>setEditing(null)}>Cancel</Button><Button onClick={save}>Save</Button></>}>
        {editing && (
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Name" required><TextInput value={editing.name} onChange={(e)=>setEditing({ ...editing, name: e.target.value })} /></Field>
            <Field label="Role/Title" required><TextInput value={editing.role} onChange={(e)=>setEditing({ ...editing, role: e.target.value })} /></Field>
            <Field label="Group"><Select value={editing.group} onChange={(e)=>setEditing({ ...editing, group: e.target.value })} options={["Governing Board","Principal Officers"].map(v=>({label:v,value:v}))}/></Field>
            <Field label="Photo"><input type="file" /></Field>
            <Field label="Display Order"><TextInput type="number" value={editing.order} onChange={(e)=>setEditing({ ...editing, order: Number(e.target.value) })} /></Field>
            <div className="md:col-span-2"><Field label="Short Bio"><TextArea value={editing.shortBio} onChange={(e)=>setEditing({ ...editing, shortBio: e.target.value })} /></Field></div>
            <div className="md:col-span-2"><Field label="Full Profile (rich text)"><TextArea value={editing.fullProfile} onChange={(e)=>setEditing({ ...editing, fullProfile: e.target.value })} /></Field></div>
            <Field label="LinkedIn"><TextInput value={editing.links.linkedin} onChange={(e)=>setEditing({ ...editing, links: { ...editing.links, linkedin: e.target.value } })} /></Field>
            <Field label="Website"><TextInput value={editing.links.website} onChange={(e)=>setEditing({ ...editing, links: { ...editing.links, website: e.target.value } })} /></Field>
          </div>
        )}
      </Modal>
      <Modal open={!!preview} onClose={()=>setPreview(null)} title={`${preview?.name} — ${preview?.role}`} footer={<Button onClick={()=>setPreview(null)}>Close</Button>}>
        {preview && (<div className="space-y-2"><div className="flex items-center gap-2 text-sm text-slate-500"><span>Group:</span> <Pill>{preview.group}</Pill></div><p className="text-sm text-slate-700">{preview.shortBio}</p><div className="rounded-xl bg-slate-50 p-3 text-sm text-slate-700">{preview.fullProfile || <em>No full profile provided.</em>}</div><div className="flex gap-3 text-xs text-slate-500">{preview.links.linkedin && <a className="underline" href={preview.links.linkedin}>LinkedIn</a>}{preview.links.website && <a className="underline" href={preview.links.website}>Website</a>}</div></div>)}
      </Modal>
    </div>
  );
}

export default PeopleScreen;
