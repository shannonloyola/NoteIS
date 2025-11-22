import React from "react";

const folders = ["Inbox", "School", "Work", "Personal"];

export default function Sidebar({ foldersList = folders, activeFolder, setActiveFolder }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="logo">N</div>
        <div>
          <div style={{fontSize:15}}>NoteIS</div>
          <div style={{fontSize:12, color:'#666'}}>Your personal workspace</div>
        </div>
      </div>

      <div style={{marginTop:6}}>
        {foldersList.map((f) => (
          <div
            key={f}
            className={`nav-item ${activeFolder === f ? "active" : ""}`}
            onClick={() => setActiveFolder(f)}
          >
            <div style={{width:8, height:8, borderRadius:4, background: activeFolder===f ? "var(--accent)" : "#ddd"}} />
            <div style={{fontWeight:600}}>{f}</div>
          </div>
        ))}
      </div>

      <div style={{marginTop:'auto', fontSize:12, color:'#777'}}>
        <div>Theme: <strong style={{color:'var(--accent)'}}>Red</strong></div>
        <div style={{marginTop:8}}>Storage: local</div>
      </div>
    </aside>
  );
}
