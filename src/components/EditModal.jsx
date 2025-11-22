import React,{useEffect,useState} from "react";
import {api} from "../services/api";

const PencilIcon = () => (
 <svg width="18" height="18" fill="none" stroke="#6D28D9" strokeWidth="1.7" viewBox="0 0 24 24">
   <path d="M12 20h9"/>
   <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/>
 </svg>
);

const ChevronDown = () => (
 <svg width="20" height="20" fill="none" stroke="#4B5563" strokeWidth="1.8" viewBox="0 0 24 24">
   <path d="M6 9l6 6 6-6"/>
 </svg>
);

export default function EditModal({initial,onClose,onSave}){
  const [name,setName]=useState(initial?.name||"");
  const [country,setCountry]=useState(initial?.country||"");
  const [countries,setCountries]=useState([]);
  const [saving,setSaving]=useState(false);

  useEffect(()=>{
    api.get("/countries").then(r=>setCountries(r.data||[]));
  },[]);

  const handleSave=async()=>{
    setSaving(true);
    try {
      const payload={...initial,name,country};
      await onSave(initial.id,payload);
    } finally {
      setSaving(false);
    }
  }

  return(
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20">
      <div className="fixed inset-0 bg-black/40" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-lg rounded-xl shadow-xl overflow-hidden">
        <div style={{borderTop:"4px solid var(--green)"}} />
        <div className="p-8 space-y-6">
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-semibold">Edit Customer</h3>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name <span className="text-red-500">*</span>
              </label>
              <input className="w-full border rounded-lg p-3 bg-gray-50" value={name} onChange={e=>setName(e.target.value)}/>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>

              <div className="relative w-full">
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full border p-3 rounded-lg appearance-none pr-14"
                >
      <option value="">Select Country</option>
      {countries.map((c) => (
        <option key={c.id} value={c.name}>
          {c.name}
        </option>
      ))}
    </select>

    {/* Pencil icon */}
    <div className="absolute right-10 top-1/2 -translate-y-1/2 p-2 pointer-events-none">
      <PencilIcon />
    </div>

    {/* Chevron icon */}
    <div className="absolute right-3 top-1/2 -translate-y-1/2">
      <ChevronDown />
    </div>
  </div>
</div>

          </div>

          <div className="flex justify-end gap-4 pt-2">
            <button onClick={onClose} className="px-4 py-2 border rounded-lg">Cancel</button>
            <button onClick={handleSave} className="px-4 py-2 rounded-lg bg-indigo-600 text-white">
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
