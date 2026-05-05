import React, { useState, useRef } from 'react';
import { useApp } from '../hooks/useApp';
import { Page, CheckIn } from '../types';
import { motion } from 'motion/react';
import { User, Award, Flame, Star, LogOut, Settings, ChevronRight, Trophy, Camera, Edit2, Check, X, Plus, Trash2 } from 'lucide-react';
import { LEVELS } from '../constants';

export const ProfilePage: React.FC = () => {
  const { user, resetProgress, checkins, updateUser } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editGoal, setEditGoal] = useState(user?.goals?.[0] || '');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const totalCheckins = Object.keys(checkins).length;
  const achievements = [
    { title: 'Primeiros Passos', desc: 'Ativou sua conta', unlocked: true, icon: Star },
    { title: 'Hidratada', desc: 'Bebeu 8 copos de água', unlocked: Object.values(checkins as Record<string, CheckIn>).some(c => c.water >= 8), icon: Trophy },
    { title: 'Focada', desc: 'Fez check-in 3 dias seguidos', unlocked: (user?.streak || 0) >= 3, icon: Award },
    { title: 'Miss Vidona', desc: 'Chegou ao nível máximo', unlocked: user?.level === 4, icon: Star },
  ];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, isTransformation = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      if (isTransformation) {
        updateUser({ transformationPhotos: [...(user?.transformationPhotos || []), base64] });
      } else {
        updateUser({ photo: base64 });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = () => {
    updateUser({ 
      name: editName, 
      goals: [editGoal] 
    });
    setIsEditing(false);
  };

  const removeTransformationPhoto = (index: number) => {
    const updated = [...(user?.transformationPhotos || [])];
    updated.splice(index, 1);
    updateUser({ transformationPhotos: updated });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-20">
      <header className="flex flex-col md:flex-row items-center gap-8 py-10">
        <div className="relative group">
          <div className="w-32 h-32 bg-pink-100 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-pink-500 overflow-hidden relative">
            {user?.photo ? (
              <img src={user.photo} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <User size={64} strokeWidth={1.5} />
            )}
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity cursor-pointer"
            >
              <Camera size={20} />
              <span className="text-[10px] font-bold uppercase mt-1">Alterar Photo</span>
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={(e) => handlePhotoUpload(e)} 
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-pink-500 text-white p-2 rounded-full shadow-lg border-2 border-white">
            <Trophy size={16} />
          </div>
        </div>

        <div className="text-center md:text-left flex-1 space-y-4">
          {isEditing ? (
            <div className="space-y-4">
              <input 
                type="text" 
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="text-4xl font-serif font-bold text-pink-900 bg-pink-50 border-b-2 border-pink-500 focus:outline-none w-full"
                placeholder="Seu nome"
              />
              <input 
                type="text" 
                value={editGoal}
                onChange={(e) => setEditGoal(e.target.value)}
                className="text-lg text-pink-900/60 bg-pink-50 border-b border-pink-200 focus:outline-none w-full"
                placeholder="Sua meta (ex: Melhorar autoestima)"
              />
              <div className="flex gap-2 justify-center md:justify-start">
                <button 
                  onClick={handleSaveProfile}
                  className="bg-pink-500 text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold shadow-lg shadow-pink-100"
                >
                  <Check size={16} /> Salvar
                </button>
                <button 
                  onClick={() => setIsEditing(false)}
                  className="bg-white border border-pink-200 text-pink-900/40 px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold"
                >
                  <X size={16} /> Cancelar
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-center md:justify-start gap-4">
                <h2 className="text-4xl font-serif font-bold text-pink-900">{user?.name || 'Maravilhosa'}</h2>
                <button 
                  onClick={() => setIsEditing(true)}
                  className="text-pink-300 hover:text-pink-500 transition-colors"
                >
                  <Edit2 size={20} />
                </button>
              </div>
              <p className="text-pink-900/40 text-lg">{user?.goals?.[0] || 'Defina sua meta hoje'}</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <div className="px-6 py-2 bg-pink-500 text-white rounded-full text-sm font-bold shadow-lg shadow-pink-100">
                  Nível: {LEVELS[user?.level || 0]}
                </div>
                <div className="px-6 py-2 bg-white border border-pink-100 text-pink-900 rounded-full text-sm font-medium">
                  {totalCheckins} Check-ins totais
                </div>
              </div>
            </>
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="glass-card p-6 flex flex-col items-center gap-3">
            <Flame className="text-orange-500" size={32} />
            <span className="text-3xl font-bold text-pink-900">{user?.streak || 0}</span>
            <span className="text-xs uppercase font-bold text-pink-900/40 tracking-widest">Streak Atual</span>
         </div>
         <div className="glass-card p-6 flex flex-col items-center gap-3">
            <Star className="text-yellow-500" size={32} />
            <span className="text-3xl font-bold text-pink-900">{user?.points || 0}</span>
            <span className="text-xs uppercase font-bold text-pink-900/40 tracking-widest">Pontos Ganhos</span>
         </div>
         <div className="glass-card p-6 flex flex-col items-center gap-3">
            <Trophy className="text-pink-500" size={32} />
            <span className="text-3xl font-bold text-pink-900">{achievements.filter(a => a.unlocked).length}</span>
            <span className="text-xs uppercase font-bold text-pink-900/40 tracking-widest">Conquistas</span>
         </div>
      </div>

      {/* Transformation Gallery */}
      <section className="glass-card p-10">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-serif font-bold text-pink-900">Minha Transformação</h3>
          <button 
            onClick={() => galleryInputRef.current?.click()}
            className="flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-pink-600 transition-all shadow-lg shadow-pink-100"
          >
            <Plus size={16} /> Adicionar Foto
          </button>
          <input 
            type="file" 
            ref={galleryInputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={(e) => handlePhotoUpload(e, true)} 
          />
        </div>

        {user?.transformationPhotos && user.transformationPhotos.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {user.transformationPhotos.map((photo, idx) => (
              <div key={idx} className="relative aspect-square group rounded-2xl overflow-hidden border-2 border-pink-50">
                <img src={photo} alt={`Transformação ${idx}`} className="w-full h-full object-cover" />
                <button 
                  onClick={() => removeTransformationPhoto(idx)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-pink-50/50 rounded-3xl border-2 border-dashed border-pink-200">
            <Camera className="mx-auto text-pink-200 mb-4" size={48} />
            <p className="text-pink-900/40 font-medium">Sua evolução visível começa aqui.<br/>Poste sua primeira foto de transformação.</p>
          </div>
        )}
      </section>

      <section className="glass-card p-10">
        <h3 className="text-2xl font-serif font-bold text-pink-900 mb-8">Conquistas</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((a, idx) => (
            <div key={idx} className={`p-6 rounded-3xl border flex items-center gap-6 transition-all ${
              a.unlocked ? 'bg-pink-50/50 border-pink-200 opacity-100' : 'bg-gray-50 border-gray-100 opacity-50 grayscale'
            }`}>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${a.unlocked ? 'bg-white text-pink-500' : 'bg-gray-200 text-gray-400'}`}>
                <a.icon size={28} />
              </div>
              <div>
                <h4 className="font-bold text-pink-900">{a.title}</h4>
                <p className="text-sm text-pink-900/40">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <button 
          onClick={resetProgress}
          className="w-full glass-card p-6 flex items-center justify-between text-red-400 hover:text-red-500 border-red-50 transition-colors"
        >
           <div className="flex items-center gap-4">
             <LogOut size={20} />
             <span className="font-medium">Sair e Limpar Dados</span>
           </div>
           <ChevronRight size={18} />
        </button>
      </section>
    </div>
  );
};
