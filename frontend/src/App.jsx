import React, { useEffect, useState } from 'react';

const MODULES = [1, 2, 3, 4, 5, 6];
const API_BASE = "http://localhost:8000";

function App() {
  const [progressData, setProgressData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAllData = async () => {
    try {
      const response = await fetch(`${API_BASE}/students`);
      const data = await response.json();
      setProgressData(data);
      setLoading(false);
    } catch (err) { console.error(err); setLoading(false); }
  };

  useEffect(() => { fetchAllData(); }, []);

  const handleToggle = async (name, moduleNum, type, currentStatus) => {
    await fetch(`${API_BASE}/update`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, module: moduleNum, type, status: !currentStatus }),
    });
    fetchAllData();
  };

  const getStatus = (studentName, moduleNum) => {
    const record = progressData.find(p => p.student_name === studentName && p.module_number === moduleNum);
    return record || { red_completed: false, blue_completed: false };
  };

  const uniqueStudents = [...new Set(progressData.map(p => p.student_name))];

  const generateCert = async (name) => {
    try {
        const response = await fetch(`${API_BASE}/certificate/${name}`);
        const status = await response.json();
        
        if (status.error) {
          alert(`ACCESS DENIED: ${status.error}`);
        } else {
          const printWindow = window.open('', '_blank');
          const certHtml = document.getElementById(`cert-template-${name.replace(/\s+/g, '-')}`).innerHTML;
          
          printWindow.document.write(`
            <html>
              <head>
                <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@800&display=swap" rel="stylesheet">
                <script src="https://cdn.tailwindcss.com"></script>
                <style>
                  body { background: black; margin: 0; padding: 0; font-family: 'JetBrains Mono', monospace; }
                  @media print { .no-print { display: none; } }
                </style>
              </head>
              <body>
                ${certHtml}
                <script>
                  window.onload = () => { window.print(); window.close(); };
                </script>
              </body>
            </html>
          `);
          printWindow.document.close();
        }
    } catch (err) {
        alert("COMMUNICATION ERROR: Backend unreachable.");
    }
  };

  return (
    <div className="min-h-screen bg-cyber-black text-cyber-green font-mono p-6 selection:bg-cyber-purple selection:text-white">
      <header className="border-b-2 border-cyber-green/30 pb-6 mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-5xl font-black tracking-tighter uppercase italic text-cyber-green drop-shadow-[0_0_10px_rgba(0,255,65,0.8)]">
            SPIRIT 3AGLE // H-AEPDE
          </h1>
          <p className="text-cyber-purple font-bold tracking-widest mt-2 animate-pulse">
            SYSTEM STATUS: MONITORING ACTIVE // SECTOR: ARK-CYBER-HQ
          </p>
        </div>
        <button 
          onClick={() => window.location.href = `${API_BASE}/export-csv`}
          className="border-2 border-cyber-purple text-cyber-purple hover:bg-cyber-purple hover:text-white px-6 py-2 transition-all duration-300 font-bold uppercase tracking-widest shadow-neon-purple"
        >
          [ EXTRACT_GRADUATION_REPORT.CSV ]
        </button>
      </header>

      <div className="overflow-x-auto border-2 border-cyber-green/20 bg-black/50 backdrop-blur-md rounded-sm">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b-2 border-cyber-green/30 bg-cyber-green/5">
              <th className="p-6 text-left text-cyber-purple border-r border-cyber-green/20">OPERATIVE_ID</th>
              {MODULES.map(m => (
                <th key={m} className="p-4 text-center border-r border-cyber-green/20">
                  <span className="text-xs block text-slate-500">MOD_0{m}</span>
                  <div className="flex justify-center gap-4 mt-2">
                    <span className="text-[10px] text-cyber-red">RED</span>
                    <span className="text-[10px] text-blue-400">BLUE</span>
                  </div>
                </th>
              ))}
              <th className="p-6 text-center text-cyber-purple">CERTIFICATION</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="8" className="p-20 text-center animate-pulse text-2xl">DECRYPTING DATABASE...</td></tr>
            ) : uniqueStudents.map((name) => (
              <tr key={name} className="border-b border-cyber-green/10 hover:bg-cyber-green/5 transition-all">
                <td className="p-6 border-r border-cyber-green/20 font-bold text-xl uppercase tracking-tight italic">
                  {name}
                </td>
                {MODULES.map((m) => {
                  const status = getStatus(name, m);
                  return (
                    <td key={`${name}-${m}`} className="p-4 border-r border-cyber-green/20 bg-black/20">
                      <div className="flex justify-center space-x-8">
                        <input 
                          type="checkbox" 
                          checked={status.red_completed}
                          onChange={() => handleToggle(name, m, 'red', status.red_completed)}
                          className="appearance-none w-6 h-6 border-2 border-cyber-red checked:bg-cyber-red checked:shadow-[0_0_15px_#ff3131] cursor-pointer transition-all"
                        />
                        <input 
                          type="checkbox" 
                          checked={status.blue_completed}
                          onChange={() => handleToggle(name, m, 'blue', status.blue_completed)}
                          className="appearance-none w-6 h-6 border-2 border-blue-500 checked:bg-blue-500 checked:shadow-[0_0_15px_#3b82f6] cursor-pointer transition-all"
                        />
                      </div>
                    </td>
                  );
                })}
                {/* --- NEW PRINT BUTTON COLUMN --- */}
                <td className="p-4 text-center">
                    <button 
                        onClick={() => generateCert(name)}
                        className="text-[10px] border border-cyber-purple px-3 py-1 text-cyber-purple hover:bg-cyber-purple hover:text-white transition-all uppercase tracking-tighter"
                    >
                        [ PRINT_CERT ]
                    </button>

                    {/* HIDDEN CERTIFICATE TEMPLATE FOR PRINT ENGINE */}
                    <div id={`cert-template-${name.replace(/\s+/g, '-')}`} className="hidden">
                        <div className="w-[1000px] h-[700px] bg-black border-[10px] border-double border-[#bc13fe] p-16 text-[#00ff41] font-mono relative mx-auto">
                            <div className="text-center border-b border-[#00ff41]/30 pb-10">
                                <h3 className="text-[#bc13fe] tracking-[0.5em] text-xs mb-2">ARK CYBER SECURITY CONSULTANTS</h3>
                                <h1 className="text-5xl font-black mb-4 uppercase italic">CERTIFICATE OF COMPETENCY</h1>
                                <p className="text-slate-400 uppercase text-xs tracking-[0.3em]">Operative Authentication Successful</p>
                            </div>
                            <div className="text-center py-16">
                                <p className="text-slate-500 text-sm mb-4 uppercase">This certifies that</p>
                                <h2 className="text-6xl text-white font-black underline decoration-[#00ff41] mb-8">{name.toUpperCase()}</h2>
                                <p className="text-lg max-w-2xl mx-auto leading-relaxed">
                                    Has completed all tactical sectors of the <span className="text-[#bc13fe]">SPIRIT 3AGLE // H-AEPDE</span> curriculum, 
                                    mastering Offensive AI Exploitation and Defensive Detection Engineering.
                                </p>
                            </div>
                            <div className="absolute bottom-10 left-10 text-[10px] text-[#bc13fe]">
                                VERIFICATION_HASH: SHA256_{Math.random().toString(36).substring(7).toUpperCase()}
                            </div>
                            <div className="absolute bottom-10 right-10 text-right text-[10px] text-slate-500">
                                ISSUED_BY: CEO_ADMIN // ARK_LABS_2026
                            </div>
                        </div>
                    </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer className="mt-10 flex justify-between text-[10px] text-cyber-green/40 uppercase tracking-[0.3em]">
        <span>ARK CYBERSECURITY CONSULTANTS PTY LTD // 2026</span>
        <span className="animate-pulse">_CONNECTED_VIA_ENCRYPTED_TUNNEL_</span>
        <span>AUTH_LEVEL: CEO_ADMIN</span>
      </footer>
    </div>
  );
}

export default App;