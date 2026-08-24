import React, { useState } from "react";

const STYLES = `
  .cs-root{
    --navy-950:#0B1526;
    --navy-900:#0F1E33;
    --navy-800:#152A46;
    --blue-600:#2C5AA0;
    --gold-500:#B98B2A;
    --gold-400:#D1A544;
    --bg:#F5F6F8;
    --surface:#FFFFFF;
    --border:#E1E4EA;
    --border-strong:#C9CEDA;
    --text-900:#12181F;
    --text-600:#5B6572;
    --text-400:#8A93A0;
    --radius:6px;
    font-family:'IBM Plex Sans', sans-serif;
    background:var(--bg);
    color:var(--text-900);
    min-height:100vh;
    display:flex;
    -webkit-font-smoothing:antialiased;
  }
  .cs-root *{ box-sizing:border-box; }

  .cs-screen{ display:flex; width:100%; min-height:100vh; }

  /* Left brand panel */
  .cs-brand-panel{
    position:relative;
    flex:0 0 42%;
    background:
      radial-gradient(circle at 15% 12%, rgba(185,139,42,0.10), transparent 40%),
      linear-gradient(180deg, var(--navy-950) 0%, var(--navy-900) 100%);
    color:#EAF0F8;
    display:flex;
    flex-direction:column;
    justify-content:space-between;
    padding:56px 48px;
    overflow:hidden;
  }
  .cs-brand-panel::before{
    content:"";
    position:absolute;
    inset:0;
    background-image:
      repeating-linear-gradient(0deg, rgba(234,240,248,0.045) 0px, rgba(234,240,248,0.045) 1px, transparent 1px, transparent 28px),
      repeating-linear-gradient(90deg, rgba(234,240,248,0.045) 0px, rgba(234,240,248,0.045) 1px, transparent 1px, transparent 28px);
    pointer-events:none;
  }

  .cs-brand-mark{ display:flex; align-items:center; gap:12px; position:relative; z-index:1; }
  .cs-brand-name{ font-family:'IBM Plex Serif', serif; font-weight:600; font-size:20px; letter-spacing:0.01em; }
  .cs-brand-name .cs-accent{ color:var(--gold-400); }

  .cs-brand-mid{ position:relative; z-index:1; max-width:380px; }
  .cs-brand-mid h1{
    font-family:'IBM Plex Serif', serif; font-weight:600; font-size:32px; line-height:1.32;
    margin:0 0 14px 0; color:#F5F8FC;
  }
  .cs-brand-mid p{ font-size:14.5px; line-height:1.6; color:#AFBBCC; margin:0; }

  .cs-illustration{ position:relative; z-index:1; margin:36px 0; width:100%; max-width:340px; }

  .cs-brand-foot{ position:relative; z-index:1; display:flex; gap:22px; flex-wrap:wrap; }
  .cs-brand-foot .cs-item{
    display:flex; align-items:center; gap:8px; font-size:12px; color:#93A0B4;
    font-family:'IBM Plex Mono', monospace; letter-spacing:0.01em;
  }
  .cs-brand-foot svg{ width:14px; height:14px; flex-shrink:0; color:var(--gold-400); }

  /* Right form panel */
  .cs-form-panel{ flex:1; display:flex; align-items:center; justify-content:center; padding:40px 24px; }
  .cs-form-wrap{ width:100%; max-width:400px; }

  .cs-tabbar{ display:flex; position:relative; }
  .cs-tab{
    appearance:none; border:none; background:#E9EBF0; color:var(--text-600);
    font-family:'IBM Plex Sans', sans-serif; font-weight:500; font-size:14px;
    padding:13px 0; width:50%; cursor:pointer; position:relative; z-index:1;
    clip-path:polygon(0% 100%, 0% 14%, 4% 0%, 96% 0%, 100% 14%, 100% 100%);
    margin-right:-6px; transition:color .15s ease;
  }
  .cs-tab:last-child{ margin-right:0; }
  .cs-tab:focus-visible{ outline:2px solid var(--blue-600); outline-offset:-2px; }
  .cs-tab.cs-active{ background:var(--surface); color:var(--text-900); font-weight:600; z-index:2; }
  .cs-tab.cs-active::after{
    content:""; position:absolute; left:24%; right:24%; bottom:9px; height:2px; background:var(--gold-500);
  }

  .cs-card{
    background:var(--surface); border:1px solid var(--border); border-top:none;
    border-radius:0 0 var(--radius) var(--radius); padding:36px 32px 32px;
  }

  .cs-card h2{ font-family:'IBM Plex Serif', serif; font-size:21px; font-weight:600; margin:0 0 4px 0; color:var(--text-900); }
  .cs-card .cs-sub{ font-size:13px; color:var(--text-600); margin:0 0 26px 0; }

  .cs-field{ margin-bottom:18px; }
  .cs-field label{ display:block; font-size:12.5px; font-weight:500; color:var(--text-900); margin-bottom:6px; }
  .cs-field label .cs-opt{ font-weight:400; color:var(--text-400); }
  .cs-input-shell{ position:relative; display:flex; align-items:center; }
  .cs-input-shell svg.cs-leading{ position:absolute; left:12px; width:16px; height:16px; color:var(--text-400); pointer-events:none; }

  .cs-input-shell input{
    width:100%; font-family:'IBM Plex Sans', sans-serif; font-size:14px; color:var(--text-900);
    background:var(--surface); border:1px solid var(--border-strong); border-radius:var(--radius);
    padding:11px 12px 11px 36px; transition:border-color .15s ease, box-shadow .15s ease;
  }
  .cs-input-shell input::placeholder{ color:var(--text-400); }
  .cs-input-shell input:focus{
    outline:none; border-color:var(--blue-600); box-shadow:0 0 0 3px rgba(44,90,160,0.13);
  }

  .cs-toggle-vis{
    position:absolute; right:10px; background:none; border:none; cursor:pointer;
    color:var(--text-400); padding:4px; display:flex;
  }
  .cs-toggle-vis:hover{ color:var(--text-600); }
  .cs-toggle-vis svg{ width:16px; height:16px; }
  .cs-hint{ font-size:11.5px; color:var(--text-400); margin-top:5px; }

  .cs-row-inline{ display:flex; justify-content:flex-end; margin:-8px 0 18px; }
  .cs-link{
    background:none; border:none; padding:0; font-family:'IBM Plex Sans', sans-serif;
    font-size:12.5px; color:var(--blue-600); cursor:pointer;
  }
  .cs-link:hover{ text-decoration:underline; }

  .cs-btn-primary{
    width:100%; background:var(--navy-900); color:#F5F8FC; border:none; border-radius:var(--radius);
    padding:12.5px 0; font-family:'IBM Plex Sans', sans-serif; font-size:14.5px; font-weight:600;
    letter-spacing:0.01em; cursor:pointer; transition:background .15s ease; margin-top:4px;
  }
  .cs-btn-primary:hover{ background:var(--navy-800); }
  .cs-btn-primary:focus-visible{ outline:2px solid var(--gold-500); outline-offset:2px; }

  .cs-switch-line{ text-align:center; font-size:13px; color:var(--text-600); margin-top:20px; }
  .cs-switch-line button{
    background:none; border:none; padding:0; font-family:'IBM Plex Sans', sans-serif;
    font-size:13px; font-weight:600; color:var(--blue-600); cursor:pointer;
  }
  .cs-switch-line button:hover{ text-decoration:underline; }

  @media (max-width: 860px){
    .cs-screen{ flex-direction:column; }
    .cs-brand-panel{ flex:none; padding:28px 24px; min-height:auto; }
    .cs-illustration{ display:none; }
    .cs-brand-mid h1{ font-size:22px; }
    .cs-brand-mid p{ display:none; }
    .cs-brand-foot{ display:none; }
    .cs-form-panel{ padding:28px 20px 48px; }
  }

  @media (prefers-reduced-motion: reduce){
    .cs-root *{ transition:none !important; }
  }
`;

function EyeIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1.5 10C1.5 10 4.5 4.5 10 4.5C15.5 4.5 18.5 10 18.5 10C18.5 10 15.5 15.5 10 15.5C4.5 15.5 1.5 10 1.5 10Z" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="10" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="cs-leading" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2.5" y="4.5" width="15" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M3.5 5.5L10 10.5L16.5 5.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg className="cs-leading" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="9" width="12" height="8" rx="1.2" stroke="currentColor" strokeWidth="1.3" />
      <path d="M7 9V6.5C7 4.6 8.6 3 10 3C11.4 3 13 4.6 13 6.5V9" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg className="cs-leading" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10" cy="6.5" r="3" stroke="currentColor" strokeWidth="1.3" />
      <path d="M3.5 17C3.5 13.5 6.4 11 10 11C13.6 11 16.5 13.5 16.5 17" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="cs-leading" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 3.5H7L8.5 7.5L6.5 8.8C7.3 10.6 8.9 12.2 10.7 13L12 11L16 12.5V15.5C16 16.6 15.1 17.4 14 17.2C8.5 16.2 4.3 12 3.3 6.5C3.1 5.4 3.9 3.5 4 3.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

function PasswordField({ id, label, value, onChange, placeholder, hint }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="cs-field">
      <label htmlFor={id}>{label}</label>
      <div className="cs-input-shell">
        <LockIcon />
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete="off"
        />
        <button
          type="button"
          className="cs-toggle-vis"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((v) => !v)}
        >
          <EyeIcon />
        </button>
      </div>
      {hint && <p className="cs-hint">{hint}</p>}
    </div>
  );
}

function BrandPanel() {
  return (
    <aside className="cs-brand-panel">
      <div className="cs-brand-mark">
        <svg viewBox="0 0 34 34" width="34" height="34" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M17 2L29 7V15C29 22.5 24 27.8 17 32C10 27.8 5 22.5 5 15V7L17 2Z" stroke="#D1A544" strokeWidth="1.6" fill="none" />
          <path d="M12 16.5L15.5 20L22.5 12.5" stroke="#D1A544" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="cs-brand-name">Case<span className="cs-accent">Shield</span></span>
      </div>

      <div className="cs-brand-mid">
        <h1>Secure document management for legal &amp; investigative records.</h1>
        <p>One controlled repository for FIRs, case files, evidence and court records — access is logged, versioned and role-restricted at every step.</p>
      </div>

      <svg className="cs-illustration" viewBox="0 0 340 150" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="46" y="46" width="150" height="92" rx="4" fill="#152A46" stroke="#2A3F5C" strokeWidth="1" />
        <rect x="60" y="32" width="150" height="92" rx="4" fill="#182E4C" stroke="#2A3F5C" strokeWidth="1" />
        <rect x="74" y="18" width="150" height="92" rx="4" fill="#1B3355" stroke="#33496A" strokeWidth="1" />
        <line x1="90" y1="34" x2="190" y2="34" stroke="#3E5678" strokeWidth="1.4" />
        <line x1="90" y1="46" x2="180" y2="46" stroke="#3E5678" strokeWidth="1.4" />
        <line x1="90" y1="58" x2="200" y2="58" stroke="#3E5678" strokeWidth="1.4" />
        <line x1="90" y1="70" x2="160" y2="70" stroke="#3E5678" strokeWidth="1.4" />
        <circle cx="248" cy="78" r="34" fill="#0F1E33" stroke="#D1A544" strokeWidth="1.6" />
        <rect x="234" y="76" width="28" height="20" rx="2" fill="none" stroke="#D1A544" strokeWidth="1.6" />
        <path d="M240 76V68C240 63 244 60 248 60C252 60 256 63 256 68V76" stroke="#D1A544" strokeWidth="1.6" fill="none" />
        <circle cx="248" cy="85" r="2.4" fill="#D1A544" />
      </svg>

      <div className="cs-brand-foot">
        <span className="cs-item">
          <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 2L17 5V9.5C17 14 14 17.5 10 19C6 17.5 3 14 3 9.5V5L10 2Z" stroke="currentColor" strokeWidth="1.3" /></svg>
          AES-256 encrypted
        </span>
        <span className="cs-item">
          <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.3" /><path d="M10 6V10L12.5 12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
          Full audit trail
        </span>
        <span className="cs-item">
          <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="9" width="12" height="8" rx="1.2" stroke="currentColor" strokeWidth="1.3" /><path d="M7 9V6.5C7 4.6 8.6 3 10 3C11.4 3 13 4.6 13 6.5V9" stroke="currentColor" strokeWidth="1.3" /></svg>
          Role-based access
        </span>
      </div>
    </aside>
  );
}

export default function DMSAuth() {
  const [tab, setTab] = useState("login");

  const [loginId, setLoginId] = useState("");
  const [loginPw, setLoginPw] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Login submit:", { loginId, loginPw });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (pw !== pw2) {
      console.log("Passwords do not match");
      return;
    }
    console.log("Signup submit:", { name, email, phone, pw });
  };

  return (
    <div className="cs-root">
      <style>{STYLES}</style>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
      />

      <div className="cs-screen">
        <BrandPanel />

        <main className="cs-form-panel">
          <div className="cs-form-wrap">
            <div className="cs-tabbar" role="tablist" aria-label="Authentication">
              <button
                type="button"
                className={`cs-tab ${tab === "login" ? "cs-active" : ""}`}
                role="tab"
                aria-selected={tab === "login"}
                onClick={() => setTab("login")}
              >
                Login
              </button>
              <button
                type="button"
                className={`cs-tab ${tab === "signup" ? "cs-active" : ""}`}
                role="tab"
                aria-selected={tab === "signup"}
                onClick={() => setTab("signup")}
              >
                Sign Up
              </button>
            </div>

            <div className="cs-card">
              {tab === "login" ? (
                <section role="tabpanel" aria-label="Login">
                  <h2>Welcome back</h2>
                  <p className="cs-sub">Sign in with your registered credentials to access the case repository.</p>

                  <form onSubmit={handleLogin} autoComplete="off">
                    <div className="cs-field">
                      <label htmlFor="login-id">Email or Username</label>
                      <div className="cs-input-shell">
                        <MailIcon />
                        <input
                          id="login-id"
                          type="text"
                          value={loginId}
                          onChange={(e) => setLoginId(e.target.value)}
                          placeholder="officer.id@dept.gov.in"
                        />
                      </div>
                    </div>

                    <PasswordField
                      id="login-pw"
                      label="Password"
                      value={loginPw}
                      onChange={(e) => setLoginPw(e.target.value)}
                      placeholder="Enter your password"
                    />

                    <div className="cs-row-inline">
                      <button type="button" className="cs-link">Forgot password?</button>
                    </div>

                    <button type="submit" className="cs-btn-primary">Log In</button>
                  </form>

                  <p className="cs-switch-line">
                    Don't have an account?{" "}
                    <button type="button" onClick={() => setTab("signup")}>Sign up</button>
                  </p>
                </section>
              ) : (
                <section role="tabpanel" aria-label="Sign Up">
                  <h2>Create your account</h2>
                  <p className="cs-sub">Register to request access to the document management system.</p>

                  <form onSubmit={handleSignup} autoComplete="off">
                    <div className="cs-field">
                      <label htmlFor="su-name">Full Name</label>
                      <div className="cs-input-shell">
                        <UserIcon />
                        <input
                          id="su-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="As per official ID"
                        />
                      </div>
                    </div>

                    <div className="cs-field">
                      <label htmlFor="su-email">Email</label>
                      <div className="cs-input-shell">
                        <MailIcon />
                        <input
                          id="su-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="officer.id@dept.gov.in"
                        />
                      </div>
                    </div>

                    <div className="cs-field">
                      <label htmlFor="su-phone">
                        Phone Number <span className="cs-opt">(optional)</span>
                      </label>
                      <div className="cs-input-shell">
                        <PhoneIcon />
                        <input
                          id="su-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>

                    <PasswordField
                      id="su-pw"
                      label="Password"
                      value={pw}
                      onChange={(e) => setPw(e.target.value)}
                      placeholder="Create a password"
                      hint="Minimum 8 characters, with a number and a symbol."
                    />

                    <PasswordField
                      id="su-pw2"
                      label="Confirm Password"
                      value={pw2}
                      onChange={(e) => setPw2(e.target.value)}
                      placeholder="Re-enter your password"
                    />

                    <button type="submit" className="cs-btn-primary">Register</button>
                  </form>

                  <p className="cs-switch-line">
                    Already have an account?{" "}
                    <button type="button" onClick={() => setTab("login")}>Log in</button>
                  </p>
                </section>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
