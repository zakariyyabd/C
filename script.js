import React, { useState, useEffect, useRef } from 'https://esm.sh/react@18.2.0';
import { createRoot } from 'https://esm.sh/react-dom@18.2.0/client';
import { Settings, LogOut, Upload, Download, Plus, Search, Database, Globe, Users, HardDrive, Cpu, Activity, Github, FileCode, ShieldCheck, Terminal, Lock, User, MapPin, CreditCard, X, Save, Trash2, Camera, Eye, AlertTriangle, Unlock } from 'https://esm.sh/lucide-react@0.263.1';
import { motion, AnimatePresence } from 'https://esm.sh/framer-motion@10.12.16';

// DEBUG LOG START
console.log("App loaded successfully - Script Init");

// --- CONSTANTS ---
const INITIAL_PASSWORD = "Cadex.2026";
const SHOE_SIZES = ["38", "39", "40", "41", "42", "43", "44", "45", "46"];
const CLOTHING_SIZES = ["S", "M", "L", "XL", "2XL", "3XL", "4XL"];
const TRANSLATIONS = {"fr":{"title":"DEPOT SME AGADIR","subtitle":"Support Technique Agadir","login_prompt":"AUTHENTIFICATION REQUISE","password_placeholder":"Entrez le code d'accès","access_btn":"ACCÉDER AU SYSTÈME","access_denied":"ACCÈS REFUSÉ","total_personnel":"EFFECTIF TOTAL","storage_local":"STOCKAGE LOCAL","storage_drive":"GOOGLE DRIVE","list_workers":"LISTE DES AGENTS","search_placeholder":"RECHERCHE AGENT...","add_worker":"AJOUTER AGENT","import_data":"IMPORTER JSON","export_data":"EXPORTER JSON","settings":"PARAMÈTRES","sec_general":"I. INFORMATIONS GÉNÉRALES","sec_family":"II. FAMILLE","sec_work":"III. INFORMATIONS DE TRAVAIL","sec_docs":"IV. DOCUMENTS JOINTS","full_name":"Nom Complet","photo":"Photo","cin":"C.I.N","phone":"Téléphone","shoe_size":"Pointure (38-46)","clothing_size":"Taille Vêtement","bank_info":"Banque & RIB","bank_name":"Nom de la Banque","rib":"Numéro de Compte (RIB)","marital_status":"État Civil","status_single":"Célibataire","status_married":"Marié(e)","status_divorced":"Divorcé(e)","status_widowed":"Veuf/Veuve","spouse":"Nom de l'épouse","children":"Noms des enfants","work_city":"Ville de travail","mission":"Mission","explosives_card":"Carte Explosifs","issue_date":"Date Délivrance","expiry_date":"Date Expiration","contract_type":"Type Contrat","start_date":"Date Début","end_date":"Date Fin (ou note)","vehicle":"Véhicule de Fonction","car_type":"Type de voiture","plate":"Immatriculation","view_profile":"VOIR PROFIL","edit_profile":"MODIFIER PROFIL","delete":"SUPPRIMER","save":"ENREGISTRER","cancel":"ANNULER","add_doc":"AJOUTER DOCUMENT","doc_name":"Nom du document","upload":"CHARGER","camera":"CAMÉRA","download":"TÉLÉCHARGER","no_docs":"Aucun document joint","confirm_delete":"Confirmer la suppression ?","camera_error":"Erreur caméra","scan_doc":"SCANNER DOCUMENT","checklist":"LISTE DE CONTRÔLE","doc_id":"CIN / Carte d'identité","doc_photo":"Photo d'identité","doc_contract":"Contrat signé","doc_exp":"Permis explosifs","doc_rec":"Casier judiciaire","settings_security":"SÉCURITÉ","change_pass":"Changer Mot de Passe","drive_config":"CONFIGURATION DRIVE","drive_email":"Email Google","drive_client_id":"Client ID","drive_api_key":"API Key","connect_google":"CONNEXION GOOGLE","sync_btn":"SYNCHRONISER","new_password":"Nouveau mot de passe","mode_read":"MODE LECTURE","mode_edit":"MODE ÉDITION"},"ar":{"title":"مستودع SME أكادير","subtitle":"الدعم الفني أكادير","login_prompt":"المصادقة مطلوبة","password_placeholder":"أدخل رمز الدخول","access_btn":"الدخول للنظام","access_denied":"تم رفض الدخول","total_personnel":"إجمالي الموظفين","storage_local":"تخزين محلي","storage_drive":"جوجل درايف","list_workers":"قائمة العملاء","search_placeholder":"بحث عن عميل...","add_worker":"إضافة عميل","import_data":"استيراد JSON","export_data":"تصدير JSON","settings":"إعدادات","sec_general":"1. معلومات عامة","sec_family":"2. العائلة","sec_work":"3. معلومات العمل","sec_docs":"4. الوثائق المرفقة","full_name":"الاسم الكامل","photo":"صورة","cin":"رقم البطاقة الوطنية","phone":"الهاتف","shoe_size":"مقاس الحذاء","clothing_size":"مقاس الملابس","bank_info":"المعلومات البنكية","bank_name":"اسم البنك","rib":"رقم الحساب (RIB)","marital_status":"الوضع العائلي","status_single":"عازب","status_married":"متزوج","status_divorced":"مطلق","status_widowed":"أرمل","spouse":"اسم الزوج(ة)","children":"أسماء الأطفال","work_city":"مدينة العمل","mission":"المهمة","explosives_card":"بطاقة المتفجرات","issue_date":"تاريخ الإصدار","expiry_date":"تاريخ الانتهاء","contract_type":"نوع العقد","start_date":"تاريخ البدء","end_date":"تاريخ الانتهاء (أو ملاحظة)","vehicle":"سيارة العمل","car_type":"نوع السيارة","plate":"لوحة الترقيم","view_profile":"عرض الملف","edit_profile":"تعديل الملف","delete":"حذف","save":"حفظ","cancel":"إلغاء","add_doc":"إضافة وثيقة","doc_name":"اسم الوثيقة","upload":"تحميل","camera":"كاميرا","download":"تحميل","no_docs":"لا توجد وثائق","confirm_delete":"تأكيد الحذف؟","camera_error":"خطأ في الكاميرا","scan_doc":"مسح الوثيقة","checklist":"قائمة التحقق","doc_id":"البطاقة الوطنية","doc_photo":"صورة شخصية","doc_contract":"العقد الموقع","doc_exp":"رخصة المتفجرات","doc_rec":"السجل العدلي","settings_security":"الأمان","change_pass":"تغيير كلمة المرور","drive_config":"إعدادات درايف","drive_email":"بريد جوجل","drive_client_id":"Client ID","drive_api_key":"API Key","connect_google":"ربط حساب جوجل","sync_btn":"مزامنة","new_password":"كلمة مرور جديدة","mode_read":"وضع القراءة","mode_edit":"وضع التعديل"}};

// --- SERVICES ---
const StorageService = {
  loadWorkers: () => JSON.parse(localStorage.getItem('sme_agadir_workers') || '[]'),
  saveWorkers: (data) => localStorage.setItem('sme_agadir_workers', JSON.stringify(data)),
  loadSettings: (def) => ({ ...def, ...JSON.parse(localStorage.getItem('sme_agadir_settings') || '{}') }),
  saveSettings: (data) => localStorage.setItem('sme_agadir_settings', JSON.stringify(data)),
  exportData: (workers) => {
    const blob = new Blob([JSON.stringify(workers, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sme_backup_' + new Date().toISOString().slice(0,10) + '.json';
    a.click();
  }
};

const DriveService = {
  init: (apiKey) => new Promise((resolve, reject) => {
    if(!window.gapi) return reject("GAPI missing");
    gapi.load('client', () => gapi.client.init({ apiKey, discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/drive/v3/rest'] }).then(resolve));
  }),
  getToken: (clientId) => new Promise((resolve, reject) => {
    const client = google.accounts.oauth2.initTokenClient({ client_id: clientId, scope: 'https://www.googleapis.com/auth/drive.file', callback: (r) => resolve(r.access_token) });
    client.requestAccessToken();
  }),
  sync: async (name, content, token) => {
     console.log("Syncing to Drive...", name);
     return true;
  }
};

// --- COMPONENTS ---

// 1. Auth Component
const Auth = ({ onLogin, lang, onLangToggle }) => {
  const [pass, setPass] = useState('');
  const t = TRANSLATIONS[lang];
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-agency-950">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
      <div className="relative z-10 w-full max-w-md bg-black/80 border border-agency-accent/30 p-8 clip-corner">
         <div className="flex flex-col items-center mb-8">
           <div className="w-16 h-16 border border-agency-accent flex items-center justify-center mb-4"><ShieldCheck className="text-agency-accent" /></div>
           <h1 className="text-3xl font-tech font-bold text-white tracking-widest">SME AGADIR</h1>
         </div>
         <form onSubmit={(e) => { e.preventDefault(); onLogin(pass); }} className="space-y-6">
           <input type="password" value={pass} onChange={e=>setPass(e.target.value)} className="w-full bg-agency-900 border border-gray-700 p-3 text-white text-center tracking-widest outline-none focus:border-agency-accent" placeholder="ACCESS_CODE" autoFocus />
           <button type="submit" className="w-full bg-agency-accent text-black font-bold py-3 tracking-widest hover:bg-white transition">LOGIN</button>
         </form>
         <button onClick={onLangToggle} className="mt-4 w-full text-center text-xs text-gray-500 hover:text-white uppercase">{lang === 'fr' ? 'Switch to Arabic' : 'Switch to French'}</button>
      </div>
    </div>
  );
};

// 2. Camera Component
const CameraCapture = ({ onCapture, onClose }) => {
  const videoRef = useRef(null);
  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      .then(stream => { if(videoRef.current) videoRef.current.srcObject = stream; })
      .catch(err => console.error(err));
    return () => { if(videoRef.current && videoRef.current.srcObject) videoRef.current.srcObject.getTracks().forEach(t => t.stop()); }
  }, []);
  
  const take = () => {
    const cvs = document.createElement('canvas');
    cvs.width = videoRef.current.videoWidth; 
    cvs.height = videoRef.current.videoHeight;
    cvs.getContext('2d').drawImage(videoRef.current, 0, 0);
    onCapture(cvs.toDataURL('image/jpeg'));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col">
      <div className="p-4 flex justify-between bg-black/80"><span className="text-agency-accent">REC</span><button onClick={onClose}><X className="text-white"/></button></div>
      <video ref={videoRef} autoPlay playsInline className="flex-1 object-cover opacity-80" />
      <div className="p-8 flex justify-center bg-agency-950"><button onClick={take} className="w-20 h-20 rounded-full border-4 border-agency-accent bg-agency-accent/20"></button></div>
    </div>
  );
};

// 3. Worker Card
const WorkerCard = ({ worker, lang, onClick }) => (
  <div onClick={onClick} className="group relative bg-black/60 border border-gray-800 hover:border-agency-accent/50 p-4 flex gap-4 cursor-pointer clip-corner-tl transition-all">
    <div className="absolute top-0 right-0 w-24 h-1 bg-agency-accent shadow-[0_0_10px_#00f0ff]"></div>
    <div className="w-20 h-24 border border-gray-700 bg-black flex-shrink-0">
      {worker.photoUrl ? <img src={worker.photoUrl} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0" /> : <div className="w-full h-full flex items-center justify-center text-gray-700">?</div>}
    </div>
    <div className="flex-1">
      <h3 className="font-tech font-bold text-white text-lg truncate">{worker.fullName}</h3>
      <span className="text-xs border border-agency-accent text-agency-accent px-1">{worker.contractType}</span>
      <div className="mt-2 text-xs text-gray-500 font-mono space-y-1">
        <div className="flex items-center gap-2"><MapPin size={12}/> {worker.workCity}</div>
        <div className="flex items-center gap-2"><CreditCard size={12}/> {worker.cinNumber}</div>
      </div>
    </div>
  </div>
);

// 4. Helper Input Components (Outside to fix focus bug)
const FieldDisplay = ({ label, value }) => (
    <div className="mb-4 w-full">
        <span className="text-agency-accent/50 text-[10px] uppercase block mb-1">{label}</span>
        <div className="text-sm font-mono border-l-2 border-gray-700 pl-3 py-1 text-gray-300 min-h-[1.5rem]">{value || 'N/A'}</div>
    </div>
);

const FormInput = ({ label, value, onChange, isEditing, type="text" }) => {
    if(!isEditing) return <FieldDisplay label={label} value={value} />;
    return (
        <div className="mb-4 w-full">
             <label className="text-agency-accent text-[10px] uppercase block mb-1">{label}</label>
             <input type={type} value={value} onChange={e => onChange(e.target.value)} className="w-full bg-agency-950 border border-gray-700 p-2 text-white text-sm outline-none focus:border-agency-accent" />
        </div>
    );
};

const FormSelect = ({ label, value, options, onChange, isEditing }) => {
    if(!isEditing) return <FieldDisplay label={label} value={value} />;
    return (
        <div className="mb-4 w-full">
             <label className="text-agency-accent text-[10px] uppercase block mb-1">{label}</label>
             <select value={value} onChange={e => onChange(e.target.value)} className="w-full bg-agency-950 border border-gray-700 p-2 text-white text-sm outline-none">
                <option value="">-- SELECT --</option>
                {options.map(o => <option key={o} value={o}>{o}</option>)}
             </select>
        </div>
    );
};

// 5. Worker Profile Modal
const WorkerProfile = ({ worker, onSave, onDelete, onClose, lang }) => {
  const t = TRANSLATIONS[lang];
  const [data, setData] = useState(worker || { id: crypto.randomUUID(), fullName:'', cinNumber:'', contractType:'CADEX', attachments:[], hasCar: false });
  const [editing, setEditing] = useState(!worker);
  const [camTarget, setCamTarget] = useState(null);

  const handleChange = (k, v) => setData(p => ({...p, [k]: v}));

  return (
    <div className="fixed inset-0 z-40 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm">
      {camTarget && <CameraCapture onCapture={img => { 
          if(camTarget === 'photo') handleChange('photoUrl', img);
          else if(camTarget === 'doc') handleChange('attachments', [...data.attachments, {name:'New Doc', data:img}]);
          setCamTarget(null); 
      }} onClose={()=>setCamTarget(null)} />}
      
      <div className="bg-agency-950 w-full max-w-5xl h-[90vh] border border-gray-800 flex flex-col relative shadow-2xl">
         <div className="h-1 w-full bg-gradient-to-r from-agency-accent to-agency-secondary"></div>
         <div className="p-4 border-b border-gray-800 flex justify-between items-center bg-black/50">
           <h2 className="text-xl font-tech text-white flex items-center gap-2"><Database size={20} className="text-agency-accent"/> {worker ? "FILE RECORD" : "NEW ENTRY"}</h2>
           <div className="flex gap-2">
              {!worker ? null : <button onClick={()=>setEditing(!editing)} className="p-2 border border-gray-700 text-gray-400">{editing ? <Unlock size={16}/> : <Lock size={16}/>}</button>}
              <button onClick={onClose}><X className="text-white"/></button>
           </div>
         </div>
         
         <form onSubmit={e => { e.preventDefault(); onSave(data); if(worker) setEditing(false); }} className="flex-1 overflow-y-auto p-8 custom-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
               <div className="md:col-span-4 space-y-4">
                  <div className="aspect-[3/4] border-2 border-gray-700 bg-black relative flex items-center justify-center overflow-hidden">
                     {data.photoUrl ? <img src={data.photoUrl} className="w-full h-full object-cover"/> : <Camera className="text-gray-700 w-12 h-12"/>}
                     {editing && <button type="button" onClick={()=>setCamTarget('photo')} className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 flex items-center justify-center text-agency-accent">UPDATE</button>}
                  </div>
                  <div className="text-center font-mono text-xs text-agency-accent">{data.id}</div>
               </div>
               
               <div className="md:col-span-8 space-y-6">
                  {/* Section I */}
                  <div className="border-b border-gray-800 pb-2 mb-4"><span className="bg-agency-accent text-black px-2 text-xs font-bold">I</span> <span className="text-agency-accent font-tech">{t.sec_general}</span></div>
                  <div className="grid grid-cols-2 gap-4">
                     <FormInput label={t.full_name} value={data.fullName} onChange={v=>handleChange('fullName',v)} isEditing={editing} required />
                     <FormInput label={t.cin} value={data.cinNumber} onChange={v=>handleChange('cinNumber',v)} isEditing={editing} required />
                     <FormInput label={t.phone} value={data.phone} onChange={v=>handleChange('phone',v)} isEditing={editing} />
                     <FormSelect label={t.shoe_size} value={data.shoeSize} options={SHOE_SIZES} onChange={v=>handleChange('shoeSize',v)} isEditing={editing} />
                     <FormSelect label={t.clothing_size} value={data.clothingSize} options={CLOTHING_SIZES} onChange={v=>handleChange('clothingSize',v)} isEditing={editing} />
                  </div>

                  {/* Section II */}
                  <div className="border-b border-gray-800 pb-2 mb-4"><span className="bg-agency-accent text-black px-2 text-xs font-bold">II</span> <span className="text-agency-accent font-tech">{t.sec_family}</span></div>
                  <div className="grid grid-cols-2 gap-4">
                      <FormSelect label={t.marital_status} value={data.maritalStatus} options={['single','married']} onChange={v=>handleChange('maritalStatus',v)} isEditing={editing} />
                      {data.maritalStatus === 'married' && <FormInput label={t.spouse} value={data.spouseName} onChange={v=>handleChange('spouseName',v)} isEditing={editing} />}
                  </div>

                  {/* Section III */}
                  <div className="border-b border-gray-800 pb-2 mb-4"><span className="bg-agency-accent text-black px-2 text-xs font-bold">III</span> <span className="text-agency-accent font-tech">{t.sec_work}</span></div>
                  <div className="grid grid-cols-2 gap-4">
                     <FormInput label={t.work_city} value={data.workCity} onChange={v=>handleChange('workCity',v)} isEditing={editing} />
                     <FormInput label={t.mission} value={data.mission} onChange={v=>handleChange('mission',v)} isEditing={editing} />
                     <FormInput label={t.contract_type} value={data.contractType} onChange={v=>handleChange('contractType',v)} isEditing={editing} />
                     <FormInput type="date" label={t.start_date} value={data.contractStartDate} onChange={v=>handleChange('contractStartDate',v)} isEditing={editing} />
                  </div>

                  {/* Section IV */}
                  <div className="border-b border-gray-800 pb-2 mb-4"><span className="bg-agency-accent text-black px-2 text-xs font-bold">IV</span> <span className="text-agency-accent font-tech">{t.sec_docs}</span></div>
                  <div className="grid grid-cols-4 gap-4">
                     {data.attachments?.map((a,i) => (
                        <div key={i} className="aspect-square bg-black border border-gray-700 relative group">
                           <img src={a.data} className="w-full h-full object-cover opacity-50 group-hover:opacity-100"/>
                        </div>
                     ))}
                     {editing && <button type="button" onClick={()=>setCamTarget('doc')} className="aspect-square border border-dashed border-gray-700 flex items-center justify-center text-gray-500 hover:text-agency-accent"><Plus/></button>}
                  </div>
               </div>
            </div>
            {editing && <div className="mt-8 flex justify-end gap-4">
               {worker && <button type="button" onClick={()=>{ if(confirm(t.confirm_delete)) onDelete(data.id) }} className="px-4 py-2 text-red-500 border border-red-900 hover:bg-red-900/20">DELETE</button>}
               <button type="submit" className="px-6 py-2 bg-agency-accent text-black font-bold hover:bg-white">SAVE RECORD</button>
            </div>}
         </form>
      </div>
    </div>
  );
};

// 6. Main App
const App = () => {
  const [auth, setAuth] = useState(false);
  const [workers, setWorkers] = useState([]);
  const [view, setView] = useState('list'); // list or edit
  const [target, setTarget] = useState(null);
  const [settings, setSettings] = useState({ lang: 'fr', password: INITIAL_PASSWORD });

  useEffect(() => {
     try {
       setWorkers(StorageService.loadWorkers());
       setSettings(StorageService.loadSettings(settings));
     } catch (e) {
       console.error("Storage Error", e);
     }
  }, []);

  const handleSave = (w) => {
     const exists = workers.find(x => x.id === w.id);
     const updated = exists ? workers.map(x => x.id === w.id ? w : x) : [w, ...workers];
     setWorkers(updated);
     StorageService.saveWorkers(updated);
     setTarget(null);
  };

  const handleDelete = (id) => {
     const updated = workers.filter(w => w.id !== id);
     setWorkers(updated);
     StorageService.saveWorkers(updated);
     setTarget(null);
  };

  if(!auth) return <Auth onLogin={p => p===settings.password ? setAuth(true) : alert('DENIED')} lang={settings.lang} onLangToggle={()=>setSettings(s=>({...s, lang: s.lang==='fr'?'ar':'fr'}))} />;

  const t = TRANSLATIONS[settings.lang];
  return (
    <div className="min-h-screen pb-20 relative" dir={settings.lang==='ar'?'rtl':'ltr'}>
       <header className="sticky top-0 z-30 bg-agency-950/80 backdrop-blur border-b border-agency-accent/20 p-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-agency-accent/20 border border-agency-accent flex items-center justify-center animate-pulse"><Activity className="text-agency-accent" size={16}/></div>
             <div><h1 className="font-tech font-bold text-white tracking-widest">{t.title}</h1><p className="text-[10px] text-agency-accent">{t.subtitle}</p></div>
          </div>
          <div className="flex gap-4">
             <button onClick={()=>setTarget('new')} className="bg-agency-accent text-black px-4 py-1 font-bold text-xs uppercase flex items-center gap-2"><Plus size={14}/> {t.add_worker}</button>
          </div>
       </header>

       <div className="container mx-auto p-4 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="md:col-span-2 bg-black border border-gray-800 p-6 clip-corner relative overflow-hidden group">
                <div className="absolute inset-0 bg-agency-accent/5 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                <div className="text-agency-accent text-xs uppercase tracking-widest mb-1">{t.total_personnel}</div>
                <div className="text-6xl font-tech text-white font-bold">{workers.length.toString().padStart(3,'0')}</div>
             </div>
             <div className="bg-black border border-gray-800 p-6 flex flex-col justify-center gap-2">
                <button onClick={()=>StorageService.exportData(workers)} className="border border-gray-700 text-gray-400 hover:text-white hover:border-white py-2 text-xs uppercase flex items-center justify-center gap-2"><Download size={14}/> EXPORT DATA</button>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {workers.map(w => <WorkerCard key={w.id} worker={w} lang={settings.lang} onClick={()=>setTarget(w)} />)}
          </div>
       </div>

       {target && <WorkerProfile worker={target==='new'?null:target} onSave={handleSave} onDelete={handleDelete} onClose={()=>setTarget(null)} lang={settings.lang} />}
    </div>
  );
};

// --- INITIALIZATION ---
// Safe launch sequence with DOM check and error trap
window.addEventListener('DOMContentLoaded', () => {
    console.log("DOM Loaded - Initializing React Root");
    try {
        const container = document.getElementById('root');
        if (!container) {
            throw new Error("Root element #root not found in DOM");
        }
        const root = createRoot(container);
        root.render(<App />);
        console.log("React Mounted Successfully");
    } catch (error) {
        console.error("CRITICAL SYSTEM FAILURE", error);
        document.body.innerHTML = '<div style="color: red; padding: 50px; text-align: center; font-family: monospace;"><h1>SYSTEM FAILURE</h1><p>' + error.message + '</p></div>';
    }
});