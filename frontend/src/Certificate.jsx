import React from 'react';

const Certificate = ({ name, date, hash }) => {
  return (
    <div className="certificate-container p-10 bg-black text-cyber-green border-[10px] border-double border-cyber-purple w-[1100px] h-[750px] relative mx-auto font-mono">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      
      <div className="text-center mt-10">
        <h2 className="text-cyber-purple tracking-[1em] uppercase text-sm mb-4 italic">ARK CYBER SECURITY CONSULTANTS</h2>
        <h1 className="text-6xl font-black uppercase tracking-tighter mb-2 drop-shadow-[0_0_15px_#00ff41]">CERTIFICATE OF COMPETENCY</h1>
        <p className="text-xl text-slate-400">THIS DOCUMENT VALIDATES THAT OPERATIVE</p>
      </div>

      <div className="text-center my-12">
        <span className="text-7xl font-extrabold text-white border-b-4 border-cyber-green pb-2 px-10 italic">
          {name.toUpperCase()}
        </span>
      </div>

      <div className="text-center px-20">
        <p className="text-lg leading-relaxed">
          Has successfully infiltrated, analyzed, and secured the <span className="text-cyber-purple">SPIRIT 3AGLE // H-AEPDE</span> environment. 
          The subject demonstrated elite proficiency in Evasive Red Teaming, Active Directory Exploitation, 
          AI Guardrail Manipulation, and Cloud Detection Engineering.
        </p>
      </div>

      <div className="absolute bottom-12 left-12 text-left">
        <p className="text-[10px] text-slate-500 uppercase">Verification Hash</p>
        <p className="text-[12px] text-cyber-purple">{hash}</p>
      </div>

      <div className="absolute bottom-12 right-12 text-right">
        <p className="text-[10px] text-slate-500 uppercase">Issued Date</p>
        <p className="text-xl font-bold">{date}</p>
      </div>

      <div className="absolute top-4 right-4 opacity-20">
        <img src="https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=VERIFIED-ARK-SECURITY" alt="QR Validation" />
      </div>

      <style jsx>{`
        @media print {
          .certificate-container {
            -webkit-print-color-adjust: exact;
            background-color: black !important;
            color: #00ff41 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Certificate;