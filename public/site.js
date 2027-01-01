if (typeof window !== 'undefined' && window.location && /^\/demo(\/|$)/.test(window.location.pathname)) {
  window.location.replace((window.location.pathname.replace(/^\/demo\/?/, '/') || '/') + window.location.search + window.location.hash);
}
// Shared Tailwind runtime config + Left-Aligned Nav + Top-Right SerenyaX Logo + About/Contact + Consistent CTA Shell
// Palette: Warm Ivory (#FAF7F2), Charcoal Ink (#1C1917), Terracotta Accent (#C85A32), Botanical Forest (#1D4E3E - zero blue)
window.SERENYA_TAILWIND_CONFIG = {
  theme: {
    extend: {
      colors: {
        warm: '#FAF7F2',
        surface: '#FFFFFF',
        panel: '#F4EFE6',
        hairline: '#E6DFD5',
        ink: '#1C1917',
        muted: '#57534E',
        eyebrow: '#6E655D',
        accent: '#C85A32',
        'accent-hover': '#B04C27',
        'accent-soft': '#FDF3EF',
        quantum: '#1D4E3E',
        'quantum-hover': '#143A2E',
        'quantum-soft': '#EEF5F1',
        console: '#181512',
        'console-card': '#231F1B',
        'console-border': '#342E28'
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif']
      }
    }
  }
};

window.SERENYAX_X_SVG = function(size = 24) {
  return `<img src="./serenyax-x-mark.png" alt="" aria-hidden="true" width="${size}" height="${size}" class="inline-block select-none object-contain" />`;
};

function renderDemoShell(activePage) {
  const isProductActive = ['clm', 'xybersec', 'dms', 'markx'].includes(activePage);
  const isServiceActive = ['services', 'pentest', 'pqc', 'ai-transform', 'training', 'consultancy'].includes(activePage);
  const isInsightsActive = ['insights', 'article'].includes(activePage);
  const isAboutActive = activePage === 'about';
  const isContactActive = activePage === 'contact';

  const headerMount = document.getElementById('site-header');
  if (headerMount) {
    headerMount.innerHTML = `
      <header class="sticky top-0 z-40 w-full bg-[#FAF7F2]/95 backdrop-blur-md border-b border-hairline">
        <div class="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 h-[76px] flex items-center gap-6 lg:gap-9 relative">
          <!-- TOP LEFT: Official SerenyaX Brand Logo (Original Position - Clicking Opens Home Page) -->
          <a href="./index.html" class="flex items-center shrink-0 py-1" aria-label="SerenyaX Home">
            <img src="./serenyax-logo.png" alt="SerenyaX" width="139" height="40" style="height:38px;width:auto;display:block;" class="h-[36px] sm:h-[40px] w-auto object-contain select-none" />
          </a>

          <!-- LEFT-SHIFTED PRIMARY NAVIGATION (No Home Button) -->
          <nav aria-label="Primary navigation" class="hidden lg:flex items-center gap-5 xl:gap-6 text-[14px] font-medium mr-auto">
            <!-- PRODUCTS DROPDOWN -->
            <div class="relative" onmouseenter="if(window.matchMedia('(hover: hover)').matches) openNavMenu('products')" onmouseleave="if(window.matchMedia('(hover: hover)').matches) closeNavMenu('products')">
              <button
                type="button"
                id="btn-nav-products"
                aria-expanded="false"
                aria-haspopup="true"
                onclick="toggleNavMenu('products')"
                class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border ${isProductActive ? 'border-accent bg-accent-soft/70 text-accent font-semibold' : 'border-hairline bg-surface/85 text-ink hover:border-accent/50'} transition-colors"
              >
                <span>Products</span>
                <svg class="w-3.5 h-3.5 opacity-75" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/></svg>
              </button>

              <div id="menu-nav-products" class="hidden absolute left-0 top-full pt-2 w-[640px] z-50">
                <div class="bg-surface border border-hairline rounded-2xl shadow-2xl p-5 grid grid-cols-2 gap-4">
                  <div class="space-y-2.5 pr-3 border-r border-hairline">
                    <div class="text-[12px] font-semibold text-accent px-2">Cybersecurity Platforms</div>
                    <a href="./certaxis-clm.html" class="block rounded-xl p-3 hover:bg-warm transition-colors border border-transparent hover:border-hairline">
                      <div class="flex items-center justify-between gap-2">
                        <span class="font-serif text-[16px] font-medium text-ink">CertAxis CLM &amp; PQC</span>
                        <span class="px-1.5 py-0.5 rounded bg-accent-soft text-accent font-mono text-[9px] font-semibold">LIVE</span>
                      </div>
                      <p class="text-[12px] text-muted mt-1 leading-snug">Centralized PKI lifecycle automation, short-lived TLS renewal, CycloneDX CBOM &amp; PQC migration.</p>
                    </a>
                    <a href="./xybersec.html" class="block rounded-xl p-3 hover:bg-warm transition-colors border border-transparent hover:border-hairline">
                      <div class="flex items-center justify-between gap-2">
                        <span class="font-serif text-[16px] font-medium text-ink">XyberSec Platform</span>
                        <span class="px-1.5 py-0.5 rounded bg-panel text-accent border border-accent/25 font-mono text-[9px] font-semibold">LAUNCHING SOON</span>
                      </div>
                      <p class="text-[12px] text-muted mt-1 leading-snug">Standalone sovereign SOC: SIEM, DLP, UEBA, XDR, NDR, SOAR &amp; Local AI.</p>
                    </a>
                  </div>

                  <div class="space-y-2.5 pl-1">
                    <div class="text-[12px] font-semibold text-ink px-2">Digital Transformation</div>
                    <a href="./dms.html" class="block rounded-xl p-3 hover:bg-warm transition-colors border border-transparent hover:border-hairline">
                      <div class="flex items-center justify-between gap-2">
                        <span class="font-serif text-[16px] font-medium text-ink">AI-Powered DMS</span>
                      </div>
                      <p class="text-[12px] text-muted mt-1 leading-snug">Intelligent digitization &amp; archival for High Courts, Hospitals, Digital Libraries, Ministries &amp; BFSI.</p>
                    </a>
                    <a href="./markx.html" class="block rounded-xl p-3 hover:bg-warm transition-colors border border-transparent hover:border-hairline">
                      <div class="flex items-center justify-between gap-2">
                        <span class="font-serif text-[16px] font-medium text-ink">MarkX OMR</span>
                      </div>
                      <p class="text-[12px] text-muted mt-1 leading-snug">Printable OMR sheet designer, computer-vision scanning, multilingual OCR &amp; NCC certification.</p>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <!-- SERVICES DROPDOWN -->
            <div class="relative" onmouseenter="if(window.matchMedia('(hover: hover)').matches) openNavMenu('services')" onmouseleave="if(window.matchMedia('(hover: hover)').matches) closeNavMenu('services')">
              <button
                type="button"
                id="btn-nav-services"
                aria-expanded="false"
                aria-haspopup="true"
                onclick="toggleNavMenu('services')"
                class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border ${isServiceActive ? 'border-accent bg-accent-soft/70 text-accent font-semibold' : 'border-hairline bg-surface/85 text-ink hover:border-accent/50'} transition-colors"
              >
                <span>Services</span>
                <svg class="w-3.5 h-3.5 opacity-75" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/></svg>
              </button>

              <div id="menu-nav-services" class="hidden absolute left-0 top-full pt-2 w-[660px] max-w-[94vw] z-50">
                <div class="bg-surface border border-hairline rounded-2xl shadow-2xl p-5">
                  <div class="flex items-center justify-between px-2 pb-3 mb-3 border-b border-hairline">
                    <span class="text-[12.5px] font-semibold text-ink">Security &amp; Enterprise AI Practices</span>
                    <a href="./services.html" class="font-mono text-[11px] font-semibold text-accent hover:underline">All Services Overview</a>
                  </div>

                  <div class="grid grid-cols-2 gap-3.5">
                    <a href="./pentesting-security-assessment.html" class="block rounded-xl p-3.5 bg-warm/70 hover:bg-accent-soft/60 border border-hairline hover:border-accent/40 transition-colors">
                      <div class="font-serif text-[16.5px] font-medium text-ink">Pentesting &amp; Security Assessment</div>
                      <p class="text-[12px] text-muted mt-1 leading-snug">App/API, Cloud, Endpoint, Network/AD, Red Team &amp; AI/LLM/MCP/RAG pentesting with STRIDE, PASTA, MITRE, OWASP &amp; CWE reports.</p>
                    </a>

                    <a href="./pqc-migration-services.html" class="block rounded-xl p-3.5 bg-warm/70 hover:bg-accent-soft/60 border border-hairline hover:border-accent/40 transition-colors">
                      <div class="font-serif text-[16.5px] font-medium text-ink">PQC Migration Services</div>
                      <p class="text-[12px] text-muted mt-1 leading-snug">CycloneDX CBOM discovery, short-lived TLS automation, PKI modernisation &amp; hybrid/ML-DSA cutover.</p>
                    </a>

                    <a href="./ai-workflow-services.html" class="block rounded-xl p-3.5 bg-warm/70 hover:bg-accent-soft/60 border border-hairline hover:border-accent/40 transition-colors">
                      <div class="font-serif text-[16.5px] font-medium text-ink">AI Workflow Services</div>
                      <p class="text-[12px] text-muted mt-1 leading-snug">Private AI SDLC, sovereign permission-aware RAG, agentic operations workflows &amp; runtime guardrails.</p>
                    </a>

                    <a href="./training-and-consultancy.html" class="block rounded-xl p-3.5 bg-warm/70 hover:bg-accent-soft/60 border border-hairline hover:border-accent/40 transition-colors">
                      <div class="font-serif text-[16.5px] font-medium text-ink">Training &amp; Consultancy</div>
                      <p class="text-[12px] text-muted mt-1 leading-snug">Setting up SOC/SSDLC/PKI/GRC practices + hands-on PKI, PQC, EMV, SSDLC &amp; Security Tools bootcamps.</p>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <a href="./insights.html" class="${isInsightsActive ? 'text-accent font-semibold border-b-2 border-accent py-1' : 'text-muted hover:text-ink transition-colors py-1'}">
              Insights
            </a>

            <a href="./about.html" class="${isAboutActive ? 'text-accent font-semibold border-b-2 border-accent py-1' : 'text-muted hover:text-ink transition-colors py-1'}">
              About Us
            </a>

            <a href="./contact.html" class="${isContactActive ? 'text-accent font-semibold border-b-2 border-accent py-1' : 'text-muted hover:text-ink transition-colors py-1'}">
              Contact Us
            </a>
          </nav>

          <!-- RIGHT ACTIONS -->
          <div class="flex items-center gap-3 ml-auto">
            <button type="button" onclick="openPortalModal('demo')" class="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white text-[13.5px] font-medium rounded-md px-4 sm:px-5 py-2.5 transition-colors whitespace-nowrap shadow-sm">
              Request a Demo
            </button>
            <button type="button" onclick="toggleMobileMenu()" aria-label="Toggle mobile menu" class="lg:hidden inline-flex items-center justify-center px-3 h-10 rounded-md border border-hairline bg-surface text-ink font-mono text-[13px] font-semibold">
              Menu
            </button>
          </div>
        </div>

        <!-- Mobile Expandable Drawer (No Home Button, No Counts) -->
        <div id="mobile-nav-drawer" class="hidden lg:hidden border-t border-hairline bg-warm px-5 py-5 space-y-4 max-h-[82vh] overflow-y-auto">
          <div>
            <div class="text-[12px] font-semibold text-accent mb-2">Products</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-2">
              <a href="./certaxis-clm.html" class="block py-1.5 text-[14px] text-ink font-medium">CertAxis CLM &amp; PQC (Live)</a>
              <a href="./xybersec.html" class="block py-1.5 text-[14px] text-ink font-medium">XyberSec SOC (Launching Soon)</a>
              <a href="./dms.html" class="block py-1.5 text-[14px] text-ink font-medium">AI-Powered DMS</a>
              <a href="./markx.html" class="block py-1.5 text-[14px] text-ink font-medium">MarkX OMR Evaluation</a>
            </div>
          </div>

          <div class="border-t border-hairline pt-3">
            <div class="text-[12px] font-semibold text-accent mb-2">Services</div>
            <div class="grid grid-cols-1 gap-1.5 pl-2 text-[14px]">
              <a href="./pentesting-security-assessment.html" class="py-1 text-ink font-medium">Pentesting &amp; Security Assessment</a>
              <a href="./pqc-migration-services.html" class="py-1 text-ink font-medium">PQC Migration Services</a>
              <a href="./ai-workflow-services.html" class="py-1 text-ink font-medium">AI Workflow Services</a>
              <a href="./training-and-consultancy.html" class="py-1 text-ink font-medium">Training &amp; Consultancy</a>
              <a href="./services.html" class="py-1 text-accent font-semibold text-[13px]">All Services Overview</a>
            </div>
          </div>

          <div class="border-t border-hairline pt-3 flex flex-col gap-2.5">
            <a href="./insights.html" class="block text-[15px] font-semibold text-ink hover:text-accent">Insights</a>
            <a href="./about.html" class="block text-[15px] font-semibold text-ink hover:text-accent">About Us</a>
            <a href="./contact.html" class="block text-[15px] font-semibold text-ink hover:text-accent">Contact Us</a>
          </div>

          <div class="pt-3 border-t border-hairline flex flex-wrap gap-3">
            <button type="button" onclick="openPortalModal('demo')" class="bg-accent hover:bg-accent-hover text-white text-[13.5px] font-medium rounded-md px-4 py-2 transition-colors">Request a Demo</button>
            <button type="button" onclick="openPortalModal('advisor')" class="bg-surface hover:bg-accent-soft border border-accent/35 text-accent text-[13.5px] font-medium rounded-md px-4 py-2 transition-colors">CISO Advisor</button>
          </div>
        </div>
      </header>
    `;
  }

  const footerMount = document.getElementById('site-footer');
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="bg-warm border-t border-hairline">
        <div class="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          <div class="lg:col-span-4">
            <a href="./index.html" class="inline-flex items-center" aria-label="SerenyaX Home">
              <img src="./serenyax-logo.png" alt="SerenyaX" width="125" height="36" style="height:34px;width:auto;display:block;" class="h-[34px] w-auto object-contain select-none" />
            </a>
            <p class="mt-2 font-serif italic text-[16px] text-accent">Know before you are Known.</p>
            <p class="mt-2.5 text-[13.5px] text-muted max-w-[350px] leading-relaxed">
              Enterprise cybersecurity products (<strong class="text-ink">CertAxis CLM</strong> [Live], <strong class="text-ink">XyberSec</strong> [Launching Soon]), digital transformation platforms (<strong class="text-ink">AI-DMS</strong>, <strong class="text-ink">MarkX</strong>), and specialist security &amp; AI engineering practices.
            </p>
            <p class="mt-3 font-mono text-[11.5px] text-eyebrow">
              <a href="mailto:info@serenyax.com" class="hover:text-accent">info@serenyax.com</a>
            </p>
          </div>

          <div class="lg:col-span-3">
            <div class="text-[13px] font-semibold text-ink mb-3">Products</div>
            <ul class="space-y-2 text-[13.5px] text-muted">
              <li><a href="./certaxis-clm.html" class="hover:text-accent">CertAxis CLM + PQC (Live)</a></li>
              <li><a href="./xybersec.html" class="hover:text-accent">XyberSec Unified SOC (Launching Soon)</a></li>
              <li><a href="./dms.html" class="hover:text-accent">AI-Powered DMS</a></li>
              <li><a href="./markx.html" class="hover:text-accent">MarkX OMR Evaluation</a></li>
            </ul>
          </div>

          <div class="lg:col-span-3">
            <div class="text-[13px] font-semibold text-ink mb-3">Services</div>
            <ul class="space-y-2 text-[13.5px] text-muted">
              <li><a href="./pentesting-security-assessment.html" class="hover:text-accent">Pentesting &amp; Security Assessment</a></li>
              <li><a href="./pqc-migration-services.html" class="hover:text-accent">PQC Migration Services</a></li>
              <li><a href="./ai-workflow-services.html" class="hover:text-accent">AI Workflow Services</a></li>
              <li><a href="./training-and-consultancy.html" class="hover:text-accent">Training &amp; Consultancy</a></li>
              <li><a href="./services.html" class="hover:text-accent font-medium text-ink">Services Overview</a></li>
            </ul>
          </div>

          <div class="lg:col-span-2">
            <div class="text-[13px] font-semibold text-ink mb-3">Company &amp; Proof</div>
            <ul class="space-y-2 text-[13.5px] text-muted">
              <li><a href="./about.html" class="hover:text-accent font-medium text-ink">About Us</a></li>
              <li><a href="./contact.html" class="hover:text-accent font-medium text-ink">Contact Us</a></li>
              <li><a href="./insights.html" class="hover:text-accent">Insights &amp; Articles</a></li>
              <li><a href="./pentesting-security-assessment.html#sample-report" class="hover:text-accent">Sample Pentest Report</a></li>
              <li><a href="./downloads/CertAxis-CLM-Brochure.pdf" target="_blank" rel="noopener" class="hover:text-accent">CertAxis PDF Brochure</a></li>
            </ul>
          </div>
        </div>

        <div class="border-t border-hairline py-5">
          <div class="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-eyebrow font-mono">
            <span>Serenya<span class="text-accent font-semibold">X</span> | Know before you are Known</span>
            <a href="mailto:info@serenyax.com" class="hover:text-accent">info@serenyax.com</a>
          </div>
        </div>
      </footer>

      <!-- Shared Modal with Mailto Fallback -->
      <div id="portal-modal" onclick="if(event.target===this) closePortalModal()" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-ink/60 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="bg-surface border border-hairline rounded-2xl w-full max-w-[460px] p-6 sm:p-8 shadow-2xl relative">
          <button type="button" onclick="closePortalModal()" aria-label="Close dialog" class="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-muted hover:bg-panel text-xl">X</button>
          <div id="modal-form-wrap">
            <div id="modal-eyebrow" class="hidden"></div>
            <h3 id="modal-title" class="font-serif text-[26px] text-ink mb-2">Request a Demo</h3>
            <p id="modal-desc" class="text-[14px] text-muted mb-5">Select a product or service practice and our engineering team will schedule a tailored walkthrough within one business day.</p>
            <form onsubmit="submitPortalModal(event)" class="space-y-3.5">
              <div>
                <label for="modal-email" class="block text-[12px] font-mono text-eyebrow mb-1">Work Email *</label>
                <input id="modal-email" type="email" required placeholder="you@enterprise.in" class="w-full px-3.5 py-2.5 rounded-md border border-hairline bg-warm text-[14px] focus:outline-none focus:ring-2 focus:ring-accent/40" />
              </div>
              <div>
                <label for="modal-org" class="block text-[12px] font-mono text-eyebrow mb-1">Organization &amp; Role *</label>
                <input id="modal-org" type="text" required placeholder="Organization | CISO / CIO / VP Engineering" class="w-full px-3.5 py-2.5 rounded-md border border-hairline bg-warm text-[14px] focus:outline-none focus:ring-2 focus:ring-accent/40" />
              </div>
              <div>
                <label for="modal-interest" class="block text-[12px] font-mono text-eyebrow mb-1">Area of Interest</label>
                <select id="modal-interest" class="w-full px-3.5 py-2.5 rounded-md border border-hairline bg-warm text-[14px] focus:outline-none focus:ring-2 focus:ring-accent/40">
                  <option value="CertAxis CLM & PQC Migration">CertAxis CLM &amp; PQC Migration (Live)</option>
                  <option value="XyberSec Unified SOC Platform (Launching Soon)">XyberSec Unified SOC Platform (Launching Soon)</option>
                  <option value="Pentesting & Security Assessment (App, Cloud, Endpoint, AI/LLM)">Pentesting &amp; Security Assessment (App, Cloud, Endpoint, AI/LLM)</option>
                  <option value="PQC Migration Services">PQC Migration Services</option>
                  <option value="AI Workflow Services (Dev-to-Delivery)">AI Workflow Services (Dev-to-Delivery)</option>
                  <option value="Training & Consultancy (Practice Setup & Bootcamps)">Training &amp; Consultancy (Practice Setup &amp; Bootcamps)</option>
                  <option value="AI-Powered DMS & Enterprise Digitization">AI-Powered DMS &amp; Digitization (Courts / Medical / Library)</option>
                  <option value="MarkX OMR Assessment & Evaluation">MarkX OMR Assessment &amp; Evaluation</option>
                </select>
              </div>
              <button type="submit" class="w-full bg-accent hover:bg-accent-hover text-white text-[14px] font-medium rounded-md py-3 transition-colors shadow-sm">
                Prepare &amp; Submit Request
              </button>
            </form>
          </div>
          <div id="modal-success-wrap" class="hidden text-center py-4">
            <div class="w-12 h-12 rounded-full bg-accent-soft text-accent flex items-center justify-center mx-auto mb-3 font-mono text-[18px] font-bold">OK</div>
            <h3 class="font-serif text-[23px] text-ink mb-2">Briefing details ready.</h3>
            <p class="text-[14px] text-muted mb-4">Click below to send via your mail client directly to <strong class="text-ink">info@serenyax.com</strong>, or visit our <a href="./contact.html" class="text-accent underline">Contact Us</a> page.</p>
            <div class="flex flex-wrap items-center justify-center gap-3">
              <a id="modal-mailto-link" href="mailto:info@serenyax.com" class="bg-accent hover:bg-accent-hover text-white text-[13.5px] font-medium rounded-md px-5 py-2.5 transition-colors">Open in Email Client</a>
              <button type="button" onclick="closePortalModal()" class="bg-surface hover:bg-accent-soft border border-accent/35 text-accent text-[13.5px] font-medium rounded-md px-5 py-2.5 transition-colors">Close</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}

function openNavMenu(which) {
  ['products', 'services'].forEach(k => {
    const m = document.getElementById(`menu-nav-${k}`);
    const b = document.getElementById(`btn-nav-${k}`);
    if (m) m.classList.toggle('hidden', k !== which);
    if (b) b.setAttribute('aria-expanded', String(k === which));
  });
}

function closeNavMenu(which) {
  const m = document.getElementById(`menu-nav-${which}`);
  const b = document.getElementById(`btn-nav-${which}`);
  if (m) m.classList.add('hidden');
  if (b) b.setAttribute('aria-expanded', 'false');
}

function toggleNavMenu(which) {
  const m = document.getElementById(`menu-nav-${which}`);
  if (!m) return;
  const isHidden = m.classList.contains('hidden');
  if (isHidden) openNavMenu(which);
  else closeNavMenu(which);
}

function toggleMobileMenu() {
  const d = document.getElementById('mobile-nav-drawer');
  if (d) d.classList.toggle('hidden');
}

function openPortalModal(mode) {
  const formWrap = document.getElementById('modal-form-wrap');
  const successWrap = document.getElementById('modal-success-wrap');
  const title = document.getElementById('modal-title');
  const select = document.getElementById('modal-interest');
  if (!formWrap || !successWrap || !title) return;

  formWrap.classList.remove('hidden');
  successWrap.classList.add('hidden');

  if (mode === 'waitlist') {
    title.textContent = 'Join the XyberSec Launch Waitlist';
    if (select) select.value = 'XyberSec Unified SOC Platform (Launching Soon)';
  } else if (mode === 'pqc') {
    title.textContent = 'Get Your Cryptographic Inventory';
    if (select) select.value = 'PQC Migration Services';
  } else if (mode === 'dms') {
    title.textContent = 'Scope a Digitization Pilot';
    if (select) select.value = 'AI-Powered DMS & Enterprise Digitization';
  } else if (mode === 'markx') {
    title.textContent = 'Request a MarkX Demo';
    if (select) select.value = 'MarkX OMR Assessment & Evaluation';
  } else if (mode === 'ai-transform') {
    title.textContent = 'Scope Enterprise AI Workflows';
    if (select) select.value = 'AI Workflow Services (Dev-to-Delivery)';
  } else if (mode === 'training' || mode === 'consultancy') {
    title.textContent = 'Scope Practice Setup or Training Cohort';
    if (select) select.value = 'Training & Consultancy (Practice Setup & Bootcamps)';
  } else if (mode === 'pentest') {
    title.textContent = 'Scope a Security Assessment Package';
    if (select) select.value = 'Pentesting & Security Assessment (App, Cloud, Endpoint, AI/LLM)';
  } else if (mode === 'advisor') {
    title.textContent = 'Talk to a CISO Advisor';
  } else {
    title.textContent = 'See SerenyaX in Your Environment';
  }

  const m = document.getElementById('portal-modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
  setTimeout(() => {
    const emailInput = document.getElementById('modal-email');
    if (emailInput) emailInput.focus();
  }, 50);
}

function closePortalModal() {
  const m = document.getElementById('portal-modal');
  if (!m) return;
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function submitPortalModal(e) {
  e.preventDefault();
  const email = document.getElementById('modal-email')?.value || '';
  const org = document.getElementById('modal-org')?.value || '';
  const interest = document.getElementById('modal-interest')?.value || 'SerenyaX Inquiry';
  const subject = encodeURIComponent(`SerenyaX Briefing Request: ${interest}`);
  const body = encodeURIComponent(`Work Email: ${email}\nOrganization & Role: ${org}\nInterest: ${interest}\n`);
  const link = document.getElementById('modal-mailto-link');
  if (link) link.href = `mailto:info@serenyax.com?subject=${subject}&body=${body}`;

  document.getElementById('modal-form-wrap').classList.add('hidden');
  document.getElementById('modal-success-wrap').classList.remove('hidden');
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closePortalModal();
    closeNavMenu('products');
    closeNavMenu('services');
  }
});

document.addEventListener('click', (e) => {
  const header = document.getElementById('site-header');
  if (header && !header.contains(e.target)) {
    closeNavMenu('products');
    closeNavMenu('services');
  }
});
