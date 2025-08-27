'use client';
import React, { useState } from 'react';
import { AdmissionData, AdmissionRequirement, ProgrammeType } from '@/lib/types';
import { seedAdmissions, seedProgrammeTypes } from '@/lib/seed';
import { uid } from '@/lib/helpers';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Field from '../ui/Field';
import Modal from '../ui/Modal';
import TextInput from '../ui/TextInput';
import TextArea from '../ui/TextArea';
import Select from '../ui/Select';
import Badge from '../ui/Badge';

const AdmissionScreen = () => {
  const [data, setData] = useState<AdmissionData>(seedAdmissions);
  const [programmeTypes] = useState<ProgrammeType[]>(seedProgrammeTypes);
  const [editingReq, setEditingReq] = useState<AdmissionRequirement | null>(null);
  
  const updateData = (patch: Partial<AdmissionData>) => {
    setData(prev => ({...prev, ...patch}));
  };

  const saveReq = () => { 
      if (!editingReq) return; 
      const isNew = !data.programmeRequirements.some(r => r.id === editingReq.id); 
      let newReqs; 
      if (isNew) { 
          newReqs = [...data.programmeRequirements, editingReq]; 
      } else { 
          newReqs = data.programmeRequirements.map(r => r.id === editingReq.id ? editingReq : r); 
      } 
      updateData({ programmeRequirements: newReqs }); 
      setEditingReq(null); 
  };
  const addReq = () => setEditingReq({ id: uid(), programmeTypeId: programmeTypes[0]?.id || "", description: "", requirements: "" });
  const removeReq = (id: string) => { 
      const newReqs = data.programmeRequirements.filter(r=>r.id!==id); 
      updateData({ programmeRequirements: newReqs }); 
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-xl font-semibold">Admission</h2>
        <div className="flex items-center gap-2">
          <Button onClick={addReq}>+ New Admission</Button>
        </div>
      </div>
      <Card title="Admission Page" subtitle="Guidelines and requirements (page-level)">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2"><Field label="Guidelines & Timelines"><TextArea value={data.guidelines} onChange={(e)=>updateData({ guidelines: e.target.value })} /></Field></div>
          <div className="md:col-span-2"><Field label="General Requirements"><TextArea value={data.requirements} onChange={(e)=>updateData({ requirements: e.target.value })} /></Field></div>
          <Field label="SEO Title"><TextInput value={data.seoTitle} onChange={(e)=>updateData({ seoTitle: e.target.value })} /></Field>
          <Field label="SEO Description"><TextArea value={data.seoDesc} onChange={(e)=>updateData({ seoDesc: e.target.value })} /></Field>
        </div>
      </Card>
      <Card title="Programme Type-specific Admission Requirements" right={<Button variant="outline" onClick={addReq}>+ Add Requirement</Button>}>
        <div className="space-y-3">{data.programmeRequirements.map((r) => (<div key={r.id} className="flex items-start justify-between gap-3 rounded-2xl border p-4"><div className="min-w-0 flex-1"><div className="flex items-center gap-2"><h4 className="font-semibold">{programmeTypes.find(pt=>pt.id===r.programmeTypeId)?.name || "Select programme type"}</h4><Badge>Linked</Badge></div><p className="text-sm text-slate-600">{r.description || <em className="text-slate-400">No description</em>}</p><p className="mt-1 text-xs text-slate-500 line-clamp-2" title={r.requirements}>{r.requirements || "No requirements yet"}</p></div><div className="shrink-0 space-x-2"><Button variant="outline" onClick={()=>setEditingReq(r)}>Edit</Button><Button variant="danger" onClick={()=>removeReq(r.id)}>Delete</Button></div></div>))}{data.programmeRequirements.length===0 && <p className="text-sm text-slate-500">No programme type-specific requirements added yet.</p>}</div>
      </Card>
      <Modal open={!!editingReq} onClose={()=>setEditingReq(null)} title="Edit Programme Type Requirement" footer={<><Button variant="ghost" onClick={()=>setEditingReq(null)}>Cancel</Button><Button onClick={saveReq}>Save</Button></>}>
        {editingReq && (
          <div className="grid gap-4">
            <Field label="Programme Type"><Select value={editingReq.programmeTypeId} onChange={(e)=>setEditingReq({ ...editingReq, programmeTypeId: e.target.value })} options={programmeTypes.map(pt=>({label:pt.name, value:pt.id}))} /></Field>
            <Field label="Description"><TextInput value={editingReq.description} onChange={(e)=>setEditingReq({ ...editingReq, description: e.target.value })} /></Field>
            <Field label="Admission Requirements"><TextArea value={editingReq.requirements} onChange={(e)=>setEditingReq({ ...editingReq, requirements: e.target.value })} /></Field>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default AdmissionScreen;
