'use client';
import React, { useState } from 'react';
import { ProgrammeType, Programme } from '@/lib/types';
import { seedProgrammeTypes, seedProgrammes } from '@/lib/seed';
import { uid } from '@/lib/helpers';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Field from '../ui/Field';
import Modal from '../ui/Modal';
import TextInput from '../ui/TextInput';
import TextArea from '../ui/TextArea';

const ProgrammesScreen = () => {
  const [query, setQuery] = useState("");
  const [programmeTypes, setProgrammeTypes] = useState<ProgrammeType[]>(seedProgrammeTypes);
  const [programmes, setProgrammes] = useState<Programme[]>(seedProgrammes);
  const [editingType, setEditingType] = useState<ProgrammeType | null>(null);
  const [editingProgramme, setEditingProgramme] = useState<Programme | null>(null);
  const filteredTypes = programmeTypes.filter(pt => pt.name.toLowerCase().includes(query.toLowerCase()));

  const saveProgrammeType = () => { 
      if (!editingType) return; 
      const { id } = editingType;
      if (programmeTypes.some(pt => pt.id === id)) { 
          setProgrammeTypes(prev => prev.map(pt => pt.id === id ? editingType : pt));
      } else { 
          setProgrammeTypes(prev => [...prev, editingType]);
      } 
      setEditingType(null); 
  };
  const removeProgrammeType = (id: string) => { 
      setProgrammeTypes(prev => prev.filter(pt => pt.id !== id));
  };
  const createNewProgrammeType = () => { setEditingType({ id: uid(), name: "", overview: "", discoverTitle: "", discoverDesc: "", brochure: "" }); };
  
  const saveProgramme = () => { 
      if (!editingProgramme) return; 
      const { id } = editingProgramme;
      if (programmes.some(p => p.id === id)) { 
          setProgrammes(prev => prev.map(p => p.id === id ? editingProgramme : p));
      } else { 
          setProgrammes(prev => [...prev, editingProgramme]);
      } 
      setEditingProgramme(null); 
  };
  const removeProgramme = (id: string) => { 
      setProgrammes(prev => prev.filter(p => p.id !== id));
  };
  const createNewProgramme = () => { if (!editingType) return; setEditingProgramme({ id: uid(), typeId: editingType.id, name: "", overview: "", seoTitle: "", seoDesc: "" }); };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-xl font-semibold">Programmes</h2>
        <div className="flex items-center gap-2">
          <Button onClick={createNewProgrammeType}>+ New Programme Type</Button>
        </div>
      </div>
      <Card title="All Programme Types"><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filteredTypes.map(pt => { const count = programmes.filter(p => p.typeId === pt.id).length; return (<div key={pt.id} className="rounded-2xl border p-4"><h4 className="font-semibold">{pt.name}</h4><p className="text-sm text-slate-700">{count} programme(s)</p><div className="mt-3 flex gap-2"><Button variant="outline" onClick={()=>setEditingType(pt)}>Edit</Button><Button variant="danger" onClick={()=>removeProgrammeType(pt.id)}>Delete</Button></div></div>); })}</div></Card>
      <Modal open={!!editingType} onClose={()=>setEditingType(null)} title={editingType?.id && programmeTypes.some(i=>i.id===editingType.id) ? "Edit Programme Type" : "Create Programme Type"} footer={<><Button variant="ghost" onClick={()=>setEditingType(null)}>Cancel</Button><Button onClick={saveProgrammeType}>Save</Button></>}>
        {editingType && (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2"><Field label="Programme Type Name" required><TextInput value={editingType.name} onChange={(e)=>setEditingType({ ...editingType, name: e.target.value })} /></Field></div>
                <div className="md:col-span-2"><Field label="Overview"><TextArea value={editingType.overview} onChange={(e)=>setEditingType({ ...editingType, overview: e.target.value })} /></Field></div>
                <Field label="Program Details"><TextInput value={editingType.discoverTitle} onChange={(e)=>setEditingType({ ...editingType, discoverTitle: e.target.value })} /></Field>
                <Field label="Programme Detailed Description"><TextArea value={editingType.discoverDesc} onChange={(e)=>setEditingType({ ...editingType, discoverDesc: e.target.value })} /></Field>
                <div className="md:col-span-2"><Field label="Programme Brochure (PDF)"><input type="file" /></Field></div>
            </div>
            <Card title="Programmes in this Type" right={<Button variant="outline" onClick={createNewProgramme}>+ Add Programme</Button>}>
                <div className="space-y-3">{programmes.filter(p => p.typeId === editingType.id).map(p => (<div key={p.id} className="flex items-center justify-between rounded-xl border p-3"><p className="font-medium">{p.name}</p><div className="flex gap-2"><Button variant="ghost" onClick={() => setEditingProgramme(p)}>Edit</Button><Button variant="danger" onClick={() => removeProgramme(p.id)}>Delete</Button></div></div>))}{programmes.filter(p => p.typeId === editingType.id).length === 0 && <p className="text-sm text-slate-600">No programmes yet.</p>}</div>
            </Card>
          </div>
        )}
      </Modal>
      <Modal open={!!editingProgramme} onClose={()=>setEditingProgramme(null)} size="xl" title={editingProgramme?.id && programmes.some(p=>p.id===editingProgramme.id) ? "Edit Programme" : "Create Programme"} footer={<><Button variant="ghost" onClick={()=>setEditingProgramme(null)}>Cancel</Button><Button onClick={saveProgramme}>Save</Button></>}>
        {editingProgramme && (
          <div className="grid gap-4">
            <Field label="Programme Name" required><TextInput value={editingProgramme.name} onChange={(e)=>setEditingProgramme({ ...editingProgramme, name: e.target.value })} /></Field>
            <Field label="Overview"><TextArea value={editingProgramme.overview} onChange={(e)=>setEditingProgramme({ ...editingProgramme, overview: e.target.value })} /></Field>
            <Field label="SEO Title"><TextInput value={editingProgramme.seoTitle} onChange={(e)=>setEditingProgramme({ ...editingProgramme, seoTitle: e.target.value })} /></Field>
            <Field label="SEO Description"><TextArea value={editingProgramme.seoDesc} onChange={(e)=>setEditingProgramme({ ...editingProgramme, seoDesc: e.target.value })} /></Field>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default ProgrammesScreen;
