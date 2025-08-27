'use client';
import React, { useState, useMemo } from 'react';
import { Article } from '@/lib/types';
import { seedArticles } from '@/lib/seed';
import { uid } from '@/lib/helpers';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Field from '../ui/Field';
import TextInput from '../ui/TextInput';
import TextArea from '../ui/TextArea';
import Select from '../ui/Select';
import Pill from '../ui/Pill';
import RichTextEditor from '../ui/RichTextEditor';

const NewsScreen = () => {
  const [items, setItems] = useState<Article[]>(seedArticles);
  const [editing, setEditing] = useState<Article | null>(null);
  const [tab, setTab] = useState("All");
  const [tagInput, setTagInput] = useState("");
  const filtered = useMemo(() => items.filter(a => tab === "All" ? true : a.category === tab), [items, tab]);
  
  const save = () => { 
      if(!editing) return; 
      const { id } = editing; 
      if (items.some(a=>a.id===id)) { 
          setItems(prev => prev.map(item => item.id === id ? editing : item));
      } else { 
          setItems(prev => [...prev, editing]);
      } 
      setEditing(null); 
  };
  const remove = (id: string) => setItems(prev => prev.filter(item => item.id !== id));
  const create = () => setEditing({ id: uid(), title: "", slug: "", excerpt: "", category: "Announcement", author: "Admin", cover: "", body: "", content: "", tags: [], date: new Date().toISOString().slice(0,10), metaTitle: "", metaDesc: "", status: "Draft" });
  const addTag = () => { if (editing && tagInput && !editing.tags.includes(tagInput)) { setEditing({...editing, tags: [...editing.tags, tagInput]}); setTagInput(""); } };
  const removeTag = (tagToRemove: string) => { if(editing) { setEditing({...editing, tags: editing.tags.filter(tag => tag !== tagToRemove)}); } };

  if (editing) {
    const wordCount = editing.content.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length;
    const readTime = Math.ceil(wordCount / 200);
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between"><h2 className="text-xl font-semibold">{items.some(i=>i.id===editing.id) ? "Edit Post" : "Create New Post"}</h2><div><Button variant="ghost" onClick={() => setEditing(null)}>Cancel</Button></div></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card title="Post Details"><div className="space-y-4"><Field label="Title" required><TextInput value={editing.title} onChange={e => setEditing({...editing, title: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-')})} /></Field><Field label="Slug" required><TextInput value={editing.slug} onChange={e => setEditing({...editing, slug: e.target.value})} /></Field><Field label="Excerpt" required hint={`${editing.excerpt.length}/200`}><TextArea maxLength={200} value={editing.excerpt} onChange={e => setEditing({...editing, excerpt: e.target.value})} /></Field><Field label="Categories" required><Select value={editing.category} onChange={e => setEditing({...editing, category: e.target.value})} options={["Announcement", "Blog"].map(v => ({label: v, value: v}))} /></Field><Field label="Tags"><div className="flex gap-2"><TextInput value={tagInput} onChange={e => setTagInput(e.target.value)} placeholder="Add a tag..." /><Button onClick={addTag}>Add</Button></div><div className="flex flex-wrap gap-2 mt-2">{editing.tags.map(tag => (<div key={tag} className="flex items-center gap-1 bg-slate-200 rounded-full px-2 py-1 text-sm">{tag}<button onClick={() => removeTag(tag)} className="text-red-500 hover:text-red-700">✕</button></div>))}</div></Field></div></Card>
            <Card title="Content"><Field label="Content" required><RichTextEditor value={editing.content} onChange={newContent => setEditing({...editing, content: newContent})} /></Field><div className="text-sm text-slate-500 mt-2">{wordCount} words • {readTime} min read</div></Card>
            <Card title="Media"><Field label="Featured Image"><input type="file" className="w-full" /><span className="text-sm text-slate-500">or</span><TextInput placeholder="Enter image URL" /></Field></Card>
            <Card title="SEO Settings"><div className="space-y-4"><Field label="Meta Title" hint={`${editing.metaTitle.length}/60`}><TextInput maxLength={60} value={editing.metaTitle} onChange={e => setEditing({...editing, metaTitle: e.target.value})} /></Field><Field label="Meta Description" hint={`${editing.metaDesc.length}/160`}><TextArea maxLength={160} value={editing.metaDesc} onChange={e => setEditing({...editing, metaDesc: e.target.value})} /></Field></div></Card>
          </div>
          <div className="lg:col-span-1 space-y-6">
            <Card title="Publishing"><Field label="Status"><Select value={editing.status} onChange={e => setEditing({...editing, status: e.target.value as 'Draft' | 'Published'})} options={[{label: 'Draft', value: 'Draft'}, {label: 'Published', value: 'Published'}]} /></Field><div className="mt-4 flex flex-col gap-2"><Button onClick={save} className="w-full">{editing.status === 'Draft' ? 'Save Draft' : 'Publish'}</Button></div></Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-xl font-semibold">News & Blog</h2>
        <div className="flex flex-wrap gap-2">
          {['All','Announcement','Blog'].map(t=> (<Button key={t} variant={tab===t?"primary":"outline"} onClick={()=>setTab(t)}>{t}</Button>))}
          <Button onClick={create}>+ New Article</Button>
        </div>
      </div>
      <Card title={`${tab} Articles`}><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filtered.map(a => (<div key={a.id} className="rounded-2xl border p-4"><div className="mb-1 flex items-center justify-between"><h4 className="font-semibold line-clamp-1" title={a.title}>{a.title}</h4><Pill>{a.category}</Pill></div><p className="text-xs text-slate-500">{a.author} • {a.date}</p><p className="mt-2 line-clamp-2 text-sm text-slate-600">{a.excerpt}</p><div className="mt-3 flex gap-2"><Button variant="outline" onClick={()=>setEditing(a)}>Edit</Button><Button variant="danger" onClick={()=>remove(a.id)}>Delete</Button></div></div>))}</div></Card>
    </div>
  );
}

export default NewsScreen;
