'use client';
import React, { useState } from 'react';
import { Album } from '@/lib/types';
import { seedAlbums } from '@/lib/seed';
import { uid } from '@/lib/helpers';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Field from '../ui/Field';
import Modal from '../ui/Modal';
import TextInput from '../ui/TextInput';
import TextArea from '../ui/TextArea';

const GalleryScreen = () => {
  const [albums, setAlbums] = useState<Album[]>(seedAlbums);
  const [editing, setEditing] = useState<Album | null>(null);
  
  const save = () => { 
      if (!editing) return; 
      const { id } = editing; 
      if (albums.some(a=>a.id===id)) { 
          setAlbums(prev => prev.map(a => a.id === id ? editing : a));
      } else { 
          setAlbums(prev => [...prev, editing]);
      } 
      setEditing(null); 
  };
  const remove = (id: string) => setAlbums(prev => prev.filter(a => a.id !== id));
  const createAlbum = () => setEditing({ id: uid(), title: "", intro: "", images: [] });
  const addImage = () => setEditing(prev => prev ? { ...prev, images: [...prev.images, { id: uid(), file: "", caption: "" }] } : null);
  const removeImage = (id: string) => setEditing(prev => prev ? { ...prev, images: prev.images.filter(i=>i.id!==id) } : null);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-xl font-semibold">Media Gallery</h2>
        <div className="flex items-center gap-2">
          <Button onClick={createAlbum}>+ New Album</Button>
        </div>
      </div>
      <Card title="Albums"><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{albums.map((a)=> (<div key={a.id} className="rounded-2xl border p-4"><h4 className="font-semibold">{a.title || "Untitled Album"}</h4><p className="text-sm text-slate-600 line-clamp-2">{a.intro}</p><p className="mt-2 text-xs text-slate-500">{a.images.length} image(s)</p><div className="mt-3 flex gap-2"><Button variant="outline" onClick={()=>setEditing(a)}>Edit</Button><Button variant="danger" onClick={()=>remove(a.id)}>Delete</Button></div></div>))}</div></Card>
      <Modal open={!!editing} onClose={()=>setEditing(null)} title={editing?.id && albums.some(a=>a.id===editing.id)?"Edit Album":"Create Album"} footer={<><Button variant="ghost" onClick={()=>setEditing(null)}>Cancel</Button><Button onClick={save}>Save</Button></>}>
        {editing && (
          <div className="grid gap-4">
            <Field label="Album Title" required><TextInput value={editing.title} onChange={(e)=>setEditing({ ...editing, title: e.target.value })} /></Field>
            <Field label="Intro"><TextArea value={editing.intro} onChange={(e)=>setEditing({ ...editing, intro: e.target.value })} /></Field>
            <div>
              <div className="mb-2 flex items-center justify-between"><h4 className="text-sm font-semibold">Images</h4><Button variant="outline" onClick={addImage}>+ Add Image</Button></div>
              <div className="space-y-3">{editing.images.map((img, i)=> (<div key={img.id} className="rounded-xl border p-3"><div className="grid gap-3 md:grid-cols-2"><Field label="Image File"><input type="file" /></Field><Field label="Caption"><TextInput value={img.caption} onChange={(e)=>{ const images=[...editing.images]; images[i] = { ...images[i], caption: e.target.value}; setEditing({ ...editing, images}); }}/></Field></div><div className="mt-2 text-right"><Button variant="ghost" onClick={()=>removeImage(img.id)}>Remove</Button></div></div>))}{editing.images.length===0 && <p className="text-sm text-slate-500">No images yet.</p>}</div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default GalleryScreen;
