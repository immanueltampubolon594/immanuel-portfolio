"use client";

import React, { useState } from "react";
import { Mail, Send, CheckCircle2, Terminal, Copy, ExternalLink } from "lucide-react";

// ================= LOGO ASLI BERWARNA (TERTANAM, TANPA CDN) =================
const SOCIAL_LOGOS = {
  LinkedIn: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20xmlns%3Axlink%3D%22http%3A//www.w3.org/1999/xlink%22%20width%3D%22256%22%20height%3D%22256%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%230a66c2%22%20d%3D%22M218.123%20218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4c-19.756%200-22.779%2015.434-22.779%2031.369v60.43h-37.93V95.967h36.413v16.694h.51a39.91%2039.91%200%200%201%2035.928-19.733c38.445%200%2045.533%2025.288%2045.533%2058.186zM56.955%2079.27c-12.157.002-22.014-9.852-22.016-22.009s9.851-22.014%2022.008-22.016c12.157-.003%2022.014%209.851%2022.016%2022.008A22.013%2022.013%200%200%201%2056.955%2079.27m18.966%20138.858H37.95V95.967h37.97zM237.033.018H18.89C8.58-.098.125%208.161-.001%2018.471v219.053c.122%2010.315%208.576%2018.582%2018.89%2018.474h218.144c10.336.128%2018.823-8.139%2018.966-18.474V18.454c-.147-10.33-8.635-18.588-18.966-18.453%22/%3E%3C/svg%3E",
  GitHub: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20xmlns%3Axlink%3D%22http%3A//www.w3.org/1999/xlink%22%20width%3D%22256%22%20height%3D%22250%22%20viewBox%3D%220%200%20256%20250%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M128.001%200C57.317%200%200%2057.307%200%20128.001c0%2056.554%2036.676%20104.535%2087.535%20121.46c6.397%201.185%208.746-2.777%208.746-6.158c0-3.052-.12-13.135-.174-23.83c-35.61%207.742-43.124-15.103-43.124-15.103c-5.823-14.795-14.213-18.73-14.213-18.73c-11.613-7.944.876-7.78.876-7.78c12.853.902%2019.621%2013.19%2019.621%2013.19c11.417%2019.568%2029.945%2013.911%2037.249%2010.64c1.149-8.272%204.466-13.92%208.127-17.116c-28.431-3.236-58.318-14.212-58.318-63.258c0-13.975%205-25.394%2013.188-34.358c-1.329-3.224-5.71-16.242%201.24-33.874c0%200%2010.749-3.44%2035.21%2013.121c10.21-2.836%2021.16-4.258%2032.038-4.307c10.878.049%2021.837%201.47%2032.066%204.307c24.431-16.56%2035.165-13.12%2035.165-13.12c6.967%2017.63%202.584%2030.65%201.255%2033.873c8.207%208.964%2013.173%2020.383%2013.173%2034.358c0%2049.163-29.944%2059.988-58.447%2063.157c4.591%203.972%208.682%2011.762%208.682%2023.704c0%2017.126-.148%2030.91-.148%2035.126c0%203.407%202.304%207.398%208.792%206.14C219.37%20232.5%20256%20184.537%20256%20128.002C256%2057.307%20198.691%200%20128.001%200m-80.06%20182.34c-.282.636-1.283.827-2.194.39c-.929-.417-1.45-1.284-1.15-1.922c.276-.655%201.279-.838%202.205-.399c.93.418%201.46%201.293%201.139%201.931m6.296%205.618c-.61.566-1.804.303-2.614-.591c-.837-.892-.994-2.086-.375-2.66c.63-.566%201.787-.301%202.626.591c.838.903%201%202.088.363%202.66m4.32%207.188c-.785.545-2.067.034-2.86-1.104c-.784-1.138-.784-2.503.017-3.05c.795-.547%202.058-.055%202.861%201.075c.782%201.157.782%202.522-.019%203.08m7.304%208.325c-.701.774-2.196.566-3.29-.49c-1.119-1.032-1.43-2.496-.726-3.27c.71-.776%202.213-.558%203.315.49c1.11%201.03%201.45%202.505.701%203.27m9.442%202.81c-.31%201.003-1.75%201.459-3.199%201.033c-1.448-.439-2.395-1.613-2.103-2.626c.301-1.01%201.747-1.484%203.207-1.028c1.446.436%202.396%201.602%202.095%202.622m10.744%201.193c.036%201.055-1.193%201.93-2.715%201.95c-1.53.034-2.769-.82-2.786-1.86c0-1.065%201.202-1.932%202.733-1.958c1.522-.03%202.768.818%202.768%201.868m10.555-.405c.182%201.03-.875%202.088-2.387%202.37c-1.485.271-2.861-.365-3.05-1.386c-.184-1.056.893-2.114%202.376-2.387c1.514-.263%202.868.356%203.061%201.403%22/%3E%3C/svg%3E",
  Instagram: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20xmlns%3Axlink%3D%22http%3A//www.w3.org/1999/xlink%22%20width%3D%22256%22%20height%3D%22256%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cg%20fill%3D%22none%22%3E%3Crect%20width%3D%22256%22%20height%3D%22256%22%20fill%3D%22url%28%23SVGKdMMobCR%29%22%20rx%3D%2260%22/%3E%3Crect%20width%3D%22256%22%20height%3D%22256%22%20fill%3D%22url%28%23SVGqYUiQbXV%29%22%20rx%3D%2260%22/%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M128.009%2028c-27.158%200-30.567.119-41.233.604c-10.646.488-17.913%202.173-24.271%204.646c-6.578%202.554-12.157%205.971-17.715%2011.531c-5.563%205.559-8.98%2011.138-11.542%2017.713c-2.48%206.36-4.167%2013.63-4.646%2024.271c-.477%2010.667-.602%2014.077-.602%2041.236s.12%2030.557.604%2041.223c.49%2010.646%202.175%2017.913%204.646%2024.271c2.556%206.578%205.973%2012.157%2011.533%2017.715c5.557%205.563%2011.136%208.988%2017.709%2011.542c6.363%202.473%2013.631%204.158%2024.275%204.646c10.667.485%2014.073.604%2041.23.604c27.161%200%2030.559-.119%2041.225-.604c10.646-.488%2017.921-2.173%2024.284-4.646c6.575-2.554%2012.146-5.979%2017.702-11.542c5.563-5.558%208.979-11.137%2011.542-17.712c2.458-6.361%204.146-13.63%204.646-24.272c.479-10.666.604-14.066.604-41.225s-.125-30.567-.604-41.234c-.5-10.646-2.188-17.912-4.646-24.27c-2.563-6.578-5.979-12.157-11.542-17.716c-5.562-5.562-11.125-8.979-17.708-11.53c-6.375-2.474-13.646-4.16-24.292-4.647c-10.667-.485-14.063-.604-41.23-.604zm-8.971%2018.021c2.663-.004%205.634%200%208.971%200c26.701%200%2029.865.096%2040.409.575c9.75.446%2015.042%202.075%2018.567%203.444c4.667%201.812%207.994%203.979%2011.492%207.48c3.5%203.5%205.666%206.833%207.483%2011.5c1.369%203.52%203%208.812%203.444%2018.562c.479%2010.542.583%2013.708.583%2040.396s-.104%2029.855-.583%2040.396c-.446%209.75-2.075%2015.042-3.444%2018.563c-1.812%204.667-3.983%207.99-7.483%2011.488c-3.5%203.5-6.823%205.666-11.492%207.479c-3.521%201.375-8.817%203-18.567%203.446c-10.542.479-13.708.583-40.409.583c-26.702%200-29.867-.104-40.408-.583c-9.75-.45-15.042-2.079-18.57-3.448c-4.666-1.813-8-3.979-11.5-7.479s-5.666-6.825-7.483-11.494c-1.369-3.521-3-8.813-3.444-18.563c-.479-10.542-.575-13.708-.575-40.413s.096-29.854.575-40.396c.446-9.75%202.075-15.042%203.444-18.567c1.813-4.667%203.983-8%207.484-11.5s6.833-5.667%2011.5-7.483c3.525-1.375%208.819-3%2018.569-3.448c9.225-.417%2012.8-.542%2031.437-.563zm62.351%2016.604c-6.625%200-12%205.37-12%2011.996c0%206.625%205.375%2012%2012%2012s12-5.375%2012-12s-5.375-12-12-12zm-53.38%2014.021c-28.36%200-51.354%2022.994-51.354%2051.355s22.994%2051.344%2051.354%2051.344c28.361%200%2051.347-22.983%2051.347-51.344c0-28.36-22.988-51.355-51.349-51.355zm0%2018.021c18.409%200%2033.334%2014.923%2033.334%2033.334c0%2018.409-14.925%2033.334-33.334%2033.334s-33.333-14.925-33.333-33.334c0-18.411%2014.923-33.334%2033.333-33.334%22/%3E%3Cdefs%3E%3CradialGradient%20id%3D%22SVGKdMMobCR%22%20cx%3D%220%22%20cy%3D%220%22%20r%3D%221%22%20gradientTransform%3D%22matrix%280%20-253.715%20235.975%200%2068%20275.717%29%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%23fd5%22/%3E%3Cstop%20offset%3D%22.1%22%20stop-color%3D%22%23fd5%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23ff543e%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c837ab%22/%3E%3C/radialGradient%3E%3CradialGradient%20id%3D%22SVGqYUiQbXV%22%20cx%3D%220%22%20cy%3D%220%22%20r%3D%221%22%20gradientTransform%3D%22rotate%2878.68%20-32.69%20-16.937%29scale%28113.412%20467.488%29%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%233771c8%22/%3E%3Cstop%20offset%3D%22.128%22%20stop-color%3D%22%233771c8%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2360f%22%20stop-opacity%3D%220%22/%3E%3C/radialGradient%3E%3C/defs%3E%3C/g%3E%3C/svg%3E",
  Email: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20xmlns%3Axlink%3D%22http%3A//www.w3.org/1999/xlink%22%20width%3D%22256%22%20height%3D%22204%22%20viewBox%3D%220%200%20256%20204%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22SVGHzDbHcwG%22%20x1%3D%22165%22%20x2%3D%22165%22%20y1%3D%2244%22%20y2%3D%22166%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%2360d673%22/%3E%3Cstop%20offset%3D%22.17%22%20stop-color%3D%22%2342c868%22/%3E%3Cstop%20offset%3D%22.39%22%20stop-color%3D%22%230ebc5f%22/%3E%3Cstop%20offset%3D%22.62%22%20stop-color%3D%22%2300a9bb%22/%3E%3Cstop%20offset%3D%22.86%22%20stop-color%3D%22%233c90ff%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233186ff%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22SVG41ATXboZ%22%20x1%3D%228%22%20x2%3D%22184%22%20y1%3D%2246.13%22%20y2%3D%2246.13%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20offset%3D%22.08%22%20stop-color%3D%22%23ff63a0%22/%3E%3Cstop%20offset%3D%22.3%22%20stop-color%3D%22%23fc413d%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23fc413d%22/%3E%3Cstop%20offset%3D%22.65%22%20stop-color%3D%22%23fc413d%22/%3E%3Cstop%20offset%3D%22.72%22%20stop-color%3D%22%23fc5c30%22/%3E%3Cstop%20offset%3D%22.86%22%20stop-color%3D%22%23feb10c%22/%3E%3Cstop%20offset%3D%22.91%22%20stop-color%3D%22%23fec700%22/%3E%3Cstop%20offset%3D%22.96%22%20stop-color%3D%22%23ffdb0f%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath%20fill%3D%22url%28%23SVGHzDbHcwG%29%22%20d%3D%22M146%2044h38v110c0%206.627-5.373%2012-12%2012h-20a6%206%200%200%201-6-6z%22%20transform%3D%22translate%28-11.636%20-37.818%29scale%281.45454%29%22/%3E%3Cpath%20fill%3D%22%23fc413d%22%20d%3D%22M55.273%2026.182H0v160c0%209.638%207.816%2017.454%2017.455%2017.454h29.09a8.727%208.727%200%200%200%208.728-8.728z%22/%3E%3Cpath%20fill%3D%22url%28%23SVG41ATXboZ%29%22%20d%3D%22M39.226%2030.456c-8.033-6.752-20.018-5.714-26.77%202.319c-6.752%208.032-5.714%2020.017%202.319%2026.77l76.078%2063.949a8%208%200%200%200%2010.295%200l76.078-63.95c8.032-6.752%209.07-18.737%202.318-26.77c-6.752-8.032-18.737-9.07-26.769-2.318L96%2078.18z%22%20transform%3D%22translate%28-11.636%20-37.818%29scale%281.45454%29%22/%3E%3C/svg%3E",
};

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    username: "Immanuel Tampubolon",
    description: "Professional network & career updates.",
    logo: SOCIAL_LOGOS.LinkedIn,
    url: "https://www.linkedin.com/in/immanuel-tampubolon-4a950840b/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3Bj9w%2B96lWSQ27kLRhag3k%2FQ%3D%3D", // Ganti dengan link LinkedIn Anda
    color: "hover:border-sky-400/50 hover:bg-sky-500/10",
  },
  {
    name: "GitHub",
    username: "@immanuel",
    description: "Source code, repositories & AI projects.",
    logo: SOCIAL_LOGOS.GitHub,
    url: "https://github.com/immanueltampubolon594", // Ganti dengan link GitHub Anda
    color: "hover:border-purple-400/50 hover:bg-purple-500/10",
  },
  {
    name: "Instagram",
    username: "@immanuel_tpb",
    description: "Personal life, stories & daily updates.",
    logo: SOCIAL_LOGOS.Instagram,
    url: "https://www.instagram.com/immanuel_tpb/#", // Ganti dengan link Instagram Anda
    color: "hover:border-pink-400/50 hover:bg-pink-500/10",
  },
  {
    name: "Email",
    username: "immanueltampubolon594@gmail.com",
    description: "Direct business & collaboration inquiries.",
    logo: SOCIAL_LOGOS.Email,
    url: "https://mail.google.com/mail/u/0/#inbox", // Ganti dengan email Anda
    color: "hover:border-cyan-400/50 hover:bg-cyan-500/10",
  },
];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const emailAddress = "immanuel@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
  <section id="contact" className="w-full font-try-body animate-fadeIn space-y-8 -mt-6 pt-0">
      
      {/* HEADER SECTION */}
      <div>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 font-try-mono text-xs tracking-wider uppercase mb-3">
          <Mail className="w-3.5 h-3.5 text-cyan-400" />
          <span>// CONNECT_WITH_ME</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-try-title">
          Get In{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300">
            Touch
          </span>
        </h2>
        <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-3xl font-light">
          Tertarik untuk merekrut saya sebagai pemagang, full-time engineer, atau ingin berdiskusi seputar AI &amp; Cloud? Mari terhubung!
        </p>
      </div>

      {/* GRID SOSIAL MEDIA DENGAN LOGO ASLI BERWARNA */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
        {SOCIAL_LINKS.map((soc) => (
          <a
            key={soc.name}
            href={soc.url}
            target="_blank"
            rel="noreferrer"
            className={`p-6 rounded-3xl bg-[#121F39]/90 border border-cyan-500/20 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300 flex items-center justify-between group ${soc.color}`}
          >
            <div className="flex items-center gap-4">
              {/* LOGO ASLI BERWARNA DENGAN EFEK HOVER SCALE */}
              <div className="w-12 h-12 p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] shadow-inner flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                <img
                  src={soc.logo}
                  alt={soc.name}
                  className="w-7 h-7 object-contain drop-shadow-md"
                />
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors font-try-title">
                  {soc.name}
                </h3>
                <p className="text-xs text-slate-300 font-try-mono mt-0.5">
                  {soc.username}
                </p>
                <p className="text-[11px] text-slate-400 font-light mt-1">
                  {soc.description}
                </p>
              </div>
            </div>

            <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors flex-shrink-0" />
          </a>
        ))}
      </div>

      {/* KARTU UTAMA: KIRIM PESAN & SALIN EMAIL */}
      <div className="w-full p-8 sm:p-10 rounded-3xl bg-[#121F39]/90 border border-cyan-500/20 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex flex-col md:flex-row items-center justify-between gap-8">
        
        <div className="space-y-3">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-try-title">
            Let&apos;s build scalable systems together
          </h3>
          <p className="text-sm text-slate-200 max-w-md leading-relaxed font-light">
            Saya siap beradaptasi dengan cepat di lingkungan tim kamu dan memberikan kontribusi nyata sejak hari pertama.
          </p>
          <div className="flex items-center gap-2 text-xs font-try-mono text-emerald-400 pt-1">
            <CheckCircle2 size={15} /> Respon cepat via Email &amp; Social Media
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          {/* Tombol Salin Email */}
          <button
            type="button"
            onClick={handleCopyEmail}
            className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-slate-200 font-bold font-try-mono text-xs transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            {copied ? <CheckCircle2 size={15} className="text-emerald-400" /> : <Copy size={15} />}
            <span>{copied ? "Email Copied!" : "Copy Email"}</span>
          </button>

          {/* Tombol Kirim Pesan */}
          <a
            href={`mailto:${emailAddress}`}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-try-mono text-xs transition-all shadow-xl shadow-cyan-500/20 flex items-center justify-center gap-2 active:scale-95 flex-shrink-0"
          >
            <Send size={15} /> Kirim Pesan
          </a>
        </div>

      </div>

      {/* FOOTER KECIL */}
      <div className="flex items-center justify-between text-xs font-try-mono text-slate-400 pt-2">
        <span className="flex items-center gap-2">
          <Terminal size={14} className="text-cyan-400" />
          AVAILABLE FOR ROLES &amp; COLLABORATION
        </span>
        <span className="text-cyan-400 font-bold">STATUS: READY</span>
      </div>

    </section>
  );
}