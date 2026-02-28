(function() {
  const boot = document.getElementById('bootOverlay');
  const mainApp = document.getElementById('mainApp');
  const progressBar = document.getElementById('bootProgress');
  const bootStatus = document.getElementById('bootStatus');
  let progress = 0;
  const interval = setInterval(() => {
    progress += 2 + Math.floor(Math.random() * 6);
    if (progress >= 100) { progress = 100; clearInterval(interval); bootStatus.innerText = 'READY.'; }
    progressBar.style.width = progress + '%';
    bootStatus.innerText = `BOOT ${progress}%`;
  }, 70);

  function dismissBoot() {
    gsap.to(boot, { opacity: 0, duration: 0.8, onComplete: () => {
      boot.classList.add('hidden');
      mainApp.classList.remove('hidden');
      gsap.to(mainApp, { opacity: 1, duration: 1.2, ease: "power2.inOut" });
    }});
  }
  window.addEventListener('keydown', function enterHandler(e) { if (e.key === 'Enter') { dismissBoot(); window.removeEventListener('keydown', enterHandler); } });
  boot.addEventListener('click', dismissBoot);
  
  const cursor = document.getElementById('cursor');
  document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1, ease: "power1.out" });
  });

  document.getElementById('soundToggle').addEventListener('click', (e) => {
    e.target.innerText = e.target.innerText.includes('ON') ? '🔇 MUTED' : '🔊 SOUND ON';
  });

  const cmdInput = document.getElementById('cmdInput');
  const outputArea = document.getElementById('outputArea');
  const suggestions = document.querySelectorAll('.cmd-suggestion');

  const sections = {
    whoami: `<span class="text-[#0326fc] text-xl glow-text">> whoami</span><div class="cmd-output border-[#0326fc] mt-2"><p class="text-3xl font-light text-white">⚡ Abdul Hannan · Full Stack Engineer | WordPress developer</p><p class="text-gray-300 mt-3">I Design & Develop High-Converting Websites That Empower Businesses & Agencies to Grow Online.</p></div>`,
    about: `<span class="text-[#0326fc]">> about</span><div class="cmd-output border-[#0326fc]"><p class="text-lg text-gray-200">I've been building websites professionally for over 5 years, and honestly, I still get excited about every new project.
<br><br>
Since 2024, I've been working as Co-founder at codeinloop, where my partner and I have delivered 50+ websites for clients ranging from local startups to growing businesses. My specialty? WordPress development that's fast, clean, and actually converts visitors into customers.
<br><br>
I work with PHP, MySQL, JavaScript, Tailwind CSS, and WordPress to create websites that don't just look 
polished they perform. I care about the details: page speed, mobile responsiveness, user experience, and making sure your site helps your business grow.
<br><br>
Whether you need a brand-new website, want to revamp an existing one, or need ongoing support, I approach every project the same way: understand what you're trying to achieve, build something solid, and deliver on time.
<br><br>
I'm based in Karachi but work with clients globally. If you're looking for a developer who communicates clearly, delivers quality work, and genuinely cares about your success.
<br><br>
let's talk.
📧 projects.abdulhannan@gmail.com
📞 WhatsApp: +923171243725
<br>
Let's bring your ideas to life. 🚀</p></div>`,
    skills: `<span class="text-[#0326fc]">> skills</span><div class="cmd-output grid md:grid-cols-2 gap-6 mt-2"><div><span class="text-white">FRONTEND</span><div class="w-full bg-gray-800 h-2 my-2"><div class="w-11/12 h-full bg-[#0326fc]"></div></div> HTML · CSS · TAILWIND CSS · JS · BOOTSTRAP · WORDPRESS</div><div><span class="text-white">BACKEND</span><div class="w-full bg-gray-800 h-2 my-2"><div class="w-9/12 h-full bg-[#0326fc]"></div></div> MYSQL · PHP</div><div><span class="text-white">TOOLS</span><div class="w-full bg-gray-800 h-2 my-2"><div class="w-10/12 h-full bg-[#0326fc]"></div></div> ELEMENTOR · WOOCOMMERCE · GSAP · VS CODE · CANVA</div>`,
    projects: `<span class="text-[#0326fc]">> projects</span><div class="cmd-output grid grid-cols-1 md:grid-cols-3 gap-4 mt-4"><div class="tilt-3d glass-panel p-4 rounded-xl border border-[#0326fc]"><h3 class="text-[#0326fc]">TALENT TREE JP</h3><p class="text-xs text-gray-300">Job portal · WordPress · 3000+ users</p></div><div class="tilt-3d glass-panel p-4 rounded-xl"><h3 class="text-[#0326fc]">AMS for client</h3><p class="text-xs text-gray-300">Attendance management system · Full stack · 5+ users</p></div><div class="tilt-3d glass-panel p-4 rounded-xl"><h3 class="text-[#0326fc]">EMS for clients</h3><p class="text-xs text-gray-300">Expense management system · Full stack · 10+ users</p></div>
    <div class="tilt-3d glass-panel p-4 rounded-xl"><h3 class="text-[#0326fc]">AIRA</h3><p class="text-xs text-gray-300">AI Resume analyzer · Full stack · 150+ users</p></div>
    <div class="tilt-3d glass-panel p-4 rounded-xl"><h3 class="text-[#0326fc]">VTD</h3><p class="text-xs text-gray-300">Voice To-do list · Frontend · 100+ users</p></div>
    <div class="tilt-3d glass-panel p-4 rounded-xl"><h3 class="text-[#0326fc]">SFMS for clients</h3><p class="text-xs text-gray-300">School fee management system · Full stack · 4+ users</p></div></div>`,
    experience: `<span class="text-[#0326fc]">> experience</span><div class="cmd-output space-y-3"><div class="flex gap-3"><span class="text-gray-200">PHP Web Application Developer (Part-time) — {Debugging Bugz}
Worked on dynamic PHP applications with secure MySQL integrations, gaining production-level backend development and debugging experience.</span></div><div><span class="text-gray-200">Full Stack Engineer (Part-time) — {Debugging Bugz}
Built and maintained full-stack applications using PHP, MySQL, and Tailwind CSS while improving system stability and backend performance.</span></div>
<div><span class="text-gray-200">WordPress Developer — {BrightCraft Digital LTD}
Developed SEO-optimized, responsive WordPress websites by converting PSD designs into high-performance, client-ready digital products.</span></div>
<div><span class="text-gray-200">Founder — {Talent Tree JP}
Led the vision, planning, and development of a non-commercial, problem-solving platform created as a 2nd-year final project to help students find trusted opportunities.</span></div>
<div><span class="text-gray-200">Self-Employed Full Stack engineer & WordPress developer — {codeinloop}
Delivered custom WordPress and web solutions for local and international clients, managing complete project lifecycles from requirement analysis to deployment.</span></div></div>`,
    locations: `<span class="text-[#0326fc]">> locations</span><div class="cmd-output flex flex-wrap gap-4"><span class="border border-[#0326fc] px-3 py-1 rounded-full text-white">🌍 Berlin</span><span class="border border-white px-3 py-1 rounded-full text-white">Pakistan</span><span class="border border-[#0326fc] px-3 py-1 rounded-full">KSA</span><span class="border border-white px-3 py-1 rounded-full">UAE</span><span class="border border-[#0326fc] px-3 py-1 rounded-full">London</span><span class="border border-white px-3 py-1 rounded-full">🌐 remote</span></div>`,
    testimonials: `<span class="text-[#0326fc]">> testimonials</span><div class="cmd-output flex gap-2 flex-wrap"><div class="glass-panel p-4 w-64 border-[#0326fc]">I hired Hannan for a custom WordPress site for my small business, and I’m honestly blown away by his skills. The design is clean, responsive, and exactly what I had in mind. Hannan is friendly, patient, and really listened to all my tweaks. Highly recommended if you want someone who truly brings your ideas to life! - Sarah Mitchell</div><div class="glass-panel p-4 w-64 border-white">Working with Hannan on our fitness app's UI was a wonderful experience. His front-end designs are not just beautiful but functional and smooth across all devices. Communication was clear and reliable. Hannan made sure we were 100% satisfied, and we certainly are! - Carlos Rivera</div><div class="glass-panel p-4 w-64 border-[#0326fc]">We wanted a scalable WordPress site with a custom plugin. Hannan delivered it with perfect code and a stylish UI. His understanding of both back-end and front-end made a huge difference. He is a true all-rounder and a great person to collaborate with! - Priya Patel</div><div class="glass-panel p-4 w-64 border-white">I was looking for a developer who could create a custom booking application for my hotel. Hannan not only implemented all the functionality I wanted but also designed a sleek, user-friendly interface. His expertise and patience made the whole process stress-free! - Maria Lopez</div><div class="glass-panel p-4 w-64 border-[#0326fc]">I’m a freelance marketer, and I frequently need a reliable developer. Hannan has become my go-to person for all things WordPress and UI. His designs are modern, lightweight, and SEO-friendly. Communication is a breeze, and delivery is always on time - James Peterson</div><div class="glass-panel p-4 w-64 border-white">If you need a developer who combines creativity with functionality, Hannan is your guy. He transformed our messy UI into something elegant and efficient. His WordPress and custom PHP skills made a huge impact on our business. We’re delighted with the result! - Alex Johnson</div></div>`,
    contact: `<span class="text-[#0326fc]">> contact</span><div class="cmd-output"><div class="grid md:grid-cols-2 gap-4"><div><input placeholder="name" class="bg-black border border-[#0326fc] p-2 w-full text-white"></div><div><input placeholder="email" class="bg-black border border-white p-2 w-full text-white"></div><div class="md:col-span-2"><textarea placeholder="message" rows="2" class="bg-black border border-[#0326fc] p-2 w-full text-white"></textarea></div><div class="md:col-span-2"><button class="bg-[#0326fc] text-white font-bold px-6 py-2 rounded-full border border-white hover:bg-black hover:text-[#0326fc] transition">[ send ]</button></div></div><div class="mt-4 flex gap-4 text-[#0326fc]">🐙 github · 💼 linkedin · ✉️ projects.abdulhannan@gmail.com</div></div>`,
    help: `<span class="text-[#0326fc]">> help</span><div class="cmd-output text-sm">available: whoami, about, skills, projects, experience, locations, gallery, testimonials, contact, clear</div>`,
  };

  function renderOutput(content) {
    outputArea.innerHTML = content;
  }

  function processCommand(cmd) {
    const c = cmd.trim().toLowerCase();
    if (c === 'clear') { outputArea.innerHTML = '<div class="text-[#0326fc]">✔ terminal cleared. awaiting command.</div>'; return; }
    if (sections[c]) { renderOutput(sections[c]); }
    else if (c === '') { /* ignore */ }
    else { renderOutput(`<span class="text-white">command not found: ${cmd}. try 'help'</span>`); }
  }

  cmdInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = cmdInput.value;
      processCommand(val);
      cmdInput.value = '';
    }
  });

  suggestions.forEach(s => {
    s.addEventListener('click', (e) => {
      const cmd = e.target.dataset.cmd;
      processCommand(cmd);
    });
  });

  gsap.registerPlugin(ScrollTrigger);
  gsap.to('.glass-panel', { y: '1.8%', duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });

  document.addEventListener('keydown', (e) => {
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      cmdInput.focus();
    }
  });

  document.querySelectorAll('.tilt-3d').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left; 
      const y = e.clientY - rect.top;
      const xc = rect.width/2;
      const yc = rect.height/2;
      const dx = (x - xc)/20;
      const dy = (y - yc)/20;
      gsap.to(el, { rotationY: dx, rotationX: -dy, ease: "power2.out", duration: 0.3, overwrite: true });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { rotationY: 0, rotationX: 0, duration: 0.5 });
    });
  });

  window.addEventListener('mousemove', (e) => {
    gsap.to('.custom-cursor', { boxShadow: '0 0 40px #0326fc, 0 0 80px #0326fc, 0 0 120px #0326fc' });
  });
})();