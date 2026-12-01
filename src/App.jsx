import React, { useState, useEffect } from 'react';

/* global Html5QrcodeScanner, L */


        const API_BASE_URL = 'https://bpost-api-vercel-fixed.vercel.app';
        const API_ENDPOINTS = {
            login: `${API_BASE_URL}/api/auth/login`,
            register: `${API_BASE_URL}/api/auth/register`,
            verify: `${API_BASE_URL}/api/auth/verify`,
            employees: `${API_BASE_URL}/api/employees`,
            locations: `${API_BASE_URL}/api/locations`,
            timesheets: `${API_BASE_URL}/api/timesheets`,
            adjustments: `${API_BASE_URL}/api/adjustments`,
            vehicles: `${API_BASE_URL}/api/vehicles`,
            agents: `${API_BASE_URL}/api/agents`,
            agentCollections: `${API_BASE_URL}/api/agent-collections`,
                iraqPay: `${API_BASE_URL}/api/iraq-pay`,
            expenses: `${API_BASE_URL}/api/expenses`,
        };

        const getAuthToken = () => localStorage.getItem('auth_token');
        const setAuthToken = (token) => localStorage.setItem('auth_token', token);
        const clearAuthToken = () => localStorage.removeItem('auth_token');

        async function apiCall(endpoint, options = {}) {
            const token = getAuthToken();
            const headers = {
                'Content-Type': 'application/json',
                ...(token && { 'Authorization': `Bearer ${token}` }),
                ...options.headers,
            };

            try {
                const response = await fetch(endpoint, {
                  ...options,
                  headers,
                });

                const data = await response.json();

                if (!response.ok) {
                  throw new Error(data.error || 'API request failed');
                }

                return data;
            } catch (error) {
                console.error('API Error:', error);
                throw error;
            }
        }

        const Clock = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
        );

        const Users = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
        );

        const Calendar = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
        );

        const PoundSign = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path d="M3 21h18M5 21V10a4 4 0 0 1 4-4h0a4 4 0 0 1 4 4v3M5 14h8"></path>
            </svg>
        );

        const BarChart3 = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <line x1="12" y1="20" x2="12" y2="10"></line>
                <line x1="18" y1="20" x2="18" y2="4"></line>
                <line x1="6" y1="20" x2="6" y2="16"></line>
            </svg>
        );

        const LogIn = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                <polyline points="10 17 15 12 10 7"></polyline>
                <line x1="15" y1="12" x2="3" y2="12"></line>
            </svg>
        );

        const LogOut = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
        );

        const UserPlus = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="8.5" cy="7" r="4"></circle>
                <line x1="20" y1="8" x2="20" y2="14"></line>
                <line x1="23" y1="11" x2="17" y2="11"></line>
            </svg>
        );

        const CheckCircle = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
        );

        const XCircle = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="15" y1="9" x2="9" y2="15"></line>
                <line x1="9" y1="9" x2="15" y2="15"></line>
            </svg>
        );

        const Edit2 = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
            </svg>
        );

        const Save = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                <polyline points="17 21 17 13 7 13 7 21"></polyline>
                <polyline points="7 3 7 8 15 8"></polyline>
            </svg>
        );

        const MapPin = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
            </svg>
        );

        const QrCode = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="3" width="7" height="7"></rect>
                <rect x="14" y="3" width="7" height="7"></rect>
                <rect x="3" y="14" width="7" height="7"></rect>
                <rect x="14" y="14" width="7" height="7"></rect>
            </svg>
        );

        const Camera = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
            </svg>
        );

        const Navigation = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
            </svg>
        );

        const Plus = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
        );

        const X = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        );

        const Trash2 = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
        );

        const Shield = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
        );

        const ClipboardEdit = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                <path d="M12 12h.01M12 16h.01M16 12l-4 4m0-4l4 4"></path>
            </svg>
        );

        const ClipboardList = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                <line x1="9" y1="12" x2="15" y2="12"></line>
                <line x1="9" y1="16" x2="15" y2="16"></line>
            </svg>
        );

        const UserCog = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="8.5" cy="7" r="4"></circle>
                <path d="M20 8v6M23 11h-6"></path>
            </svg>
        );

        const FileText = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
        );

        const Download = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
        );

        const DollarSign = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <line x1="12" y1="1" x2="12" y2="23"></line>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
        );

        const Receipt = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"></path>
                <path d="M16 8H8M16 12H8M12 16H8"></path>
            </svg>
        );

        const Truck = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <rect x="1" y="3" width="15" height="13" rx="1"></rect>
                <path d="M16 8h4l3 5v3h-7V8z"></path>
                <circle cx="5.5" cy="18.5" r="2.5"></circle>
                <circle cx="18.5" cy="18.5" r="2.5"></circle>
            </svg>
        );

        const Building = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path d="M3 21h18M6 21V7l6-4 6 4v14M9 9h.01M12 9h.01M15 9h.01M9 13h.01M12 13h.01M15 13h.01M9 17h.01M12 17h.01M15 17h.01"></path>
            </svg>
        );

        const Car = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path d="M5 17H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1l2-4h10l2 4h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2"></path>
                <circle cx="7.5" cy="17.5" r="2.5"></circle>
                <circle cx="16.5" cy="17.5" r="2.5"></circle>
            </svg>
        );

        const Search = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
        );

        const TrendingUp = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                <polyline points="17 6 23 6 23 12"></polyline>
            </svg>
        );

        const TrendingDown = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline>
                <polyline points="17 18 23 18 23 12"></polyline>
            </svg>
        );

        const Gift = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <polyline points="20 12 20 22 4 22 4 12"></polyline>
                <rect x="2" y="7" width="20" height="5"></rect>
                <line x1="12" y1="22" x2="12" y2="7"></line>
                <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
                <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
            </svg>
        );

        const Heart = ({ className = "w-6 h-6" }) => (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
        );

            // ── Internal currency exchange panel (module scope = stable, never remounts) ──
            // Sells from one currency account and buys into another at a stated rate.
            // Persisted as ONE tagged adjustment so both legs move together atomically.
            // ---- Currency Exchange form draft ---------------------------------------------------------
            // The employee portal is rebuilt whenever the app refreshes its data, which used to close the
            // exchange form and empty it. The draft is kept in memory (survives those refreshes) and in
            // localStorage (survives a browser reload), per employee, and is dropped after 24 hours.
            const fxDraftMemory = {};
            const FX_DRAFT_KEY = 'bpost_fx_draft_';
            const loadFxDraft = (employeeId) => {
                if (fxDraftMemory[employeeId]) return fxDraftMemory[employeeId];
                try {
                  const raw = localStorage.getItem(FX_DRAFT_KEY + employeeId);
                  if (raw) {
                   const d = JSON.parse(raw);
                   if (d && Date.now() - (d.ts || 0) < 24 * 60 * 60 * 1000) return d;
                  }
                } catch (e) { /* storage unavailable: memory only */ }
                return {};
            };
            const saveFxDraft = (employeeId, draft) => {
                fxDraftMemory[employeeId] = draft;
                try { localStorage.setItem(FX_DRAFT_KEY + employeeId, JSON.stringify(Object.assign({}, draft, { ts: Date.now() }))); } catch (e) { /* ignore */ }
            };
            const clearFxDraft = (employeeId) => {
                delete fxDraftMemory[employeeId];
                try { localStorage.removeItem(FX_DRAFT_KEY + employeeId); } catch (e) { /* ignore */ }
            };

            // A dropdown with a search box at the top, so a long list (e.g. agents) can be filtered by typing.
            const SearchableSelect = function(props) {
              const options = props.options || [];
              const [open, setOpen] = React.useState(false);
              const [query, setQuery] = React.useState('');
              const boxRef = React.useRef(null);
              const inputRef = React.useRef(null);
              React.useEffect(function() {
                if (!open) return;
                const onDown = function(e) { if (boxRef.current && !boxRef.current.contains(e.target)) { setOpen(false); setQuery(''); } };
                document.addEventListener('mousedown', onDown);
                document.addEventListener('touchstart', onDown);
                return function() { document.removeEventListener('mousedown', onDown); document.removeEventListener('touchstart', onDown); };
              }, [open]);
              React.useEffect(function() { if (open && inputRef.current) inputRef.current.focus(); }, [open]);
              const selected = options.find(function(o) { return String(o.value) === String(props.value); });
              const q = query.trim().toLowerCase();
              const shown = q ? options.filter(function(o) { return (o.search || o.label || '').toLowerCase().indexOf(q) !== -1; }) : options;
              const choose = function(v) { props.onChange(v); setOpen(false); setQuery(''); };
              return (
                <div ref={boxRef} className={'relative ' + (props.className || '')}>
                  <button type="button" onClick={function() { setOpen(!open); }}
                    className="w-full min-w-[10rem] border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white text-left flex items-center justify-between gap-2">
                    <span className={selected && selected.value !== '' ? 'text-gray-900' : 'text-gray-700'}>{selected ? selected.label : (props.placeholder || 'Select…')}</span>
                    <span className="text-gray-400 text-xs">▾</span>
                  </button>
                  {open && (
                    <div className="absolute z-50 mt-1 w-72 max-w-[85vw] bg-white border border-gray-300 rounded-lg shadow-xl">
                      <div className="p-2 border-b border-gray-200">
                        <input ref={inputRef} type="text" value={query} onChange={function(e) { setQuery(e.target.value); }}
                          onKeyDown={function(e) { if (e.key === 'Escape') { setOpen(false); setQuery(''); } else if (e.key === 'Enter' && shown.length > 0) { e.preventDefault(); choose(shown[0].value); } }}
                          placeholder={props.searchPlaceholder || 'Search…'} className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
                      </div>
                      <div className="max-h-64 overflow-y-auto py-1">
                        {shown.length === 0 ? <div className="px-3 py-2 text-sm text-gray-400">No matches</div> : shown.map(function(o) {
                          const isSel = String(o.value) === String(props.value);
                          return <div key={String(o.value)} onClick={function() { choose(o.value); }}
                            className={'px-3 py-1.5 text-sm cursor-pointer hover:bg-orange-50 ' + (isSel ? 'bg-orange-100 font-semibold' : '')}>{o.label}</div>;
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            };

            // Multi-select filter with search and checkboxes. The list opens in a fixed-position panel so it is
            // never clipped by a scrolling table. props: options [{value,label,count}], selected [values], onChange(newArray)
            const MultiSelectFilter = function(props) {
              const options = props.options || [];
              const selected = props.selected || [];
              const [open, setOpen] = React.useState(false);
              const [query, setQuery] = React.useState('');
              const [pos, setPos] = React.useState({ top: 0, left: 0 });
              const boxRef = React.useRef(null);
              const btnRef = React.useRef(null);
              const panelRef = React.useRef(null);
              React.useEffect(function() {
                if (!open) return;
                const onDown = function(e) {
                  if ((boxRef.current && boxRef.current.contains(e.target)) || (panelRef.current && panelRef.current.contains(e.target))) return;
                  setOpen(false); setQuery('');
                };
                const onMove = function() { setOpen(false); };
                document.addEventListener('mousedown', onDown);
                document.addEventListener('touchstart', onDown);
                window.addEventListener('resize', onMove);
                return function() { document.removeEventListener('mousedown', onDown); document.removeEventListener('touchstart', onDown); window.removeEventListener('resize', onMove); };
              }, [open]);
              const toggleOpen = function() {
                if (!open && btnRef.current) {
                  const r = btnRef.current.getBoundingClientRect();
                  const left = Math.max(8, Math.min(r.left, window.innerWidth - 300));
                  setPos({ top: r.bottom + 4, left: left });
                }
                setOpen(!open);
              };
              const q = query.trim().toLowerCase();
              const shown = q ? options.filter(function(o) { return (o.label || '').toLowerCase().indexOf(q) !== -1; }) : options;
              const isSel = function(v) { return selected.indexOf(v) !== -1; };
              const toggle = function(v) { props.onChange(isSel(v) ? selected.filter(function(x) { return x !== v; }) : selected.concat([v])); };
              const label = selected.length === 0 ? (props.placeholder || 'All')
                : selected.length === 1 ? ((options.find(function(o) { return o.value === selected[0]; }) || {}).label || selected[0])
                : selected.length + ' selected';
              return (
                <div ref={boxRef} className="relative inline-block">
                  <button ref={btnRef} type="button" onClick={toggleOpen}
                    className={'w-36 border rounded px-2 py-1 text-xs bg-white text-left flex items-center justify-between gap-1 ' + (selected.length ? 'border-blue-500 text-blue-800 font-semibold' : 'border-gray-300 text-gray-600')}>
                    <span className="truncate">{label}</span><span className="text-gray-400">▾</span>
                  </button>
                  {open && (
                    <div ref={panelRef} style={{ position: 'fixed', top: pos.top, left: pos.left, width: '18rem', maxWidth: '92vw', zIndex: 9999 }} className="bg-white border border-gray-300 rounded-lg shadow-xl">
                      <div className="p-2 border-b border-gray-200">
                        <input type="text" autoFocus value={query} onChange={function(e) { setQuery(e.target.value); }} placeholder={props.searchPlaceholder || 'Search…'}
                          className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-sm focus:outline-none" />
                        <div className="flex items-center justify-between mt-2 text-xs">
                          <button type="button" onClick={function() { props.onChange(Array.from(new Set(selected.concat(shown.map(function(o) { return o.value; }))))); }} className="text-blue-700 font-semibold hover:underline">Select all{q ? ' shown' : ''}</button>
                          <button type="button" onClick={function() { props.onChange([]); }} className="text-gray-600 font-semibold hover:underline">Clear ({selected.length})</button>
                        </div>
                      </div>
                      <div className="max-h-64 overflow-y-auto py-1">
                        {shown.length === 0 ? <div className="px-3 py-2 text-sm text-gray-400">No matches</div> : shown.map(function(o) {
                          return (
                            <label key={String(o.value)} className={'flex items-center gap-2 px-3 py-1.5 text-sm cursor-pointer hover:bg-blue-50 ' + (isSel(o.value) ? 'bg-blue-50 font-semibold' : '')}>
                              <input type="checkbox" checked={isSel(o.value)} onChange={function() { toggle(o.value); }} />
                              <span className="flex-1">{o.label}</span>
                              {o.count !== undefined && <span className="text-xs text-gray-400">{o.count}</span>}
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            };

            // Formats an amount with thousands separators and two decimals (e.g. 7,500,000.00).
            const fmt2 = function(n) {
              const v = Number(n);
              if (!isFinite(v)) return String(n);
              return v.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            };
            // Returns the free-text part of a note, with internal machine markers removed
            // (bank approval, FX, period and branch tags), so only what a person wrote is shown.
            const noteText = function(v) {
              return String(v == null ? '' : v)
                .replace(/\[BANK_OK\]/g, '').replace(/\[FX:[^\]]*\]/g, '')
                .replace(/\[PERIOD:[^\]]*\]/g, '').replace(/\[BRANCH:[^\]]*\]/g, '')
                .replace(/\[BANK\]/g, '').replace(/\s+/g, ' ').trim();
            };
            // Pay in Iraq stores "Office: X | free text"; this returns only the free-text part.
            const iraqNoteText = function(v) {
              const raw = String(v == null ? '' : v).trim();
              if (!raw) return '';
              if (raw.indexOf('Office:') === 0) return raw.split('|').slice(1).join('|').trim();
              return raw;
            };
            const escHtmlNote = function(v) {
              return String(v == null ? '' : v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
            };
            const csvNote = function(v) { return String(v == null ? '' : v).replace(/"/g,'""'); };

            const FxExchangePanel = ({ employeeId, ledgers, apiCall, API_ENDPOINTS, loadAdjustmentsFromAPI, getCurrencySymbol, buildFxTag, parseFxTag, recentFx }) => {
                const CURS = ['IQD', 'USD', 'GBP', 'EUR'];
                // Everything typed into the form is saved as a draft as it changes (see loadFxDraft above),
                // so the form stays open, with its values, until the employee records the exchange or
                // closes it with Cancel.
                const draftRef = React.useRef(null);
                if (draftRef.current === null) draftRef.current = Object.assign({}, loadFxDraft(employeeId));
                const remember = function(patch) {
                  draftRef.current = Object.assign({}, draftRef.current, patch);
                  saveFxDraft(employeeId, draftRef.current);
                };
                const [open, setOpenState] = useState(!!draftRef.current.open);
                const setOpen = function(v) { remember({ open: v }); setOpenState(v); };
                const [fromCur, setFromCurState] = useState(draftRef.current.fromCur || 'USD');
                const setFromCur = function(v) { remember({ fromCur: v }); setFromCurState(v); };
                const [toCurRaw, setToCurState] = useState(draftRef.current.toCur || 'IQD');
                const setToCur = function(v) { remember({ toCur: v }); setToCurState(v); };
                const [sellAmt, setSellAmtState] = useState(draftRef.current.sellAmt || '');
                const setSellAmt = function(v) { remember({ sellAmt: v }); setSellAmtState(v); };
                const [rate, setRateState] = useState(draftRef.current.rate || '');
                const setRate = function(v) { remember({ rate: v }); setRateState(v); };
                const [note, setNoteState] = useState(draftRef.current.note || '');
                const setNote = function(v) { remember({ note: v }); setNoteState(v); };
                const [saving, setSaving] = useState(false);
                // The "Buy into" list never contains the sell currency. If the sell currency is changed to
                // the one that was selected to buy, the stored value would be left pointing at a currency
                // that isn't in the list: the box then DISPLAYS the first option while the app still used the
                // old value (hence "Sell and buy currencies must be different" and a wrong symbol in the
                // preview). Always resolve to a valid, different currency.
                const toCur = toCurRaw !== fromCur ? toCurRaw : CURS.find(function(c){ return c !== fromCur; });

                const sell = parseFloat(sellAmt) || 0;
                const rt = parseFloat(rate) || 0;
                const buy = sell > 0 && rt > 0 ? sell * rt : 0;
                const available = ledgers && ledgers[fromCur] ? ledgers[fromCur].balance : 0;
                const insufficient = sell > 0 && sell > available + 0.005;

                // ---- Rate sanity check (catches a rate typed upside-down, e.g. 1570 for "1 IQD = ? USD") ----
                // Reference = this employee's own recent exchange of the same pair, else (for IQD pairs) a broad
                // band of 500-5000 IQD per 1 unit of the other currency.
                const rateCheck = (function() {
                  if (!(rt > 0) || fromCur === toCur) return null;
                  let ref = 0;
                  (recentFx || []).slice().sort(function(a, b){ return a.date > b.date ? -1 : 1; }).some(function(a) {
                   const fx = parseFxTag(a.reason);
                   if (!fx || !(parseFloat(fx.rate) > 0)) return false;
                   if (fx.from === fromCur && fx.to === toCur) { ref = parseFloat(fx.rate); return true; }
                   if (fx.from === toCur && fx.to === fromCur) { ref = 1 / parseFloat(fx.rate); return true; }
                   return false;
                  });
                  const within = function(r) {
                   if (ref) return r / ref > 0.5 && r / ref < 2;
                   const iqd = fromCur === 'IQD' ? 1 / r : (toCur === 'IQD' ? r : null);
                   return iqd === null ? true : (iqd >= 500 && iqd <= 5000);
                  };
                  if (within(rt)) return null;
                  const flipped = 1 / rt;
                  return { flipped: within(flipped) ? parseFloat(flipped.toPrecision(6)) : 0, usedHistory: !!ref };
                })();

                const submit = async function() {
                  if (fromCur === toCur) { alert('Sell and buy currencies must be different.'); return; }
                  if (!(sell > 0)) { alert('Enter an amount to sell.'); return; }
                  if (!(rt > 0)) { alert('Enter an exchange rate.'); return; }
                  if (rateCheck && rateCheck.flipped) { alert('The rate looks upside-down. The rate means: 1 ' + fromCur + ' = ? ' + toCur + '.\n\nDid you mean ' + rateCheck.flipped + '? Please correct it before recording the exchange.'); return; }
                  if (rateCheck && !window.confirm('⚠️ The rate you entered looks unusual compared with ' + (rateCheck.usedHistory ? 'your recent exchanges' : 'normal IQD rates') + '.\n\nRecord this exchange anyway?')) return;
                  if (insufficient && !window.confirm('Your ' + fromCur + ' account only holds ' + fmt2(available) + '. Record this exchange anyway?')) return;
                  const buyRounded = parseFloat(buy.toFixed(2));
                  const sellRounded = parseFloat(sell.toFixed(2));
                  if (!window.confirm('Exchange:\n\nSELL  ' + getCurrencySymbol(fromCur) + fmt2(sellRounded) + ' (' + fromCur + ')\nBUY   ' + getCurrencySymbol(toCur) + fmt2(buyRounded) + ' (' + toCur + ')\nRate  1 ' + fromCur + ' = ' + rt + ' ' + toCur + '\n\nConfirm?')) return;
                  setSaving(true);
                  try {
                   const reason = buildFxTag(fromCur, toCur, rt, sellRounded, buyRounded) + (note ? ' ' + note : '');
                   const res = await apiCall(API_ENDPOINTS.adjustments, {
                  method: 'POST',
                  body: JSON.stringify({
                   employeeId: employeeId,
                   type: 'account_credit',
                   // The backend requires a non-zero amount; the real sell/buy figures live in the
                   // tag. Every place that sums account_credit amounts now explicitly excludes
                   // FX-tagged records, so this value is never double-counted as a generic credit.
                   // The database column holds at most 99,999,999.99, so a larger sell (e.g. hundreds of
                   // millions of IQD) is sent as a 0.01 placeholder instead of overflowing it.
                   amount: sellRounded > 99999999.99 ? 0.01 : sellRounded,
                   reason: reason,
                   date: new Date().toISOString().split('T')[0],
                   hours: null
                  })
                   });
                   if (res && res.success === false) throw new Error(res.error || 'API error');
                   await loadAdjustmentsFromAPI();
                   setSellAmt(''); setRate(''); setNote(''); setOpen(false);
                   clearFxDraft(employeeId); draftRef.current = {};
                  } catch(e) { alert('Failed to record exchange: ' + e.message); }
                  setSaving(false);
                };

                // Open / Cancel: the form only closes (and forgets what was typed) when the employee asks it to.
                const toggleOpen = function() {
                  if (open) {
                   setSellAmtState(''); setRateState(''); setNoteState(''); setFromCurState('USD'); setToCurState('IQD'); setOpenState(false);
                   clearFxDraft(employeeId); draftRef.current = {};
                  } else {
                   setOpen(true);
                  }
                };

                const fc = 'w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-400';

                return (
                  <div className="bg-white rounded-xl shadow p-5 mb-6">
                   <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                   <DollarSign className="w-5 h-5 text-sky-600" />Currency Exchange
                  </h2>
                  <button onClick={toggleOpen} className="bg-sky-600 text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-sky-700">
                   {open ? 'Cancel' : 'New Exchange'}
                  </button>
                   </div>
                   {open && (
                  <div className="mt-4 space-y-3 bg-sky-50 border border-sky-200 rounded-lg p-4">
                   <div className="grid grid-cols-2 gap-3">
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Sell from</label>
                   <select value={fromCur} onChange={function(e){ const v = e.target.value; if (v === toCur) setToCur(fromCur); setFromCur(v); }} className={fc}>
                  {CURS.map(function(c){ return <option key={c} value={c}>{getCurrencySymbol(c)} {c}</option>; })}
                   </select>
                   <p className="text-[11px] mt-1 text-gray-500">Available: {getCurrencySymbol(fromCur)}{fmt2(available)}</p>
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Buy into</label>
                   <select value={toCur} onChange={function(e){ setToCur(e.target.value); }} className={fc}>
                  {CURS.filter(function(c){ return c !== fromCur; }).map(function(c){ return <option key={c} value={c}>{getCurrencySymbol(c)} {c}</option>; })}
                   </select>
                  </div>
                   </div>
                   <div className="grid grid-cols-2 gap-3">
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Amount to sell ({fromCur}) *</label>
                   <input type="number" min="0" step="0.01" value={sellAmt} onChange={function(e){ setSellAmt(e.target.value); }} placeholder="0.00" className={fc} />
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Rate (1 {fromCur} = ? {toCur}) *</label>
                   <input type="number" min="0" step="any" value={rate} onChange={function(e){ setRate(e.target.value); }} placeholder="0.00" className={fc} />
                  </div>
                   </div>
                   {fromCur === 'IQD' && (
                  <p className="text-[11px] text-gray-500">Tip: the rate is how many {toCur} you get for <b>1 IQD</b>. For example, if 1 {toCur} = 1570 IQD, enter 0.000637.</p>
                   )}
                   {rateCheck && (
                  <div className="text-xs bg-red-50 border border-red-300 text-red-700 rounded-lg px-3 py-2">
                   <p className="font-semibold">⚠️ {rateCheck.flipped ? 'This rate looks upside-down.' : 'This rate looks unusual.'}</p>
                   <p className="mt-0.5">The rate means 1 {fromCur} = ? {toCur}.{rateCheck.flipped ? ' Did you mean ' + rateCheck.flipped + '?' : ' Please double-check it.'}</p>
                   {rateCheck.flipped > 0 && <button onClick={function(){ setRate(String(rateCheck.flipped)); }} className="mt-1.5 px-3 py-1 bg-red-600 text-white rounded font-semibold">Use {rateCheck.flipped}</button>}
                  </div>
                   )}
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Note (optional)</label>
                  <input type="text" value={note} onChange={function(e){ setNote(e.target.value); }} placeholder="e.g. exchanged at Erbil bazaar" className={fc} />
                   </div>
                   {buy > 0 && (
                  <div className="bg-white border-2 border-sky-300 rounded-lg p-3 text-center">
                   <p className="text-xs text-gray-500 mb-1">You will receive</p>
                   <p className="text-2xl font-bold text-sky-700">{getCurrencySymbol(toCur)}{fmt2(buy)}</p>
                   <p className="text-[11px] text-gray-500 mt-1">
                  −{getCurrencySymbol(fromCur)}{fmt2(sell)} from {fromCur} &nbsp;·&nbsp; +{getCurrencySymbol(toCur)}{fmt2(buy)} to {toCur}
                   </p>
                  </div>
                   )}
                   {insufficient && <p className="text-xs text-red-600 font-semibold">⚠️ Exceeds your available {fromCur} balance ({getCurrencySymbol(fromCur)}{fmt2(available)}).</p>}
                   <button onClick={submit} disabled={saving || !(sell > 0) || !(rt > 0)}
                  className={'w-full py-2.5 rounded-lg font-semibold text-sm ' + (saving || !(sell>0) || !(rt>0) ? 'bg-gray-300 text-gray-500' : 'bg-sky-600 text-white hover:bg-sky-700')}>
                  {saving ? 'Recording…' : 'Record Exchange'}
                   </button>
                  </div>
                   )}
                   {(recentFx || []).length > 0 && (
                  <div className="mt-4">
                   <p className="text-xs font-semibold text-gray-500 mb-2">Recent exchanges</p>
                   <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {[...recentFx].sort(function(a,b){ return a.date > b.date ? -1 : 1; }).map(function(a) {
                   const fx = parseFxTag(a.reason);
                   if (!fx) return null;
                   return (
                  <div key={a.id} className="flex items-center justify-between text-xs bg-gray-50 rounded-lg px-3 py-2">
                   <div>
                  <span className="font-semibold text-amber-700">−{getCurrencySymbol(fx.from)}{fmt2(fx.sell)}</span>
                  <span className="text-gray-400 mx-1.5">→</span>
                  <span className="font-semibold text-sky-700">+{getCurrencySymbol(fx.to)}{fmt2(fx.buy)}</span>
                  <span className="text-gray-400 ml-2">@ {fx.rate}</span>
                   </div>
                   <span className="text-gray-400">{new Date(a.date).toLocaleDateString('en-GB',{day:'2-digit',month:'short'})}</span>
                  </div>
                   );
                  })}
                   </div>
                  </div>
                   )}
                  </div>
                );
            };

            const AgentReport = ({ onClose, visibleEmployees: visEmp, onRefresh, persistedState, onStateChange, agentCollections, agents, apiCall, API_ENDPOINTS, hasPermission, getCurrencySymbol, resolveEmployeeCurrency, loadAgentCollectionsFromAPI, branchList }) => {
                const today = new Date().toISOString().split('T')[0];
                const mk = (k) => (v) => onStateChange && onStateChange(function(s){return{...s,[k]:typeof v==='function'?v(s[k]):v};});
                // This modal has its OWN scrollable container (the outer overflow-y-auto div),
                // separate from window scroll. Background reloads (polling, Add Collection,
                // Generate Report) update state and re-render this modal, which was resetting
                // its internal scrollTop to 0. Track it here and restore after each re-render.
                const modalScrollRef = React.useRef(null);
                const modalScrollY = React.useRef(0);
                const handleModalScroll = (e) => { modalScrollY.current = e.target.scrollTop; };
                React.useLayoutEffect(() => {
                  const el = modalScrollRef.current;
                  if (el && Math.abs(el.scrollTop - modalScrollY.current) > 2) {
                   el.scrollTop = modalScrollY.current;
                  }
                });
                const adjAmountRef = React.useRef(null);
                const adjHoursRef = React.useRef(null);
                const adjReasonRef = React.useRef(null);
                const fromDate = persistedState ? persistedState.fromDate : today.slice(0,8)+'01'; const setFromDate = mk('fromDate');
                const toDate = persistedState ? persistedState.toDate : today; const setToDate = mk('toDate');
                const empFilter = persistedState ? persistedState.empFilter : ''; const setEmpFilter = mk('empFilter');
                const branchFilter = persistedState ? persistedState.branchFilter : ''; const setBranchFilter = mk('branchFilter');
                const countryFilter = persistedState ? persistedState.countryFilter : ''; const setCountryFilter = mk('countryFilter');
                const agentFilter = persistedState ? persistedState.agentFilter : ''; const setAgentFilter = mk('agentFilter');
                const typeFilter = (persistedState && persistedState.typeFilter) || ''; const setTypeFilter = mk('typeFilter');
                const reportData = persistedState ? persistedState.reportData : null; const setReportData = mk('reportData');
                const [editingId, setEditingId] = useState(null);
                const [editVals, setEditVals] = useState({});
                const [savingId, setSavingId] = useState(null);
                const showAddForm = persistedState ? persistedState.showAddForm : false;
                const setShowAddForm = mk('showAddForm');
                // addForm fields stay in LOCAL state/refs so typing doesn't trigger a root
                // re-render on every keystroke (that was breaking input focus — see AgentManager).
                // BUT: the ADMIN DASHBOARD parent screen is still remounted by background polls,
                // which wipes any purely-local state a few seconds after the fact. To survive that
                // without breaking typing, each field initializes from the last-synced value in
                // root state (persistedState.addDraft) and re-syncs on blur (not on every keystroke) —
                // so a poll hitting between fields never loses more than the field being actively typed.
                const draft = (persistedState && persistedState.addDraft) || {};
                const syncDraft = function(patch) {
                  onStateChange && onStateChange(function(s){ return {...s, addDraft: Object.assign({}, s.addDraft, patch)}; });
                };
                const [addEmpId, setAddEmpId] = useState(draft.empId || '');
                const [addAgentId, setAddAgentId] = useState(draft.agentId || '');
                const [addDate, setAddDate] = useState(draft.date || new Date().toISOString().split('T')[0]);
                const addFromRef = React.useRef(null);
                const addToRef = React.useRef(null);
                const addCollectedRef = React.useRef(null);
                const addPaidRef = React.useRef(null);
                const addBankRef = React.useRef(null);
                const addNotesRef = React.useRef(null);
                // Populate the ref-based fields from the draft once, right after the form's DOM
                // nodes exist (they don't support a React "defaultValue that updates" pattern).
                React.useEffect(function() {
                  if (!showAddForm) return;
                  if (addFromRef.current && draft.fromCode) addFromRef.current.value = draft.fromCode;
                  if (addToRef.current && draft.toCode) addToRef.current.value = draft.toCode;
                  if (addCollectedRef.current && draft.collected) addCollectedRef.current.value = draft.collected;
                  if (addPaidRef.current && draft.paid) addPaidRef.current.value = draft.paid;
                  if (addBankRef.current && draft.bank) addBankRef.current.value = draft.bank;
                  if (addNotesRef.current && draft.notes) addNotesRef.current.value = draft.notes;
                  // eslint-disable-next-line react-hooks/exhaustive-deps
                }, [showAddForm]);
                const [addSaving, setAddSaving] = useState(false);

                React.useEffect(function() {
                  const handleEsc = function(e) { if (e.key === 'Escape') onClose(); };
                  window.addEventListener('keydown', handleEsc);
                  return function() { window.removeEventListener('keydown', handleEsc); };
                }, []);

                const handleDeleteCollection = async function(col) {
                  if (!window.confirm('Delete this collection record for ' + col.employeeName + ' on ' + col.date + '? This cannot be undone.')) return;
                  try {
                   await apiCall(API_ENDPOINTS.agentCollections + '/' + col.id, { method: 'DELETE' });
                   // Remove from local report view immediately
                   setReportData(function(prev) { return prev ? prev.filter(function(c) { return c.id !== col.id; }) : prev; });
                   // Sync parent agentCollections state so report stays correct on re-open
                   if (onRefresh) await onRefresh();
                  } catch(e) { alert('Unable to delete the record: ' + e.message); }
                };

                // Bank payment approval — purely a "this transfer has been verified/received" flag.
                // Persisted via a [BANK_OK] marker in the record's notes so it survives without any
                // DB schema change, and is intentionally NOT factored into any accounting totals.
                const BANK_OK_TAG = '[BANK_OK]';
                // AgentReport is declared outside EmployeeTimesheetApp's scope, so it has
                // no closure access to the app's MULTI_CURRENCIES constant (that's also why
                // getCurrencySymbol/resolveEmployeeCurrency above are passed in as props).
                // Local copy, same 4 currencies, for the collection-currency dropdown below.
                const COLLECTION_CURRENCIES = ['IQD', 'USD', 'GBP', 'EUR'];
                const isBankApproved = function(col) { return (col.notes || '').indexOf(BANK_OK_TAG) !== -1; };
                const cleanNote = function(notes) { return (notes || '').replace(BANK_OK_TAG, '').trim(); };

                const toggleBankApproved = async function(col) {
                  const currentlyApproved = isBankApproved(col);
                  const base = cleanNote(col.notes);
                  const newNotes = currentlyApproved ? base : (base ? base + ' ' + BANK_OK_TAG : BANK_OK_TAG);
                  // optimistic UI update
                  setReportData(function(prev) { return prev ? prev.map(function(c) { return c.id === col.id ? Object.assign({}, c, { notes: newNotes }) : c; }) : prev; });
                  try {
                   await apiCall(API_ENDPOINTS.agentCollections + '/' + col.id, { method: 'PUT', body: JSON.stringify({ notes: newNotes }) });
                   if (onRefresh) await onRefresh();
                  } catch(e) {
                   // revert on failure
                   setReportData(function(prev) { return prev ? prev.map(function(c) { return c.id === col.id ? Object.assign({}, c, { notes: col.notes }) : c; }) : prev; });
                   alert('Unable to update the bank approval: ' + e.message);
                  }
                };

                const handleAddCollection = async function() {
                  if (!addEmpId || !addAgentId) { alert('Please select an employee and an agent.'); return; }
                  if (!addDate) { alert('Please select a date.'); return; }
                  setAddSaving(true);
                  try {
                   const payload = {
                  employeeId: parseInt(addEmpId),
                  agentId: parseInt(addAgentId),
                  date: addDate,
                  fromCode: addFromRef.current ? addFromRef.current.value : '',
                  toCode: addToRef.current ? addToRef.current.value : '',
                  amountCollected: parseFloat(addCollectedRef.current ? addCollectedRef.current.value : '') || 0,
                  amountPaid: parseFloat(addPaidRef.current ? addPaidRef.current.value : '') || 0,
                  bankAmount: parseFloat(addBankRef.current ? addBankRef.current.value : '') || 0,
                  boxesQty: 0,
                  // Always the SELECTED EMPLOYEE's own currency (e.g. EUR for a Netherlands
                  // driver) — never the admin's own account currency. Previously this field
                  // was omitted entirely, so the backend silently defaulted it to GBP no
                  // matter who the admin was recording the collection for.
                  currency: resolveEmployeeCurrency(visEmp.find(function(e) { return e.id === parseInt(addEmpId); })),
                  notes: addNotesRef.current ? addNotesRef.current.value : ''
                   };
                   console.log('[AddCollection] POST payload:', payload);
                   const resp = await apiCall(API_ENDPOINTS.agentCollections, { method: 'POST', body: JSON.stringify(payload) });
                   console.log('[AddCollection] Server response:', resp);
                   if (!resp || (resp.success === false)) throw new Error((resp && resp.error) || 'Server rejected the record');

                   // Refresh global state for other parts of the app
                   if (onRefresh) await onRefresh();

                   // Fetch the freshest list DIRECTLY and pass to generateReport — avoids stale closure of agentCollections
                   const refreshed = await apiCall(API_ENDPOINTS.agentCollections);
                   console.log('[AddCollection] Fresh fetch returned', refreshed.collections ? refreshed.collections.length : 0, 'collections');
                   const freshList = refreshed.success ? (refreshed.collections || []).map(function(c){return{
                  id: c.Id, employeeId: c.EmployeeId,
                  employeeName: (c.FirstName||'') + ' ' + (c.LastName||''),
                  employeeCode: c.EmployeeCode||'',
                  agentId: c.AgentId, agentCode: c.AgentCode||'', agentCity: c.City||'',
                  date: (c.Date||'').split('T')[0],
                  fromCode: c.FromCode||'', toCode: c.ToCode||'',
                  amountCollected: parseFloat(c.AmountCollected||0),
                  amountPaid: parseFloat(c.AmountPaid||0),
                  bankAmount: parseFloat(c.BankAmount||0),
                  boxesQty: parseInt(c.BoxesQty||0),
                  currency: c.Currency||'GBP',
                  notes: c.Notes||''
                   };}) : [];

                   // Find the new record in the fresh list to confirm DB persistence
                   const newRecord = freshList.find(function(r){
                  return r.employeeId === payload.employeeId
                   && r.agentId === payload.agentId
                   && r.date === payload.date
                   && Math.abs(r.amountCollected - payload.amountCollected) < 0.01;
                   });
                   console.log('[AddCollection] New record found in fresh list:', newRecord);

                   // Auto-widen date filter if the new record is outside the current window
                   let needsWiden = false;
                   if (payload.date < fromDate) { setFromDate(payload.date); needsWiden = true; }
                   if (payload.date > toDate)   { setToDate(payload.date);   needsWiden = true; }

                   const filtered = generateReport(freshList);

                   const savedFor = visEmp.find(function(e){return e.id===parseInt(addEmpId);});
                   const empName = savedFor ? (savedFor.firstName + ' ' + savedFor.lastName) : 'employee';
                   const savedAgent = agents.find(function(a){return (a.Id||a.id) === parseInt(addAgentId);});
                   const agentLabel = savedAgent ? ((savedAgent.AgentCode||savedAgent.agentCode) + ' (' + (savedAgent.City||savedAgent.city) + ')') : 'unknown agent (ID ' + addAgentId + ')';

                   // Reset form
                   setAddEmpId(''); setAddAgentId(''); setAddDate(new Date().toISOString().split('T')[0]);
                   syncDraft({ empId:'', agentId:'', date:new Date().toISOString().split('T')[0], fromCode:'', toCode:'', collected:'', paid:'', bank:'', notes:'' });
                   [addFromRef, addToRef, addCollectedRef, addPaidRef, addBankRef, addNotesRef].forEach(function(r){ if(r.current) r.current.value = ''; });
                   setShowAddForm(false);

                   const widenedMsg = needsWiden ? '\n\n📅 The date filter has been widened to include ' + payload.date + '.' : '';
                   alert('✅ Collection saved:\n\nEmployee: ' + empName + '\nAgent: ' + agentLabel + '\nDate: ' + payload.date + '\n\nReport refreshed (' + filtered.length + ' records visible).' + widenedMsg);
                  } catch(e) { alert('❌ Unable to save the collection record: ' + e.message); }
                  setAddSaving(false);
                };

                const startEdit = function(col) {
                  setEditingId(col.id);
                  const _colEmpForEdit = visEmp.find(function(e){ return e.id === col.employeeId; });
                  setEditVals({ date: col.date, fromCode: col.fromCode, toCode: col.toCode, amountCollected: col.amountCollected, amountPaid: col.amountPaid, bankAmount: col.bankAmount || 0, boxesQty: col.boxesQty, currency: col.currency || (_colEmpForEdit ? resolveEmployeeCurrency(_colEmpForEdit) : 'GBP') });
                };

                const saveEdit = async function(col) {
                  setSavingId(col.id);
                  try {
                   const data = await apiCall(API_ENDPOINTS.agentCollections + '/' + col.id, {
                  method: 'PUT',
                  body: JSON.stringify({
                   date: editVals.date || col.date,
                   fromCode: editVals.fromCode,
                   toCode: editVals.toCode,
                   amountCollected: parseFloat(editVals.amountCollected) || 0,
                   amountPaid: parseFloat(editVals.amountPaid) || 0,
                   bankAmount: parseFloat(editVals.bankAmount) || 0,
                   boxesQty: parseInt(editVals.boxesQty) || 0,
                   currency: editVals.currency,
                   notes: col.notes
                  })
                   });
                   if (data.success) {
                  await loadAgentCollectionsFromAPI();
                  setEditingId(null);
                  setReportData(null);
                   } else alert('Unable to complete the request: ' + data.error);
                  } catch(e) { alert('Unable to complete the request: ' + e.message); }
                  setSavingId(null);
                };

                const generateReport = function(overrideList) {
                  const source = Array.isArray(overrideList) ? overrideList : agentCollections;
                  const reasons = [];
                  const filtered = source.filter(function(c) {
                   const emp = visEmp.find(function(e) { return e.id === c.employeeId; });
                   if (!emp) { reasons.push({id:c.id, why:'no matching employee', employeeId:c.employeeId}); return false; }
                   if (empFilter && c.employeeId !== parseInt(empFilter)) { reasons.push({id:c.id, why:'employee filter mismatch'}); return false; }
                   if (branchFilter && !(emp.branches||[]).includes(branchFilter)) { reasons.push({id:c.id, why:'branch filter mismatch', empBranches:emp.branches}); return false; }
                   if (countryFilter && emp.country !== countryFilter) { reasons.push({id:c.id, why:'country filter mismatch'}); return false; }
                   if (agentFilter && c.agentCode !== agentFilter) { reasons.push({id:c.id, why:'agent filter mismatch'}); return false; }
                   if (typeFilter) {
                  const hasBank = (c.bankAmount || 0) > 0;
                  const ok = typeFilter === 'bank' ? hasBank
                   : typeFilter === 'bank_pending' ? (hasBank && !isBankApproved(c))
                   : typeFilter === 'bank_approved' ? (hasBank && isBankApproved(c))
                   : typeFilter === 'cash' ? !hasBank
                   : typeFilter === 'paid_agent' ? ((c.amountPaid || 0) > 0)
                   : true;
                  if (!ok) { reasons.push({id:c.id, why:'payment type filter mismatch'}); return false; }
                   }
                   if (!(c.date >= fromDate && c.date <= toDate)) { reasons.push({id:c.id, why:'date outside filter', date:c.date, fromDate, toDate}); return false; }
                   return true;
                  }).sort(function(a,b) { return a.date < b.date ? -1 : 1; });
                  console.log('[generateReport] Source:', source.length, 'Filtered:', filtered.length, 'Excluded:', reasons);
                  setReportData(filtered);
                  return filtered;
                };

                const exportCSV = function() {
                  if (!reportData) return;
                  let csv = 'Employee ID,Employee Name,Date,Agent Code,City,From Code,To Code,Amount Collected,Amount Paid,Currency\n';
                  reportData.forEach(function(c) {
                   csv += '"'+c.employeeCode+'","'+c.employeeName+'","'+c.date+'","'+c.agentCode+'","'+c.agentCity+'","'+c.fromCode+'","'+c.toCode+'",'+c.amountCollected.toFixed(2)+','+c.amountPaid.toFixed(2)+','+c.boxesQty+',"'+c.currency+'"\n';
                  });
                  const blob = new Blob([csv], { type: 'text/csv' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url; a.download = 'agent_collection_report_' + fromDate + '_' + toDate + '.csv'; a.click();
                };

                const totalCollected = reportData ? reportData.reduce(function(s,c) { return s+c.amountCollected; }, 0) : 0;
                const totalPaid = reportData ? reportData.reduce(function(s,c) { return s+c.amountPaid; }, 0) : 0;
                // All collections in a branch/country report share one currency. Derive it from the
                // employee's country of operation (source of truth), so totals match the rows even if
                // a collection's stored currency is stale.
                const _curEmp = empFilter
                  ? visEmp.find(function(e){ return e.id === parseInt(empFilter); })
                  : (reportData && reportData.length > 0 ? visEmp.find(function(e){ return e.id === reportData[0].employeeId; }) : null);
                const reportCurrency = _curEmp
                  ? resolveEmployeeCurrency(_curEmp)
                  : ((reportData && reportData.length > 0 && reportData[0].currency) ? reportData[0].currency : 'GBP');

                // ── Sequence-gap detection ──────────────────────────────────────
                // For each agent, the shipment codes follow a prefix+number pattern (e.g. CV10..CV18).
                // We collect every covered number from each record's From..To range, then look for
                // missing numbers within the agent's overall min..max span. Gaps usually mean a
                // collection was skipped/lost and should be investigated.
                const parseCode = function(code) {
                  if (!code) return null;
                  const m = String(code).trim().match(/^(.*?)(\d+)\s*$/); // prefix + trailing number
                  if (!m) return null;
                  return { prefix: (m[1]||'').toUpperCase().replace(/\s+$/,''), num: parseInt(m[2], 10), width: m[2].length };
                };
                const sequenceGaps = (function() {
                  if (!reportData || reportData.length === 0) return [];
                  // Group covered numbers by agentCode + code-prefix.
                  const groups = {};
                  reportData.forEach(function(c) {
                   const f = parseCode(c.fromCode); const t = parseCode(c.toCode);
                   if (!f && !t) return;
                   // Use whichever parses; if both, they should share a prefix.
                   const base = f || t;
                   const key = c.agentCode + '||' + base.prefix;
                   if (!groups[key]) groups[key] = { agentCode: c.agentCode, agentCity: c.agentCity, prefix: base.prefix, width: base.width, covered: new Set(), ranges: [] };
                   const lo = f ? f.num : t.num;
                   const hi = t ? t.num : f.num;
                   const a = Math.min(lo, hi), b = Math.max(lo, hi);
                   groups[key].ranges.push({ from: c.fromCode, to: c.toCode, date: c.date, id: c.id });
                   for (let n = a; n <= b; n++) groups[key].covered.add(n);
                  });
                  const out = [];
                  Object.keys(groups).forEach(function(key) {
                   const g = groups[key];
                   const nums = Array.from(g.covered).sort(function(x,y){return x-y;});
                   if (nums.length < 2) return;
                   const min = nums[0], max = nums[nums.length-1];
                   const missing = [];
                   for (let n = min; n <= max; n++) { if (!g.covered.has(n)) missing.push(n); }
                   if (missing.length > 0) {
                  // Compress consecutive missing numbers into ranges for a tidy message.
                  const segments = [];
                  let segStart = missing[0], prev = missing[0];
                  for (let i = 1; i < missing.length; i++) {
                   if (missing[i] === prev + 1) { prev = missing[i]; }
                   else { segments.push([segStart, prev]); segStart = missing[i]; prev = missing[i]; }
                  }
                  segments.push([segStart, prev]);
                  const pad = function(n){ return g.width > 1 ? String(n).padStart(g.width,'0') : String(n); };
                  const label = segments.map(function(s){ return s[0]===s[1] ? (g.prefix+pad(s[0])) : (g.prefix+pad(s[0])+'–'+g.prefix+pad(s[1])); }).join(', ');
                  out.push({ agentCode: g.agentCode, agentCity: g.agentCity, prefix: g.prefix, missingCount: missing.length, label: label, rangeText: g.prefix+pad(min)+' → '+g.prefix+pad(max) });
                   }
                  });
                  return out;
                })();
                // Agent codes that have a gap — used to highlight their rows.
                const gapAgents = new Set(sequenceGaps.map(function(x){ return x.agentCode; }));

                // Flag agents who normally appear in this report but have ZERO collections in the
                // most recent COMPLETE week (Monday–Sunday) within the selected date range — a
                // sign they've gone quiet and may need checking on.
                const missingWeekAgents = (function() {
                  if (!reportData || reportData.length === 0) return { agents: [], weekFrom: null, weekTo: null };
                  // Don't evaluate a week that hasn't finished yet — cap at today.
                  const rangeEnd = toDate < today ? toDate : today;
                  const endDt = new Date(rangeEnd);
                  const dow = endDt.getDay(); // 0=Sun..6=Sat
                  const lastSunday = new Date(endDt);
                  lastSunday.setDate(lastSunday.getDate() - dow);
                  const lastMonday = new Date(lastSunday);
                  lastMonday.setDate(lastMonday.getDate() - 6);
                  const weekFrom = lastMonday.toISOString().split('T')[0];
                  const weekTo = lastSunday.toISOString().split('T')[0];
                  // The report has to actually cover that whole week for this check to be meaningful.
                  if (weekFrom < fromDate) return { agents: [], weekFrom: null, weekTo: null };

                  const agentCity = {};
                  reportData.forEach(function(c) { if (!agentCity[c.agentCode]) agentCity[c.agentCode] = c.agentCity; });
                  const allAgentCodes = Object.keys(agentCity);
                  const activeThisWeek = new Set(reportData.filter(function(c){ return c.date >= weekFrom && c.date <= weekTo; }).map(function(c){ return c.agentCode; }));
                  const missing = allAgentCodes.filter(function(code){ return !activeThisWeek.has(code); }).sort();
                  return {
                   agents: missing.map(function(code){ return { agentCode: code, agentCity: agentCity[code] }; }),
                   weekFrom: weekFrom, weekTo: weekTo
                  };
                })();

                return (
                  <div ref={modalScrollRef} onScroll={handleModalScroll} className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-50 p-4 overflow-y-auto">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl my-8">
                  <div className="sticky top-0 z-10 bg-white rounded-t-2xl p-6 border-b border-gray-200 flex justify-between items-center">
                   <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2"><Truck className="w-7 h-7 text-orange-600" />Agent Collection Report</h2>
                   <button onClick={onClose} className="bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-600 px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition"><X className="w-4 h-4" />Close</button>
                  </div>
                  <div className="p-6 border-b border-gray-100 flex flex-wrap gap-3 items-end">
                   <div><label className="block text-xs font-semibold text-gray-600 mb-1">Start Date</label><input type="date" value={fromDate} onChange={function(e) { setFromDate(e.target.value); }} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" /></div>
                   <div><label className="block text-xs font-semibold text-gray-600 mb-1">End Date</label><input type="date" value={toDate} onChange={function(e) { setToDate(e.target.value); }} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" /></div>
                   {branchList.length > 0 && (
                   <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Branch</label>
                   <select value={branchFilter} onChange={function(e) { setBranchFilter(e.target.value); }} className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white">
                   <option value="">All Branches</option>
                   {branchList.map(function(b) { return <option key={b} value={b}>{b}</option>; })}
                   </select>
                   </div>
                   )}
                   {[...new Set(visEmp.filter(function(e){return !e.isAdmin&&e.country;}).map(function(e){return e.country;}))].length > 0 && (
                   <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Country</label>
                   <select value={countryFilter} onChange={function(e) { setCountryFilter(e.target.value); }} className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white">
                   <option value="">All Countries</option>
                   {[...new Set(visEmp.filter(function(e){return !e.isAdmin&&e.country;}).map(function(e){return e.country;}))].sort().map(function(c) { return <option key={c} value={c}>{c}</option>; })}
                   </select>
                   </div>
                   )}
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Employee</label>
                  <SearchableSelect value={empFilter} onChange={function(v) { setEmpFilter(String(v)); }} placeholder="All Employees" searchPlaceholder="Search employee name…"
                   options={[{value:'',label:'All Employees'}].concat(visEmp.filter(function(e) {
                   return !e.isAdmin
                   && (!branchFilter || (e.branches||[]).includes(branchFilter))
                   && (!countryFilter || e.country === countryFilter);
                   }).map(function(e) { var nm=(e.firstName||'')+' '+(e.lastName||''); return {value:String(e.id), label:nm, search:nm}; }))} />
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Agent</label>
                  <SearchableSelect value={agentFilter} onChange={function(v) { setAgentFilter(v); }} placeholder="All Agents" searchPlaceholder="Search agent code or city…"
                   options={(function() {
                  // Union of two sources: agents the employee has actually logged collections
                  // for (history), and agents they're currently ASSIGNED to (from Agent
                  // Management) — otherwise a freshly assigned agent with zero collections
                  // yet is invisible here until their first collection is recorded.
                  const fromHistory = agentCollections
                   .filter(function(c){ return (!empFilter || c.employeeId === parseInt(empFilter)); })
                   .map(function(c){ return c.agentCode; })
                   .filter(Boolean);
                  const fromAssignment = empFilter
                   ? agents.filter(function(a){ return (a.assignedEmployees||[]).some(function(emp){ return emp.id === parseInt(empFilter); }); }).map(function(a){ return a.agentCode; })
                   : [];
                  const cityOf = function(code) { const a = agents.find(function(x){ return (x.AgentCode || x.agentCode) === code; }); return a ? (a.City || a.city || '') : ''; };
                  return [{ value: '', label: 'All Agents' }].concat(Array.from(new Set(fromHistory.concat(fromAssignment)))
                   .sort()
                   .map(function(code) { return { value: code, label: code, search: code + ' ' + cityOf(code) }; }));
                   })()} />
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Payment Type</label>
                  <select value={typeFilter} onChange={function(e){ setTypeFilter(e.target.value); }} className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white">
                   <option value="">All Payments</option>
                   <option value="bank">Bank transfers only</option>
                   <option value="bank_pending">Bank – awaiting approval</option>
                   <option value="bank_approved">Bank – approved</option>
                   <option value="cash">Cash only (no bank transfer)</option>
                   <option value="paid_agent">Paid to agent</option>
                  </select>
                   </div>
                   <button onClick={generateReport} className="bg-orange-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-orange-700 text-sm">Generate Report</button>
                   {reportData && <button onClick={exportCSV} className="bg-green-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-green-700 text-sm">Export CSV</button>}
                   <button type="button" onClick={function(){setShowAddForm(true);}} className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-indigo-700 text-sm flex items-center gap-2">
                  <span className="text-lg leading-none">+</span> Add Collection
                   </button>
                  </div>

                  {showAddForm && (
                  <div ref={function(el){ if(el) el.scrollIntoView({behavior:'smooth', block:'center'}); }} className="mx-6 mb-4 bg-indigo-50 border-2 border-indigo-300 rounded-xl p-5 shadow-lg">
                   <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-indigo-800">📝 Manually Add Collection Record</h3>
                  <button type="button" onClick={function(){setShowAddForm(false);}} className="text-gray-400 hover:text-gray-700 text-lg leading-none">✕</button>
                   </div>
                   <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Employee *</label>
                   <select value={addEmpId} onChange={function(e){setAddEmpId(e.target.value); syncDraft({empId: e.target.value});}} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
                  <option value="">Select employee...</option>
                  {[...visEmp].filter(function(e){return !e.isAdmin;}).sort(function(a,b){return (a.firstName+a.lastName).localeCompare(b.firstName+b.lastName);}).map(function(e){return <option key={e.id} value={e.id}>{e.firstName} {e.lastName}</option>;})}
                   </select>
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Agent *</label>
                   <SearchableSelect value={addAgentId} onChange={function(v){ v = String(v); setAddAgentId(v); syncDraft({agentId: v});}} placeholder="Select agent..." searchPlaceholder="Search agent code or city…"
                   options={[{ value: '', label: 'Select agent...' }].concat([...agents].sort(function(a,b){return (a.AgentCode||a.agentCode||'').localeCompare(b.AgentCode||b.agentCode||'');}).map(function(a){ const code = a.AgentCode||a.agentCode; const city = a.City||a.city||''; return { value: a.Id||a.id, label: code + ' — ' + city, search: code + ' ' + city }; }))} />
                  </div>
                   </div>
                   <div className="grid grid-cols-3 gap-3 mb-3">
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Date *</label>
                   <input type="date" value={addDate} onChange={function(e){setAddDate(e.target.value); syncDraft({date: e.target.value});}} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">From Code</label>
                   <input type="text" ref={addFromRef} defaultValue="" onBlur={function(e){syncDraft({fromCode: e.target.value});}} placeholder="e.g. OX79" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">To Code</label>
                   <input type="text" ref={addToRef} defaultValue="" onBlur={function(e){syncDraft({toCode: e.target.value});}} placeholder="e.g. OX91" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                   </div>
                   <div className="grid grid-cols-4 gap-3 mb-4">
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Cash Collected</label>
                   <input type="number" min="0" step="0.01" ref={addCollectedRef} defaultValue="" onBlur={function(e){syncDraft({collected: e.target.value});}} placeholder="0.00" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Paid to Agent</label>
                   <input type="number" min="0" step="0.01" ref={addPaidRef} defaultValue="" onBlur={function(e){syncDraft({paid: e.target.value});}} placeholder="0.00" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Bank Transfer</label>
                   <input type="number" min="0" step="0.01" ref={addBankRef} defaultValue="" onBlur={function(e){syncDraft({bank: e.target.value});}} placeholder="0.00" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Notes</label>
                   <input type="text" ref={addNotesRef} defaultValue="" onBlur={function(e){syncDraft({notes: e.target.value});}} placeholder="Optional" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                   </div>
                   <div className="flex gap-2">
                  <button type="button" onClick={handleAddCollection} disabled={addSaving} className="px-5 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50">{addSaving?'Saving…':'Save Collection'}</button>
                  <button type="button" onClick={function(){setShowAddForm(false);}} className="px-5 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-200">Cancel</button>
                   </div>
                  </div>
                  )}

                  <div className="p-6">
                   {!reportData ? (
                  <div className="text-center py-16 text-gray-400"><Truck className="w-16 h-16 mx-auto mb-4 opacity-30" /><p>Select a date range and choose Generate Report</p></div>
                   ) : reportData.length === 0 ? (
                  <div className="text-center py-16 text-gray-400"><p>No collection records found for this period</p></div>
                   ) : (
                  <div>
                   <div className="grid grid-cols-2 gap-4 mb-6 max-w-lg">
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center"><p className="text-xs text-green-600 font-semibold uppercase">Total Collected</p><p className="text-2xl font-bold text-green-700 mt-1">{getCurrencySymbol(reportCurrency)}{fmt2(totalCollected)}</p></div>
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center"><p className="text-xs text-red-600 font-semibold uppercase">Total Paid</p><p className="text-2xl font-bold text-red-700 mt-1">{getCurrencySymbol(reportCurrency)}{fmt2(totalPaid)}</p></div>
                   </div>
                   {sequenceGaps.length > 0 && (
                   <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-4 mb-6">
                  <div className="flex items-start gap-2">
                   <span className="text-xl">⚠️</span>
                   <div className="flex-1">
                  <p className="text-sm font-bold text-amber-800">Sequence gaps detected — {sequenceGaps.length} agent{sequenceGaps.length>1?'s':''} with missing shipment numbers</p>
                  <p className="text-xs text-amber-600 mb-2">These numbers fall inside the agent's collected range but were never recorded. Please investigate or add the missing collection records.</p>
                  <div className="space-y-1">
                   {sequenceGaps.map(function(g, i) {
                  return (
                   <div key={i} className="text-sm bg-white/70 rounded-lg px-3 py-2 flex flex-wrap items-center gap-x-2">
                  <span className="font-bold text-amber-900">{g.agentCode}</span>
                  {g.agentCity && <span className="text-xs text-gray-500">({g.agentCity})</span>}
                  <span className="text-gray-600">range {g.rangeText} —</span>
                  <span className="font-semibold text-red-600">missing: {g.label}</span>
                  <span className="text-xs text-gray-400">({g.missingCount} number{g.missingCount>1?'s':''})</span>
                   </div>
                  );
                   })}
                  </div>
                   </div>
                  </div>
                   </div>
                   )}
                   {missingWeekAgents.agents.length > 0 && (
                   <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4 mb-6">
                  <div className="flex items-start gap-2">
                   <span className="text-xl">🚩</span>
                   <div className="flex-1">
                  <p className="text-sm font-bold text-red-800">No collections last week — {missingWeekAgents.agents.length} agent{missingWeekAgents.agents.length>1?'s':''} with zero entries</p>
                  <p className="text-xs text-red-600 mb-2">
                   These agents have collections elsewhere in this report but nothing between {new Date(missingWeekAgents.weekFrom).toLocaleDateString('en-GB',{day:'2-digit',month:'short'})} and {new Date(missingWeekAgents.weekTo).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})} (Mon–Sun). Please verify whether any records are missing.
                  </p>
                  <div className="flex flex-wrap gap-2">
                   {missingWeekAgents.agents.map(function(a, i) {
                  return (
                   <div key={i} className="text-sm bg-white/70 rounded-lg px-3 py-1.5 flex items-center gap-1.5">
                  <span className="font-bold text-red-900">{a.agentCode}</span>
                  {a.agentCity && <span className="text-xs text-gray-500">({a.agentCity})</span>}
                  <span className="text-xs text-red-600">— no entry this week</span>
                   </div>
                  );
                   })}
                  </div>
                   </div>
                  </div>
                   </div>
                   )}
                   <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                   <thead className="bg-orange-50">
                  <tr>{['Employee','Date','Agent','From','To','Cash Collected','Paid to Agent','Bank Transfer','Notes', hasPermission('canManageAgentCollections') ? 'Edit' : ''].filter(Boolean).map(function(h) { return <th key={h} className="px-4 py-3 text-left text-xs font-bold text-orange-700 uppercase tracking-wide">{h}</th>; })}</tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100">
                  {reportData.map(function(col) {
                   const _colEmp = visEmp.find(function(e){ return e.id === col.employeeId; });
                   const sym = getCurrencySymbol(_colEmp ? resolveEmployeeCurrency(_colEmp) : (col.currency || 'GBP'));
                   const isEditing = editingId === col.id;
                   const ic = 'w-20 px-2 py-1 border border-orange-300 rounded text-sm text-center focus:outline-none focus:ring-1 focus:ring-orange-400';
                   return (
                  <tr key={col.id} className={'hover:bg-orange-50 ' + (isEditing ? 'bg-amber-50' : (gapAgents.has(col.agentCode) ? 'bg-amber-50/40 border-l-4 border-amber-400' : ''))}>
                   <td className="px-4 py-3"><div className="font-medium text-gray-800">{col.employeeName}</div><div className="text-xs text-gray-500">{col.employeeCode}</div></td>
                   <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                  {isEditing ? <input type="date" value={editVals.date} onChange={function(e){setEditVals(Object.assign({},editVals,{date:e.target.value}));}} className="px-2 py-1 border border-orange-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-orange-400" /> : new Date(col.date).toLocaleDateString('en-GB')}
                   </td>
                   <td className="px-4 py-3"><span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded-full text-xs font-bold">{col.agentCode}</span><div className="text-xs text-gray-400">{col.agentCity}</div></td>
                   <td className="px-4 py-3 font-semibold text-gray-700">
                  {isEditing ? <input value={editVals.fromCode} onChange={function(e){setEditVals(Object.assign({},editVals,{fromCode:e.target.value}));}} className={ic} /> : (col.fromCode||'—')}
                   </td>
                   <td className="px-4 py-3 font-semibold text-gray-700">
                  {isEditing ? <input value={editVals.toCode} onChange={function(e){setEditVals(Object.assign({},editVals,{toCode:e.target.value}));}} className={ic} /> : (col.toCode||'—')}
                   </td>
                   <td className="px-4 py-3 font-bold text-green-700">
                  {isEditing ? (
                   <div className="flex items-center gap-1">
                  <select value={editVals.currency} onChange={function(e){setEditVals(Object.assign({},editVals,{currency:e.target.value}));}} className="px-1 py-1 border border-orange-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-orange-400">
                   {COLLECTION_CURRENCIES.map(function(c){ return <option key={c} value={c}>{c}</option>; })}
                  </select>
                  <input type="number" value={editVals.amountCollected} onChange={function(e){setEditVals(Object.assign({},editVals,{amountCollected:e.target.value}));}} className={ic} />
                   </div>
                  ) : sym+fmt2(col.amountCollected)}
                   </td>
                   <td className="px-4 py-3 font-bold text-red-600">
                  {isEditing ? <input type="number" value={editVals.amountPaid} onChange={function(e){setEditVals(Object.assign({},editVals,{amountPaid:e.target.value}));}} className={ic} /> : (col.amountPaid > 0 ? sym+col.amountPaid.toFixed(2) : '—')}
                   </td>
                   <td className="px-4 py-3 font-bold text-blue-600">
                  {isEditing ? <input type="number" min="0" step="0.01" value={editVals.bankAmount} onChange={function(e){setEditVals(Object.assign({},editVals,{bankAmount:e.target.value}));}} className={ic} /> : (col.bankAmount > 0 ? (
                   <div className="flex flex-col gap-1">
                  <span className="flex items-center gap-1"><span className="text-xs">🏦</span>{sym}{fmt2((col.bankAmount||0))}</span>
                  {hasPermission('canManageAgentCollections') ? (
                   <label className="flex items-center gap-1 cursor-pointer select-none">
                  <input type="checkbox" checked={isBankApproved(col)} onChange={function(){ toggleBankApproved(col); }} className="w-3.5 h-3.5 accent-green-600" />
                  <span className={'text-xs font-semibold ' + (isBankApproved(col) ? 'text-green-600' : 'text-gray-400')}>{isBankApproved(col) ? '✓ Approved' : 'Approve'}</span>
                   </label>
                  ) : (isBankApproved(col) && <span className="text-xs font-semibold text-green-600">✓ Approved</span>)}
                   </div>
                  ) : <span className="text-gray-300">—</span>)}
                   </td>
                   <td className="px-4 py-3 text-xs text-gray-600 max-w-xs whitespace-normal break-words">{noteText(col.notes) || <span className="text-gray-300">—</span>}</td>
                   {hasPermission('canManageAgentCollections') && (
                  <td className="px-4 py-3">
                   {isEditing ? (
                  <div className="flex gap-1">
                   <button onClick={function(){saveEdit(col);}} disabled={savingId===col.id} className="px-2 py-1 bg-green-600 text-white rounded text-xs font-bold hover:bg-green-700 disabled:opacity-50">{savingId===col.id?'...':'Save'}</button>
                   <button onClick={function(){setEditingId(null);}} className="px-2 py-1 bg-gray-200 text-gray-600 rounded text-xs font-semibold hover:bg-gray-300">Cancel</button>
                  </div>
                   ) : (
                  <div className="flex gap-1">
                   <button onClick={function(){startEdit(col);}} className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-semibold hover:bg-orange-200">Edit</button>
                   {hasPermission('canDeleteAgentCollections') && (
                  <button onClick={function(){handleDeleteCollection(col);}} className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-semibold hover:bg-red-200">Delete</button>
                   )}
                  </div>
                   )}
                  </td>
                   )}
                  </tr>
                   );
                  })}
                  <tr className="bg-orange-50 font-bold border-t-2 border-orange-200">
                   <td colSpan="5" className="px-4 py-3 text-right text-gray-700 uppercase text-xs tracking-wide">TOTAL</td>
                   <td className="px-4 py-3 text-green-700">{getCurrencySymbol(reportCurrency)}{fmt2(totalCollected)}</td>
                   <td className="px-4 py-3 text-red-600">{getCurrencySymbol(reportCurrency)}{fmt2(totalPaid)}</td>
                   <td className="px-4 py-3 text-blue-600">{getCurrencySymbol(reportCurrency)}{fmt2((reportData.reduce(function(s,c){return s+(c.bankAmount||0);},0)))}</td>
                   <td></td>
                   {hasPermission('canManageAgentCollections') && <td></td>}
                  </tr>
                   </tbody>
                  </table>
                   </div>
                  </div>
                   )}
                  </div>
                   </div>
                  </div>
                );
            };


            const AgentManager = ({ onClose, visibleEmployees: visEmp, employees, currentUser, apiCall, API_ENDPOINTS, agents, loadAgentsFromAPI, isAgentVisible, persistedState, onStateChange }) => {
                const drivers = (visEmp || employees).filter(function(e) { return !e.isAdmin; });
                // Internal modal scroll preservation (see AgentReport for full explanation).
                const modalScrollRef = React.useRef(null);
                const modalScrollY = React.useRef(0);
                const handleModalScroll = (e) => { modalScrollY.current = e.target.scrollTop; };
                React.useLayoutEffect(() => {
                  const el = modalScrollRef.current;
                  if (el && Math.abs(el.scrollTop - modalScrollY.current) > 2) {
                   el.scrollTop = modalScrollY.current;
                  }
                });
                const mk = (k) => (v) => onStateChange && onStateChange(function(s){return{...s,[k]:typeof v==='function'?v(s[k]):v};});
                const emptyForm = { agentCode: '', city: '', country: '', notes: '' };
                // Form and search stay LOCAL (not persisted to root state): they change on every
                // keystroke, and persisting them would trigger a root re-render per character,
                // which remounts this modal every keystroke (AdminDashboard is defined inline and
                // recreated on any root re-render) — that's what broke typing. A background
                // refresh interrupting a half-typed Add Agent form is rare and low-stakes, so it's
                // the right tradeoff versus losing focus on every character.
                const [form, setForm] = useState(emptyForm);
                // All in-progress state below is lifted to the parent (persistedState) so it
                // survives this modal being torn down and recreated by a background data refresh —
                // the same protection already used by the report modals.
                const tab = persistedState ? persistedState.tab : 'list'; const setTab = mk('tab');
                const editAgent = persistedState ? persistedState.editAgent : null; const setEditAgent = mk('editAgent');
                const assignAgent = persistedState ? persistedState.assignAgent : null; const setAssignAgent = mk('assignAgent');
                const assignedIds = persistedState ? persistedState.assignedIds : []; const setAssignedIds = mk('assignedIds');
                const [saving, setSaving] = useState(false);
                const [search, setSearch] = useState('');
                // Bulk multi-agent selection: pick several agent rows, then assign employee(s) to all at once.
                const selectedAgentIds = persistedState ? persistedState.selectedAgentIds : []; const setSelectedAgentIds = mk('selectedAgentIds');
                const bulkAssignOpen = persistedState ? persistedState.bulkAssignOpen : false; const setBulkAssignOpen = mk('bulkAssignOpen');
                const bulkEmployeeIds = persistedState ? persistedState.bulkEmployeeIds : []; const setBulkEmployeeIds = mk('bulkEmployeeIds');
                const [bulkSaving, setBulkSaving] = useState(false);
                const [bulkResultMsg, setBulkResultMsg] = useState(null);

                const countryScopedAgents = agents.filter(function(a) {
                  return isAgentVisible(a.country, currentUser);
                });

                const filteredAgents = countryScopedAgents.filter(function(a) {
                  if (!search.trim()) return true;
                  const q = search.toLowerCase();
                  return a.agentCode.toLowerCase().includes(q) || a.city.toLowerCase().includes(q);
                });

                const allFilteredSelected = filteredAgents.length > 0 && filteredAgents.every(function(a) { return selectedAgentIds.includes(a.id); });
                const toggleSelectAll = function() {
                  const filteredIds = filteredAgents.map(function(a) { return a.id; });
                  if (allFilteredSelected) {
                   setSelectedAgentIds(selectedAgentIds.filter(function(id) { return filteredIds.indexOf(id) === -1; }));
                  } else {
                   setSelectedAgentIds(Array.from(new Set(selectedAgentIds.concat(filteredIds))));
                  }
                };
                const toggleSelectOne = function(id) {
                  setSelectedAgentIds(selectedAgentIds.includes(id) ? selectedAgentIds.filter(function(x) { return x !== id; }) : selectedAgentIds.concat([id]));
                };

                const startEdit = function(a) {
                  setForm({ agentCode: a.agentCode, city: a.city, country: a.country||'', notes: a.notes||'' });
                  setEditAgent(a);
                  setTab('form');
                };

                const handleSave = async function() {
                  if (!form.agentCode.trim() || !form.city.trim()) { alert('Agent code and city are required'); return; }
                  setSaving(true);
                  try {
                   const url = editAgent ? API_ENDPOINTS.agents + '/' + editAgent.id : API_ENDPOINTS.agents;
                   const method = editAgent ? 'PUT' : 'POST';
                   const data = await apiCall(url, { method: method, body: JSON.stringify(form) });
                   if (data.success) { await loadAgentsFromAPI(); setTab('list'); setForm(emptyForm); setEditAgent(null); }
                   else alert('Error: ' + data.error);
                  } catch(e) { alert('Failed: ' + e.message); }
                  setSaving(false);
                };

                const handleDelete = async function(a) {
                  if (!window.confirm('Remove agent ' + a.agentCode + '?')) return;
                  try {
                   await apiCall(API_ENDPOINTS.agents + '/' + a.id, { method: 'DELETE' });
                   await loadAgentsFromAPI();
                  } catch(e) { alert('Failed: ' + e.message); }
                };

                const openAssign = function(a) {
                  setAssignAgent(a);
                  setAssignedIds((a.assignedEmployees || []).map(function(e) { return e.id; }));
                };

                const saveAssign = async function() {
                  try {
                   await apiCall(API_ENDPOINTS.agents + '/' + assignAgent.id + '/assign', { method: 'POST', body: JSON.stringify({ employeeIds: assignedIds }) });
                   await loadAgentsFromAPI();
                   setAssignAgent(null);
                   setBulkResultMsg('Assignments saved for ' + assignAgent.agentCode + '.');
                   setTimeout(function(){ setBulkResultMsg(null); }, 5000);
                  } catch(e) { setBulkResultMsg('Failed: ' + e.message); }
                };

                // Bulk assign: adds the chosen employee(s) to EVERY selected agent, merging with
                // whatever each agent already has (never removes existing assignments).
                const saveBulkAssign = async function() {
                  if (!bulkEmployeeIds.length) { alert('Select at least one employee to assign'); return; }
                  setBulkSaving(true);
                  try {
                   const targets = countryScopedAgents.filter(function(a) { return selectedAgentIds.includes(a.id); });
                   // Send one request at a time, not Promise.all. Firing all agent-assign calls
                   // concurrently risks a last-write-wins race if the backend isn't built for
                   // parallel writes — that's exactly what caused only one agent to end up
                   // actually assigned even though every request reported success.
                   let successCount = 0;
                   const failures = [];
                   for (const a of targets) {
                  const existingIds = (a.assignedEmployees || []).map(function(e) { return e.id; });
                  const merged = Array.from(new Set(existingIds.concat(bulkEmployeeIds)));
                  try {
                   const result = await apiCall(API_ENDPOINTS.agents + '/' + a.id + '/assign', { method: 'POST', body: JSON.stringify({ employeeIds: merged }) });
                   if (result && result.success === false) { failures.push(a.agentCode); }
                   else { successCount++; }
                  } catch(e) { failures.push(a.agentCode); }
                   }
                   await loadAgentsFromAPI();
                   // A native alert() blocks the browser from painting until dismissed — the
                   // agent list was already refreshed above, but it looked like it hadn't
                   // updated until the dialog was closed (and often prompted an unnecessary
                   // page reload). An inline message lets the refreshed list show immediately.
                   setBulkResultMsg(failures.length
                  ? 'Assigned to ' + successCount + ' agent(s). Failed for: ' + failures.join(', ')
                  : 'Assigned to ' + successCount + ' agent(s).');
                   setTimeout(function(){ setBulkResultMsg(null); }, 5000);
                   setBulkAssignOpen(false);
                   setBulkEmployeeIds([]);
                   setSelectedAgentIds([]);
                  } catch(e) { setBulkResultMsg('Failed: ' + e.message); }
                  setBulkSaving(false);
                };

                const fc = 'w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-400';

                return (
                  <div ref={modalScrollRef} onScroll={handleModalScroll} className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-50 p-4 overflow-y-auto">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl my-8">
                  <div className="sticky top-0 z-10 bg-gradient-to-r from-orange-600 to-amber-600 rounded-t-2xl px-6 py-4 flex items-center justify-between">
                   <div className="flex items-center gap-3"><Truck className="w-7 h-7 text-white" /><h2 className="text-xl font-bold text-white">Agent Management</h2></div>
                   <button onClick={onClose} className="bg-orange-700 hover:bg-orange-900 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition"><X className="w-4 h-4" />Close</button>
                  </div>

                  {bulkResultMsg && (
                   <div className={'px-6 py-2 text-sm font-semibold border-b ' + (bulkResultMsg.indexOf('Failed') !== -1 ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200')}>
                  {bulkResultMsg}
                   </div>
                  )}

                  {selectedAgentIds.length > 0 && !bulkAssignOpen && (
                   <div className="bg-blue-50 border-b border-blue-200 px-6 py-3 flex items-center justify-between">
                  <span className="text-sm font-semibold text-blue-800">{selectedAgentIds.length} agent{selectedAgentIds.length>1?'s':''} selected</span>
                  <div className="flex gap-2">
                   <button onClick={function(){ setBulkAssignOpen(true); setBulkEmployeeIds([]); }} className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-xs font-semibold hover:bg-blue-700">Assign Employee(s) to Selected</button>
                   <button onClick={function(){ setSelectedAgentIds([]); }} className="bg-white border border-blue-300 text-blue-700 px-4 py-1.5 rounded-lg text-xs font-semibold hover:bg-blue-50">Clear Selection</button>
                  </div>
                   </div>
                  )}

                  {bulkAssignOpen && (
                   <div className="bg-blue-50 border-b border-blue-200 p-6">
                  <h3 className="font-bold text-blue-800 mb-3">Assign Employee(s) to {selectedAgentIds.length} Selected Agent{selectedAgentIds.length>1?'s':''}</h3>
                  <p className="text-xs text-blue-600 mb-3">This adds the chosen employee(s) to each selected agent — existing assignments on those agents are kept, not replaced.</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4 max-h-40 overflow-y-auto">
                   {drivers.map(function(emp) {
                  return (
                   <label key={emp.id} className="flex items-center gap-2 text-sm bg-white border border-gray-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-blue-50">
                  <input type="checkbox" checked={bulkEmployeeIds.includes(emp.id)}
                   onChange={function(e) { setBulkEmployeeIds(e.target.checked ? bulkEmployeeIds.concat([emp.id]) : bulkEmployeeIds.filter(function(i) { return i !== emp.id; })); }}
                   className="w-4 h-4 text-blue-500" />
                  <span>{emp.firstName} {emp.lastName}</span>
                   </label>
                  );
                   })}
                  </div>
                  <div className="flex gap-3">
                   <button onClick={saveBulkAssign} disabled={bulkSaving} className={'px-5 py-2 rounded-lg font-semibold text-sm ' + (bulkSaving ? 'bg-gray-300 text-gray-500' : 'bg-blue-600 text-white hover:bg-blue-700')}>{bulkSaving ? 'Assigning...' : 'Save to ' + selectedAgentIds.length + ' Agent(s)'}</button>
                   <button onClick={function() { setBulkAssignOpen(false); }} className="bg-gray-200 text-gray-700 px-5 py-2 rounded-lg font-semibold text-sm hover:bg-gray-300">Cancel</button>
                  </div>
                   </div>
                  )}

                  {assignAgent && (
                   <div className="bg-amber-50 border-b border-amber-200 p-6">
                  <h3 className="font-bold text-amber-800 mb-3">Assign Employees to: <span className="text-orange-600">{assignAgent.agentCode} — {assignAgent.city}</span></h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4 max-h-40 overflow-y-auto">
                   {drivers.map(function(emp) {
                  return (
                   <label key={emp.id} className="flex items-center gap-2 text-sm bg-white border border-gray-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-amber-50">
                  <input type="checkbox" checked={assignedIds.includes(emp.id)}
                   onChange={function(e) { setAssignedIds(e.target.checked ? assignedIds.concat([emp.id]) : assignedIds.filter(function(i) { return i !== emp.id; })); }}
                   className="w-4 h-4 text-orange-500" />
                  <span>{emp.firstName} {emp.lastName}</span>
                   </label>
                  );
                   })}
                  </div>
                  <div className="flex gap-3">
                   <button onClick={saveAssign} className="bg-orange-600 text-white px-5 py-2 rounded-lg font-semibold text-sm hover:bg-orange-700">Save Assignments</button>
                   <button onClick={function() { setAssignAgent(null); }} className="bg-gray-200 text-gray-700 px-5 py-2 rounded-lg font-semibold text-sm hover:bg-gray-300">Cancel</button>
                  </div>
                   </div>
                  )}

                  <div className="flex border-b border-gray-200 px-6 pt-4 gap-4">
                   <button onClick={function() { setTab('list'); setForm(emptyForm); setEditAgent(null); }} className={'pb-3 text-sm font-semibold border-b-2 transition ' + (tab==='list'?'border-orange-500 text-orange-700':'border-transparent text-gray-500 hover:text-gray-700')}>
                  Agents ({countryScopedAgents.length})
                   </button>
                   <button onClick={function() { setForm(emptyForm); setEditAgent(null); setTab('form'); }} className={'pb-3 text-sm font-semibold border-b-2 transition ' + (tab==='form'&&!editAgent?'border-orange-500 text-orange-700':'border-transparent text-gray-500 hover:text-gray-700')}>
                  + Add Agent
                   </button>
                  </div>

                  <div className="p-6">
                   {tab === 'list' && (
                  <div>
                   <div className="flex items-center gap-3 mb-4">
                  <div className="relative flex-1 max-w-sm">
                   <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                   <input value={search} onChange={function(e) { setSearch(e.target.value); }} placeholder="Search by code or city..." className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none w-full" />
                  </div>
                   </div>
                   {countryScopedAgents.length === 0 ? (
                  <div className="text-center py-12 text-gray-400"><Truck className="w-12 h-12 mx-auto mb-3 opacity-30" /><p>{agents.length === 0 ? 'No agents added yet' : 'No agents in your country of operation'}</p></div>
                   ) : (
                  <table className="w-full text-sm">
                   <thead className="bg-orange-50"><tr>
                  <th className="px-4 py-3 text-left"><input type="checkbox" checked={allFilteredSelected} onChange={toggleSelectAll} className="w-4 h-4 text-blue-600" title="Select all"/></th>
                  {['Agent Code','City','Country','Assigned Employees','Actions'].map(function(h) { return <th key={h} className="px-4 py-3 text-left text-xs font-bold text-orange-700 uppercase tracking-wide">{h}</th>; })}
                   </tr></thead>
                   <tbody className="divide-y divide-gray-100">
                  {filteredAgents.map(function(a) {
                   return (
                  <tr key={a.id} className={'hover:bg-orange-50 transition ' + (selectedAgentIds.includes(a.id) ? 'bg-blue-50' : '')}>
                   <td className="px-4 py-3"><input type="checkbox" checked={selectedAgentIds.includes(a.id)} onChange={function(){ toggleSelectOne(a.id); }} className="w-4 h-4 text-blue-600" /></td>
                   <td className="px-4 py-3 font-bold text-orange-700">{a.agentCode}</td>
                   <td className="px-4 py-3 text-gray-800">{a.city}</td>
                   <td className="px-4 py-3 text-gray-500">{a.country||'—'}</td>
                   <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                   {(a.assignedEmployees||[]).length === 0 ? (
                  <span className="text-gray-400 text-xs">None</span>
                   ) : (
                  (a.assignedEmployees||[]).map(function(emp) {
                   return <span key={emp.id} className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded-full text-xs font-semibold">{emp.name}</span>;
                  })
                   )}
                  </div>
                   </td>
                   <td className="px-4 py-3">
                  <div className="flex gap-2">
                   <button onClick={function() { openAssign(a); }} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold hover:bg-blue-200">Assign</button>
                   <button onClick={function() { startEdit(a); }} className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-semibold hover:bg-orange-200">Edit</button>
                   <button onClick={function() { handleDelete(a); }} className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-semibold hover:bg-red-200">Delete</button>
                  </div>
                   </td>
                  </tr>
                   );
                  })}
                   </tbody>
                  </table>
                   )}
                  </div>
                   )}
                   {tab === 'form' && (
                  <div>
                   <h3 className="font-bold text-gray-800 mb-4 text-lg">{editAgent ? 'Edit Agent — ' + editAgent.agentCode : 'Register New Agent'}</h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">Agent Code *</label><input value={form.agentCode} onChange={function(e) { setForm(Object.assign({}, form, {agentCode: e.target.value.toUpperCase()})); }} className={fc} placeholder="e.g. PA, BH, KM" /></div>
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">City *</label><input value={form.city} onChange={function(e) { setForm(Object.assign({}, form, {city: e.target.value})); }} className={fc} placeholder="e.g. Birmingham" /></div>
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">Country</label><input value={form.country} onChange={function(e) { setForm(Object.assign({}, form, {country: e.target.value})); }} className={fc} placeholder="e.g. United Kingdom" /></div>
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">Notes</label><input value={form.notes} onChange={function(e) { setForm(Object.assign({}, form, {notes: e.target.value})); }} className={fc} /></div>
                   </div>
                   <div className="flex gap-3 mt-5">
                  <button onClick={handleSave} disabled={saving} className={'px-6 py-2.5 rounded-lg font-semibold text-sm transition ' + (saving ? 'bg-gray-300 text-gray-500' : 'bg-orange-600 text-white hover:bg-orange-700')}>{saving ? 'Saving...' : (editAgent ? 'Update Agent' : 'Register Agent')}</button>
                  <button onClick={function() { setTab('list'); setForm(emptyForm); setEditAgent(null); }} className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg font-semibold text-sm hover:bg-gray-300">Cancel</button>
                   </div>
                  </div>
                   )}
                  </div>
                   </div>
                  </div>
                );
            };

        export default function EmployeeTimesheetApp() {
            const [currentView, setCurrentView] = useState('login');
            const [currentUser, setCurrentUser] = useState(null);

            const getInitialEmployees = () => {
                return [
                  {
                   id: 1,
                   employeeId: 'EMP001',
                   firstName: 'John',
                   lastName: 'Smith',
                   email: 'john.smith@company.com',
                   department: 'Engineering',
                   position: 'Senior Developer',
                   password: 'employee123',
                   isAdmin: false,
                   hourlyRate: 45.00,
                   assignedLocations: [1]
                  },
                  {
                   id: 2,
                   employeeId: 'ADM001',
                   firstName: 'Sarah',
                  lastName: 'Johnson',
                  email: 'sarah.johnson@company.com',
                  department: 'Administration',
                  position: 'HR Manager',
                  password: 'admin123',
                  isAdmin: true,
                  hourlyRate: 55.00,
                  assignedLocations: [1, 2],
                  adminPermissions: {
                   canManageEmployees: true,
                   canApproveTimesheets: true,
                   canManageLocations: true,
                   canSetRates: true,
                   canCreateAdmins: true,
                   canManageAdminPermissions: true,
                   canViewPayroll: true,
                   canManageAgentCollections: true,
                   canManageAgents: true,
                   viewAllAgentCountries: true,
                   canViewCompanyAccounting: true,
                   canDeleteEmployees: true,
                   canAddEmployeeHours: true,
                   canDeleteAgentCollections: true,
                   canViewIraqPay: true,
                   canEditIraqPay: true
                  }
                }
            ];
            };

            const [employees, setEmployees] = useState(getInitialEmployees);

            useEffect(() => {
                const token = getAuthToken();
                if (token) {

                  apiCall(API_ENDPOINTS.verify, { method: 'POST' })
                   .then(data => {
                  if (data && data.success && data.user) {
                   const u = data.user;
                   setCurrentUser({
                  id: u.id || u.Id,
                  employeeId: u.employeeId || u.EmployeeId || '',
                  firstName: u.firstName || u.FirstName || '',
                  lastName: u.lastName || u.LastName || '',
                  email: u.email || u.Email || '',
                  department: u.department || u.Department || '',
                  position: u.position || u.Position || '',
                  isAdmin: u.isAdmin || u.IsAdmin || false,
                  hourlyRate: u.hourlyRate || u.HourlyRate || 0,
                  country: u.country || u.Country || '',
                  currency: u.currency || u.Currency || 'GBP',
                  overtimeRate: (u.overtimeRate != null ? u.overtimeRate : (u.OvertimeRate != null ? u.OvertimeRate : null)),
                  standardHours: u.standardHours || u.StandardHours || null,
                  minimumHours: u.minimumHours || u.MinimumHours || null,
                  multiCurrency: (u.MultiCurrency === true || u.MultiCurrency === 1 || u.multiCurrency === true || u.multiCurrency === 1),
                  branches: (() => { try { return JSON.parse(u.Branches || u.branches || '[]'); } catch(e) { return Array.isArray(u.branches) ? u.branches : []; } })(),
                  assignedLocations: u.assignedLocations || u.AssignedLocations || [],
                  adminPermissions: parsePermissions(u.adminPermissions || u.AdminPermissions)
                   });
                   const isAdmin = u.isAdmin || u.IsAdmin || false;
                   setCurrentView(isAdmin ? 'admin-dashboard' : 'employee-dashboard');
                   loadEmployeesFromAPI();
                   loadLocationsFromAPI();
                   loadTimesheetsFromAPI();
                   loadAdjustmentsFromAPI();
                   loadVehiclesFromAPI();
                   loadExpensesFromAPI();
                   loadAgentsFromAPI();
                   loadIraqPaymentsFromAPI();
                   loadAgentCollectionsFromAPI();
                   loadMyAgentsFromAPI();
                  } else {
                   clearAuthToken();
                  }
                   })
                   .catch(() => clearAuthToken());
                }
            }, []);

            useEffect(() => {
                if (currentUser && currentUser.id) {
                  loadMyAgentsFromAPI();
                }
            }, [currentUser?.id]);

            const getInitialLocations = () => {
                return [
                  {
                   id: 1,
                   name: 'Main Office',
                   address: '123 Business Park, Downtown',
                   latitude: 40.7589,
                   longitude: -73.9851,
                   qrCode: 'LOC-MAIN-001',
                   radius: 100,
                   active: true
                },
                {
                  id: 2,
                  name: 'Warehouse District',
                  address: '456 Industrial Ave, West Side',
                  latitude: 40.7489,
                  longitude: -73.9951,
                  qrCode: 'LOC-WARE-002',
                  radius: 150,
                  active: true
                }
            ];
            };

            const [workLocations, setWorkLocations] = useState(getInitialLocations);

            const loadLocationsFromAPI = async () => {
                try {
                  const data = await apiCall(API_ENDPOINTS.locations);
                  if (data.success) {

                   const mappedLocations = data.locations.map(loc => ({
                  id: loc.Id,
                  name: loc.Name,
                  address: loc.Address || '',
                  latitude: loc.Latitude,
                  longitude: loc.Longitude,
                  qrCode: loc.QRCode,
                  radius: loc.Radius,
                  active: loc.IsActive
                   }));
                   setWorkLocations(mappedLocations);

                  }
                } catch (error) {
                  console.error('Failed to load locations from API:', error);

                }
            };

            useEffect(() => {
                const token = getAuthToken();
                if (token) {
                  loadLocationsFromAPI();
                }
            }, []);

            useEffect(() => {

            }, [workLocations]);

            const getInitialTimesheets = () => {
                return [
                  {
                   id: 1,
                   employeeId: 1,
                   date: '2026-02-08',
                   startTime: '09:00',
                   finishTime: '17:30',
                   regularHours: 8.0,
                   overtimeHours: 0.5,
                   status: 'approved',
                   notes: 'Standard shift with project deadline overtime',
                   locationId: 1,
                   checkInLocation: { lat: 40.7589, lng: -73.9851 },
                  checkOutLocation: { lat: 40.7590, lng: -73.9850 }
                },
                {
                  id: 2,
                  employeeId: 1,
                  date: '2026-02-07',
                  startTime: '09:00',
                  finishTime: '17:00',
                  regularHours: 8.0,
                  overtimeHours: 0,
                  status: 'approved',
                  notes: 'Regular shift',
                  locationId: 1,
                  checkInLocation: { lat: 40.7589, lng: -73.9851 },
                  checkOutLocation: { lat: 40.7589, lng: -73.9852 }
                }
            ];
            };

            const [timesheets, setTimesheets] = useState(getInitialTimesheets);

            useEffect(() => {

            }, [timesheets]);

            const getInitialNewTimesheet = () => {
                const today = new Date().toISOString().split('T')[0];
                const saved = localStorage.getItem('bpost_current_timesheet');
                if (saved) {
                  try {
                   const parsed = JSON.parse(saved);
                   // Only restore an in-progress shift for today: has a check-in but no check-out yet.
                   // A saved object with both times is a completed/submitted shift and must not be
                   // restored, or Check-Out would wrongly show as already done after a fresh check-in.
                   if (parsed.date === today && parsed.startTime && !parsed.finishTime) return parsed;
                  } catch(e) {}
                }
                return { date: today, startTime: '', finishTime: '', notes: '', locationId: null, checkInLocation: null, checkOutLocation: null };
            };

            const [newTimesheet, setNewTimesheet] = useState(getInitialNewTimesheet);

            useEffect(() => {
                localStorage.setItem('bpost_current_timesheet', JSON.stringify(newTimesheet));
            }, [newTimesheet]);

            const [scanningMode, setScanningMode] = useState(null);
            const [scannedQR, setScannedQR] = useState('');
            const scanInFlightRef = React.useRef(false);
            const [currentLocation, setCurrentLocation] = useState(null);
            const [showLocationManager, setShowLocationManager] = useState(false);
            const [showBreakModal, setShowBreakModal] = useState(false);
            const [pendingBreakMinutes, setPendingBreakMinutes] = useState('');
            const [isSubmittingTimesheet, setIsSubmittingTimesheet] = useState(false);
            const [vehicles, setVehicles] = useState([]);
            const [showVehicleManager, setShowVehicleManager] = useState(false);
            const [showBranchManager, setShowBranchManager] = useState(false);
            const [navOpen, setNavOpen] = useState('');
            const [agents, setAgents] = useState([]);
            const [agentCollections, setAgentCollections] = useState([]);
            const [showAgentManager, setShowAgentManager] = useState(false);
            const [showAgentReport, setShowAgentReport] = useState(false);
            const [showIraqPay, setShowIraqPay] = useState(false);
            const [iraqPayments, setIraqPayments] = useState([]);
            // Batches an administrator has deleted are kept (hidden) under a "[DELETED] " label so they can be restored.
            const [iraqDeletedPayments, setIraqDeletedPayments] = useState([]);
            const [iraqPayState, setIraqPayState] = useState(function() {
              // Pay in Iraq filters survive a page refresh (saved in this browser only)
              let sv = {};
              try { sv = JSON.parse(localStorage.getItem('bpost_iraqpay_filters') || 'null') || {}; } catch (e) { sv = {}; }
              return { activeTab:'view', batchName:'', empId:'', filterEmp: sv.filterEmp || '', filterStatus: sv.filterStatus || 'all', filterBatch: sv.filterBatch || '', filterFrom: sv.filterFrom || '', filterTo: sv.filterTo || '', showDupOnly: !!sv.showDupOnly, previewRows:[] };
            });
            // Held outside the Pay in Iraq screen (a ref, so updating it never re-renders anything) so a file you
            // are midway through reviewing survives the periodic background refresh.
            const iraqUploadStoreRef = React.useRef({ batchName: '', empId: '', previewRows: [], skippedRows: [], dupDecisions: {} });
            // Draft of an expense being edited in the Expense Claims Manager, held outside that screen so a
            // background refresh (which re-creates the screen) doesn't close the dialog or lose typed changes.
            const expenseEditStoreRef = React.useRef({ id: null, form: {} });
            const [agentReportState, setAgentReportState] = useState({ fromDate: new Date().toISOString().slice(0,8)+'01', toDate: new Date().toISOString().split('T')[0], empFilter:'', branchFilter:'', countryFilter:'', reportData:null, showAddForm:false, addDraft: { empId:'', agentId:'', date:new Date().toISOString().split('T')[0], fromCode:'', toCode:'', collected:'', paid:'', bank:'', notes:'' } });
            // Lives at the root (never remounts) so in-progress work in the Agent Management
            // modal — bulk selections, an assign-in-progress, the edit form — survives even if
            // the modal itself gets torn down and recreated by a background refresh.
            const [agentManagerState, setAgentManagerState] = useState({ tab:'list', editAgent:null, assignAgent:null, assignedIds:[], selectedAgentIds:[], bulkAssignOpen:false, bulkEmployeeIds:[] });
            const [showAgentCollectionForm, setShowAgentCollectionForm] = useState(false);
            const [showAccountCredit, setShowAccountCredit] = useState(false);

            // ── Scroll preservation ───────────────────────────────────────────────────
            // Background data loads (timesheets, iraq payments, agent collections) call
            // setState which triggers a React re-render. React does not reset window
            // scroll, but some render cycles can cause the browser to jump. This ref
            // + helper save the scroll position before each state setter and restore it
            // after two animation frames (enough time for the DOM to settle).
            const _scrollY = React.useRef(0);
            React.useEffect(() => {
                const track = () => { _scrollY.current = window.scrollY; };
                window.addEventListener('scroll', track, { passive: true });
                return () => window.removeEventListener('scroll', track);
            }, []);
            // Call this BEFORE any setState that causes a visible scroll jump.
            // It snapshots the current position and schedules a restore after render.
            const lockScroll = () => {
                const y = _scrollY.current || window.scrollY;
                requestAnimationFrame(() => requestAnimationFrame(() => {
                  if (Math.abs(window.scrollY - y) > 2) {
                   window.scrollTo({ top: y, behavior: 'instant' });
                  }
                }));
            };
            // ─────────────────────────────────────────────────────────────────────────

            const [accountCreditDate, setAccountCreditDate] = useState(new Date().toISOString().split('T')[0]);
            const [accountCreditSaving, setAccountCreditSaving] = useState(false);
            const accountCreditAmountRef = React.useRef(null);
            const accountCreditNoteRef = React.useRef(null);
            const [myAgents, setMyAgents] = useState([]);
            const [expenses, setExpenses] = useState([]);
            const [showExpenseManager, setShowExpenseManager] = useState(false);
            const [showExpenseReport, setShowExpenseReport] = useState(false);
            const [expReportState, setExpReportState] = useState({ fromDate: new Date().toISOString().slice(0,8)+'01', toDate: new Date().toISOString().split('T')[0], empFilter:'', branchFilter:'', reportData:null });
            const [showExpenseForm, setShowExpenseForm] = useState(false);
            const [branchList, setBranchList] = useState([]);

            useEffect(() => {

                const fromEmployees = [];
                employees.forEach(function(emp) {
                  (emp.branches || []).forEach(function(b) {
                  if (b && !fromEmployees.includes(b)) fromEmployees.push(b);
                  });
                });
                if (fromEmployees.length > 0) {
                  const merged = [...new Set([...fromEmployees, ...branchList])].sort();
                  if (merged.join(',') !== branchList.join(',')) {
                  setBranchList(merged);

                  }
                }
            }, [employees]);
            const [showAdminManager, setShowAdminManager] = useState(false);
            const [showManualEntry, setShowManualEntry] = useState(false);
            const [showEmployeeManager, setShowEmployeeManager] = useState(false);
            const empMgrStoreRef = React.useRef({}); // keeps Employee Management work across page-data refreshes
            const [showReportGenerator, setShowReportGenerator] = useState(false);
            const [reportGenState, setReportGenState] = useState({ startDate: (() => { const d=new Date(); d.setDate(d.getDate()-7); return d.toISOString().split('T')[0]; })(), endDate: new Date().toISOString().split('T')[0], selectedDepartment:'all', selectedEmployee:'all', selectedBranch:'all', selectedCountry:'all', reportType:'summary', generatedReport:null, expandedEmp:null });
            const [showFinancialManager, setShowFinancialManager] = useState(false);
            const [financialMgrState, setFinancialMgrState] = useState({ activeTab: 'add', adjustmentType: 'bonus', adjustmentData: { employeeId:'', type:'bonus', amount:'', reason:'', date: new Date().toISOString().split('T')[0], hours:'', paymentMethod:'cash' } });
            const [showEmployeeAccounting, setShowEmployeeAccounting] = useState(false);
            const [empAccountingState, setEmpAccountingState] = useState({ empId: '', fromDate: new Date().toISOString().slice(0,8)+'01', toDate: new Date().toISOString().split('T')[0], report: null, autoAdvancedFor: null });
            const [expenseMgrState, setExpenseMgrState] = useState((() => {
              const today = new Date().toISOString().split('T')[0];
              const dt = new Date(today);
              const day = dt.getDay();
              const diff = day === 0 ? -6 : 1 - day;
              dt.setDate(dt.getDate() + diff);
              const monday = dt.toISOString().split('T')[0];
              const sun = new Date(monday);
              sun.setDate(sun.getDate() + 6);
              return { activeTab: 'all', expBranchFilter: '', expEmpFilter: '', expDateFrom: monday, expDateTo: sun.toISOString().split('T')[0] };
            })());
            // Lives at the root (never remounts) so the Timesheet Queue's date range, tab, and
            // branch filter survive approve/reject actions and background refreshes — both
            // recreate the queue component, which was wiping these back to defaults every time.
            const [timesheetQueueState, setTimesheetQueueState] = useState({
                tab: 'pending',
                from: (function() { const d = new Date(); d.setDate(d.getDate() - d.getDay() + (d.getDay() === 0 ? -6 : 1)); return d.toISOString().split('T')[0]; })(),
                to: new Date().toISOString().split('T')[0],
                branchFilter: ''
            });
            const [showCompanyAccounting, setShowCompanyAccounting] = useState(false);
            const [companyAcctState, setCompanyAcctState] = useState({ fromDate: new Date().toISOString().slice(0,8)+'01', toDate: new Date().toISOString().split('T')[0], branchFilter:'', countryFilter:'', report:null, collapsed:{collections:false,payroll:false,expenses:false,summary:false} });
            const [showPayrollSettings, setShowPayrollSettings] = useState(false);
            const [showAnnualLeave, setShowAnnualLeave] = useState(false);
            const [showChangePassword, setShowChangePassword] = useState(false);

            const getPayrollSettings = () => {
                try {
                  const saved = localStorage.getItem('bpost_payroll_settings');
                  return saved ? JSON.parse(saved) : { regularHoursThreshold: 8, overtimeMultiplier: 1.5, breakRules: [] };
                } catch(e) { return { regularHoursThreshold: 8, overtimeMultiplier: 1.5, breakRules: [] }; }
            };
            const [payrollSettings, setPayrollSettings] = useState(getPayrollSettings);
            useEffect(() => {
                localStorage.setItem('bpost_payroll_settings', JSON.stringify(payrollSettings));
            }, [payrollSettings]);

            const [financialAdjustments, setFinancialAdjustments] = useState([]);

            const loadAdjustmentsFromAPI = async () => {
                try {
                  const data = await apiCall(API_ENDPOINTS.adjustments);
                  if (data.success && data.adjustments) {
                   const mapped = data.adjustments.map(a => ({
                  id: a.Id || a.id,
                  employeeId: a.EmployeeId || a.employeeId,
                  employeeName: `${a.FirstName || ''} ${a.LastName || ''}`.trim(),
                  type: (a.Type || a.type || '').toLowerCase(),
                  amount: parseFloat(a.Amount || a.amount || 0),
                  reason: a.Reason || a.reason || '',
                  date: (a.Date || a.date || '').split('T')[0],
                  hours: a.Hours || a.hours || null,
                  createdBy: a.CreatedBy || a.createdBy || '',
                  createdAt: a.CreatedAt || a.createdAt || ''
                   }));
                   lockScroll();
                   setFinancialAdjustments(mapped);
                  }
                } catch (error) {
                  console.error('Failed to load adjustments:', error);
                }
            };

            const loadExpensesFromAPI = async () => {
                try {
                  const data = await apiCall(API_ENDPOINTS.expenses);
                  if (data.success && data.expenses) {
                   const mapped = data.expenses.map(e => ({
                  id: e.Id || e.id,
                  employeeId: e.EmployeeId || e.employeeId,
                  employeeName: `${e.FirstName||''} ${e.LastName||''}`.trim(),
                  employeeCode: e.EmployeeCode || e.employeeCode || '',
                  date: (e.Date || e.date || '').split('T')[0],
                  category: e.Category || e.category || '',
                  description: e.Description || e.description || '',
                  amount: parseFloat(e.Amount || e.amount || 0),
                  currency: e.Currency || e.currency || '',
                  receiptNote: e.ReceiptNote || e.receiptNote || '',
                  receiptImage: e.ReceiptImage || e.receiptImage || null,
                  hasReceipt: !!(e.HasReceipt || e.hasReceipt || e.ReceiptImage || e.receiptImage),
                  status: (e.Status || e.status || 'pending').toLowerCase(),
                  paidAt: e.PaidAt || e.paidAt || null,
                  paidBy: e.PaidBy || e.paidBy || '',
                  notes: e.Notes || e.notes || '',
                  createdAt: e.CreatedAt || e.createdAt || '',
                   }));
                   lockScroll();
                   setExpenses(mapped);
                  }
                } catch (error) { console.error('Failed to load expenses:', error); }
            };

            const handleQuickExpenseAction = async (expId, status) => {
                try {
                  const data = await apiCall(`${API_ENDPOINTS.expenses}/${expId}`, {
                   method: 'PUT',
                   body: JSON.stringify({ status })
                  });
                  if (data.success) loadExpensesFromAPI();
                  else alert('Error: ' + data.error);
                } catch(e) { alert('Failed: ' + e.message); }
            };

            const loadAgentsFromAPI = async () => {
                try {
                  const data = await apiCall(API_ENDPOINTS.agents);
                  if (data.success) {
                   lockScroll();
                   setAgents((data.agents || []).map(function(a) {
                  return {
                   id: a.Id || a.id,
                   agentCode: a.AgentCode || a.agentCode || '',
                   city: a.City || a.city || '',
                   country: a.Country || a.country || '',
                   notes: a.Notes || a.notes || '',
                   isActive: a.IsActive !== undefined ? a.IsActive : true,
                   assignedEmployees: (a.assignedEmployees || []).map(function(e) {
                  return { id: e.id, name: e.name, code: e.code };
                   })
                  };
                   }));
                  }
                } catch(e) { console.error('Failed to load agents:', e); }
            };

            const loadMyAgentsFromAPI = async () => {
                try {
                  const data = await apiCall(API_ENDPOINTS.agents + '/my');
                  if (data.success) {
                   setMyAgents((data.agents || []).map(function(a) {
                  return {
                   id: a.Id || a.id,
                   agentCode: a.AgentCode || a.agentCode || '',
                   city: a.City || a.city || '',
                   country: a.Country || a.country || '',
                   notes: a.Notes || a.notes || ''
                  };
                   }));
                  }
                } catch(e) { console.error('Failed to load my agents:', e); }
            };

            const loadIraqPaymentsFromAPI = async () => {
                try {
                  const data = await apiCall(API_ENDPOINTS.iraqPay);
                  if (data.success && data.payments) { lockScroll(); const _allIraq = data.payments.map(function(p){
                   const _notes = p.Notes || '';
                   // To Office is stored inside Notes as "Office: X" (optionally followed by "| note").
                   const _toOffice = _notes.indexOf('Office:') !== -1
                  ? _notes.replace('Office:','').trim().split('|')[0].trim()
                  : '';
                   // Receiver name + mobile are stored combined as "name | mobile" in ReceiverContact.
                   const _rc = p.ReceiverContact || '';
                   const _rcParts = _rc.split('|');
                   const _receiverName = _rcParts[0] ? _rcParts[0].trim() : '';
                   const _receiverMobile = _rcParts[1] ? _rcParts[1].trim() : '';
                   return {
                   id:p.Id, batchName:p.BatchName, oldBatchName:p.OldBatchName||'', shipmentCode:p.ShipmentCode,
                   employeeId:p.EmployeeId, employeeName:(p.FirstName?p.FirstName+' '+p.LastName:''),
                   employeeCode:p.EmployeeCode,
                   amountIQD:parseFloat(p.AmountIQD)||0, amountUSD:parseFloat(p.AmountUSD)||0,
                   amountGBP:parseFloat(p.AmountGBP)||0, amountEUR:parseFloat(p.AmountEUR)||0,
                   collectedIQD:parseFloat(p.CollectedIQD)||0, collectedUSD:parseFloat(p.CollectedUSD)||0,
                   collectedGBP:parseFloat(p.CollectedGBP)||0, collectedEUR:parseFloat(p.CollectedEUR)||0,
                   receiverContact:_rc, receiver:_receiverName, receiverMobile:_receiverMobile, toOffice:_toOffice,
                   status:p.Status, notes:_notes, createdAt:p.CreatedAt, collectedAt:p.CollectedAt
                  };});
                  setIraqPayments(_allIraq.filter(function(p){ return String(p.batchName || '').indexOf('[DELETED] ') !== 0; }));
                  setIraqDeletedPayments(_allIraq.filter(function(p){ return String(p.batchName || '').indexOf('[DELETED] ') === 0; })); }
                } catch(e) { console.error('loadIraqPay error:',e); }
            };

            const loadAgentCollectionsFromAPI = async () => {
                try {
                  const data = await apiCall(API_ENDPOINTS.agentCollections);
                  if (data.success) {
                   lockScroll();
                   setAgentCollections((data.collections || []).map(function(c) {
                  return {
                   id: c.Id, employeeId: c.EmployeeId,
                   employeeName: (c.FirstName||'') + ' ' + (c.LastName||''),
                   employeeCode: c.EmployeeCode||'',
                   agentId: c.AgentId, agentCode: c.AgentCode||'', agentCity: c.City||'',
                   date: (c.Date||'').split('T')[0],
                   fromCode: c.FromCode||'', toCode: c.ToCode||'',
                   amountCollected: parseFloat(c.AmountCollected||0),
                   amountPaid: parseFloat(c.AmountPaid||0),
                   bankAmount: parseFloat(c.BankAmount||0),
                   boxesQty: parseInt(c.BoxesQty||0),
                   currency: c.Currency||'GBP',
                   notes: c.Notes||''
                  };
                   }));
                  }
                } catch(e) { console.error('Failed to load collections:', e); }
            };

            const loadVehiclesFromAPI = async () => {
                try {
                  const data = await apiCall(API_ENDPOINTS.vehicles);
                  if (data.success && data.vehicles) {
                   const mapped = data.vehicles.map(v => ({
                  id: v.Id || v.id,
                  plateNumber: v.PlateNumber || v.plateNumber || '',
                  mark: v.Mark || v.mark || '',
                  model: v.Model || v.model || '',
                  mileage: v.Mileage || v.mileage || 0,
                  motExpiry: (v.MOTExpiry || v.motExpiry || '').split('T')[0] || '',
                  roadTaxExpiry: (v.RoadTaxExpiry || v.roadTaxExpiry || '').split('T')[0] || '',
                  insuranceExpiry: (v.InsuranceExpiry || v.insuranceExpiry || '').split('T')[0] || '',
                  assignedDriverId: v.AssignedDriverId || v.assignedDriverId || null,
                  driverName: v.FirstName ? `${v.FirstName} ${v.LastName}` : '',
                  driverCode: v.DriverCode || '',
                  lastServiceDate: (v.LastServiceDate || v.lastServiceDate || '').split('T')[0] || '',
                  nextServiceDate: (v.NextServiceDate || v.nextServiceDate || '').split('T')[0] || '',
                  notes: v.Notes || v.notes || '',
                   }));
                   setVehicles(mapped);
                  }
                } catch (error) { console.error('Failed to load vehicles:', error); }
            };

            useEffect(() => {
                const handleVisibilityChange = () => {
                  // Don't refresh (which re-renders and would close an open form) while the
                  // employee is filling in a collection or expense, or an administrator has Employee Management open.
                  if (showAgentCollectionForm || showExpenseForm || showEmployeeManager) return;
                  if (document.visibilityState === 'visible' && currentUser) {
                   loadTimesheetsFromAPI();
                   loadAdjustmentsFromAPI();
                   loadIraqPaymentsFromAPI();
                  }
                };
                document.addEventListener('visibilitychange', handleVisibilityChange);
                return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
            }, [currentUser, showAgentCollectionForm, showExpenseForm, showEmployeeManager]);

            // Auto-refresh timesheets every 60s so Currently Working stays live
            useEffect(() => {
                if (!currentUser) return;
                const interval = setInterval(() => {
                  // Skip the refresh while an employee form is open so it isn't remounted/closed.
                  if (showAgentCollectionForm || showExpenseForm || showEmployeeManager) return;
                  if (document.visibilityState === 'visible') {
                   loadTimesheetsFromAPI();
                   loadIraqPaymentsFromAPI();
                  }
                }, 60000);
                return () => clearInterval(interval);
            }, [currentUser, showAgentCollectionForm, showExpenseForm, showEmployeeManager]);

            const [manualEntryData, setManualEntryData] = useState({
                employeeId: '',
                date: new Date().toISOString().split('T')[0],
                startTime: '',
                finishTime: '',
                locationId: '',
                notes: '',
                status: 'approved'
            });
            const [newLocation, setNewLocation] = useState({
                name: '',
                address: '',
                latitude: '',
                longitude: '',
                radius: 100
            });

            const getCurrentPosition = () => {
                return new Promise((resolve, reject) => {
                  if (!navigator.geolocation) {
                   reject(new Error('Geolocation is not supported by your browser'));
                   return;
                  }

                  navigator.geolocation.getCurrentPosition(
                   (position) => {
                  resolve({
                   lat: position.coords.latitude,
                   lng: position.coords.longitude,
                   accuracy: position.coords.accuracy
                  });
                   },
                   (error) => {
                  reject(error);
                   },
                   {
                  enableHighAccuracy: true,
                  timeout: 10000,
                  maximumAge: 0
                   }
                  );
                });
            };

            const calculateDistance = (lat1, lon1, lat2, lon2) => {
                const R = 6371e3;
                const φ1 = lat1 * Math.PI / 180;
                const φ2 = lat2 * Math.PI / 180;
                const Δφ = (lat2 - lat1) * Math.PI / 180;
                const Δλ = (lon2 - lon1) * Math.PI / 180;

                const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
                   Math.cos(φ1) * Math.cos(φ2) *
                   Math.sin(Δλ/2) * Math.sin(Δλ/2);
                const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

                return R * c;
            };

            const verifyLocation = async (qrCode) => {
                try {
                  const position = await getCurrentPosition();
                  setCurrentLocation(position);

                  const location = workLocations.find(loc => loc.qrCode === qrCode && loc.active);

                  if (!location) {
                   return { verified: false, error: 'Invalid or inactive QR code' };
                  }

                  if (currentUser && currentUser.assignedLocations && !currentUser.assignedLocations.includes(location.id)) {
                   return {
                  verified: false,
                  error: `You are not authorized to check in at ${location.name}. Please contact your administrator.`
                   };
                  }

                  const distance = calculateDistance(
                   position.lat,
                   position.lng,
                   location.latitude,
                   location.longitude
                  );

                  if (distance <= location.radius) {
                   return {
                  verified: true,
                  location: location,
                  distance: Math.round(distance),
                  position: position
                   };
                  } else {
                   return {
                  verified: false,
                  error: `You are ${Math.round(distance)}m away from ${location.name}. Please be within ${location.radius}m.`,
                  distance: Math.round(distance)
                   };
                  }
                } catch (error) {
                  return { verified: false, error: 'Unable to get your location. Please enable location services.' };
                }
            };

            const handleQRScan = async (qrCode, mode) => {
                // Guard against double-scan / double-tap creating duplicate records.
                if (scanInFlightRef.current) return;
                scanInFlightRef.current = true;
                try {
                const verification = await verifyLocation(qrCode);

                if (verification.verified) {
                  const currentTime = new Date().toTimeString().slice(0, 5);
                  const today = new Date().toISOString().split('T')[0];

                  if (mode === 'checkin') {
                   // A fresh check-in starts a clean shift. Do NOT spread the previous newTimesheet —
                   // a leftover finishTime/checkOutLocation from an earlier session today would otherwise
                   // make Check-Out appear already completed at the same minute.
                   setNewTimesheet({
                  date: today,
                  startTime: currentTime,
                  finishTime: '',
                  notes: '',
                  locationId: verification.location.id,
                  checkInLocation: { ...verification.position, locationName: verification.location.name },
                  checkOutLocation: null
                   });

                   try {
                  const checkInData = {
                   date: today,
                   startTime: currentTime,
                   locationId: verification.location.id,
                   checkInLat: verification.position?.lat || null,
                   checkInLng: verification.position?.lng || null,
                   checkInLocation: verification.location.name,
                   status: 'checkedin'
                  };
                  const resp = await apiCall(API_ENDPOINTS.timesheets, {
                   method: 'POST',
                   body: JSON.stringify(checkInData)
                  });
                  if (resp.success && resp.timesheet) {
                   localStorage.setItem('bpost_active_checkin_id', resp.timesheet.id || resp.timesheet.Id);
                   await loadTimesheetsFromAPI();
                  }
                   } catch(e) { console.error('Failed to save check-in:', e); }
                   alert(`✓ Check-in successful at ${verification.location.name}\nTime: ${currentTime}\nDistance: ${verification.distance}m from the location centre`);
                  } else {
                   setNewTimesheet({
                  ...newTimesheet,
                  finishTime: currentTime,
                  checkOutLocation: { ...verification.position, locationName: verification.location.name }
                   });

                   let activeId = localStorage.getItem('bpost_active_checkin_id');
                   let openRecord = null;
                   // Fallback: if the stored id is missing (different device, cleared storage, etc.),
                   // look up this employee's open check-in from the freshest server data so checkout
                   // always lands on the right record instead of silently doing nothing.
                   try {
                  const fresh = await loadTimesheetsFromAPI();
                  const list = fresh || timesheets;
                  const stored = activeId ? list.find(function(ts){ return String(ts.id) === String(activeId); }) : null;
                  if (!activeId || !stored || (stored.status !== 'checkedin')) {
                   const open = list
                    .filter(function(ts){ return ts.employeeId === currentUser.id && ts.status === 'checkedin' && (!ts.finishTime || ts.finishTime === ''); })
                    .sort(function(a,b){ return new Date(b.date) - new Date(a.date); });
                   openRecord = open.length > 0 ? open[0] : null;
                   activeId = openRecord ? openRecord.id : activeId;
                  } else {
                   openRecord = stored;
                  }
                   } catch(e) {}
                   if (activeId) {
                  try {
                   // Compute hours so checkout sends the shift straight to admin for approval
                   // (status 'pending'), instead of leaving it stuck in 'checkedout' with 0 hrs.
                   const startT = openRecord && openRecord.startTime ? openRecord.startTime : newTimesheet.startTime;
                   let regular = 0, overtime = 0;
                   if (startT) {
                  const start = new Date('2000-01-01T' + startT);
                  const finish = new Date('2000-01-01T' + currentTime);
                  let totalH = (finish - start) / 3600000;
                  if (totalH < 0) totalH += 24;
                  const autoBreak = getAutoBreakMinutes(totalH);
                  const calc = calculateHours(startT, currentTime, currentUser.id, autoBreak);
                  regular = calc.regular; overtime = calc.overtime;
                   }
                   await apiCall(API_ENDPOINTS.timesheets + '/' + activeId, {
                    method: 'PUT',
                    body: JSON.stringify({
                     finishTime: currentTime,
                     checkOutLat: verification.position?.lat || null,
                     checkOutLng: verification.position?.lng || null,
                     checkOutLocation: verification.location.name,
                     regularHours: regular,
                     overtimeHours: overtime,
                     status: 'pending'
                    })
                   });
                   localStorage.removeItem('bpost_active_checkin_id');
                   await loadTimesheetsFromAPI();
                  } catch(e) { console.error('Failed to update checkout:', e); }
                   }
                   alert(`✓ Check-out successful at ${verification.location.name}\nTime: ${currentTime}\nSent to the administrator for approval`);
                  }

                  setScanningMode(null);
                  setScannedQR('');
                } else {
                  alert(`❌ Location Verification Failed\n\n${verification.error}`);
                }
                } finally {
                  scanInFlightRef.current = false;
                }
            };

            const generateQRCode = (qrData) => {
                return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrData)}`;
            };

            const printLocationQR = (location) => {
                const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=800x800&data=${encodeURIComponent(location.qrCode)}`;
                const win = window.open('', '_blank');
                win.document.write(`<!DOCTYPE html>
<html>
<head>
  <title>QR Code - ${location.name}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Arial, sans-serif; background: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; padding: 20px; }
    .card { border: 4px solid #1e3a8a; border-radius: 20px; padding: 40px; text-align: center; max-width: 600px; width: 100%; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
    .logo { font-size: 48px; font-weight: 900; color: #dc2626; letter-spacing: -2px; margin-bottom: 8px; }
    .subtitle { font-size: 16px; color: #6b7280; margin-bottom: 24px; text-transform: uppercase; letter-spacing: 2px; }
    .location-name { font-size: 32px; font-weight: 700; color: #1e3a8a; margin-bottom: 8px; }
    .address { font-size: 16px; color: #6b7280; margin-bottom: 30px; }
    img { width: 400px; height: 400px; border: 2px solid #e5e7eb; border-radius: 12px; }
    .instruction { margin-top: 24px; font-size: 20px; font-weight: 600; color: #374151; }
    .instruction-sub { margin-top: 8px; font-size: 14px; color: #9ca3af; }
    .manual-code { margin-top: 20px; padding-top: 16px; border-top: 1px dashed #d1d5db; font-size: 14px; color: #6b7280; }
    .manual-code span { display: inline-block; margin-top: 6px; font-family: 'Courier New', monospace; font-size: 26px; font-weight: 700; letter-spacing: 3px; color: #1e3a8a; }
    @media print {
      body { padding: 0; }
      .card { border: 4px solid #1e3a8a; box-shadow: none; }
      .no-print { display: none; }
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="logo">B-post</div>
    <div class="subtitle">Brayn International Logistics Services</div>
    <div class="location-name">${location.name}</div>
    <div class="address">${location.address || ''}</div>
    <img src="${qrUrl}" alt="QR Code" />
    <div class="instruction">📱 Scan to Check In / Check Out</div>
    <div class="instruction-sub">Point your camera at this QR code when starting or finishing your shift</div>
    <div class="manual-code">Can't scan? Choose Manual Entry and type this code:<br/><span>${location.qrCode}</span></div>
  </div>
  <br/>
  <button class="no-print" onclick="window.print()" style="padding:12px 32px;font-size:18px;background:#1e3a8a;color:#fff;border:none;border-radius:8px;cursor:pointer;margin-top:16px;">
    🖨️ Print
  </button>
</body>
</html>`);
                win.document.close();
            };

            const handleAddLocation = async () => {
                if (!newLocation.name || !newLocation.latitude || !newLocation.longitude) {
                  alert('Please provide all required location details');
                  return;
                }

                const qrCode = `LOC-${newLocation.name.substring(0, 4).toUpperCase()}-${String(workLocations.length + 1).padStart(3, '0')}`;

                try {
                  const data = await apiCall(API_ENDPOINTS.locations, {
                   method: 'POST',
                   body: JSON.stringify({
                  name: newLocation.name,
                  address: newLocation.address || '',
                  latitude: parseFloat(newLocation.latitude),
                  longitude: parseFloat(newLocation.longitude),
                  qrCode: qrCode,
                  radius: parseInt(newLocation.radius) || 100
                   }),
                  });

                  if (data.success) {
                   await loadLocationsFromAPI();
                   setNewLocation({ name: '', address: '', latitude: '', longitude: '', radius: 100 });
                   alert(`Location "${newLocation.name}" added successfully!\nQR Code: ${qrCode}`);
                  }
                } catch (error) {
                  console.error('Failed to add location:', error);
                  alert('Failed to add location: ' + error.message);
                }
            };

            const toggleLocationStatus = async (locationId) => {
                try {
                  const location = workLocations.find(loc => loc.id === locationId);
                  if (!location) return;

                  const data = await apiCall(`${API_ENDPOINTS.locations}/${locationId}`, {
                   method: 'PUT',
                   body: JSON.stringify({
                  name: location.name,
                  address: location.address,
                  latitude: location.latitude,
                  longitude: location.longitude,
                  qrCode: location.qrCode,
                  radius: location.radius,
                  isActive: !location.active
                   }),
                  });

                  if (data.success) {
                   await loadLocationsFromAPI();
                  }
                } catch (error) {
                  console.error('Failed to update location:', error);

                  setWorkLocations(workLocations.map(loc =>
                   loc.id === locationId ? { ...loc, active: !loc.active } : loc
                  ));
                }
            };

            const deleteLocation = async (locationId) => {
                if (!window.confirm('Are you sure you want to delete this location?')) {
                  return;
                }

                try {
                  const data = await apiCall(`${API_ENDPOINTS.locations}/${locationId}`, {
                   method: 'DELETE'
                  });

                  if (data.success) {
                   await loadLocationsFromAPI();
                   alert('Location deleted successfully');
                  }
                } catch (error) {
                  console.error('Failed to delete location:', error);
                  alert('Failed to delete location: ' + error.message);
                }
            };

            // Convert decimal hours (e.g. 8.98) into "8h 59m" for clear display.
            // Used in both admin queue and employee portal so hours read as time, not decimals.
            const formatHrsMin = (decimalHours) => {
                const h = parseFloat(decimalHours);
                if (isNaN(h) || h === 0) return '0h 0m';
                const totalMins = Math.round(h * 60);
                const hh = Math.floor(totalMins / 60);
                const mm = totalMins % 60;
                return hh + 'h ' + mm + 'm';
            };

            const calculateHours = (startTime, finishTime, employeeId, breakMinutes) => {
                if (!startTime || !finishTime) return { regular: 0, overtime: 0 };

                const start = new Date(`2000-01-01T${startTime}`);
                const finish = new Date(`2000-01-01T${finishTime}`);
                let totalHours = (finish - start) / (1000 * 60 * 60);

                if (totalHours < 0) totalHours += 24;

                // Deduct break time (in minutes) from worked hours before splitting reg/OT.
                const brk = (parseInt(breakMinutes) || 0) / 60;
                totalHours = Math.max(totalHours - brk, 0);

                const emp = employeeId ? employees.find(e => e.id === employeeId) : null;
                const threshold = (emp && emp.standardHours) ? emp.standardHours : payrollSettings.regularHoursThreshold;
                const regularHours = Math.min(totalHours, threshold);
                const overtimeHours = Math.max(totalHours - threshold, 0);

                return {
                  regular: parseFloat(regularHours.toFixed(2)),
                  overtime: parseFloat(overtimeHours.toFixed(2))
                };
            };

            const getAutoBreakMinutes = (totalHours) => {
                const rules = (payrollSettings.breakRules || [])
                  .filter(r => totalHours >= r.afterHours)
                  .sort((a, b) => b.afterHours - a.afterHours);
                return rules.length > 0 ? rules[0].breakMinutes : 0;
            };

            const getCurrencySymbol = (code) => {
                const symbols = { GBP: '£', USD: '$', EUR: '€', IQD: 'IQD ', TRY: '₺', AED: 'AED ' };
                return symbols[code] || '£';
            };

            // Map a country of operation to its currency code. This is the source of truth so
            // expenses/collections always use the right currency even if an employee record's
            // stored currency field is stale or missing.
            const getCurrencyForCountry = (country) => {
                if (!country) return null;
                const c = country.trim().toLowerCase();
                const map = {
                  'united kingdom': 'GBP', 'uk': 'GBP', 'england': 'GBP', 'britain': 'GBP', 'great britain': 'GBP',
                  'iraq': 'IQD',
                  'united states': 'USD', 'usa': 'USD', 'us': 'USD',
                  'germany': 'EUR',
                  'france': 'EUR',
                  'netherlands': 'EUR', 'netherland': 'EUR', 'holland': 'EUR',
                  'belgium': 'EUR',
                  'turkey': 'TRY',
                  'uae': 'AED', 'united arab emirates': 'AED'
                };
                return map[c] || null;
            };

            // Resolve an employee's currency: prefer their country of operation, then their stored
            // currency field, then GBP as a last resort.
            const resolveEmployeeCurrency = (emp) => {
                if (!emp) return 'GBP';
                return getCurrencyForCountry(emp.country) || emp.currency || 'GBP';
            };

            const getEmployeeCurrency = (employeeId) => {
                const emp = employees.find(e => e.id === employeeId);
                return emp ? getCurrencySymbol(resolveEmployeeCurrency(emp)) : '£';
            };

            // ── Multi-currency accounts ────────────────────────────────────────────────
            // Permitted employees hold FOUR independent ledgers (IQD/USD/GBP/EUR) instead of
            // a single balance. Expenses and collections are recorded against a chosen
            // currency and only ever move that currency's balance. An internal FX exchange
            // debits one ledger and credits another at a stated rate.
            const MULTI_CURRENCIES = ['IQD', 'USD', 'GBP', 'EUR'];

            // Permission lives on the employee record (a per-employee toggle in Employee Management).
            const isMultiCurrencyEmployee = (emp) => {
                if (!emp) return false;
                return emp.multiCurrency === true || emp.multiCurrency === 1 || emp.multiCurrency === 'true';
            };

            // FX exchanges are stored as an 'account_credit'-style adjustment whose reason carries
            // a machine-readable tag — same convention already used for [BANK] payments and
            // [PERIOD:...] settlements, so this needs no DB schema change.
            //   [FX:USD>IQD@1450|sell=100|buy=145000]
            const FX_TAG_RE = /^\[FX:([A-Z]{3})>([A-Z]{3})@([\d.]+)\|sell=([\d.]+)\|buy=([\d.]+)\]/;
            const buildFxTag = (from, to, rate, sellAmt, buyAmt) =>
                '[FX:' + from + '>' + to + '@' + rate + '|sell=' + sellAmt + '|buy=' + buyAmt + ']';
            const parseFxTag = (reason) => {
                const m = FX_TAG_RE.exec(reason || '');
                if (!m) return null;
                return { from: m[1], to: m[2], rate: parseFloat(m[3]), sell: parseFloat(m[4]), buy: parseFloat(m[5]) };
            };
            const stripTags = (reason) => (reason || '').replace(FX_TAG_RE, '').replace(/^\[BANK\]\s*/, '').replace(/\[CUR:[A-Z]{3}\]\s*/, '').trim();

            // Settlements (and other adjustment types with no Currency column) tag which account
            // they apply to the same way — [CUR:USD]. Without this, a settlement of one currency
            // account would silently fall back to the employee's DEFAULT currency below, wrongly
            // crediting the wrong ledger.
            const CUR_TAG_RE = /\[CUR:([A-Z]{3})\]/;
            const buildCurTag = (cur) => '[CUR:' + cur + ']';
            const extractCurTag = (reason) => {
                const m = CUR_TAG_RE.exec(reason || '');
                return m && MULTI_CURRENCIES.indexOf(m[1]) !== -1 ? m[1] : null;
            };

            // Currency an individual record belongs to. Checks the [CUR:XXX] tag first (for
            // record types with no Currency column, e.g. settlements), then an actual Currency
            // column, then falls back to the employee's default currency for older records saved
            // before multi-currency was enabled.
            const recordCurrency = (rec, emp) => {
                const tagged = extractCurTag(rec && rec.reason);
                if (tagged) return tagged;
                const c = (rec && (rec.currency || rec.Currency)) || '';
                return MULTI_CURRENCIES.indexOf(c) !== -1 ? c : resolveEmployeeCurrency(emp);
            };

            // ---- Possible duplicate expenses ----------------------------------------------------------
            // Two expenses are linked when they belong to the same employee, are in the same currency and
            // have exactly the same amount, AND either
            //   • are on the same date, or carry the same receipt reference  -> 'high'  (likely duplicate)
            //   • are within EXPENSE_DUP_WINDOW_DAYS days of each other AND share a category or description -> 'possible'
            // Rejected expenses are ignored (a rejected claim is already a decision), so rejecting the
            // duplicate automatically clears the flag on the original.
            const EXPENSE_DUP_WINDOW_DAYS = 3;
            const expenseDayNumber = (d) => Math.round(new Date(String(d || '').slice(0, 10) + 'T12:00:00').getTime() / 86400000);
            const findDuplicateExpenses = (list, curOf) => {
                const groups = {};
                list.forEach(function(e) {
                  if (!e || e.status === 'rejected') return;
                  const key = e.employeeId + '|' + curOf(e) + '|' + Math.round((parseFloat(e.amount) || 0) * 100);
                  (groups[key] = groups[key] || []).push(e);
                });
                const norm = function(v) { return String(v || '').trim().toLowerCase(); };
                const result = {};
                Object.keys(groups).forEach(function(k) {
                  const g = groups[k];
                  if (g.length < 2) return;
                  for (let i = 0; i < g.length; i++) {
                   for (let j = i + 1; j < g.length; j++) {
                  const a = g[i], b = g[j];
                  const sameDate = String(a.date).slice(0, 10) === String(b.date).slice(0, 10);
                  const sameReceipt = !!norm(a.receiptNote) && norm(a.receiptNote) === norm(b.receiptNote);
                  const dayDiff = Math.abs(expenseDayNumber(a.date) - expenseDayNumber(b.date));
                  const sameCategory = norm(a.category) === norm(b.category);
                  const sameDesc = !!norm(a.description) && norm(a.description) === norm(b.description);
                  let level = null;
                  if (sameDate || sameReceipt) level = 'high';
                  else if (dayDiff <= EXPENSE_DUP_WINDOW_DAYS && (sameCategory || sameDesc)) level = 'possible';
                  if (!level) continue;
                  const reasons = ['same amount'];
                  reasons.push(sameDate ? 'same date' : dayDiff + ' day' + (dayDiff !== 1 ? 's' : '') + ' apart');
                  if (sameCategory) reasons.push('same category');
                  if (sameDesc) reasons.push('same description');
                  if (sameReceipt) reasons.push('same receipt ref');
                  [[a, b], [b, a]].forEach(function(pair) {
                   const me = pair[0], other = pair[1];
                   const r = result[me.id] = result[me.id] || { level: 'possible', twins: [] };
                   r.twins.push({ exp: other, level: level, reasons: reasons });
                   if (level === 'high') r.level = 'high';
                  });
                   }
                  }
                });
                return result;
            };
            const describeExpenseTwin = (t, curSym) => {
                const e = t.exp;
                return '• ' + new Date(e.date).toLocaleDateString('en-GB') + ' · ' + e.category + ' · ' + curSym + fmt2((parseFloat(e.amount) || 0)) + ' · ' + e.status + (e.description ? ' · "' + e.description + '"' : '') + '  (' + t.reasons.join(', ') + ')';
            };

            const extractTime = (val) => {
                if (!val) return '';
                if (val.includes('T')) return val.split('T')[1].substring(0, 5);
                return val.substring(0, 5);
            };

            const parsePermissions = (p) => {
                try { if (!p) return {}; return typeof p === "string" ? JSON.parse(p) : p; } catch(e) { return {}; }
            };

            const loadTimesheetsFromAPI = async () => {
                try {
                  const data = await apiCall(API_ENDPOINTS.timesheets);
                  if (data.success && data.timesheets) {
                   const mapped = data.timesheets.map(ts => ({
                  id: ts.Id || ts.id,
                  employeeId: ts.EmployeeId || ts.employeeId,
                  date: (ts.Date || ts.date || '').split('T')[0],
                  startTime: extractTime(ts.StartTime || ts.startTime || ts.CheckInTime || ts.checkInTime || ''),
                  finishTime: extractTime(ts.FinishTime || ts.finishTime || ts.CheckOutTime || ts.checkOutTime || ''),
                  regularHours: parseFloat(ts.RegularHours || ts.regularHours || 0),
                  overtimeHours: parseFloat(ts.OvertimeHours || ts.overtimeHours || 0),
                  // Rate stamped onto this shift when its hours were actually computed (checkout).
                  // null for shifts that predate this feature — callers fall back to the
                  // employee's current rate for those, exactly as before.
                  hourlyRate: (ts.HourlyRate != null ? ts.HourlyRate : (ts.hourlyRate != null ? ts.hourlyRate : null)),
                  overtimeRate: (ts.OvertimeRate != null ? ts.OvertimeRate : (ts.overtimeRate != null ? ts.overtimeRate : null)),
                  status: (ts.Status || ts.status || 'pending').toLowerCase(),
                  notes: ts.Notes || ts.notes || '',
                  locationId: ts.LocationId || ts.locationId || null,
                  locationName: ts.LocationName || ts.locationName || null,
                  checkInLocation: ts.CheckInLocation || ts.checkInLocation || null,
                  checkOutLocation: ts.CheckOutLocation || ts.checkOutLocation || null,
                  breakMinutes: ts.BreakMinutes || ts.breakMinutes || 0,
                  manualEntry: ts.ManualEntry || ts.manualEntry || false
                   }));
                   lockScroll();
                   setTimesheets(mapped);
                   return mapped;

                  }
                } catch (error) {
                  console.error('Failed to load timesheets:', error);
                }
            };

            const handleLogin = async (email, password) => {
                try {
                  const data = await apiCall(API_ENDPOINTS.login, {
                   method: 'POST',
                   body: JSON.stringify({ email, password }),
                  });

                  if (data && data.success && data.user) {
                   setAuthToken(data.token);

                   const mappedUser = {
                  id: data.user.Id || data.user.id,
                  employeeId: data.user.EmployeeId || data.user.employeeId || '',
                  firstName: data.user.FirstName || data.user.firstName || '',
                  lastName: data.user.LastName || data.user.lastName || '',
                  email: data.user.Email || data.user.email || '',
                  department: data.user.Department || data.user.department || '',
                  position: data.user.Position || data.user.position || '',
                  isAdmin: data.user.IsAdmin || data.user.isAdmin || false,
                  hourlyRate: data.user.HourlyRate || data.user.hourlyRate || 0,
                  country: data.user.Country || data.user.country || '',
                  currency: data.user.Currency || data.user.currency || 'GBP',
                  overtimeRate: (data.user.OvertimeRate != null ? data.user.OvertimeRate : (data.user.overtimeRate != null ? data.user.overtimeRate : null)),
                  standardHours: data.user.StandardHours || data.user.standardHours || null,
                  minimumHours: data.user.MinimumHours || data.user.minimumHours || null,
                  multiCurrency: (data.user.MultiCurrency === true || data.user.MultiCurrency === 1 || data.user.multiCurrency === true || data.user.multiCurrency === 1),
                  branches: (() => { try { return JSON.parse(data.user.Branches || data.user.branches || '[]'); } catch(e) { return Array.isArray(data.user.branches) ? data.user.branches : []; } })(),
                  assignedLocations: data.user.AssignedLocations || data.user.assignedLocations || [],
                  adminPermissions: parsePermissions(data.user.AdminPermissions || data.user.adminPermissions)
                   };
                   setCurrentUser(mappedUser);
                   setCurrentView(mappedUser.isAdmin ? 'admin-dashboard' : 'employee-dashboard');

                   setTimeout(() => {
                  loadEmployeesFromAPI();
                  loadLocationsFromAPI();
                  loadTimesheetsFromAPI();
                  loadAdjustmentsFromAPI();
                   }, 100);

                   return true;
                  }
                  return false;
                } catch (error) {
                  console.error('Login failed:', error);
                  alert('Login failed: ' + error.message);
                  return false;
                }
            };

            const handleChangePassword = async (currentPassword, newPassword) => {
                try {
                  const data = await apiCall(`${API_ENDPOINTS.employees}/${currentUser.id}`, {
                   method: 'PUT',
                   body: JSON.stringify({ currentPassword, password: newPassword })
                  });
                  if (!data.success) throw new Error(data.error || 'Failed to change password');
                  return { success: true };
                } catch (error) {
                  return { success: false, error: error.message };
                }
            };

            const handleAdminResetPassword = async (employeeId, newPassword) => {
                try {
                  const data = await apiCall(`${API_ENDPOINTS.employees}/${employeeId}`, {
                   method: 'PUT',
                   body: JSON.stringify({ password: newPassword })
                  });
                  if (!data.success) throw new Error(data.error || 'Failed to reset password');
                  return { success: true };
                } catch (error) {
                  return { success: false, error: error.message };
                }
            };

            const handleLogout = () => {
                clearAuthToken();
                setCurrentUser(null);
                setCurrentView('login');
            };

            const handleRegisterEmployee = async (employeeData) => {
                try {
                  const data = await apiCall(API_ENDPOINTS.register, {
                   method: 'POST',
                   body: JSON.stringify({
                  firstName: employeeData.firstName,
                  lastName: employeeData.lastName,
                  email: employeeData.email,
                  password: employeeData.password,
                  department: employeeData.department || '',
                  position: employeeData.position || '',
                  country: employeeData.country || '',
                  hourlyRate: employeeData.hourlyRate || 0,
                   }),
                  });

                  if (data.success) {
                   setAuthToken(data.token);
                   const u = data.user;

                   const mappedUser = {
                  id: u.id || u.Id,
                  employeeId: u.employeeId || u.EmployeeId || '',
                  firstName: u.firstName || u.FirstName || '',
                  lastName: u.lastName || u.LastName || '',
                  email: u.email || u.Email || '',
                  department: u.department || u.Department || '',
                  position: u.position || u.Position || '',
                  isAdmin: u.isAdmin || u.IsAdmin || false,
                  hourlyRate: u.hourlyRate || u.HourlyRate || 0,
                  country: u.country || u.Country || '',
                  currency: u.currency || u.Currency || 'GBP',
                  overtimeRate: (u.overtimeRate != null ? u.overtimeRate : (u.OvertimeRate != null ? u.OvertimeRate : null)),
                  standardHours: u.standardHours || u.StandardHours || null,
                  minimumHours: u.minimumHours || u.MinimumHours || null,
                  multiCurrency: (u.MultiCurrency === true || u.MultiCurrency === 1 || u.multiCurrency === true || u.multiCurrency === 1),
                  branches: (() => { try { return JSON.parse(u.Branches || u.branches || '[]'); } catch(e) { return Array.isArray(u.branches) ? u.branches : []; } })(),
                  assignedLocations: u.assignedLocations || u.AssignedLocations || [],
                  adminPermissions: parsePermissions(u.adminPermissions || u.AdminPermissions)
                   };
                   setCurrentUser(mappedUser);
                   setCurrentView('employee-dashboard');

                   await loadEmployeesFromAPI();
                   return true;
                  }
                  return false;
                } catch (error) {
                  console.error('Registration failed:', error);
                  alert('Registration failed: ' + error.message);
                  return false;
                }
            };

            const loadEmployeesFromAPI = async () => {
                try {
                  const data = await apiCall(API_ENDPOINTS.employees);
                  if (data.success) {

                   const mappedEmployees = data.employees.map(emp => ({
                  id: emp.Id,
                  employeeId: emp.EmployeeId,
                  firstName: emp.FirstName,
                  lastName: emp.LastName,
                  email: emp.Email,
                  department: emp.Department || '',
                  position: emp.Position || '',
                  isAdmin: emp.IsAdmin,
                  hourlyRate: parseFloat(emp.HourlyRate) || 0,
                  country: emp.Country || emp.country || '',
                  currency: emp.Currency || emp.currency || 'GBP',
                  assignedLocations: emp.AssignedLocations || [],
                  branches: (() => { try { return JSON.parse(emp.Branches || emp.branches || '[]'); } catch(e) { return []; } })(),
                  adminPermissions: parsePermissions(emp.AdminPermissions || emp.adminPermissions),
                  standardHours: emp.StandardHours || emp.standardHours || null,
                  overtimeRate: emp.OvertimeRate || emp.overtimeRate || null,
                  minimumHours: emp.MinimumHours !== undefined ? (emp.MinimumHours || emp.minimumHours || null) : (emp.minimumHours || null),
                  // Multi-currency flag. Stored server-side; falls back to false for older records.
                  multiCurrency: (emp.MultiCurrency === true || emp.MultiCurrency === 1 || emp.multiCurrency === true || emp.multiCurrency === 1)
                   }));
                   lockScroll();
                   setEmployees(mappedEmployees);

                  }
                } catch (error) {
                  console.error('Failed to load employees from API:', error);

                }
            };

            const handleAdminAddEmployee = async (employeeData) => {
                try {
                  const data = await apiCall(API_ENDPOINTS.employees, {
                   method: 'POST',
                   body: JSON.stringify({
                  firstName: employeeData.firstName,
                  lastName: employeeData.lastName,
                  email: employeeData.email,
                  password: employeeData.password,
                  department: employeeData.department,
                  position: employeeData.position,
                  hourlyRate: parseFloat(employeeData.hourlyRate) || 0,
                  isAdmin: employeeData.isAdmin || false,
                  assignedLocations: employeeData.assignedLocations || [],
                  adminPermissions: employeeData.adminPermissions || {}
                   }),
                  });

                  if (data.success) {
                   await loadEmployeesFromAPI();
                   alert('Employee added successfully!');
                   return true;
                  }
                  return false;
                } catch (error) {
                  console.error('Failed to add employee:', error);
                  alert('Failed to add employee: ' + error.message);
                  return false;
                }
            };

            const handleUpdateEmployee = async (employeeId, updatedData) => {
                try {

                  const payload = { ...updatedData };
                  if (Array.isArray(payload.branches)) {
                   payload.branches = JSON.stringify(payload.branches);
                  }
                  const data = await apiCall(`${API_ENDPOINTS.employees}/${employeeId}`, {
                   method: 'PUT',
                   body: JSON.stringify(payload)
                  });

                  if (data.success) {
                   await loadEmployeesFromAPI();
                   console.log('Employee updated successfully');
                  }
                } catch (error) {
                  console.error('Failed to update employee:', error);
                  alert('Failed to update employee: ' + error.message);
                }
            };

            const handleDeleteEmployee = async (employeeId) => {
                const hasTimesheets = timesheets.some(ts => ts.employeeId === employeeId);
                if (hasTimesheets) {
                  if (!window.confirm('This employee has timesheet records. Are you sure you want to delete? This action cannot be undone.')) return;
                }
                try {
                  const data = await apiCall(`${API_ENDPOINTS.employees}/${employeeId}`, { method: 'DELETE' });
                  if (!data.success) throw new Error(data.error || 'Failed to delete');
                  setEmployees(employees.filter(emp => emp.id !== employeeId));
                  setTimesheets(timesheets.filter(ts => ts.employeeId !== employeeId));
                } catch (error) {
                  alert('Failed to delete employee: ' + error.message);
                }
            };

            const handleCreateAdmin = async (adminData, permissions) => {
                try {
                  const data = await apiCall(API_ENDPOINTS.employees, {
                   method: 'POST',
                   body: JSON.stringify({
                  firstName: adminData.firstName,
                  lastName: adminData.lastName,
                  email: adminData.email,
                  password: adminData.password,
                  department: adminData.department || 'Administration',
                  position: adminData.position || '',
                  hourlyRate: parseFloat(adminData.hourlyRate) || 0,
                  isAdmin: true,
                  assignedLocations: [],
                  adminPermissions: permissions,
                   })
                  });
                  if (!data.success) throw new Error(data.error || 'Failed to create admin');

                  if (data.employee && data.employee.Id) {
                   await apiCall(`${API_ENDPOINTS.employees}/${data.employee.Id}`, {
                  method: 'PUT',
                  body: JSON.stringify({ adminPermissions: permissions })
                   });
                  }
                  await loadEmployeesFromAPI();
                } catch (error) {
                  alert('Failed to create admin: ' + error.message);
                }
            };

            const handleUpdateAdminPermissions = async (adminId, permissions) => {
                try {
                  await apiCall(`${API_ENDPOINTS.employees}/${adminId}`, {
                   method: 'PUT',
                   body: JSON.stringify({ adminPermissions: permissions })
                  });
                  await loadEmployeesFromAPI();
                } catch (error) {
                  alert('Failed to update permissions: ' + error.message);
                }
            };

            const handleRemoveAdmin = async (adminId) => {
                try {
                  await apiCall(`${API_ENDPOINTS.employees}/${adminId}`, {
                   method: 'PUT',
                   body: JSON.stringify({ isAdmin: false, adminPermissions: {} })
                  });
                  await loadEmployeesFromAPI();
                } catch (error) {
                  alert('Failed to remove admin status: ' + error.message);
                }
            };

            const hasPermission = (permission) => {
                if (!currentUser || !currentUser.isAdmin || !currentUser.adminPermissions) {
                  return false;
                }
                return currentUser.adminPermissions[permission] === true;
            };

            // Agent visibility is scoped by country of operation.
            // - Default: an admin sees only agents in their OWN country.
            // - adminPermissions.agentCountries (array): extra granted countries.
            // - adminPermissions.viewAllAgentCountries (bool): override → see every country.
            const canSeeAllAgentCountries = (user) => {
                const u = user || currentUser;
                if (!u) return false;
                const perms = u.adminPermissions || {};
                if (perms.viewAllAgentCountries === true) return true;
                // Safety net (narrow): only an UNSCOPED top-level admin sees all — i.e. one
                // who can create admins / manage permissions AND has no country of operation
                // set. As soon as an admin has a country, the scope is respected even if they
                // hold elevated permissions. This keeps the owner from being locked out while
                // still country-locking a configured admin (e.g. an Iraq admin).
                const isTopLevel = perms.canCreateAdmins === true || perms.canManageAdminPermissions === true;
                const hasCountry = !!(u.country && u.country.trim());
                if (isTopLevel && !hasCountry) return true;
                return false;
            };

            const getVisibleAgentCountries = (user) => {
                const u = user || currentUser;
                if (!u) return [];
                const perms = u.adminPermissions || {};
                const set = [];
                const norm = (c) => (c || '').trim().toLowerCase();
                if (u.country && norm(u.country)) set.push(norm(u.country));
                if (Array.isArray(perms.agentCountries)) {
                  perms.agentCountries.forEach(c => { if (norm(c) && set.indexOf(norm(c)) === -1) set.push(norm(c)); });
                }
                return set;
            };

            // Returns true if the given agent (by its country) is visible to the user.
            const isAgentVisible = (agentCountry, user) => {
                if (canSeeAllAgentCountries(user)) return true;
                const visible = getVisibleAgentCountries(user);
                // If the admin has no country set and no grants, fall back to seeing all
                // (avoids accidentally hiding everything from a misconfigured admin).
                if (visible.length === 0) return true;
                return visible.indexOf((agentCountry || '').trim().toLowerCase()) !== -1;
            };

            const calculateLeaveBalance = (employeeId) => {
                const approvedTimesheets = timesheets.filter(ts =>
                  ts.employeeId === employeeId && ts.status === 'approved'
                );
                const totalHours = approvedTimesheets.reduce((sum, ts) =>
                  sum + (ts.regularHours || 0) + (ts.overtimeHours || 0), 0
                );
                const accruedMinutes = totalHours;

                const paidOut = financialAdjustments
                  .filter(a => a.employeeId === employeeId && a.type === 'annual_leave')
                  .reduce((sum, a) => sum + (a.hours || 0), 0);
                const remainingMinutes = Math.max(accruedMinutes - paidOut, 0);
                return { accruedMinutes, paidOut, remainingMinutes, totalHours };
            };

            const notesRef = React.useRef(null);

            const handleSubmitTimesheet = async () => {
                if (!newTimesheet.startTime || !newTimesheet.finishTime) {
                  alert('Please complete both check-in and check-out by scanning the QR code.');
                  return;
                }
                if (!newTimesheet.locationId) {
                  alert('Location verification is required. Please scan the QR code at your work location.');
                  return;
                }
                setPendingBreakMinutes('');
                setShowBreakModal(true);
            };

            const handleConfirmSubmitTimesheet = async (breakMins) => {
                if (isSubmittingTimesheet) return;
                setIsSubmittingTimesheet(true);
                setShowBreakModal(false);
                const { regular, overtime } = calculateHours(newTimesheet.startTime, newTimesheet.finishTime, currentUser.id, breakMins);
                const today = new Date().toISOString().split('T')[0];
                try {
                  const checkInLocStr = newTimesheet.checkInLocation
                   ? `${newTimesheet.checkInLocation.locationName} (${Number(newTimesheet.checkInLocation.lat).toFixed(5)}, ${Number(newTimesheet.checkInLocation.lng).toFixed(5)})`
                   : null;
                  const checkOutLocStr = newTimesheet.checkOutLocation
                   ? `${newTimesheet.checkOutLocation.locationName} (${Number(newTimesheet.checkOutLocation.lat).toFixed(5)}, ${Number(newTimesheet.checkOutLocation.lng).toFixed(5)})`
                   : null;


                  let activeId = localStorage.getItem('bpost_active_checkin_id');
                  // Pull the freshest list so the lookup below isn't fooled by stale local state
                  // (a common cause of duplicate records).
                  let freshTs = timesheets;
                  try { const reloaded = await loadTimesheetsFromAPI(); if (reloaded) freshTs = reloaded; } catch(e) {}
                  if (!activeId) {
                   // Fallback: find this employee's open check-in so we UPDATE it instead of creating a
                   // duplicate. Match any 'checkedin' record (not just today's) — an employee can only
                   // have one open check-in at a time, and a date/timezone mismatch must not spawn a
                   // second record that would later show as a stray pending copy on the portal.
                   const openRecords = freshTs
                  .filter(function(ts) { return ts.employeeId === currentUser.id && (ts.status === 'checkedin' || ts.status === 'checkedout'); })
                  .sort(function(a, b) { return new Date(b.date) - new Date(a.date); });
                   if (openRecords.length > 0) activeId = openRecords[0].id;
                  } else {
                   // Verify the stored id still exists and is open; if it was already submitted/approved,
                   // don't reuse it — fall back to a fresh open record or a clean POST.
                   const stored = freshTs.find(function(ts){ return String(ts.id) === String(activeId); });
                   if (stored && stored.status !== 'checkedin' && stored.status !== 'checkedout') {
                  const stillOpen = freshTs.filter(function(ts){ return ts.employeeId === currentUser.id && (ts.status === 'checkedin' || ts.status === 'checkedout'); })
                   .sort(function(a,b){ return new Date(b.date) - new Date(a.date); });
                  activeId = stillOpen.length > 0 ? stillOpen[0].id : null;
                   }
                  }

                  let data;
                  if (activeId) {

                   data = await apiCall(API_ENDPOINTS.timesheets + '/' + activeId, {
                  method: 'PUT',
                  body: JSON.stringify({
                   finishTime: newTimesheet.finishTime,
                   regularHours: regular,
                   overtimeHours: overtime,
                   breakMinutes: parseInt(breakMins) || 0,
                   notes: (notesRef && notesRef.current ? notesRef.current.value : newTimesheet.notes) || '',
                   checkOutLocation: checkOutLocStr,
                   status: 'pending'
                  })
                   });
                  } else {
                   data = await apiCall(API_ENDPOINTS.timesheets, {
                  method: 'POST',
                  body: JSON.stringify({
                   date: newTimesheet.date,
                   startTime: newTimesheet.startTime,
                   finishTime: newTimesheet.finishTime,
                   regularHours: regular,
                   overtimeHours: overtime,
                   breakMinutes: parseInt(breakMins) || 0,
                   notes: (notesRef && notesRef.current ? notesRef.current.value : newTimesheet.notes) || '',
                   locationId: newTimesheet.locationId,
                   checkInLocation: checkInLocStr,
                   checkOutLocation: checkOutLocStr,
                  })
                   });
                  }

                  if (data.success) {
                   localStorage.removeItem('bpost_active_checkin_id');
                   await loadTimesheetsFromAPI();
                   const cleared = { date: today, startTime: '', finishTime: '', notes: '', locationId: null, checkInLocation: null, checkOutLocation: null };
                   setNewTimesheet(cleared);
                   if (notesRef && notesRef.current) notesRef.current.value = '';
                   localStorage.removeItem('bpost_current_timesheet');
                   alert('✓ Your timesheet has been submitted successfully.');
                  } else {
                   alert('Unable to submit the timesheet: ' + (data.error || 'Unknown error'));
                  }
                } catch (error) {
                  console.error('Failed to submit timesheet:', error);
                  alert('Unable to submit the timesheet: ' + error.message);
                } finally {
                  setIsSubmittingTimesheet(false);
                }
            };

            const handleSubmitManualEntry = () => {
                if (!manualEntryData.employeeId || !manualEntryData.date || !manualEntryData.startTime || !manualEntryData.finishTime) {
                  alert('Please fill in all required fields');
                  return;
                }

                const { regular, overtime } = calculateHours(manualEntryData.startTime, manualEntryData.finishTime, parseInt(manualEntryData.employeeId), manualEntryData.breakMinutes || 0);

                const timesheet = {
                  id: timesheets.length + 1,
                  employeeId: parseInt(manualEntryData.employeeId),
                  date: manualEntryData.date,
                  startTime: manualEntryData.startTime,
                  finishTime: manualEntryData.finishTime,
                  regularHours: regular,
                  overtimeHours: overtime,
                  status: manualEntryData.status,
                  notes: manualEntryData.notes + ' (Manual Entry by Admin)',
                  locationId: parseInt(manualEntryData.locationId) || null,
                  checkInLocation: null,
                  checkOutLocation: null,
                  manualEntry: true,
                  enteredBy: currentUser.id
                };

                setTimesheets([...timesheets, timesheet]);
                setManualEntryData({
                  employeeId: '',
                  date: new Date().toISOString().split('T')[0],
                  startTime: '',
                  finishTime: '',
                  locationId: '',
                  notes: '',
                  status: 'approved'
                });

                alert('✓ Manual timesheet entry added successfully!');
                setShowManualEntry(false);
            };

            const handleManualTimesheetEntry = async (employeeId, entryData) => {
                const { regular, overtime } = calculateHours(entryData.startTime, entryData.finishTime, parseInt(employeeId), entryData.breakMinutes || 0);
                const notes = entryData.notes ? entryData.notes + ' (Added manually by admin)' : '(Added manually by admin)';
                const data = await apiCall(API_ENDPOINTS.timesheets, {
                  method: 'POST',
                  body: JSON.stringify({
                   employeeId: parseInt(employeeId),
                   date: entryData.date,
                   startTime: entryData.startTime,
                   finishTime: entryData.finishTime,
                   regularHours: regular,
                   overtimeHours: overtime,
                   status: entryData.autoApprove ? 'approved' : 'pending',
                   notes,
                   locationId: entryData.locationId || null,
                  })
                });
                if (!data.success) throw new Error(data.error || 'Failed to save timesheet');
                await loadTimesheetsFromAPI();
            };

            const handleUpdateRate = (employeeId, newRate) => {
                setEmployees(employees.map(emp =>
                  emp.id === employeeId ? { ...emp, hourlyRate: parseFloat(newRate) } : emp
                ));
            };

            const handleForceCheckout = async (timesheetId, empName) => {
                if (!window.confirm('Clock out ' + empName + '? This marks their open shift as checked out so they no longer appear as currently working. They can still submit/adjust the timesheet afterwards.')) return;
                const previousTimesheets = timesheets;
                setTimesheets(timesheets.map(ts =>
                  ts.id === timesheetId ? { ...ts, status: 'checkedout' } : ts
                ));
                try {
                  const result = await apiCall(API_ENDPOINTS.timesheets + '/' + timesheetId, {
                   method: 'PUT',
                   body: JSON.stringify({ status: 'checkedout' })
                  });
                  if (result && result.success === false) throw new Error(result.error || 'API error');
                  await loadTimesheetsFromAPI();
                } catch (error) {
                  console.error('Failed to force checkout:', error);
                  setTimesheets(previousTimesheets);
                  alert('Failed to clock out ' + empName + ': ' + error.message);
                }
            };

            const handleTimesheetStatus = async (timesheetId, status) => {
                const previousTimesheets = timesheets;
                setTimesheets(timesheets.map(ts =>
                  ts.id === timesheetId ? { ...ts, status } : ts
                ));
                try {

                  const action = status === 'approved' ? 'approve' : 'reject';
                  const endpoint = `${API_ENDPOINTS.timesheets}/${timesheetId}/${action}`;
                  const result = await apiCall(endpoint, {
                   method: 'POST',
                   body: JSON.stringify({ approvedBy: currentUser.id })
                  });
                  if (result && result.success === false) throw new Error(result.error || 'API error');
                  await loadTimesheetsFromAPI();
                } catch (error) {
                  console.error('Failed to update timesheet status:', error);
                  setTimesheets(previousTimesheets);
                  alert(`Failed to ${status} timesheet: ${error.message}`);
                }
            };

            const handleDeleteTimesheet = async (timesheetId) => {
                const ts = timesheets.find(t => t.id === timesheetId);
                const emp = employees.find(e => e.id === ts?.employeeId);
                const name = emp ? `${emp.firstName} ${emp.lastName}` : 'this employee';
                if (!window.confirm(`Delete this timesheet for ${name} on ${ts?.date}?\n\nThis is permanent and cannot be undone.`)) return;
                try {
                  const result = await apiCall(`${API_ENDPOINTS.timesheets}/${timesheetId}`, { method: 'DELETE' });
                  if (result && result.success === false) throw new Error(result.error || 'API error');
                  setTimesheets(timesheets.filter(t => t.id !== timesheetId));
                } catch (error) {
                  console.error('Failed to delete timesheet:', error);
                  alert('Failed to delete timesheet: ' + error.message);
                }
            };

            const calculatePayroll = (employeeId) => {
                const employee = employees.find(emp => emp.id === employeeId) || currentUser || { hourlyRate: 0, currency: 'GBP' };
                const employeeTimesheets = timesheets.filter(ts =>
                  ts.employeeId === employeeId && ts.status === 'approved'
                );

                const totalRegular = employeeTimesheets.reduce((sum, ts) => sum + ts.regularHours, 0);
                const totalOvertime = employeeTimesheets.reduce((sum, ts) => sum + ts.overtimeHours, 0);
                const empOvertimeRate = employee.overtimeRate || payrollSettings.overtimeMultiplier;

                // Pay is computed PER SHIFT using the rate that was stamped on that shift at the
                // time it was worked (ts.hourlyRate/ts.overtimeRate) — so changing an employee's
                // rate today only affects shifts from today onward, never past ones. Older shifts
                // that predate this feature have no stamped rate and fall back to the employee's
                // current rate (the best available approximation for pre-existing data).
                let minimumHoursBonus = 0;
                let basePay = 0;
                employeeTimesheets.forEach(ts => {
                  const reg = ts.regularHours || 0;
                  const ot = ts.overtimeHours || 0;
                  const shiftRate = (ts.hourlyRate != null && ts.hourlyRate !== '') ? parseFloat(ts.hourlyRate) : (employee.hourlyRate || 0);
                  const shiftOtMult = (ts.overtimeRate != null && ts.overtimeRate !== '') ? parseFloat(ts.overtimeRate) : empOvertimeRate;
                  let shiftRegular = reg;
                  if (employee.minimumHours) {
                   const minH = parseFloat(employee.minimumHours);
                   const dayTotal = reg + ot;
                   if (dayTotal > 0 && dayTotal < minH) {
                  const bonus = minH - dayTotal;
                  minimumHoursBonus += bonus;
                  shiftRegular += bonus;
                   }
                  }
                  basePay += (shiftRegular * shiftRate) + (ot * shiftRate * shiftOtMult);
                });
                const effectiveRegularHours = totalRegular + minimumHoursBonus;
                const regularPay = effectiveRegularHours * (employee.hourlyRate || 0); // display-only aggregate at current rate
                const overtimePay = totalOvertime * (employee.hourlyRate || 0) * empOvertimeRate; // display-only aggregate at current rate

                const totalBreakMinutes = employeeTimesheets.reduce((sum, ts) => {
                  return sum + (ts.breakMinutes || 0);
                }, 0);
                const breakDeduction = 0; // hours stored are already net of break; do not re-deduct

                const empAdjustments = financialAdjustments.filter(adj => adj.employeeId === employeeId);
                const bonuses = empAdjustments.filter(a => a.type === 'bonus' || a.type === 'annual_leave').reduce((sum, a) => sum + a.amount, 0);
                const penalties = empAdjustments.filter(a => a.type === 'penalty').reduce((sum, a) => sum + a.amount, 0);
                const advances = empAdjustments.filter(a => a.type === 'advance').reduce((sum, a) => sum + a.amount, 0);
                const sickPay = empAdjustments.filter(a => a.type === 'sick_pay').reduce((sum, a) => sum + a.amount, 0);
                const payments = empAdjustments.filter(a => a.type === 'payment').reduce((sum, a) => sum + a.amount, 0);

                const totalAdjustments = bonuses - penalties - advances + sickPay;
                const totalPay = basePay - breakDeduction + totalAdjustments;
                const balance = Math.max(totalPay - payments, 0);

                return {
                  regularHours: totalRegular,
                  effectiveRegularHours,
                  minimumHoursBonus,
                  overtimeHours: totalOvertime,
                  regularPay,
                  overtimePay,
                  breakDeduction,
                  totalBreakMinutes,
                  basePay,
                  bonuses,
                  penalties,
                  advances,
                  sickPay,
                  payments,
                  balance,
                  totalAdjustments,
                  totalPay
                };
            };

            const ChangePasswordModal = ({ onClose, adminReset, targetEmployee }) => {
                const [currentPassword, setCurrentPassword] = useState('');
                const [newPassword, setNewPassword] = useState('');
                const [confirmPassword, setConfirmPassword] = useState('');
                const [error, setError] = useState('');
                const [success, setSuccess] = useState('');
                const [loading, setLoading] = useState(false);

                const handleSubmit = async () => {
                  setError(''); setSuccess('');
                  if (newPassword.length < 6) return setError('New password must be at least 6 characters.');
                  if (newPassword !== confirmPassword) return setError('Passwords do not match.');
                  setLoading(true);
                  let result;
                  if (adminReset && targetEmployee) {
                   result = await handleAdminResetPassword(targetEmployee.id, newPassword);
                  } else {
                   if (!currentPassword) { setLoading(false); return setError('Please enter your current password.'); }
                   result = await handleChangePassword(currentPassword, newPassword);
                  }
                  setLoading(false);
                  if (result.success) {
                   setSuccess(adminReset ? `Password reset for ${targetEmployee.firstName} ${targetEmployee.lastName}.` : 'Password changed successfully.');
                   setTimeout(onClose, 1500);
                  } else {
                   setError(result.error || 'Unable to change the password.');
                  }
                };

                return (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
                  <div className="flex items-center justify-between p-6 border-b border-gray-200">
                   <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-indigo-600" />
                  {adminReset ? `Reset Password — ${targetEmployee?.firstName} ${targetEmployee?.lastName}` : 'Change Password'}
                   </h2>
                   <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
                  </div>
                  <div className="p-6 space-y-4">
                   {!adminReset && (
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Current Password</label>
                   <input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter current password" />
                  </div>
                   )}
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">New Password</label>
                  <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   placeholder="Min. 6 characters" />
                   </div>
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm New Password</label>
                  <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   placeholder="Repeat new password" />
                   </div>
                   {error && <p className="text-red-600 text-sm bg-red-50 border border-red-200 p-3 rounded-lg">{error}</p>}
                   {success && <p className="text-green-700 text-sm bg-green-50 border border-green-200 p-3 rounded-lg">✓ {success}</p>}
                   <button onClick={handleSubmit} disabled={loading}
                  className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50">
                  {loading ? 'Saving...' : (adminReset ? 'Reset Password' : 'Change Password')}
                   </button>
                  </div>
                   </div>
                  </div>
                );
            };

            const LoginScreen = () => {
                const [email, setEmail] = useState('');
                const [password, setPassword] = useState('');
                const [error, setError] = useState('');

                const onSubmit = async (e) => {
                  e.preventDefault();
                  setError('Signing in…');
                  const success = await handleLogin(email, password);
                  if (success) {
                   setError('');
                  } else {
                   setError('Invalid credentials. Please verify your email and password.');
                  }
                };

                return (
                  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
                   <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
                  <div className="text-center mb-8">
                   <img
                  src="logo.png"
                  alt="B-Post Logo"
                  className="h-20 mx-auto mb-6"
                  style={{objectFit: 'contain'}}
                   />
                   <h1 className="text-2xl font-bold text-gray-800">Employee Management System</h1>
                   <p className="text-gray-600 mt-2">GPS-Verified Attendance System</p>
                  </div>

                  <form onSubmit={onSubmit} className="space-y-6">
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                  <input
                   type="email"
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                   placeholder="employee@company.com"
                   required
                  />
                   </div>

                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                  <input
                   type="password"
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                   placeholder="Enter your password"
                   required
                  />
                   </div>

                   {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                   {error}
                  </div>
                   )}

                   <button
                  type="submit"
                  className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                   >
                  <LogIn className="w-5 h-5" />
                  Sign In
                   </button>
                  </form>

                  <div className="mt-6 text-center space-y-3">
                   <button
                  onClick={() => setCurrentView('register')}
                  className="text-indigo-600 hover:text-indigo-700 font-medium flex items-center justify-center gap-2 mx-auto"
                   >
                  <UserPlus className="w-4 h-4" />
                  Register as New Employee
                   </button>
                   <p className="text-xs text-gray-500">
                  Forgot your password? Contact your administrator to reset it.
                   </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-200">
                   <p className="text-xs text-gray-500 text-center">Demo Credentials:</p>
                   <p className="text-xs text-gray-600 text-center mt-1">Employee: john.smith@company.com / employee123</p>
                   <p className="text-xs text-gray-600 text-center">Admin: sarah.johnson@company.com / admin123</p>
                  </div>
                   </div>
                  </div>
                );
            };

            const RegistrationScreen = () => {
                const [formData, setFormData] = useState({
                  firstName: '',
                  lastName: '',
                  email: '',
                  department: '',
                  position: '',
                  country: '',
                  password: ''
                });

                const handleSubmit = async (e) => {
                  e.preventDefault();
                  const success = await handleRegisterEmployee(formData);
                  if (success) {
                   alert('Registration successful. You are now signed in.');

                  }
                };

                return (
                  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
                   <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-8 mt-8">
                  <div className="text-center mb-6">
                   <img
                  src="logo.png"
                  alt="B-Post Logo"
                  className="h-16 mx-auto mb-4"
                  style={{objectFit: 'contain'}}
                   />
                   <h2 className="text-3xl font-bold text-gray-800">Employee Registration</h2>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                   <div className="grid grid-cols-2 gap-4">
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                   <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                   />
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                   <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                   />
                  </div>
                   </div>

                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                  <input
                   type="email"
                   value={formData.email}
                   onChange={(e) => setFormData({...formData, email: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   required
                  />
                   </div>

                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Department</label>
                  <select
                   value={formData.department}
                   onChange={(e) => setFormData({...formData, department: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   required
                  >
                   <option value="">Select Department</option>
                   <option value="Engineering">Engineering</option>
                   <option value="Sales">Sales</option>
                   <option value="Marketing">Marketing</option>
                   <option value="Finance">Finance</option>
                   <option value="Operations">Operations</option>
                   <option value="Human Resources">Human Resources</option>
                  </select>
                   </div>

                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Position</label>
                  <input
                   type="text"
                   value={formData.position}
                   onChange={(e) => setFormData({...formData, position: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   required
                  />
                   </div>

                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Country of Operation <span className="text-red-500">*</span></label>
                  <select
                   value={formData.country}
                   onChange={(e) => setFormData({...formData, country: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   required
                  >
                   <option value="">Select Country</option>
                   <option value="United Kingdom">United Kingdom</option>
                   <option value="Iraq">Iraq</option>
                   <option value="United States">United States</option>
                   <option value="Germany">Germany</option>
                   <option value="France">France</option>
                   <option value="Netherlands">Netherlands</option>
                   <option value="Belgium">Belgium</option>
                   <option value="Turkey">Turkey</option>
                   <option value="UAE">UAE</option>
                   <option value="Other">Other</option>
                  </select>
                   </div>

                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                  <input
                   type="password"
                   value={formData.password}
                   onChange={(e) => setFormData({...formData, password: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   required
                   minLength={6}
                  />
                   </div>

                   <div className="flex gap-4 pt-4">
                  <button
                   type="submit"
                   className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
                  >
                   Complete Registration
                  </button>
                  <button
                   type="button"
                   onClick={() => setCurrentView('login')}
                   className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                  >
                   Cancel
                  </button>
                   </div>
                  </form>
                   </div>
                  </div>
                );
            };

            const QRScannerModal = ({ mode, onClose }) => {
                const [manualQR, setManualQR] = useState('');
                const [scanMethod, setScanMethod] = useState('camera');
                const [html5QrCode, setHtml5QrCode] = useState(null);
                const [isScanning, setIsScanning] = useState(false);

                useEffect(() => {
                  if (scanMethod === 'camera' && !isScanning) {
                   startCameraScanning();
                  }
                  return () => {
                   stopCameraScanning();
                  };
                }, [scanMethod]);

                const startCameraScanning = () => {
                  if (typeof Html5Qrcode === 'undefined') {
                   alert('The QR scanner could not be loaded. Please use manual entry instead.');
                   setScanMethod('manual');
                   return;
                  }

                  const qrCodeScanner = new Html5Qrcode("qr-reader");
                  setHtml5QrCode(qrCodeScanner);

                  const config = {
                   fps: 10,
                   qrbox: { width: 250, height: 250 },
                   aspectRatio: 1.0
                  };

                  qrCodeScanner.start(
                   { facingMode: "environment" },
                   config,
                   (decodedText) => {

                  qrCodeScanner.stop().then(() => {
                   handleQRScan(decodedText, mode);
                   setManualQR('');
                  }).catch(err => console.error(err));
                   },
                   (errorMessage) => {

                   }
                  ).then(() => {
                   setIsScanning(true);
                  }).catch(err => {
                   console.error('Camera error:', err);
                   alert('Unable to access the camera. Please allow camera permissions or use manual entry.');
                   setScanMethod('manual');
                  });
                };

                const stopCameraScanning = () => {
                  if (html5QrCode && isScanning) {
                   html5QrCode.stop().catch(err => console.error(err));
                   setIsScanning(false);
                  }
                };

                const handleManualScan = () => {
                  if (manualQR) {
                   handleQRScan(manualQR, mode);
                   setManualQR('');
                  }
                };

                const handleClose = () => {
                  stopCameraScanning();
                  onClose();
                };

                return (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
                   <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-2xl">
                  <div className="flex justify-between items-center mb-6">
                   <h3 className="text-2xl font-bold text-gray-800">
                  {mode === 'checkin' ? 'Check-In' : 'Check-Out'} Scanner
                   </h3>
                   <button onClick={handleClose} className="text-gray-500 hover:text-gray-700">
                  <X className="w-6 h-6" />
                   </button>
                  </div>

                  <div className="flex gap-2 mb-6">
                   <button
                  onClick={() => {
                   stopCameraScanning();
                   setScanMethod('camera');
                  }}
                  className={`flex-1 px-4 py-2 rounded-lg font-semibold transition ${
                   scanMethod === 'camera'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                   >
                  <Camera className="w-5 h-5 inline mr-2" />
                  Camera Scan
                   </button>
                   <button
                  onClick={() => {
                   stopCameraScanning();
                   setScanMethod('manual');
                  }}
                  className={`flex-1 px-4 py-2 rounded-lg font-semibold transition ${
                   scanMethod === 'manual'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                   >
                  Manual Entry
                   </button>
                  </div>

                  {scanMethod === 'camera' ? (
                   <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-4">
                   <p className="text-sm text-blue-900">
                  <strong>Camera Scanning:</strong> Point your camera at the QR code displayed at your work location.
                   </p>
                  </div>

                  <div id="qr-reader" className="border-2 border-indigo-200 rounded-lg overflow-hidden"></div>

                  <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
                   <p className="text-xs text-amber-900">
                  <strong>Note:</strong> Your GPS location will be verified after scanning to ensure you are within the designated work area.
                   </p>
                  </div>
                   </div>
                  ) : (
                   <div className="space-y-4">
                  <div className="text-center mb-6">
                   <div className="inline-flex items-center justify-center w-24 h-24 bg-indigo-100 rounded-full mb-4">
                  <QrCode className="w-12 h-12 text-indigo-600" />
                   </div>
                   <p className="text-gray-600">Enter the QR code from your work location</p>
                  </div>

                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Enter QR Code Manually
                   </label>
                   <input
                  type="text"
                  value={manualQR}
                  onChange={(e) => setManualQR(e.target.value)}
                  placeholder="LOC-MAIN-001"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   />
                  </div>

                  <button
                   onClick={handleManualScan}
                   className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                  >
                   <Navigation className="w-5 h-5" />
                   Verify Location & {mode === 'checkin' ? 'Check-In' : 'Check-Out'}
                  </button>

                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                   <p className="text-sm text-blue-900 font-semibold mb-2">Demo QR Codes:</p>
                   <p className="text-xs text-blue-700">Main Office: LOC-MAIN-001</p>
                   <p className="text-xs text-blue-700">Warehouse: LOC-WARE-002</p>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
                   <p className="text-xs text-amber-900">
                  <strong>Note:</strong> Your GPS location will be verified to ensure you are within the designated work area.
                   </p>
                  </div>
                   </div>
                  )}
                   </div>
                  </div>
                );
            };

            const EmployeeDashboard = () => {
                // Currency is derived from the employee's country of operation (source of truth),
                // not the stored currency field which can be stale/missing. Iraq employees see IQD, etc.
                const myCurrencyCode = resolveEmployeeCurrency(currentUser);
                const myCurrencySym = getCurrencySymbol(myCurrencyCode);
                // Once an accounting period is settled, archive everything up to the settlement date
                // (same rule as collections): hide timesheets dated on/before the last settlement.
                const mySettlements = financialAdjustments.filter(a => a.employeeId === currentUser.id && a.type === 'acct_settle');
                const lastSettleDateTs = mySettlements.length ? mySettlements.map(a => a.date).sort().slice(-1)[0] : null;
                const allMyTimesheets = timesheets.filter(ts => ts.employeeId === currentUser.id);
                // Defensive de-dup: if duplicate records exist for the same shift (same date + start time),
                // keep only the most-progressed one so the employee never sees both a pending and an
                // approved copy of the same shift. Status priority: approved > pending > rejected > checkedout > checkedin.
                const statusRank = { approved: 5, pending: 4, rejected: 3, checkedout: 2, checkedin: 1 };
                const dedupMyTimesheets = (function() {
                  const best = {};
                  allMyTimesheets.forEach(function(ts) {
                   const key = ts.date + '|' + (ts.startTime || '');
                   const cur = best[key];
                   if (!cur || (statusRank[ts.status] || 0) > (statusRank[cur.status] || 0)) best[key] = ts;
                  });
                  return Object.values(best);
                })();
                const myTimesheets = lastSettleDateTs ? dedupMyTimesheets.filter(ts => ts.date > lastSettleDateTs) : dedupMyTimesheets;
                // Hours not yet settled/paid — only approved shifts after the last settlement.
                const unpaidApproved = myTimesheets.filter(ts => ts.status === 'approved');
                const unpaidRegularHours = unpaidApproved.reduce((s, ts) => s + (ts.regularHours || 0), 0);
                const unpaidOvertimeHours = unpaidApproved.reduce((s, ts) => s + (ts.overtimeHours || 0), 0);
                const payroll = calculatePayroll(currentUser.id);
                // Monetary value of unpaid hours = regular×rate + overtime×rate×otMult.
                // Uses the fully-mapped employees record as source of truth for rates
                // (currentUser from login can lack overtimeRate), matching the balance fix.
                const myPayRecord = employees.find(e => e.id === currentUser.id) || currentUser;
                const myRate = parseFloat(myPayRecord.hourlyRate ?? currentUser.hourlyRate) || 0;
                const myOtRaw = (myPayRecord.overtimeRate != null && myPayRecord.overtimeRate !== '')
                  ? myPayRecord.overtimeRate
                  : (currentUser.overtimeRate != null && currentUser.overtimeRate !== '' ? currentUser.overtimeRate : null);
                const myOtMult = myOtRaw != null ? parseFloat(myOtRaw) : (payrollSettings.overtimeMultiplier || 1.5);
                // Per-shift rate: use whatever rate was stamped on the shift when it was worked,
                // so a rate change today doesn't retroactively re-price past unpaid shifts.
                const unpaidHoursValue = unpaidApproved.reduce(function(sum, ts) {
                  const shiftRate = (ts.hourlyRate != null && ts.hourlyRate !== '') ? parseFloat(ts.hourlyRate) : myRate;
                  const shiftOtMult = (ts.overtimeRate != null && ts.overtimeRate !== '') ? parseFloat(ts.overtimeRate) : myOtMult;
                  return sum + ((ts.regularHours || 0) * shiftRate) + ((ts.overtimeHours || 0) * shiftRate * shiftOtMult);
                }, 0);
                const currentLocationData = newTimesheet.locationId
                  ? workLocations.find(loc => loc.id === newTimesheet.locationId)
                  : null;

                return (
                  <div className="min-h-screen bg-gray-50">
                   {showBreakModal && (
                  <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm">
                  <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-t-2xl px-6 py-5 text-white text-center">
                   <div className="text-3xl mb-1">☕</div>
                   <h2 className="text-xl font-bold">Break Time</h2>
                   <p className="text-orange-100 text-sm mt-1">How long was your break today?</p>
                  </div>
                  <div className="p-6">
                   <label className="block text-sm font-semibold text-gray-700 mb-3 text-center">Enter break duration in minutes</label>
                   <div className="flex items-center gap-3 mb-3">
                  <input type="number" min="0" max="480" value={pendingBreakMinutes}
                   onChange={e => setPendingBreakMinutes(e.target.value)}
                   placeholder="e.g. 30"
                   className="flex-1 px-4 py-3 border-2 border-orange-300 rounded-xl text-center text-2xl font-bold focus:outline-none focus:border-orange-500"
                   autoFocus />
                  <span className="text-gray-500 font-semibold">min</span>
                   </div>
                   <div className="flex gap-2 mb-4 justify-center">
                  {[0,15,30,45,60].map(m => (
                   <button key={m} onClick={() => setPendingBreakMinutes(String(m))}
                  className={`px-3 py-1.5 rounded-lg text-sm font-semibold border transition ${pendingBreakMinutes === String(m) ? 'bg-orange-500 text-white border-orange-500' : 'border-gray-300 text-gray-600 hover:border-orange-400'}`}>
                  {m === 0 ? 'None' : `${m}m`}
                   </button>
                  ))}
                   </div>
                   {pendingBreakMinutes > 0 && (
                  <p className="text-center text-sm text-amber-700 mb-4 font-medium">
                   {pendingBreakMinutes} min break = {fmt2((pendingBreakMinutes/60))}h deducted from pay
                  </p>
                   )}
                   <div className="flex gap-3">
                  <button onClick={() => handleConfirmSubmitTimesheet(pendingBreakMinutes)}
                   disabled={isSubmittingTimesheet}
                   className={`flex-1 py-3 rounded-xl font-bold transition ${isSubmittingTimesheet ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-orange-500 text-white hover:bg-orange-600'}`}>
                   {isSubmittingTimesheet ? 'Submitting...' : 'Submit Timesheet'}
                  </button>
                  <button onClick={() => setShowBreakModal(false)}
                   disabled={isSubmittingTimesheet}
                   className="px-4 py-3 bg-gray-100 text-gray-600 rounded-xl font-semibold hover:bg-gray-200 transition">
                   Cancel
                  </button>
                   </div>
                  </div>
                   </div>
                  </div>
                   )}

                   {scanningMode && (
                  <QRScannerModal
                   mode={scanningMode}
                   onClose={() => setScanningMode(null)}
                  />
                   )}

                   {showExpenseForm && <ExpenseForm onClose={() => setShowExpenseForm(false)} />}

                   {showAgentCollectionForm && <AgentCollectionForm onClose={() => setShowAgentCollectionForm(false)} />}


                   <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 text-white shadow-lg">
                  <div className="max-w-2xl mx-auto px-4 pt-5 pb-6">
                   <div className="flex items-center justify-between mb-4">
                  <img src="logo.png" alt="B-Post" className="h-9 bg-white px-2 py-1 rounded-lg" style={{objectFit:'contain'}} />
                  <div className="flex gap-2">
                   <button onClick={() => setShowChangePassword(true)} className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-lg transition" title="Change Password">
                  <Shield className="w-5 h-5" />
                   </button>
                   <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg font-semibold transition flex items-center gap-1.5 text-sm">
                  <LogOut className="w-4 h-4" />Logout
                   </button>
                  </div>
                   </div>
                   <div>
                  <p className="text-indigo-200 text-sm font-medium uppercase tracking-wider">Employee Portal</p>
                  <h1 className="text-2xl font-bold mt-0.5">{currentUser?.firstName || ""} {currentUser?.lastName || ""}</h1>
                  <p className="text-indigo-200 text-sm mt-0.5">{currentUser?.department || ""}{currentUser?.position ? ' · ' + currentUser.position : ''}</p>
                   </div>
                  </div>

                  <div className="max-w-2xl mx-auto px-4 pb-5 grid grid-cols-3 gap-3">
                   <div className="bg-white bg-opacity-15 rounded-xl p-3 text-center">
                  <p className="text-indigo-200 text-xs font-semibold uppercase tracking-wide">Unpaid Hours</p>
                  <p className="text-xl font-bold mt-0.5">{formatHrsMin(unpaidRegularHours + unpaidOvertimeHours)}</p>
                   </div>
                   <div className="bg-white bg-opacity-15 rounded-xl p-3 text-center">
                  <p className="text-indigo-200 text-xs font-semibold uppercase tracking-wide">Overtime</p>
                  <p className="text-xl font-bold mt-0.5 text-amber-300">{formatHrsMin(unpaidOvertimeHours)}</p>
                   </div>
                   <div className="bg-white bg-opacity-15 rounded-xl p-3 text-center">
                  <p className="text-indigo-200 text-xs font-semibold uppercase tracking-wide">Balance</p>
                  <p className="text-xl font-bold mt-0.5 text-green-300">{myCurrencySym}{fmt2(unpaidHoursValue)}</p>
                   </div>
                  </div>
                   </div>

                   {showChangePassword && (
                  <ChangePasswordModal onClose={() => setShowChangePassword(false)} />
                   )}

                   <div className="max-w-2xl mx-auto p-4">
                  {(payroll.payments > 0 || payroll.totalAdjustments !== 0 || payroll.breakDeduction > 0) && (
                   <div className="bg-white rounded-2xl shadow p-4 mb-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Earnings Breakdown</p>
                  <div className="space-y-2">
                   <div className="flex justify-between text-sm"><span className="text-gray-600">Total Earnings</span><span className="font-semibold">{myCurrencySym}{fmt2(payroll.totalPay)}</span></div>
                   {payroll.payments > 0 && <div className="flex justify-between text-sm"><span className="text-gray-600">Paid</span><span className="font-semibold text-blue-600">-{myCurrencySym}{fmt2(payroll.payments)}</span></div>}
                   {payroll.bonuses > 0 && <div className="flex justify-between text-sm"><span className="text-gray-600">Bonus</span><span className="font-semibold text-emerald-600">+{myCurrencySym}{fmt2(payroll.bonuses)}</span></div>}
                   {payroll.sickPay > 0 && <div className="flex justify-between text-sm"><span className="text-gray-600">Sick Pay</span><span className="font-semibold text-emerald-600">+{myCurrencySym}{fmt2(payroll.sickPay)}</span></div>}
                   {payroll.penalties > 0 && <div className="flex justify-between text-sm"><span className="text-gray-600">Penalty</span><span className="font-semibold text-red-500">-{myCurrencySym}{fmt2(payroll.penalties)}</span></div>}
                   {payroll.advances > 0 && <div className="flex justify-between text-sm"><span className="text-gray-600">Advance</span><span className="font-semibold text-red-500">-{myCurrencySym}{fmt2(payroll.advances)}</span></div>}
                   {payroll.breakDeduction > 0 && <div className="flex justify-between text-sm"><span className="text-gray-600">Break Deduction</span><span className="font-semibold text-amber-600">-{myCurrencySym}{fmt2(payroll.breakDeduction)}</span></div>}
                   <div className="flex justify-between text-sm font-bold border-t border-gray-100 pt-2 mt-2"><span>Balance Owed</span><span className="text-green-700">{myCurrencySym}{fmt2(payroll.balance)}</span></div>
                  </div>
                   </div>
                  )}

                  <div className="bg-white rounded-xl shadow p-6 mb-8">
                   <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <QrCode className="w-6 h-6" />
                  GPS-Verified Time Tracking
                   </h2>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border-2 border-dashed border-indigo-200 rounded-xl p-6 text-center">
                   <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <Camera className="w-8 h-8 text-green-600" />
                   </div>
                   <h3 className="text-lg font-semibold mb-2">Check-In</h3>
                   <p className="text-sm text-gray-600 mb-4">Scan QR code to start your shift</p>
                   <button
                  onClick={() => setScanningMode('checkin')}
                  disabled={!!newTimesheet.startTime}
                  className={`px-6 py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2 mx-auto ${
                   newTimesheet.startTime
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                   >
                  <QrCode className="w-5 h-5" />
                  {newTimesheet.startTime ? `Checked In: ${newTimesheet.startTime}` : 'Scan to Check-In'}
                   </button>
                  </div>

                  <div className="border-2 border-dashed border-indigo-200 rounded-xl p-6 text-center">
                   <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                  <Camera className="w-8 h-8 text-red-600" />
                   </div>
                   <h3 className="text-lg font-semibold mb-2">Check-Out</h3>
                   <p className="text-sm text-gray-600 mb-4">Scan QR code to end your shift</p>
                   <button
                  onClick={() => setScanningMode('checkout')}
                  disabled={!newTimesheet.startTime || !!newTimesheet.finishTime}
                  className={`px-6 py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2 mx-auto ${
                   !newTimesheet.startTime || newTimesheet.finishTime
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  : 'bg-red-600 text-white hover:bg-red-700'
                  }`}
                   >
                  <QrCode className="w-5 h-5" />
                  {newTimesheet.finishTime ? `Checked Out: ${newTimesheet.finishTime}` : 'Scan to Check-Out'}
                   </button>
                  </div>
                   </div>

                   {currentLocationData && (
                  <div className="mt-6 bg-indigo-50 border border-indigo-200 p-4 rounded-lg flex items-start gap-3">
                   <MapPin className="w-5 h-5 text-indigo-600 mt-0.5" />
                   <div className="flex-1">
                  <p className="font-semibold text-indigo-900">{currentLocationData.name}</p>
                  <p className="text-sm text-indigo-700">{currentLocationData.address}</p>
                  {newTimesheet.startTime && newTimesheet.finishTime && (
                   <p className="text-sm text-indigo-900 mt-2">
                  <strong>Today's Hours:</strong> Regular: {formatHrsMin(calculateHours(newTimesheet.startTime, newTimesheet.finishTime).regular)} |
                  Overtime: {formatHrsMin(calculateHours(newTimesheet.startTime, newTimesheet.finishTime).overtime)}
                   </p>
                  )}
                   </div>
                  </div>
                   )}

                   <div className="mt-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Shift Notes (Optional)</label>
                  <textarea
                   ref={notesRef}
                   defaultValue={newTimesheet.notes}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   rows="2"
                   placeholder="Add any relevant notes about your shift"
                  />
                   </div>

                   <button
                  onClick={handleSubmitTimesheet}
                  disabled={!newTimesheet.startTime || !newTimesheet.finishTime || isSubmittingTimesheet}
                  className={`mt-4 px-6 py-3 rounded-lg font-semibold transition ${
                   newTimesheet.startTime && newTimesheet.finishTime && !isSubmittingTimesheet
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                   >
                  {isSubmittingTimesheet ? 'Submitting...' : 'Submit Timesheet'}
                   </button>

                   <button
                  onClick={() => setShowExpenseForm(true)}
                  className="mt-3 px-6 py-3 rounded-lg font-semibold transition bg-teal-600 text-white hover:bg-teal-700 flex items-center gap-2"
                   >
                  <Receipt className="w-4 h-4" />
                  + Add New Expense
                   </button>

                   {myAgents.length > 0 && (
                  <button
                   onClick={() => setShowAgentCollectionForm(true)}
                   className="mt-3 px-6 py-3 rounded-lg font-semibold transition bg-orange-600 text-white hover:bg-orange-700 flex items-center gap-2"
                  >
                   <Truck className="w-4 h-4" />
                   Agent Collection
                  </button>
                   )}
                  </div>

                  {(() => {
                   const myIraqPay = iraqPayments.filter(function(p){ return parseInt(p.employeeId) === parseInt(currentUser.id); });
                   if (!myIraqPay.length) return null;
                   const sym = myCurrencySym;
                   const batches = [...new Set(myIraqPay.map(function(p){return p.batchName;}))];
                   return (
                  <IraqPaySection
                   myIraqPay={myIraqPay}
                   batches={batches}
                   sym={sym}
                   apiCall={apiCall}
                   API_ENDPOINTS={API_ENDPOINTS}
                   loadIraqPaymentsFromAPI={loadIraqPaymentsFromAPI}
                  />
                   );
                   })()}

                  {(() => {
                   const myCredits = financialAdjustments.filter(function(a){return a.employeeId===currentUser.id && a.type==='account_credit' && !parseFxTag(a.reason) && (!lastSettleDateTs || a.date > lastSettleDateTs);}).sort(function(a,b){return a.date>b.date?-1:1;});
                   if (!myCredits.length) return null;
                   const sym2 = myCurrencySym;
                   return (
                  <div className="mt-6 bg-indigo-50 border border-indigo-200 rounded-xl p-4">
                   <h3 className="text-sm font-bold text-indigo-700 mb-3 flex items-center gap-2"><DollarSign className="w-4 h-4"/>My Account Credits</h3>
                   {lastSettleDateTs && <p className="text-xs text-gray-400 mb-3">Showing credits since last settlement ({new Date(lastSettleDateTs).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}). Settled credits are archived.</p>}
                   <div className="space-y-2">
                  {myCredits.map(function(a){return (
                   <div key={a.id} className="bg-white rounded-lg px-3 py-2 flex items-center justify-between text-sm">
                  <div>
                   <p className="font-semibold text-gray-800">{sym2}{fmt2(parseFloat(a.amount))}</p>
                   <p className="text-xs text-gray-500">{new Date(a.date).toLocaleDateString('en-GB')} · {a.reason}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">Credited</span>
                   </div>
                  );})}
                   </div>
                   <p className="text-xs text-gray-500 mt-2">Total approved: <strong className="text-indigo-700">{sym2}{fmt2(myCredits.filter(function(a){return a.type==='account_credit';}).reduce(function(s,a){return s+(parseFloat(a.amount)||0);},0))}</strong></p>
                  </div>
                   );
                   })()}

                  {(() => {
                   const sym = myCurrencySym;
                   const allExpensesEver = expenses.filter(e => e.employeeId === currentUser.id);
                   if (allExpensesEver.length === 0) return null;
                   // Only show unsettled expenses — those after the last accounting settlement date.
                   const allMyExpenses = allExpensesEver.filter(e => !lastSettleDateTs || e.date > lastSettleDateTs);

                   const [expFromDate, setExpFromDate] = React.useState(() => {
                  if (lastSettleDateTs) return lastSettleDateTs;
                  const d = new Date(); d.setDate(1);
                  return d.toISOString().split('T')[0];
                   });
                   const [expToDate, setExpToDate] = React.useState(new Date().toISOString().split('T')[0]);
                   const [expStatusFilter, setExpStatusFilter] = React.useState('all');

                   const filtered = allMyExpenses.filter(e => {
                  if (e.date < expFromDate || e.date > expToDate) return false;
                  if (expStatusFilter !== 'all' && e.status !== expStatusFilter) return false;
                  return true;
                   }).sort((a,b) => b.date > a.date ? 1 : -1);

                   const totalFiltered = filtered.reduce((s,e) => s + e.amount, 0);
                   const pendingTotal = allMyExpenses.filter(e=>e.status==='pending').reduce((s,e)=>s+e.amount,0);
                   const approvedTotal = allMyExpenses.filter(e=>e.status==='approved').reduce((s,e)=>s+e.amount,0);
                   const paidTotal = allMyExpenses.filter(e=>e.status==='paid').reduce((s,e)=>s+e.amount,0);

                   const exportCSV = () => {
                  let csv = 'Date,Category,Description,Amount,Status,Receipt Ref\n';
                  filtered.forEach(e => {
                   csv += `"${e.date}","${e.category}","${e.description||''}",${e.amount.toFixed(2)},"${e.status}","${e.receiptNote||''}"\n`;
                  });
                  const blob = new Blob([csv], {type:'text/csv'});
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href=url; a.download=`my_expenses_${expFromDate}_${expToDate}.csv`; a.click();
                   };

                   const statusColors = { pending:'bg-amber-100 text-amber-700', approved:'bg-green-100 text-green-700', paid:'bg-blue-100 text-blue-700', rejected:'bg-red-100 text-red-700' };

                   if (allMyExpenses.length === 0) return (
                  <div className="bg-white rounded-xl shadow p-5 mb-6">
                   <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-2"><Receipt className="w-5 h-5 text-teal-600"/>My Expense Claims</h2>
                   <p className="text-xs text-gray-400">Showing expenses since last settlement ({new Date(lastSettleDateTs).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}). Settled expenses are archived.</p>
                   <p className="text-center text-gray-400 text-sm py-4">No expenses since the last settlement.</p>
                  </div>
                   );

                   return (
                  <div className="bg-white rounded-xl shadow p-5 mb-6">
                   <div className="flex items-center justify-between mb-1">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                   <Receipt className="w-5 h-5 text-teal-600" />My Expense Claims
                  </h2>
                  <button onClick={exportCSV} className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-green-700 transition">
                   Export CSV
                  </button>
                   </div>
                   {lastSettleDateTs && <p className="text-xs text-gray-400 mb-3">Showing expenses since last settlement ({new Date(lastSettleDateTs).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}). Settled expenses are archived.</p>}
                   {!lastSettleDateTs && <div className="mb-4"/>}

                   <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 text-center">
                   <p className="text-xs text-amber-600 font-semibold">Pending</p>
                   <p className="text-lg font-bold text-amber-700">{sym}{fmt2(pendingTotal)}</p>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-2.5 text-center">
                   <p className="text-xs text-green-600 font-semibold">Approved</p>
                   <p className="text-lg font-bold text-green-700">{sym}{fmt2(approvedTotal)}</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-2.5 text-center">
                   <p className="text-xs text-blue-600 font-semibold">Paid</p>
                   <p className="text-lg font-bold text-blue-700">{sym}{fmt2(paidTotal)}</p>
                  </div>
                   </div>

                   <div className="flex flex-wrap gap-2 mb-4 pb-4 border-b border-gray-100">
                  <div>
                   <label className="block text-xs text-gray-500 mb-1">From</label>
                   <input type="date" value={expFromDate} onChange={e=>setExpFromDate(e.target.value)} className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-400" />
                  </div>
                  <div>
                   <label className="block text-xs text-gray-500 mb-1">To</label>
                   <input type="date" value={expToDate} onChange={e=>setExpToDate(e.target.value)} className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-teal-400" />
                  </div>
                  <div>
                   <label className="block text-xs text-gray-500 mb-1">Status</label>
                   <select value={expStatusFilter} onChange={e=>setExpStatusFilter(e.target.value)} className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-teal-400">
                  <option value="all">All</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="paid">Paid</option>
                  <option value="rejected">Rejected</option>
                   </select>
                  </div>
                   </div>

                   {filtered.length === 0 ? (
                  <p className="text-center text-gray-400 text-sm py-4">No expenses found for this period</p>
                   ) : (
                  <div>
                   <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                   <thead className="bg-gray-50">
                  <tr>{['Date','Category','Description','Amount','Status'].map(h=><th key={h} className="px-3 py-2 text-left text-xs font-semibold text-gray-600">{h}</th>)}</tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100">
                  {filtered.map(exp => (
                   <tr key={exp.id} className="hover:bg-gray-50">
                  <td className="px-3 py-2 text-gray-600 whitespace-nowrap">{new Date(exp.date).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'2-digit'})}</td>
                  <td className="px-3 py-2"><span className="px-2 py-0.5 bg-teal-100 text-teal-700 rounded-full text-xs font-semibold">{exp.category}</span></td>
                  <td className="px-3 py-2 text-gray-600 max-w-xs truncate">{exp.description||''}</td>
                  <td className="px-3 py-2 font-bold text-gray-800">{sym}{fmt2(exp.amount)}</td>
                  <td className="px-3 py-2"><span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${statusColors[exp.status]||'bg-gray-100 text-gray-600'}`}>{exp.status}</span></td>
                   </tr>
                  ))}
                   </tbody>
                   <tfoot>
                  <tr className="border-t-2 border-gray-200 bg-gray-50 font-bold">
                   <td colSpan="3" className="px-3 py-2 text-right text-gray-700 text-xs uppercase">Total ({filtered.length} item{filtered.length!==1?'s':''})</td>
                   <td className="px-3 py-2 text-teal-700">{sym}{fmt2(totalFiltered)}</td>
                   <td></td>
                  </tr>
                   </tfoot>
                  </table>
                   </div>
                  </div>
                   )}
                  </div>
                   );
                  })()}

                  <div className="bg-white rounded-xl shadow p-6">
                   <h2 className="text-xl font-bold text-gray-800 mb-1">Timesheet History</h2>
                   {lastSettleDateTs && <p className="text-xs text-gray-400 mb-3">Showing shifts since last settlement ({new Date(lastSettleDateTs).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}). Settled shifts are archived.</p>}
                   {myTimesheets.length === 0 ? (
                  <p className="text-gray-400 text-sm py-6 text-center">{lastSettleDateTs ? 'No shifts since the last settlement.' : 'No timesheets yet.'}</p>
                   ) : (
                   <div className="overflow-x-auto">
                  <table className="w-full">
                   <thead className="bg-gray-50">
                  <tr>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Location</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Start</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Finish</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Regular Hrs</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Overtime</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-200">
                  {myTimesheets.sort((a, b) => new Date(b.date) - new Date(a.date)).map(ts => {
                   const location = workLocations.find(loc => loc.id === ts.locationId);
                   return (
                  <tr key={ts.id} className="hover:bg-gray-50">
                   <td className="px-4 py-3 text-sm">{new Date(ts.date).toLocaleDateString()}</td>
                   <td className="px-4 py-3 text-sm">
                  <div className="flex items-center gap-1">
                   <MapPin className="w-3 h-3 text-gray-500" />
                   {location?.name || 'N/A'}
                  </div>
                   </td>
                   <td className="px-4 py-3 text-sm">{ts.startTime}</td>
                   <td className="px-4 py-3 text-sm">{ts.finishTime}</td>
                   <td className="px-4 py-3 text-sm">{formatHrsMin(ts.regularHours)}</td>
                   <td className="px-4 py-3 text-sm">{formatHrsMin(ts.overtimeHours)}</td>
                   <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                   ts.status === 'approved' ? 'bg-green-100 text-green-800' :
                   ts.status === 'rejected' ? 'bg-red-100 text-red-800' :
                   'bg-yellow-100 text-yellow-800'
                  }`}>
                   {ts.status.toUpperCase()}
                  </span>
                   </td>
                  </tr>
                   );
                  })}
                   </tbody>
                  </table>
                   </div>
                   )}
                  </div>

                   </div>

                   {(() => {
                  const myCollections = agentCollections.filter(c => c.employeeId === currentUser.id);
                  if (myCollections.length === 0) return null;
                  const sym = myCurrencySym;

                  const myId = currentUser.id;
                  // Source of truth for pay rates: the fully-mapped employees record (which always
                  // includes overtimeRate/standardHours). currentUser from login may lack these, which
                  // would wrongly fall back to the default 1.5x OT multiplier and skew the balance.
                  const myEmpRecord = employees.find(e => e.id === myId) || currentUser;
                  const rate = parseFloat(myEmpRecord.hourlyRate ?? currentUser.hourlyRate) || 0;
                  const otRaw = (myEmpRecord.overtimeRate != null && myEmpRecord.overtimeRate !== '')
                   ? myEmpRecord.overtimeRate
                   : (currentUser.overtimeRate != null && currentUser.overtimeRate !== '' ? currentUser.overtimeRate : null);
                  const otMult = otRaw != null ? parseFloat(otRaw) : (payrollSettings.overtimeMultiplier || 1.5);
                  const allColl = myCollections;
                  const allTs = timesheets.filter(t => t.employeeId === myId && t.status === 'approved');
                  const allExp = expenses.filter(x => x.employeeId === myId && (x.status === 'approved' || x.status === 'paid'));
                  const allSettle = financialAdjustments.filter(a => a.employeeId === myId && a.type === 'acct_settle');
                  const allCredit = financialAdjustments.filter(a => a.employeeId === myId && a.type === 'account_credit' && !parseFxTag(a.reason));

                  const earnOf = (t) => {
                   const shiftRate = (t.hourlyRate != null && t.hourlyRate !== '') ? parseFloat(t.hourlyRate) : rate;
                   const shiftOtMult = (t.overtimeRate != null && t.overtimeRate !== '') ? parseFloat(t.overtimeRate) : otMult;
                   return ((parseFloat(t.regularHours)||0)*shiftRate) + ((parseFloat(t.overtimeHours)||0)*shiftRate*shiftOtMult);
                  };

                  // Authoritative ledger — mirrors the admin Employee Accounting calculation exactly.
                  // Running balance = every collection/earning/expense/settlement/credit to date, netted.
                  // Positive = employee owes company. This is the SAME number the admin sees, so the
                  // portal and the admin statement never diverge.
                  const sumColl = allColl.reduce((s,c) => s + (c.amountCollected||0) - (c.amountPaid||0), 0);
                  const sumEarned = allTs.reduce((s,t) => s + earnOf(t), 0);
                  const sumExp = allExp.reduce((s,x) => s + (x.amount||0), 0);
                  const sumSettle = allSettle.reduce((s,a) => s + (parseFloat(a.amount)||0), 0);
                  const sumCredit = allCredit.reduce((s,a) => s + (parseFloat(a.amount)||0), 0);
                  const empBalance = sumColl - sumEarned - sumExp - sumSettle - sumCredit;

                  // ── Per-currency ledgers (multi-currency employees only) ───────────────
                  // Each currency is an independent account. A USD expense only moves USD.
                  // Earnings (timesheets) always land in the employee's DEFAULT currency,
                  // since wages are set in one currency. FX exchanges move value between
                  // ledgers: the sell side debits, the buy side credits.
                  const isMultiCur = isMultiCurrencyEmployee(myEmpRecord);
                  const defaultCur = resolveEmployeeCurrency(myEmpRecord);
                  const allFx = financialAdjustments.filter(a => a.employeeId === myId && parseFxTag(a.reason));
                  const currencyLedgers = (function() {
                   if (!isMultiCur) return null;
                   const led = {};
                   MULTI_CURRENCIES.forEach(function(c) {
                  led[c] = { collected: 0, earned: 0, expenses: 0, settled: 0, credits: 0, fxIn: 0, fxOut: 0, balance: 0 };
                   });
                   allColl.forEach(function(c) {
                  const cur = recordCurrency(c, myEmpRecord);
                  if (led[cur]) led[cur].collected += (c.amountCollected||0) - (c.amountPaid||0);
                   });
                   // Pay in Iraq collections are a separate system with their own per-currency
                   // columns (a single shipment can have amounts in more than one currency),
                   // so they're added here directly rather than through recordCurrency.
                   iraqPayments.filter(function(p){ return parseInt(p.employeeId) === myId && p.status === 'collected'; })
                  .forEach(function(p) {
                   if (led.IQD) led.IQD.collected += (p.collectedIQD||0);
                   if (led.USD) led.USD.collected += (p.collectedUSD||0);
                   if (led.GBP) led.GBP.collected += (p.collectedGBP||0);
                   if (led.EUR) led.EUR.collected += (p.collectedEUR||0);
                   });
                   // Wages are paid in the employee's default currency.
                   if (led[defaultCur]) led[defaultCur].earned += sumEarned;
                   allExp.forEach(function(x) {
                  const cur = recordCurrency(x, myEmpRecord);
                  if (led[cur]) led[cur].expenses += (x.amount||0);
                   });
                   allSettle.forEach(function(a) {
                  const cur = recordCurrency(a, myEmpRecord);
                  if (led[cur]) led[cur].settled += (parseFloat(a.amount)||0);
                   });
                   allCredit.forEach(function(a) {
                  if (parseFxTag(a.reason)) return; // FX legs handled separately below
                  const cur = recordCurrency(a, myEmpRecord);
                  if (led[cur]) led[cur].credits += (parseFloat(a.amount)||0);
                   });
                   allFx.forEach(function(a) {
                  const fx = parseFxTag(a.reason);
                  if (!fx) return;
                  if (led[fx.from]) led[fx.from].fxOut += fx.sell;
                  if (led[fx.to]) led[fx.to].fxIn += fx.buy;
                   });
                   MULTI_CURRENCIES.forEach(function(c) {
                  const L = led[c];
                  // Positive = employee holds / owes company this much in that currency.
                  L.balance = L.collected - L.earned - L.expenses - L.settled - L.credits - L.fxOut + L.fxIn;
                   });
                   return led;
                  })();

                  const lastSettleDate = allSettle.length ? allSettle.map(a => a.date).sort().slice(-1)[0] : null;
                  const unsettledCollections = lastSettleDate ? myCollections.filter(c => c.date > lastSettleDate) : myCollections;

                  const balanceCard = isMultiCur ? (
                   <div className="bg-white rounded-xl shadow p-5 mb-6">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-1">
                   <Truck className="w-5 h-5 text-orange-600" />My Currency Accounts
                  </h2>
                  <p className="text-xs text-gray-400 mb-4">Each currency is a separate account. Spending in one currency only affects that account.</p>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                   {MULTI_CURRENCIES.map(function(cur) {
                  const L = currencyLedgers[cur];
                  const bal = L.balance;
                  const csym = getCurrencySymbol(cur);
                  const hasActivity = L.collected || L.earned || L.expenses || L.settled || L.credits || L.fxIn || L.fxOut;
                  return (
                   <div key={cur} className={'rounded-xl border-2 p-4 ' + (bal > 0.005 ? 'bg-red-50 border-red-200' : bal < -0.005 ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200')}>
                  <div className="flex items-center justify-between mb-1">
                   <span className="text-xs font-bold text-gray-600">{cur}</span>
                   {cur === defaultCur && <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded-full font-semibold">wages</span>}
                  </div>
                  <p className="text-xl font-bold" style={{color: bal > 0.005 ? '#dc2626' : bal < -0.005 ? '#16a34a' : '#6b7280'}}>
                   {csym}{Math.abs(bal) < 0.005 ? '0.00' : fmt2(Math.abs(bal))}
                  </p>
                  <p className="text-[11px] font-semibold mt-0.5" style={{color: bal > 0.005 ? '#dc2626' : bal < -0.005 ? '#16a34a' : '#9ca3af'}}>
                   {bal > 0.005 ? 'You owe' : bal < -0.005 ? 'Owed to you' : 'Settled'}
                  </p>
                  {hasActivity ? (
                   <div className="mt-2 pt-2 border-t border-gray-200 space-y-0.5 text-[10px] text-gray-500">
                  {L.collected ? <div className="flex justify-between"><span>Collected</span><span>+{csym}{fmt2(L.collected)}</span></div> : null}
                  {L.earned ? <div className="flex justify-between"><span>Earnings</span><span>-{csym}{fmt2(L.earned)}</span></div> : null}
                  {L.expenses ? <div className="flex justify-between"><span>Expenses</span><span>-{csym}{fmt2(L.expenses)}</span></div> : null}
                  {L.credits ? <div className="flex justify-between"><span>Credits</span><span>-{csym}{fmt2(L.credits)}</span></div> : null}
                  {L.settled ? <div className="flex justify-between"><span>Settled</span><span>-{csym}{fmt2(L.settled)}</span></div> : null}
                  {L.fxIn ? <div className="flex justify-between text-sky-600"><span>FX bought</span><span>+{csym}{fmt2(L.fxIn)}</span></div> : null}
                  {L.fxOut ? <div className="flex justify-between text-amber-600"><span>FX sold</span><span>-{csym}{fmt2(L.fxOut)}</span></div> : null}
                   </div>
                  ) : <p className="text-[10px] text-gray-300 mt-2">No activity</p>}
                   </div>
                  );
                   })}
                  </div>
                  {lastSettleDate && <p className="text-xs text-gray-400 mt-3">Last settled up to {new Date(lastSettleDate).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}</p>}
                   </div>
                  ) : (
                   <div className="bg-white rounded-xl shadow p-5 mb-6">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-4">
                   <Truck className="w-5 h-5 text-orange-600" />My Account Balance
                  </h2>
                  <div className={'rounded-xl border-2 p-5 text-center ' + (empBalance > 0.005 ? 'bg-red-50 border-red-200' : empBalance < -0.005 ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200')}>
                   <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{color: empBalance > 0.005 ? '#dc2626' : empBalance < -0.005 ? '#16a34a' : '#6b7280'}}>
                  {empBalance > 0.005 ? 'You Owe The Company' : empBalance < -0.005 ? 'The Company Owes You' : 'Balance Settled'}
                   </p>
                   <p className="text-3xl font-bold" style={{color: empBalance > 0.005 ? '#dc2626' : empBalance < -0.005 ? '#16a34a' : '#6b7280'}}>
                  {Math.abs(empBalance) < 0.005 ? sym + '0.00' : sym + fmt2(Math.abs(empBalance))}
                   </p>
                   {lastSettleDate && <p className="text-xs text-gray-400 mt-2">Last settled up to {new Date(lastSettleDate).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}</p>}
                  </div>
                   </div>
                  );

                  // ── Internal currency exchange ─────────────────────────────────────────
                  // Sell from one account, buy into another at a stated rate. Recorded as a
                  // single tagged adjustment so both legs always move together and can never
                  // drift apart.
                  const fxPanel = isMultiCur ? <FxExchangePanel
                   employeeId={myId}
                   ledgers={currencyLedgers}
                   apiCall={apiCall}
                   API_ENDPOINTS={API_ENDPOINTS}
                   loadAdjustmentsFromAPI={loadAdjustmentsFromAPI}
                   getCurrencySymbol={getCurrencySymbol}
                   buildFxTag={buildFxTag}
                   parseFxTag={parseFxTag}
                   recentFx={allFx}
                  /> : null;

                  const headerBlocks = <React.Fragment>{balanceCard}{fxPanel}</React.Fragment>;

                  if (unsettledCollections.length === 0) return headerBlocks;

                  const colMin = unsettledCollections.map(c=>c.date).sort()[0];
                  const [colFrom, setColFrom] = React.useState(() => lastSettleDate || colMin);
                  const [colTo, setColTo] = React.useState(new Date().toISOString().split('T')[0]);
                  const [colAgent, setColAgent] = React.useState('all');

                  const filtered = unsettledCollections.filter(c => {
                   if (c.date < colFrom || c.date > colTo) return false;
                   if (colAgent !== 'all' && c.agentId !== parseInt(colAgent)) return false;
                   return true;
                  }).sort((a,b) => b.date > a.date ? 1 : -1);

                  const totalCollected = filtered.reduce((s,c) => s+c.amountCollected, 0);
                  const totalPaid = filtered.reduce((s,c) => s+c.amountPaid, 0);
                  const agentOptions = [...new Map(unsettledCollections.map(c => [c.agentId, {id:c.agentId, code:c.agentCode, city:c.agentCity}])).values()];

                  const exportCSV = () => {
                   let csv = 'Date,Agent Code,City,From,To,Currency,Collected,Paid,Bank Transfer\n';
                   filtered.forEach(c => {
                  const cur = recordCurrency(c, myEmpRecord);
                  csv += `"${c.date}","${c.agentCode}","${c.agentCity}","${c.fromCode}","${c.toCode}","${cur}",${c.amountCollected.toFixed(2)},${c.amountPaid.toFixed(2)},${(c.bankAmount||0).toFixed(2)}\n`;
                   });
                   const blob = new Blob([csv], {type:'text/csv'});
                   const url = URL.createObjectURL(blob);
                   const a = document.createElement('a'); a.href=url;
                   a.download=`my_collections_${colFrom}_${colTo}.csv`; a.click();
                  };

                  return (
                   <React.Fragment>
                  {balanceCard}
                  {fxPanel}
                   <div className="bg-white rounded-xl shadow p-5 mb-6">
                  <div className="flex items-center justify-between mb-4">
                   <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <Truck className="w-5 h-5 text-orange-600" />Unsettled Collections
                   </h2>
                   <button onClick={exportCSV} className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-green-700 transition">
                  Export CSV
                   </button>
                  </div>
                  {lastSettleDate && <p className="text-xs text-gray-400 mb-3">Showing activity since last settlement ({new Date(lastSettleDate).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}). Settled records are archived.</p>}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                   <div className="bg-green-50 border border-green-200 rounded-lg p-2.5 text-center">
                  <p className="text-xs text-green-600 font-semibold">Cash Collected</p>
                  <p className="text-sm font-bold text-green-700">
                   {(function() {
                  const byCur = {};
                  unsettledCollections.forEach(function(c){ const cur = recordCurrency(c, myEmpRecord); byCur[cur] = (byCur[cur]||0) + c.amountCollected; });
                  const keys = Object.keys(byCur);
                  if (keys.length === 0) return sym + '0.00';
                  return keys.map(function(cur){ return <div key={cur}>{getCurrencySymbol(cur)}{fmt2(byCur[cur])}</div>; });
                   })()}
                  </p>
                   </div>
                   <div className="bg-red-50 border border-red-200 rounded-lg p-2.5 text-center">
                  <p className="text-xs text-red-600 font-semibold">Paid Out</p>
                  <p className="text-sm font-bold text-red-700">
                   {(function() {
                  const byCur = {};
                  unsettledCollections.forEach(function(c){ const cur = recordCurrency(c, myEmpRecord); byCur[cur] = (byCur[cur]||0) + c.amountPaid; });
                  const keys = Object.keys(byCur).filter(function(k){ return byCur[k] > 0; });
                  if (keys.length === 0) return sym + '0.00';
                  return keys.map(function(cur){ return <div key={cur}>{getCurrencySymbol(cur)}{fmt2(byCur[cur])}</div>; });
                   })()}
                  </p>
                   </div>
                   <div className="bg-blue-50 border border-blue-200 rounded-lg p-2.5 text-center">
                  <p className="text-xs text-blue-600 font-semibold">Bank Transfer</p>
                  <p className="text-sm font-bold text-blue-700">
                   {(function() {
                  const byCur = {};
                  unsettledCollections.forEach(function(c){ const cur = recordCurrency(c, myEmpRecord); byCur[cur] = (byCur[cur]||0) + (c.bankAmount||0); });
                  const keys = Object.keys(byCur).filter(function(k){ return byCur[k] > 0; });
                  if (keys.length === 0) return sym + '0.00';
                  return keys.map(function(cur){ return <div key={cur}>{getCurrencySymbol(cur)}{fmt2(byCur[cur])}</div>; });
                   })()}
                  </p>
                   </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4 pb-4 border-b border-gray-100">
                   <div>
                  <label className="block text-xs text-gray-500 mb-1">From</label>
                  <input type="date" value={colFrom} onChange={e=>setColFrom(e.target.value)} className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-orange-400" />
                   </div>
                   <div>
                  <label className="block text-xs text-gray-500 mb-1">To</label>
                  <input type="date" value={colTo} onChange={e=>setColTo(e.target.value)} className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-orange-400" />
                   </div>
                   <div>
                  <label className="block text-xs text-gray-500 mb-1">Agent</label>
                  <select value={colAgent} onChange={e=>setColAgent(e.target.value)} className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-orange-400">
                   <option value="all">All Agents</option>
                   {agentOptions.map(a => <option key={a.id} value={a.id}>{a.code} — {a.city}</option>)}
                  </select>
                   </div>
                  </div>
                  {filtered.length === 0 ? (
                   <p className="text-center text-gray-400 text-sm py-4">No collection records found for this period</p>
                  ) : (
                   <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                   <thead className="bg-orange-50">
                  <tr>{['Date','Agent','From','To','Collected','Paid','Bank'].map(h=><th key={h} className="px-3 py-2 text-left text-xs font-bold text-orange-700 uppercase tracking-wide">{h}</th>)}</tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100">
                  {filtered.map(col => {
                   const cSym = getCurrencySymbol(recordCurrency(col, myEmpRecord));
                   return (
                   <tr key={col.id} className="hover:bg-orange-50">
                  <td className="px-3 py-2 text-gray-600 whitespace-nowrap">{new Date(col.date).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'2-digit'})}</td>
                  <td className="px-3 py-2">
                   <span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded-full text-xs font-bold">{col.agentCode}</span>
                   <div className="text-xs text-gray-400">{col.agentCity}</div>
                  </td>
                  <td className="px-3 py-2 font-semibold text-gray-700">{col.fromCode||'—'}</td>
                  <td className="px-3 py-2 font-semibold text-gray-700">{col.toCode||'—'}</td>
                  <td className="px-3 py-2 font-bold text-green-700">{cSym}{fmt2(col.amountCollected)}</td>
                  <td className="px-3 py-2 font-bold text-red-600">{col.amountPaid > 0 ? cSym+fmt2(col.amountPaid) : '—'}</td>
                  <td className="px-3 py-2 font-bold text-blue-600">{(col.bankAmount||0) > 0 ? cSym+fmt2((col.bankAmount||0)) : '—'}</td>
                   </tr>
                   );
                  })}
                   </tbody>
                   <tfoot>
                  <tr className="border-t-2 border-orange-200 bg-orange-50 font-bold">
                   <td colSpan="4" className="px-3 py-2 text-right text-gray-700 text-xs uppercase">Total ({filtered.length} record{filtered.length!==1?'s':''})</td>
                   <td className="px-3 py-2 text-green-700" colSpan="4">
                  {(function() {
                   const byCur = {};
                   filtered.forEach(function(c){
                  const cur = recordCurrency(c, myEmpRecord);
                  if (!byCur[cur]) byCur[cur] = { collected:0, paid:0, bank:0 };
                  byCur[cur].collected += c.amountCollected;
                  byCur[cur].paid += (c.amountPaid||0);
                  byCur[cur].bank += (c.bankAmount||0);
                   });
                   return Object.keys(byCur).map(function(cur){
                  const s2 = getCurrencySymbol(cur);
                  const t = byCur[cur];
                  return (
                   <span key={cur} className="inline-flex items-center gap-3 mr-4">
                  <span>{s2}{fmt2(t.collected)}</span>
                  {t.paid > 0 && <span className="text-red-600">{s2}{fmt2(t.paid)}</span>}
                  {t.bank > 0 && <span className="text-blue-600">{s2}{fmt2(t.bank)}</span>}
                   </span>
                  );
                   });
                  })()}
                   </td>
                  </tr>
                   </tfoot>
                  </table>
                   </div>
                  )}
                   </div>
                   </React.Fragment>
                  );
                   })()}

                   {(() => {
                  const assignedVehicle = vehicles.find(v => v.assignedDriverId === currentUser.id);
                  if (!assignedVehicle) return null;
                  const today = new Date();
                  const expiryInfo = (dateStr, label) => {
                   if (!dateStr) return null;
                   const expiry = new Date(dateStr);
                   const daysUntil = Math.floor((expiry-today)/(1000*60*60*24));
                   const formatted = expiry.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
                   let color='text-green-700 bg-green-50 border-green-200', icon='✓';
                   if (daysUntil<0){color='text-red-700 bg-red-50 border-red-200';icon='✕';}
                   else if(daysUntil<=30){color='text-amber-700 bg-amber-50 border-amber-200';icon='⚠';}
                   return <div key={label} className={`flex items-center justify-between px-4 py-2.5 rounded-lg border ${color}`}><span className="text-sm font-semibold">{label}</span><div className="text-right"><span className="text-sm font-bold">{icon} {formatted}</span><div className="text-xs opacity-75">{daysUntil>=0?(daysUntil===0?'Expires today':`${daysUntil} days remaining`):`Expired ${Math.abs(daysUntil)} days ago`}</div></div></div>;
                  };
                  return (
                   <div className="max-w-md mx-auto px-4 pb-8">
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-blue-100">
                   <div className="bg-gradient-to-r from-blue-700 to-blue-900 px-5 py-4 flex items-center gap-3">
                  <Car className="w-6 h-6 text-blue-200" />
                  <div><p className="text-blue-200 text-xs font-semibold uppercase tracking-wider">Assigned Vehicle</p><p className="text-white text-xl font-bold tracking-widest">{assignedVehicle.plateNumber}</p></div>
                  <div className="ml-auto text-right"><p className="text-white font-bold">{assignedVehicle.mark}</p><p className="text-blue-200 text-sm">{assignedVehicle.model}</p></div>
                   </div>
                   <div className="p-4 space-y-2">
                  {expiryInfo(assignedVehicle.motExpiry,'MOT Expiry')}
                  {expiryInfo(assignedVehicle.roadTaxExpiry,'Road Tax Expiry')}
                  {expiryInfo(assignedVehicle.insuranceExpiry,'Insurance Expiry')}
                  {expiryInfo(assignedVehicle.nextServiceDate,'Next Service Due')}
                  {assignedVehicle.mileage>0&&<div className="flex items-center justify-between px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50"><span className="text-sm font-semibold text-gray-600">Recorded Mileage</span><span className="text-sm font-bold text-gray-800">{assignedVehicle.mileage.toLocaleString()} mi</span></div>}
                  {assignedVehicle.notes&&<div className="px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50"><p className="text-xs font-semibold text-gray-500 mb-1">Notes</p><p className="text-sm text-gray-700">{assignedVehicle.notes}</p></div>}
                   </div>
                  </div>
                   </div>
                  );
                   })()}
                  </div>
                );
            };




            /* ── IraqPaySection — employee portal section with batch dropdown ─────── */
            const IraqPaySection = ({ myIraqPay, batches, sym, apiCall, API_ENDPOINTS, loadIraqPaymentsFromAPI }) => {
                const [selectedBatch, setSelectedBatch] = useState('');
                const [searchCode, setSearchCode] = useState('');
                const [statusFilter, setStatusFilter] = useState('pending');

                // A batch is "superseded" once something has been moved OUT of it into a new
                // batch name (via the admin's move-batch action). Once that happens, that
                // batch's already-COLLECTED items are permanently hidden from this employee's
                // portal — they start fresh on the new batch instead of scrolling through
                // months of old collected history every time they open the app.
                const supersededBatches = new Set(myIraqPay.map(function(p){return p.oldBatchName;}).filter(Boolean));
                const isHiddenCollected = function(p){ return p.status === 'collected' && supersededBatches.has(p.batchName); };

                // Counts for header tabs
                const pendingCount   = myIraqPay.filter(function(p){return p.status==='pending';}).length;
                const collectedCount = myIraqPay.filter(function(p){return p.status==='collected' && !isHiddenCollected(p);}).length;

                // Search is GLOBAL — when active, it ignores batch filter so the employee can find any code
                const searchActive = searchCode.trim().length > 0;
                const base = myIraqPay.filter(function(p){ return p.status === statusFilter && !isHiddenCollected(p); });
                const batchFiltered = (!searchActive && selectedBatch) ? base.filter(function(p){return p.batchName === selectedBatch;}) : base;
                // Search covers EVERY shipment of this employee — pending and collected, in every batch (including
                // collected shipments of superseded batches that the lists hide) — so a code that was just
                // collected can always be found again. Pending results are listed first.
                const searchNeedle = searchCode.trim().toLowerCase();
                const searchPool = myIraqPay;
                const shown = searchActive
                  ? searchPool.filter(function(p){ return String(p.shipmentCode || '').toLowerCase().includes(searchNeedle); })
                      .sort(function(a, b){ return (a.status === 'pending' ? 0 : 1) - (b.status === 'pending' ? 0 : 1); })
                  : batchFiltered;

                return (
                  <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <h3 className="text-sm font-bold text-blue-800 mb-3 flex items-center gap-2"><span className="text-base">🇮🇶</span>Pay in Iraq</h3>

                  {/* Status tabs — Pending (default) / Collected */}
                  <div className="flex gap-2 mb-3">
                   <button
                  onClick={function(){setStatusFilter('pending');}}
                  className={'flex-1 px-3 py-2 rounded-lg text-xs font-semibold transition ' + (statusFilter==='pending' ? 'bg-blue-700 text-white shadow' : 'bg-white text-gray-600 border border-gray-200')}>
                  Pending ({pendingCount})
                   </button>
                   <button
                  onClick={function(){setStatusFilter('collected');}}
                  className={'flex-1 px-3 py-2 rounded-lg text-xs font-semibold transition ' + (statusFilter==='collected' ? 'bg-green-600 text-white shadow' : 'bg-white text-gray-600 border border-gray-200')}>
                  Collected ({collectedCount})
                   </button>
                  </div>

                  {/* Global search bar */}
                  <div className="mb-3 relative">
                  <input
                   type="text"
                   value={searchCode}
                   onChange={function(e){setSearchCode(e.target.value);}}
                   placeholder="🔍 Search shipment code across ALL batches…"
                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white pr-8"
                  />
                  {searchCode && <button onClick={function(){setSearchCode('');}} className="absolute right-2 top-2 text-gray-400 hover:text-gray-600 text-sm">✕</button>}
                  </div>

                  {/* Batch selector — hidden during search since search is global */}
                  {!searchActive && batches.length > 1 && (
                   <div className="mb-3">
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Filter by Batch</label>
                  <SearchableSelect value={selectedBatch} onChange={function(v){ setSelectedBatch(String(v)); }} className="w-full" placeholder="All Batches" searchPlaceholder="Search batch name…"
                   options={[{value:'',label:'All Batches ('+base.length+' shipments)'}].concat(batches.map(function(b){
                  const count = base.filter(function(p){return p.batchName===b;}).length;
                  return count === 0 ? null : {value:b, label:b+' ('+count+' shipments)', search:b};
                   }).filter(Boolean))} />
                   </div>
                  )}

                  {searchActive && (
                   <p className="text-xs text-blue-700 mb-2 bg-blue-100 rounded-lg px-3 py-1.5">🌐 Searching all batches — pending and collected</p>
                  )}

                  <p className="text-xs text-gray-500 mb-3">{searchActive ? (shown.length + ' shipment' + (shown.length!==1?'s':'') + ' found out of ' + myIraqPay.length) : (shown.length + ' of ' + batchFiltered.length + ' shipment' + (shown.length!==1?'s':''))}</p>

                  <div className="space-y-3">
                   {shown.length === 0 && (
                  <p className="text-center text-gray-400 text-sm py-6">{searchActive ? 'No shipment with this code is assigned to you (pending or collected). Please check the code, or contact an administrator.' : 'No ' + statusFilter + ' shipments.'}</p>
                   )}
                   {shown.map(function(p){
                  return <IraqPayCard key={p.id} p={p} apiCall={apiCall} API_ENDPOINTS={API_ENDPOINTS} loadIraqPaymentsFromAPI={loadIraqPaymentsFromAPI} sym={sym} />;
                   })}
                  </div>
                  </div>
                );
            };
            /* ── End IraqPaySection ───────────────────────────────────────────────── */

            /* ── IraqPayCard — employee collection card (hooks must be in component) ── */
            const IraqPayCard = ({ p, apiCall, API_ENDPOINTS, loadIraqPaymentsFromAPI, sym }) => {
                const [saving, setSaving] = useState(false);
                const [recorded, setRecorded] = useState(false);
                const collIQD = React.useRef(null);
                const collUSD = React.useRef(null);
                const collGBP = React.useRef(null);
                const collEUR = React.useRef(null);
                // "To Office" is stored inside Notes as "Office: <name> | <other note>" — same parsing
                // the admin table uses. Shown under the shipment code so the employee knows the destination.
                const toOffice = (p.notes || '').replace('Office:', '').trim().split('|')[0].trim();

                // READ-ONLY view for already-collected records — employees cannot edit, only admin can.
                if (p.status === 'collected') {
                  const dt = p.collectedAt ? new Date(p.collectedAt).toLocaleDateString() : '';
                  return (
                   <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                   <div>
                  <p className="font-bold text-gray-900 flex items-center gap-2">{p.shipmentCode}{p.toOffice ? <span className="font-normal text-gray-500"> / {p.toOffice}</span> : ''}<span className="text-green-600">✅</span></p>
                  {(p.receiver || p.receiverMobile) && (
                   <p className="text-xs text-gray-500 flex items-center gap-2 flex-wrap">
                  {p.receiver && <span>{p.receiver}</span>}
                  {p.receiverMobile && <a href={'tel:' + p.receiverMobile.replace(/[^0-9+]/g,'')} className="inline-flex items-center gap-1 text-blue-600 font-semibold hover:text-blue-700"><span>📞</span>{p.receiverMobile}</a>}
                   </p>
                  )}
                  <p className="text-xs text-gray-400">{p.batchName}{dt && ' · ' + dt}{p.oldBatchName && p.oldBatchName !== p.batchName && <span className="text-gray-300"> · ↩ {p.oldBatchName}</span>}</p>
                   </div>
                   <span className="px-2 py-0.5 bg-green-200 text-green-800 rounded-full text-xs font-semibold">collected</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                   {p.collectedGBP>0 && <div className="bg-white rounded-lg px-3 py-2 border border-green-100"><p className="text-xs text-gray-400">GBP collected</p><p className="font-bold text-sm text-green-700">£{fmt2(p.collectedGBP)}</p></div>}
                   {p.collectedUSD>0 && <div className="bg-white rounded-lg px-3 py-2 border border-green-100"><p className="text-xs text-gray-400">USD collected</p><p className="font-bold text-sm text-green-700">${fmt2(p.collectedUSD)}</p></div>}
                   {p.collectedIQD>0 && <div className="bg-white rounded-lg px-3 py-2 border border-green-100"><p className="text-xs text-gray-400">IQD collected</p><p className="font-bold text-sm text-green-700">{p.collectedIQD.toLocaleString()}</p></div>}
                   {p.collectedEUR>0 && <div className="bg-white rounded-lg px-3 py-2 border border-green-100"><p className="text-xs text-gray-400">EUR collected</p><p className="font-bold text-sm text-green-700">€{fmt2(p.collectedEUR)}</p></div>}
                  </div>
                  <p className="text-xs text-gray-400 mt-2 italic">🔒 Locked — please contact an administrator to make corrections</p>
                   </div>
                  );
                }

                const saveCollection = async function() {
                  const payload = {
                   collectedIQD: parseFloat(collIQD.current?collIQD.current.value:0)||0,
                   collectedUSD: parseFloat(collUSD.current?collUSD.current.value:0)||0,
                   collectedGBP: parseFloat(collGBP.current?collGBP.current.value:0)||0,
                   collectedEUR: parseFloat(collEUR.current?collEUR.current.value:0)||0,
                  };
                  const anyCollected = payload.collectedIQD||payload.collectedUSD||payload.collectedGBP||payload.collectedEUR;
                  if (!anyCollected) { alert('Please enter at least one collected amount.'); return; }
                  // Mark as collected when any amount is submitted
                  payload.status = 'collected';
                  setSaving(true);
                  try {
                   await apiCall(API_ENDPOINTS.iraqPay + '/' + p.id, { method:'PUT', body: JSON.stringify(payload) });
                   await loadIraqPaymentsFromAPI();
                   setRecorded(true);
                  } catch(e) { alert('Unable to record the collection: ' + e.message); }
                  setSaving(false);
                };
                if (recorded) return (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
                  <span className="text-2xl">✅</span>
                  <div>
                   <p className="font-bold text-green-800">{p.shipmentCode} — Collected</p>
                   <p className="text-xs text-green-600">Successfully recorded. Thank you.</p>
                  </div>
                  </div>
                );
                return (
                  <div className="bg-white rounded-xl border border-blue-100 p-4">
                  <div className="flex items-center justify-between mb-2">
                   <div>
                  <p className="font-bold text-gray-900">{p.shipmentCode}{p.toOffice ? <span className="font-normal text-gray-500"> / {p.toOffice}</span> : ''}</p>
                  {(p.receiver || p.receiverMobile) && (
                   <p className="text-xs text-gray-500 flex items-center gap-2 flex-wrap">
                  {p.receiver && <span>{p.receiver}</span>}
                  {p.receiverMobile && <a href={'tel:' + p.receiverMobile.replace(/[^0-9+]/g,'')} className="inline-flex items-center gap-1 text-blue-600 font-semibold hover:text-blue-700"><span>📞</span>{p.receiverMobile}</a>}
                   </p>
                  )}
                  <p className="text-xs text-gray-400">{p.batchName}{p.oldBatchName && p.oldBatchName !== p.batchName && <span className="text-gray-300"> · ↩ {p.oldBatchName}</span>}</p>
                   </div>
                   <span className="px-2 py-0.5 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">{p.status}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                   {p.amountGBP>0 && <div className="bg-gray-50 rounded-lg px-3 py-2"><p className="text-xs text-gray-400">GBP</p><p className="font-bold text-sm">£{fmt2(p.amountGBP)}</p></div>}
                   {p.amountUSD>0 && <div className="bg-gray-50 rounded-lg px-3 py-2"><p className="text-xs text-gray-400">USD</p><p className="font-bold text-sm">${fmt2(p.amountUSD)}</p></div>}
                   {p.amountIQD>0 && <div className="bg-gray-50 rounded-lg px-3 py-2"><p className="text-xs text-gray-400">IQD</p><p className="font-bold text-sm">{p.amountIQD.toLocaleString()}</p></div>}
                   {p.amountEUR>0 && <div className="bg-gray-50 rounded-lg px-3 py-2"><p className="text-xs text-gray-400">EUR</p><p className="font-bold text-sm">€{fmt2(p.amountEUR)}</p></div>}
                  </div>
                  <p className="text-xs font-semibold text-gray-500 mb-2">Enter collected amount:</p>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                   {p.amountGBP>0 && <div><label className="text-xs text-gray-400">GBP collected</label><input type="number" ref={collGBP} defaultValue={p.collectedGBP||''} placeholder="0.00" className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm mt-0.5" /></div>}
                   {p.amountUSD>0 && <div><label className="text-xs text-gray-400">USD collected</label><input type="number" ref={collUSD} defaultValue={p.collectedUSD||''} placeholder="0.00" className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm mt-0.5" /></div>}
                   {p.amountIQD>0 && <div><label className="text-xs text-gray-400">IQD collected</label><input type="number" ref={collIQD} defaultValue={p.collectedIQD||''} placeholder="0" className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm mt-0.5" /></div>}
                   {p.amountEUR>0 && <div><label className="text-xs text-gray-400">EUR collected</label><input type="number" ref={collEUR} defaultValue={p.collectedEUR||''} placeholder="0.00" className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm mt-0.5" /></div>}
                  </div>
                  <button onClick={saveCollection} disabled={saving} className="w-full py-2 bg-blue-700 text-white rounded-lg font-semibold text-sm hover:bg-blue-800 disabled:opacity-50">
                   {saving ? 'Saving...' : 'Mark Collected'}
                  </button>
                  </div>
                );
            };
            /* ── End IraqPayCard ──────────────────────────────────────────────────────── */

            /* ── IraqPay Admin Manager ─────────────────────────────────────────────── */
            const IraqPayManager = ({ onClose, visibleEmployees: visEmp, iraqPayments, iraqDeletedPayments, loadIraqPaymentsFromAPI, apiCall, API_ENDPOINTS, persistedState, onStateChange, uploadStore }) => {
                const mk = (k) => (v) => onStateChange && onStateChange(function(s){return{...s,[k]:typeof v==='function'?v(s[k]):v};});
                const activeTab = persistedState ? persistedState.activeTab : 'view'; const setActiveTab = mk('activeTab');
                const filterEmp = persistedState ? persistedState.filterEmp : ''; const setFilterEmp = mk('filterEmp');
                const filterStatus = persistedState ? persistedState.filterStatus : 'all'; const setFilterStatus = mk('filterStatus');

                // Upload-in-progress state is mirrored into a store held at the app root, so a background
                // data refresh (which re-creates this screen) doesn't wipe a file you're midway through
                // reviewing. Writing to the store never triggers a re-render, so typing stays smooth.
                const store = uploadStore || {};
                const [batchName, setBatchNameLocal] = useState(store.batchName || '');
                const setBatchName = function(v) { store.batchName = v; setBatchNameLocal(v); };
                const [empId, setEmpIdLocal] = useState(store.empId || '');
                const setEmpId = function(v) { store.empId = v; setEmpIdLocal(v); };
                const [previewRows, setPreviewRowsLocal] = useState(store.previewRows || []);
                const setPreviewRows = function(v) { store.previewRows = v; setPreviewRowsLocal(v); };
                const [skippedRows, setSkippedRowsLocal] = useState(store.skippedRows || []);
                const setSkippedRows = function(v) { store.skippedRows = v; setSkippedRowsLocal(v); };
                // Manual decision for each possible duplicate in the file being uploaded: row index -> 'keep' | 'skip'
                const [dupDecisions, setDupDecisionsLocal] = useState(store.dupDecisions || {});
                const setDupDecisions = function(v) { store.dupDecisions = v; setDupDecisionsLocal(v); };
                // "Duplicates only" view filter (a filter, so it lives with the other persisted filters)
                const showDupOnly = !!(persistedState && persistedState.showDupOnly); const setShowDupOnly = mk('showDupOnly');
                const [uploading, setUploading] = useState(false);
                const [editingId, setEditingId] = useState(null);
                const [editVals, setEditVals] = useState({});
                const [editRaw, setEditRaw] = useState({});
                const [autoConvert, setAutoConvert] = useState(true);

                const currencies = ['IQD','USD','GBP','EUR'];

                // ---- Duplicate detection ----------------------------------------------------
                // A shipment is a possible duplicate when another record has the same shipment code AND the
                // same original amounts (IQD / USD / GBP / EUR). On upload, the receiver's phone number is
                // used as a third, confirming signal.
                const normCode = function(c) { return String(c || '').trim().toUpperCase().replace(/\s+/g, ''); };
                const normPhone = function(v) { const d = String(v || '').replace(/\D/g, ''); return d.length > 10 ? d.slice(-10) : d; };
                const amtSig = function(r) {
                  return [r.amountIQD, r.amountUSD, r.amountGBP, r.amountEUR].map(function(x) { return (Math.round((parseFloat(x) || 0) * 100) / 100).toFixed(2); }).join('|');
                };
                const dupKey = function(r) { return normCode(r.shipmentCode) + '#' + amtSig(r); };
                const phoneOf = function(r) {
                  if (r.receiverMobile) return normPhone(r.receiverMobile);
                  const parts = String(r.receiverContact || '').split('|');
                  return parts.length > 1 ? normPhone(parts[1]) : '';
                };
                const twinLabel = function(o) { return o.batchName + ' · ' + o.status + (o.employeeName ? ' · ' + o.employeeName : ''); };

                // Check the rows of a file that is about to be uploaded against everything already stored
                // (and against each other). Returns { rowIndex: { level, matches, firstRow } } for flagged rows.
                const reviewPreview = function(rows) {
                  const byKey = {};
                  iraqPayments.forEach(function(p) { if (!p.shipmentCode) return; const k = dupKey(p); (byKey[k] = byKey[k] || []).push(p); });
                  const info = {};
                  const seenInFile = {};
                  rows.forEach(function(r, i) {
                   const k = dupKey(r);
                   const existing = byKey[k] || [];
                   const myPhone = phoneOf(r);
                   const phoneMatch = existing.filter(function(o) { const op = phoneOf(o); return myPhone && op && op === myPhone; });
                   if (existing.length) {
                  info[i] = { level: phoneMatch.length ? 'exact' : 'partial', matches: phoneMatch.length ? phoneMatch : existing };
                   } else if (seenInFile[k] !== undefined) {
                  info[i] = { level: 'file', matches: [], firstRow: seenInFile[k] };
                   }
                   if (seenInFile[k] === undefined) seenInFile[k] = i;
                  });
                  return info;
                };

                const handleFile = function(e) {
                  const file = e.target.files[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = function(ev) {
                   try {
                  const wb = window.XLSX.read(ev.target.result, { type: 'binary' });
                  const ws = wb.Sheets[wb.SheetNames[0]];
                  const raw = window.XLSX.utils.sheet_to_json(ws, { header:1, defval:'' });
                  // Find header row: must contain BOTH a shipment-like term AND a currency term
                  let headerRowIdx = -1;
                  for (let i = 0; i < Math.min(raw.length, 30); i++) {
                   const rowStr = raw[i].join(' ').toLowerCase();
                   const hasShipment = rowStr.includes('shipment code') || (rowStr.includes('shipment') && !rowStr.includes('shipments'));
                   const hasCurrency = rowStr.includes(' iqd') || rowStr.includes('usd') || rowStr.includes('total') || rowStr.includes('gbp');
                   if (hasShipment && hasCurrency) { headerRowIdx = i; break; }
                  }
                  if (headerRowIdx < 0) {
                   // Fallback: find row where first non-empty cell looks like a column header (text, not a number)
                   for (let i = 0; i < Math.min(raw.length, 30); i++) {
                    const first = String(raw[i][0]||'').trim();
                    if (first && isNaN(first) && !/^\d{2}\//.test(first) && raw[i].length > 3) {
                     const rowStr = raw[i].join(' ').toLowerCase();
                     if (rowStr.includes('iqd') || rowStr.includes('usd') || rowStr.includes('total')) {
                      headerRowIdx = i; break;
                     }
                    }
                   }
                  }
                  if (headerRowIdx < 0) headerRowIdx = 0;
                  const headerRow = raw[headerRowIdx].map(function(h){ return String(h||'').toLowerCase().replace(/[^a-z0-9£$]/g,''); });
                  const getColIdx = function(...pats) {
                   for (const pat of pats) {
                    const idx = headerRow.findIndex(function(h){ return h.includes(pat); });
                    if (idx >= 0) return idx;
                   }
                   return -1;
                  };
                  // Column detection — "Total (£)" normalises to "total" so check £ first, then total
                  const shipIdx   = getColIdx('shipmentcode', 'shipment', 'code');
                  const iqdIdx    = getColIdx('iqd');
                  const usdIdx    = getColIdx('usd$', 'usd', 'dollar', '$');
                  const gbpIdx    = getColIdx('£', 'gbp', 'total', 'pound');
                  const eurIdx    = getColIdx('eur', 'euro');
                  const recvIdx   = getColIdx('receivername', 'receiver', 'recipient', 'customer');
                  const mobileIdx = getColIdx('receivermobile', 'mobile', 'phone', 'tel', 'contact', 'phonenumber');
                  const officeIdx = getColIdx('tooffice', 'office', 'destination', 'city');
                  const noteIdx   = getColIdx('note', 'status', 'desc');
                  const pn = function(v){ return parseFloat(String(v||'').replace(/,/g,'').replace(/[^0-9.]/g,'')) || 0; };
                  const mappedAll = raw.slice(headerRowIdx + 1).map(function(row) {
                   const code     = String(row[shipIdx >= 0 ? shipIdx : 0]||'').trim();
                   const toOffice = officeIdx >= 0 ? String(row[officeIdx]||'').trim() : '';
                   const receiver = recvIdx   >= 0 ? String(row[recvIdx]||'').trim()   : '';
                   const mobile   = mobileIdx >= 0 ? String(row[mobileIdx]||'').trim() : '';
                   // Combine receiver name and mobile into one contact field (e.g. "Jamal Abdula | 7730516002")
                   const receiverContact = [receiver, mobile].filter(Boolean).join(' | ');
                   const excelNote = noteIdx >= 0 ? String(row[noteIdx]||'').trim() : '';
                   // Store office in notes field prefixed with "Office: "
                   const combinedNotes = (toOffice ? 'Office: '+toOffice : '') + (excelNote ? (toOffice ? ' | ' : '') + excelNote : '');
                   return {
                    shipmentCode:    code,
                    receiver:        receiver,
                    receiverContact: receiverContact,
                    toOffice:        toOffice,
                    amountIQD: iqdIdx    >= 0 ? pn(row[iqdIdx])    : 0,
                    amountUSD: usdIdx    >= 0 ? pn(row[usdIdx])    : 0,
                    amountGBP: gbpIdx    >= 0 ? pn(row[gbpIdx])    : 0,
                    amountEUR: eurIdx    >= 0 ? pn(row[eurIdx])    : 0,
                    notes: combinedNotes,
                   };
                  });
                  // Only keep rows whose shipment code looks like a code: 1-5 letters followed by at
                  // least one digit (B230, GM207, PA9, PA10 …) — NOT receiver names like "hsain" or
                  // "Aran Marewan". (This used to demand 2+ digits, which silently dropped single-digit
                  // codes such as PA9.)
                  const looksLikeCode = function(c){ return /^[A-Za-z]{1,5}[0-9]+/.test(String(c||'').trim()); };
                  const mapped = mappedAll.filter(function(r){ return r.shipmentCode && looksLikeCode(r.shipmentCode); });
                  // Anything that has a code cell and an amount but still wasn't imported is reported,
                  // so a row can never disappear silently again.
                  const skipped = mappedAll.filter(function(r){
                   return r.shipmentCode && !looksLikeCode(r.shipmentCode) && (r.amountIQD || r.amountUSD || r.amountGBP || r.amountEUR);
                  }).map(function(r){ return r.shipmentCode; });
                  setSkippedRows(skipped);
                  setPreviewRows(mapped);
                  setDupDecisions({});
                   } catch(err) { alert('Unable to read the file: ' + err.message); }
                  };
                  reader.readAsBinaryString(file);
                };

                const handleUpload = async function() {
                  if (!batchName.trim()) { alert('Please enter a batch name.'); return; }
                  if (!empId) { alert('Please select an employee.'); return; }
                  if (!previewRows.length) { alert('There are no records to upload.'); return; }
                  // Every possible duplicate needs a manual decision (Keep = approve, Skip = reject).
                  const review = reviewPreview(previewRows);
                  const unresolved = Object.keys(review).filter(function(i) { return !dupDecisions[i]; });
                  if (unresolved.length) {
                   alert('Please approve (Keep) or reject (Skip) each possible duplicate before uploading. ' + unresolved.length + ' still need a decision.');
                   return;
                  }
                  const toSend = previewRows.filter(function(r, i) { return !review[i] || dupDecisions[i] === 'keep'; });
                  const skippedCount = previewRows.length - toSend.length;
                  if (!toSend.length) { alert('There are no records to upload.'); return; }
                  setUploading(true);
                  try {
                   await apiCall(API_ENDPOINTS.iraqPay + '/batch', { method:'POST', body: JSON.stringify({ batchName: batchName.trim(), employeeId: parseInt(empId), records: toSend }) });
                   await loadIraqPaymentsFromAPI();
                   setBatchName(''); setEmpId(''); setPreviewRows([]); setSkippedRows([]); setDupDecisions({});
                   setActiveTab('view');
                   alert('The batch has been uploaded successfully.' + (skippedCount ? ' ' + skippedCount + ' duplicate record' + (skippedCount !== 1 ? 's were' : ' was') + ' skipped.' : ''));
                  } catch(e) { alert('Unable to upload the batch: ' + e.message); }
                  setUploading(false);
                };

                // ── Batch (manifest) exchange rates, derived from the shipments already in that batch ──
                // For each currency the rate is the most frequent "IQD per 1 unit" ratio found across the batch's
                // shipments that carry both an IQD amount and an amount in that currency.
                const getBatchRates = function(batchName) {
                  const rates = { IQD: 1 };
                  ['USD','GBP','EUR'].forEach(function(cur) {
                   const counts = {};
                   iraqPayments.forEach(function(r) {
                  if (r.batchName !== batchName) return;
                  const iqd = parseFloat(r.amountIQD) || 0, fx = parseFloat(r['amount' + cur]) || 0;
                  if (iqd < 50000 || fx <= 0) return;
                  const k = Math.round(iqd / fx);
                  counts[k] = (counts[k] || 0) + 1;
                   });
                   let best = null, bestN = 0;
                   Object.keys(counts).forEach(function(k) { if (counts[k] > bestN) { best = parseFloat(k); bestN = counts[k]; } });
                   if (best) rates[cur] = best;
                  });
                  return rates;
                };

                // Called from the edit inputs: stores the typed value and, when enabled, recalculates the other
                // currencies of the same shipment that already hold an amount, using this batch's rates.
                const handleAmountEdit = function(p, field, raw) {
                  const num = parseFloat(raw) || 0;
                  const nv = Object.assign({}, editVals, { [field]: num });
                  const nr = Object.assign({}, editRaw, { [field]: raw });
                  if (autoConvert && /^amount(IQD|USD|GBP|EUR)$/.test(field)) {
                   const rates = getBatchRates(p.batchName);
                   const src = field.replace('amount','');
                   if (rates[src]) {
                  const inIQD = num * rates[src];
                  ['IQD','USD','GBP','EUR'].forEach(function(cur) {
                   if (cur === src || !rates[cur]) return;
                   const f = 'amount' + cur;
                   const hasAmt = (parseFloat(editVals[f]) || 0) > 0 || (parseFloat(p[f]) || 0) > 0;
                   if (!hasAmt) return;
                   const out = cur === 'IQD' ? Math.round(inIQD) : Math.round(inIQD / rates[cur] * 100) / 100;
                   nv[f] = out; nr[f] = String(out);
                  });
                   }
                  }
                  setEditVals(nv); setEditRaw(nr);
                };

                const handleSaveEdit = async function(p) {
                  try {
                   const vals = Object.assign({}, editVals);
                   // Auto-determine status based on collected vs amount
                   const aIQD = vals.amountIQD !== undefined ? vals.amountIQD : p.amountIQD;
                   const aUSD = vals.amountUSD !== undefined ? vals.amountUSD : p.amountUSD;
                   const aGBP = vals.amountGBP !== undefined ? vals.amountGBP : p.amountGBP;
                   const aEUR = vals.amountEUR !== undefined ? vals.amountEUR : p.amountEUR;
                   const cIQD = vals.collectedIQD !== undefined ? vals.collectedIQD : p.collectedIQD;
                   const cUSD = vals.collectedUSD !== undefined ? vals.collectedUSD : p.collectedUSD;
                   const cGBP = vals.collectedGBP !== undefined ? vals.collectedGBP : p.collectedGBP;
                   const cEUR = vals.collectedEUR !== undefined ? vals.collectedEUR : p.collectedEUR;
                   const anyCollected = cIQD||cUSD||cGBP||cEUR;
                   if (anyCollected) vals.status = 'collected';
                   await apiCall(API_ENDPOINTS.iraqPay + '/' + p.id, { method:'PUT', body: JSON.stringify(vals) });
                   await loadIraqPaymentsFromAPI();
                   setEditingId(null); setEditVals({}); setEditRaw({});
                  } catch(e) { alert('Unable to save the changes: ' + e.message); }
                };

                const handleDelete = async function(p) {
                  if (!window.confirm('Delete shipment ' + p.shipmentCode + '?')) return;
                  try { await apiCall(API_ENDPOINTS.iraqPay + '/' + p.id, { method:'DELETE' }); await loadIraqPaymentsFromAPI(); }
                  catch(e) { alert('Unable to delete the shipment: ' + e.message); }
                };

                // ── Reassign a shipment to a different employee and/or batch in one step ──
                // This UPDATES the same record's EmployeeId/BatchName, so it moves cleanly from the
                // old employee to the new one — all amounts, collected values and status are preserved.
                const [reassignRec, setReassignRec] = useState(null);
                const [reassignEmp, setReassignEmp] = useState('');
                const [reassignBatch, setReassignBatch] = useState('');
                const [reassigning, setReassigning] = useState(false);

                const openReassign = function(p) {
                  setReassignRec(p);
                  setReassignEmp(p.employeeId ? String(p.employeeId) : '');
                  setReassignBatch(p.batchName || '');
                };
                const closeReassign = function() { setReassignRec(null); setReassignEmp(''); setReassignBatch(''); };

                // ── "Also assign" — give the same shipment to ANOTHER employee while it stays with the current one ──
                // Creates a second record (pending, nothing collected) for the chosen employee. The original is untouched.
                const [shareRec, setShareRec] = useState(null);
                const [shareEmp, setShareEmp] = useState('');
                const [shareBatch, setShareBatch] = useState('');
                const [sharing, setSharing] = useState(false);
                const openShare = function(p) { setShareRec(p); setShareEmp(''); setShareBatch(p.batchName || ''); };
                const closeShare = function() { setShareRec(null); setShareEmp(''); setShareBatch(''); };
                const handleShare = async function() {
                  if (!shareRec) return;
                  if (!shareEmp) { alert('Please select the employee to also assign this shipment to.'); return; }
                  const newEmp = visEmp.find(function(e){ return e.id === parseInt(shareEmp); });
                  const newEmpName = newEmp ? (newEmp.firstName + ' ' + newEmp.lastName) : 'selected employee';
                  const batch = (shareBatch || shareRec.batchName || '').trim();
                  const already = iraqPayments.some(function(r){ return r.id !== shareRec.id && r.shipmentCode === shareRec.shipmentCode && r.batchName === batch && parseInt(r.employeeId) === parseInt(shareEmp); });
                  if (parseInt(shareEmp) === parseInt(shareRec.employeeId) && batch === shareRec.batchName) { alert('This employee already holds this shipment in that batch. Please choose a different employee or batch.'); return; }
                  const msg = 'Also assign shipment ' + shareRec.shipmentCode + ' to ' + newEmpName + '?\n\n'
                   + 'It will STAY with ' + (shareRec.employeeName || 'the current employee') + ' and a second copy (pending, nothing collected) will be created for ' + newEmpName + ' in batch ' + batch + '.\n\n'
                   + 'Please note: both employees will be able to record a collection, and the amounts will be counted twice in the batch totals.'
                   + (already ? '\n\n⚠ ' + newEmpName + ' already has this shipment code in this batch.' : '');
                  if (!window.confirm(msg)) return;
                  setSharing(true);
                  try {
                   const recv = [shareRec.receiver, shareRec.receiverMobile].filter(Boolean).join(' | ');
                   const baseNote = iraqNoteText(shareRec.notes);
                   const body = {
                    batchName:       batch,
                    shipmentCode:    shareRec.shipmentCode,
                    employeeId:      parseInt(shareEmp),
                    amountIQD:       parseFloat(shareRec.amountIQD) || 0,
                    amountUSD:       parseFloat(shareRec.amountUSD) || 0,
                    amountGBP:       parseFloat(shareRec.amountGBP) || 0,
                    amountEUR:       parseFloat(shareRec.amountEUR) || 0,
                    receiverContact: recv,
                    toOffice:        officeOf(shareRec),
                    notes:           (baseNote ? baseNote + ' ' : '') + '[Also assigned to ' + (shareRec.employeeName || 'another employee') + ']'
                   };
                   await apiCall(API_ENDPOINTS.iraqPay, { method:'POST', body: JSON.stringify(body) });
                   await loadIraqPaymentsFromAPI();
                   closeShare();
                   alert('✅ ' + shareRec.shipmentCode + ' is now also assigned to ' + newEmpName + '. It remains with ' + (shareRec.employeeName || 'the original employee') + '.');
                  } catch(e) { alert('Unable to assign the shipment: ' + e.message); }
                  setSharing(false);
                };

                const handleReassign = async function() {
                  if (!reassignRec) return;
                  if (!reassignEmp) { alert('Please select an employee to assign to.'); return; }
                  const newEmp = visEmp.find(function(e){ return e.id === parseInt(reassignEmp); });
                  const oldEmpName = reassignRec.employeeName || 'current employee';
                  const newEmpName = newEmp ? (newEmp.firstName + ' ' + newEmp.lastName) : 'selected employee';
                  const batchChanged = (reassignBatch || '') !== (reassignRec.batchName || '');
                  const empChanged = parseInt(reassignEmp) !== parseInt(reassignRec.employeeId);
                  if (!empChanged && !batchChanged) { alert('No changes were made. Please select a different employee or batch.'); return; }
                  const msg = 'Reassign shipment ' + reassignRec.shipmentCode + '?\n\n'
                   + 'From: ' + oldEmpName + (reassignRec.batchName ? ' (batch ' + reassignRec.batchName + ')' : '') + '\n'
                   + 'To:   ' + newEmpName + (reassignBatch ? ' (batch ' + reassignBatch + ')' : '') + '\n\n'
                   + 'All amounts and collected values move with it.';
                  if (!window.confirm(msg)) return;
                  setReassigning(true);
                  try {
                   const putBody = { employeeId: parseInt(reassignEmp), batchName: reassignBatch || reassignRec.batchName };
                   // Preserve the original batch name so both admin and employee portal can show
                   // "transferred from X" alongside the new batch.
                   if (batchChanged && reassignRec.batchName) putBody.oldBatchName = reassignRec.batchName;
                   await apiCall(API_ENDPOINTS.iraqPay + '/' + reassignRec.id, {
                  method: 'PUT',
                  body: JSON.stringify(putBody)
                   });
                   await loadIraqPaymentsFromAPI();
                   closeReassign();
                   alert('✅ ' + reassignRec.shipmentCode + ' reassigned to ' + newEmpName + (reassignBatch ? ' in batch ' + reassignBatch : '') + '.');
                  } catch(e) { alert('Unable to reassign the shipment: ' + e.message); }
                  setReassigning(false);
                };

                const filterBatch = persistedState ? persistedState.filterBatch : ''; const setFilterBatch = mk('filterBatch');
                // searchCode is LOCAL (not persisted) — persisted state triggers re-render on each keystroke
                const IRAQ_FILTER_KEY = 'bpost_iraqpay_filters';
                const _iraqSaved = (function() { try { return JSON.parse(localStorage.getItem(IRAQ_FILTER_KEY) || 'null') || {}; } catch (e) { return {}; } })();
                const [searchCode, setSearchCode] = useState(_iraqSaved.searchCode || '');
                // Column filters (the filter row under the table headings)
                const [officeSel, setOfficeSel] = useState(Array.isArray(_iraqSaved.officeSel) ? _iraqSaved.officeSel : []);
                const [curHas, setCurHas] = useState(Object.assign({ IQD:'all', USD:'all', GBP:'all', EUR:'all' }, _iraqSaved.curHas || {}));
                // Destination office of a shipment: the text after "Office:" up to the first " | " separator
                const officeOf = function(p) {
                  const n = String(p.notes || '');
                  if (!/^Office:/i.test(n)) return '';
                  return n.replace(/^Office:/i, '').split(' | ')[0].trim();
                };
                const searchRef = React.useRef(null);
                const filterFrom = persistedState ? persistedState.filterFrom : ''; const setFilterFrom = mk('filterFrom');
                const filterTo = persistedState ? persistedState.filterTo : ''; const setFilterTo = mk('filterTo');
                // Save every filter so a page refresh keeps them (browser-local; cleared only by the user)
                React.useEffect(function() {
                  try {
                   localStorage.setItem(IRAQ_FILTER_KEY, JSON.stringify({
                  filterEmp: filterEmp || '', filterStatus: filterStatus || 'all', filterBatch: filterBatch || '',
                  filterFrom: filterFrom || '', filterTo: filterTo || '', showDupOnly: !!showDupOnly,
                  searchCode: searchCode || '', officeSel: officeSel, curHas: curHas
                   }));
                  } catch (e) {}
                }, [filterEmp, filterStatus, filterBatch, filterFrom, filterTo, showDupOnly, searchCode, officeSel, curHas]);
                const [deletingBatch, setDeletingBatch] = useState(false);
                const [showDeletedBatches, setShowDeletedBatches] = useState(false);
                const [busyDeletedBatch, setBusyDeletedBatch] = useState('');
                const deletedList = iraqDeletedPayments || [];
                const deletedBatchGroups = (function() {
                  const g = {};
                  deletedList.forEach(function(p) {
                   const k = p.batchName;
                   if (!g[k]) g[k] = { key: k, name: k.replace('[DELETED] ', ''), records: [], employees: {} };
                   g[k].records.push(p);
                   if (p.employeeName) g[k].employees[p.employeeName] = true;
                  });
                  return Object.keys(g).sort().map(function(k) { return g[k]; });
                })();
                const restoreDeletedBatch = async function(group) {
                  if (!window.confirm('Restore batch "' + group.name + '" (' + group.records.length + ' records)?\n\nIt will reappear in Pay in Iraq exactly as it was.')) return;
                  setBusyDeletedBatch(group.key);
                  try {
                   for (const p of group.records) {
                  await apiCall(API_ENDPOINTS.iraqPay + '/' + p.id, { method: 'PUT', body: JSON.stringify({ batchName: group.name }) });
                   }
                   await loadIraqPaymentsFromAPI();
                   alert('Batch "' + group.name + '" restored — ' + group.records.length + ' records.');
                  } catch(e) { alert('Unable to restore the batch: ' + e.message + '\n\nSome records may have been restored. Please refresh and try again.'); await loadIraqPaymentsFromAPI(); }
                  setBusyDeletedBatch('');
                };
                const purgeDeletedBatch = async function(group) {
                  const typed = window.prompt('⚠️ This will PERMANENTLY delete ' + group.records.length + ' record(s) from the deleted batch "' + group.name + '".\n\nThere is no recovery after this. Type the batch name exactly to confirm:\n\n"' + group.name + '"');
                  if (typed === null) return;
                  if (typed.trim() !== group.name) { alert('Batch name did not match — nothing was deleted.'); return; }
                  setBusyDeletedBatch(group.key);
                  try {
                   for (const p of group.records) { await apiCall(API_ENDPOINTS.iraqPay + '/' + p.id, { method: 'DELETE' }); }
                   await loadIraqPaymentsFromAPI();
                  } catch(e) { alert('Unable to delete the batch permanently: ' + e.message); await loadIraqPaymentsFromAPI(); }
                  setBusyDeletedBatch('');
                };
                const [showMoveBatch, setShowMoveBatch] = useState(false);
                const [moveBatchName, setMoveBatchName] = useState('');
                const [moveBatchRecords, setMoveBatchRecords] = useState([]);
                const [moveBatchLoading, setMoveBatchLoading] = useState(false);
                const [moveBatchConfirming, setMoveBatchConfirming] = useState(false);
                const [moveBatchDone, setMoveBatchDone] = useState(false);
                const [moveBatchAssignEmp, setMoveBatchAssignEmp] = useState('');
                const [moveBatchAssignedEmpName, setMoveBatchAssignedEmpName] = useState('');

                // ── Add Shipment Manually states ─────────────────────
                // Persist the draft to localStorage so a refresh (or accidental nav) keeps the
                // half-filled form until it's submitted. Draft is cleared only on success/cancel.
                const ADD_SHIP_DRAFT_KEY = 'bpost_add_shipment_draft';
                const _loadShipDraft = function() {
                  try {
                   const raw = localStorage.getItem(ADD_SHIP_DRAFT_KEY);
                   if (raw) return JSON.parse(raw);
                  } catch (e) {}
                  return null;
                };
                const _savedShipDraft = _loadShipDraft();
                const [showAddShipment, setShowAddShipment]   = useState(_savedShipDraft ? true : false);
                const [addShipForm, setAddShipForm]           = useState(_savedShipDraft || {
                  batchName: '', employeeId: '', shipmentCode: '',
                  receiverName: '', receiverMobile: '', toOffice: '',
                  amountIQD: '', amountUSD: '', amountGBP: '', amountEUR: '', notes: ''
                });
                const [addShipSaving, setAddShipSaving] = useState(false);
                const [addAutoConv, setAddAutoConv] = useState(true);
                const [addManual, setAddManual] = useState({}); // currencies typed by hand (never overwritten by auto-fill)

                // Typing an amount fills the other currencies from the selected batch's rates.
                // Currencies the user typed by hand are left untouched.
                const handleAddAmount = function(cur, raw) {
                  const nf = Object.assign({}, addShipForm, { ['amount' + cur]: raw });
                  const nm = Object.assign({}, addManual);
                  if (raw === '' || raw === null) delete nm[cur]; else nm[cur] = true;
                  if (addAutoConv) {
                   const rates = getBatchRates((addShipForm.batchName || '').trim());
                   const num = parseFloat(raw) || 0;
                   if (rates[cur]) {
                  const inIQD = num * rates[cur];
                  ['IQD','USD','GBP','EUR'].forEach(function(o) {
                   if (o === cur || nm[o] || !rates[o]) return;
                   if (num <= 0) { nf['amount' + o] = ''; return; }
                   const out = o === 'IQD' ? Math.round(inIQD) : Math.round(inIQD / rates[o] * 100) / 100;
                   nf['amount' + o] = String(out);
                  });
                   }
                  }
                  setAddManual(nm);
                  setAddShipForm(nf);
                };

                // Save draft on every form change while the modal is open.
                React.useEffect(function() {
                  if (showAddShipment) {
                   try { localStorage.setItem(ADD_SHIP_DRAFT_KEY, JSON.stringify(addShipForm)); } catch (e) {}
                  }
                }, [addShipForm, showAddShipment]);

                const clearShipDraft = function() {
                  try { localStorage.removeItem(ADD_SHIP_DRAFT_KEY); } catch (e) {}
                };

                const closeAddShipment = function() {
                  // Warn before discarding a half-filled form so a stray click never loses data.
                  const f = addShipForm;
                  const hasContent = (f.shipmentCode||'').trim() || (f.receiverName||'').trim() || (f.receiverMobile||'').trim() || (f.toOffice||'').trim() || (f.notes||'').trim() || (f.amountIQD||'') || (f.amountUSD||'') || (f.amountGBP||'') || (f.amountEUR||'');
                  if (hasContent && !window.confirm('Discard this unsaved shipment? Your entered details will be lost.')) return;
                  clearShipDraft();
                  setShowAddShipment(false);
                };

                const openAddShipmentModal = function() {
                  setAddShipForm({
                   batchName:      filterBatch || '',
                   employeeId:     filterEmp   || '',
                   shipmentCode:   '',
                   receiverName:   '',
                   receiverMobile: '',
                   toOffice:       '',
                   amountIQD: '', amountUSD: '', amountGBP: '', amountEUR: '', notes: ''
                  });
                  setAddManual({});
                  setShowAddShipment(true);
                };

                const submitAddShipment = async function() {
                  if (!addShipForm.shipmentCode.trim()) { alert('Shipment code is required.'); return; }
                  if (!addShipForm.batchName.trim())    { alert('Batch name is required.'); return; }
                  if (!addShipForm.employeeId)          { alert('Please select an employee.'); return; }
                  setAddShipSaving(true);
                  try {
                   const recvParts = [addShipForm.receiverName.trim(), addShipForm.receiverMobile.trim()].filter(Boolean);
                   const body = {
                    batchName:       addShipForm.batchName.trim(),
                    shipmentCode:    addShipForm.shipmentCode.trim(),
                    employeeId:      parseInt(addShipForm.employeeId),
                    amountIQD:       parseFloat(addShipForm.amountIQD) || 0,
                    amountUSD:       parseFloat(addShipForm.amountUSD) || 0,
                    amountGBP:       parseFloat(addShipForm.amountGBP) || 0,
                    amountEUR:       parseFloat(addShipForm.amountEUR) || 0,
                    receiverContact: recvParts.join(' | '),
                    toOffice:        addShipForm.toOffice.trim(),
                    notes:           addShipForm.notes.trim()
                   };
                   await apiCall(API_ENDPOINTS.iraqPay, { method:'POST', body: JSON.stringify(body) });
                   await loadIraqPaymentsFromAPI();
                   clearShipDraft();
                   setShowAddShipment(false);
                   alert('✅ Shipment ' + body.shipmentCode + ' added to batch "' + body.batchName + '"');
                  } catch(e) { alert('Unable to add the shipment: ' + e.message); }
                  setAddShipSaving(false);
                };
                const moveTotIQD = moveBatchRecords.reduce(function(s,p){return s+(p.amountIQD||0);},0);
                const moveTotUSD = moveBatchRecords.reduce(function(s,p){return s+(p.amountUSD||0);},0);
                const moveTotGBP = moveBatchRecords.reduce(function(s,p){return s+(p.amountGBP||0);},0);
                const moveTotEUR = moveBatchRecords.reduce(function(s,p){return s+(p.amountEUR||0);},0);

                const openMoveBatchModal = async function() {
                  if (!filterBatch) { alert('Please select a batch first.'); return; }
                  setMoveBatchName('');
                  setMoveBatchDone(false);
                  setMoveBatchAssignEmp('');
                  setMoveBatchAssignedEmpName('');
                  setMoveBatchLoading(true);
                  setShowMoveBatch(true);
                  const pending = iraqPayments.filter(function(p) {
                   if (p.batchName !== filterBatch) return false;
                   if (filterEmp && p.employeeId !== parseInt(filterEmp)) return false;
                   return p.status === 'pending';
                  });
                  setMoveBatchRecords(pending);
                  setMoveBatchLoading(false);
                };

                const confirmMoveBatch = async function() {
                  if (!moveBatchName.trim()) { alert('Please enter a new batch name.'); return; }
                  if (!moveBatchAssignEmp) { alert('Please assign the new batch to an employee.'); return; }
                  if (!moveBatchRecords.length) { alert('No pending records to move.'); return; }
                  setMoveBatchConfirming(true);
                  try {
                   const body = {
                    fromBatch:     filterBatch,
                    newBatchName:  moveBatchName.trim(),
                    newEmployeeId: parseInt(moveBatchAssignEmp),
                   };
                   if (filterEmp) body.employeeId = parseInt(filterEmp);
                   await apiCall(API_ENDPOINTS.iraqPay + '/move-batch', { method:'PUT', body: JSON.stringify(body) });
                   const assignedEmp = visEmp.find(function(e){ return e.id === parseInt(moveBatchAssignEmp); });
                   const assignedName = assignedEmp ? (assignedEmp.firstName + ' ' + assignedEmp.lastName) : '';
                   setMoveBatchAssignedEmpName(assignedName);
                   setMoveBatchRecords(function(prev){
                    return prev.map(function(r){
                     return Object.assign({}, r, { oldBatchName: r.batchName, batchName: moveBatchName.trim(), employeeName: assignedName, employeeId: parseInt(moveBatchAssignEmp) });
                    });
                   });
                   setMoveBatchDone(true);
                   await loadIraqPaymentsFromAPI();
                  } catch(e) { alert('Unable to move the batch: ' + e.message); }
                  setMoveBatchConfirming(false);
                };


                const exportMoveBatchExcel = function() {
                  const wb = window.XLSX.utils.book_new();
                  const headerRows = [
                   ['Pay in Iraq — Move Batch Report'],
                   ['From Batch:', filterBatch, '', 'New Batch:', moveBatchName || '(not confirmed yet)'],
                   ['Employee:', filterEmp ? (iraqPayments.find(function(p){return p.employeeId===parseInt(filterEmp);})||{}).employeeName||'' : 'All'],
                   ['Records to move:', moveBatchRecords.length, '', 'Generated:', new Date().toLocaleString()],
                   [],
                   ['Employee','EMP Code','Old Batch','Shipment Code','New Batch','To Office','Receiver Name','Mobile','IQD','USD','GBP','EUR','Status'],
                  ];
                  const dataRows = moveBatchRecords.map(function(p){
                   const parts = (p.receiverContact||'').split(' | ');
                   const recvName   = parts[0] || '';
                   const recvMobile = parts[1] || '';
                   return [
                    p.employeeName||'', p.employeeCode||'', p.batchName||'', p.shipmentCode||'',
                    moveBatchName||'(pending)', (p.notes||'').replace('Office:','').trim().split('|')[0].trim(),
                    recvName, recvMobile,
                    p.amountIQD||0, p.amountUSD||0, p.amountGBP||0, p.amountEUR||0, p.status||'', iraqNoteText(p.notes)
                   ];
                  });
                  const ws = window.XLSX.utils.aoa_to_sheet([...headerRows, ...dataRows]);
                  ws['!cols'] = [{wch:20},{wch:10},{wch:18},{wch:14},{wch:18},{wch:25},{wch:20},{wch:16},{wch:12},{wch:12},{wch:12},{wch:12},{wch:12}];
                  window.XLSX.utils.book_append_sheet(wb, ws, 'Move Batch');
                  window.XLSX.writeFile(wb, 'MoveBatch_' + (moveBatchName||filterBatch) + '_' + new Date().toISOString().slice(0,10) + '.xlsx');
                };

                const printMoveBatchPDF = function() {
                  const fmt = function(v, sym){ return v > 0 ? sym + (sym === 'IQD ' ? Number(v).toLocaleString() : fmt2(Number(v))) : '—'; };
                  const totIQD = moveBatchRecords.reduce(function(s,p){return s+(p.amountIQD||0);},0);
                  const totUSD = moveBatchRecords.reduce(function(s,p){return s+(p.amountUSD||0);},0);
                  const totGBP = moveBatchRecords.reduce(function(s,p){return s+(p.amountGBP||0);},0);
                  const totEUR = moveBatchRecords.reduce(function(s,p){return s+(p.amountEUR||0);},0);
                  const rows = moveBatchRecords.map(function(p){
                    const off = (p.notes||'').replace('Office:','').trim().split('|')[0].trim() || '—';
                    const contactParts = (p.receiverContact||'').split(' | ');
                    const recvName   = contactParts[0] || '—';
                    const recvMobile = contactParts[1] || '—';
                    return [
                      '<tr style="border-bottom:1px solid #e5e7eb">',
                      '<td style="padding:5px 8px;font-size:11px">'+p.employeeName+'<br><span style="color:#9ca3af;font-size:10px">'+p.employeeCode+'</span></td>',
                      '<td style="padding:5px 8px;font-size:11px;color:#d97706;font-weight:600">'+p.batchName+'</td>',
                      '<td style="padding:5px 8px;font-size:12px;font-weight:700">'+p.shipmentCode+'</td>',
                      '<td style="padding:5px 8px;font-size:11px;color:#16a34a;font-weight:600">'+(moveBatchName||'—')+'</td>',
                      '<td style="padding:5px 8px;font-size:11px">'+off+'</td>',
                      '<td style="padding:5px 8px;font-size:11px">'+recvName+'</td>',
                      '<td style="padding:5px 8px;font-size:11px;color:#2563eb;font-weight:500">'+recvMobile+'</td>',
                      '<td style="padding:5px 8px;font-size:11px;text-align:right">'+fmt(p.amountIQD,'IQD ')+'</td>',
                      '<td style="padding:5px 8px;font-size:11px;text-align:right">'+fmt(p.amountUSD,'$')+'</td>',
                      '<td style="padding:5px 8px;font-size:11px;text-align:right">'+fmt(p.amountGBP,'£')+'</td>',
                      '<td style="padding:5px 8px;font-size:11px;text-align:right">'+fmt(p.amountEUR,'€')+'</td>',
                      '<td style="padding:5px 8px;font-size:11px;text-align:center"><span style="padding:2px 8px;border-radius:9999px;background:#fef3c7;color:#92400e;font-size:10px">'+p.status+'</span></td>',
                      '<td style="padding:5px 8px;font-size:10px;color:#4b5563">'+(String(iraqNoteText(p.notes)).replace(/&/g,'&amp;').replace(/</g,'&lt;') || '—')+'</td>',
                      '</tr>'
                    ].join('');
                  }).join('');
                  const summaryRows = [
                    totGBP>0 ? '<div><b>Total GBP:</b> £'+fmt2(totGBP)+'</div>' : '',
                    totUSD>0 ? '<div><b>Total USD:</b> $'+fmt2(totUSD)+'</div>' : '',
                    totIQD>0 ? '<div><b>Total IQD:</b> '+totIQD.toLocaleString()+'</div>' : '',
                    totEUR>0 ? '<div><b>Total EUR:</b> €'+fmt2(totEUR)+'</div>' : ''
                  ].join('');
                  const html = [
                    '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Move Batch Report</title>',
                    '<style>body{font-family:Arial,sans-serif;padding:24px;color:#1f2937}',
                    'table{width:100%;border-collapse:collapse}',
                    'th{background:#1e3a8a;color:#fff;padding:7px 8px;text-align:left;font-size:11px}',
                    'tr:nth-child(even) td{background:#f8faff}</style></head><body>',
                    '<div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">',
                    '<span style="font-size:28px">🇮🇶</span>',
                    '<h1 style="margin:0;font-size:20px;color:#1e3a8a">Pay in Iraq — Move Batch Report</h1></div>',
                    '<div style="background:#fffbeb;border:1px solid #fcd34d;border-radius:8px;padding:12px 16px;margin-bottom:16px;display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:13px">',
                    '<div><b>From Batch:</b> <span style="color:#d97706">'+filterBatch+'</span></div>',
                    '<div><b>New Batch:</b> <span style="color:#16a34a;font-weight:700">'+(moveBatchName||'—')+'</span></div>',
                    '<div><b>Records:</b> '+moveBatchRecords.length+'</div>',
                    '<div><b>Generated:</b> '+new Date().toLocaleString()+'</div>',
                    summaryRows,
                    '</div>',
                    '<table><thead><tr>',
                    '<th>Employee</th><th>Old Batch</th><th>Shipment Code</th><th>New Batch</th>',
                    '<th>To Office</th><th>Receiver Name</th><th>Mobile</th><th>IQD</th><th>USD</th><th>GBP</th><th>EUR</th><th>Status</th><th>Notes</th>',
                    '</tr></thead><tbody>'+rows+'</tbody></table>',
                    '</body></html>'
                  ].join('');
                  const w = window.open('', '_blank');
                  w.document.write(html);
                  w.document.close();
                  setTimeout(function(){ w.print(); }, 600);
                };

                const handleDeleteBatch = async function() {
                  const batchToDelete = filterBatch;
                  if (!batchToDelete) { alert('Please select a batch to delete.'); return; }
                  const batchRecords = iraqPayments.filter(function(p){ return p.batchName === batchToDelete; });
                  if (!window.confirm('Delete batch "' + batchToDelete + '" (' + batchRecords.length + ' records)?\n\nThe batch will be hidden from Pay in Iraq, reports and the employee portal. You can restore it at any time from "Deleted Batches".')) return;
                  setDeletingBatch(true);
                  try {
                   for (const p of batchRecords) {
                  await apiCall(API_ENDPOINTS.iraqPay + '/' + p.id, { method: 'PUT', body: JSON.stringify({ batchName: '[DELETED] ' + batchToDelete }) });
                   }
                   await loadIraqPaymentsFromAPI();
                   setFilterBatch('');
                   alert('Batch "' + batchToDelete + '" deleted — ' + batchRecords.length + ' records hidden. You can restore it from "Deleted Batches".');
                  } catch(e) { alert('Unable to delete the batch: ' + e.message); await loadIraqPaymentsFromAPI(); }
                  setDeletingBatch(false);
                };

                // ---- Reconcile: records sharing a shipment code AND original amounts ----
                const dupGroups = {};
                iraqPayments.forEach(function(p) { if (!p.shipmentCode) return; const k = dupKey(p); (dupGroups[k] = dupGroups[k] || []).push(p); });
                const dupMap = {}; // record id -> { twins, hasCollected, cross, crossCollected }
                Object.keys(dupGroups).forEach(function(k) {
                  const g = dupGroups[k];
                  if (g.length < 2) return;
                  g.forEach(function(p) {
                   // already-collected / part-collected twins first: they are the serious ones
                   const twins = g.filter(function(o) { return o.id !== p.id; }).sort(function(a, b) { return (a.status === 'pending' ? 1 : 0) - (b.status === 'pending' ? 1 : 0); });
                   const crossTwins = twins.filter(function(o) { return o.batchName !== p.batchName; });
                   dupMap[p.id] = {
                  twins: twins,
                  hasCollected: twins.some(function(o) { return o.status !== 'pending'; }),
                  cross: crossTwins.length > 0,
                  crossCollected: crossTwins.some(function(o) { return o.status !== 'pending'; })
                   };
                  });
                });
                const totalDupRows = Object.keys(dupMap).length;
                // "Latest batch" = the batch uploaded most recently (for the selected employee, if any).
                const latestBatch = (function() {
                  const pool = filterEmp ? iraqPayments.filter(function(p) { return p.employeeId === parseInt(filterEmp); }) : iraqPayments;
                  const stamp = {};
                  pool.forEach(function(p) {
                   const t = String(p.createdAt || '');
                   const c = stamp[p.batchName];
                   if (!c || t > c.t || (t === c.t && p.id > c.id)) stamp[p.batchName] = { t: t, id: p.id };
                  });
                  return Object.keys(stamp).sort(function(a, b) { return stamp[b].t < stamp[a].t ? -1 : stamp[b].t > stamp[a].t ? 1 : stamp[b].id - stamp[a].id; })[0] || '';
                })();
                const focusBatch = filterBatch || latestBatch;
                const focusDups = iraqPayments.filter(function(p) {
                  return p.batchName === focusBatch && (!filterEmp || p.employeeId === parseInt(filterEmp)) && dupMap[p.id] && dupMap[p.id].cross;
                });
                const focusDupCollected = focusDups.filter(function(p) { return dupMap[p.id].crossCollected; }).length;

                // Review of the file currently in the Upload tab
                const previewReview = previewRows.length ? reviewPreview(previewRows) : {};
                const previewFlaggedIdx = Object.keys(previewReview);
                const previewUnresolved = previewFlaggedIdx.filter(function(i) { return !dupDecisions[i]; }).length;
                const previewSkipped = previewFlaggedIdx.filter(function(i) { return dupDecisions[i] === 'skip'; }).length;
                const previewSendCount = previewRows.length - previewSkipped;

                const filtered = iraqPayments.filter(function(p){
                  if (showDupOnly && !dupMap[p.id]) return false;
                  if (filterEmp && p.employeeId !== parseInt(filterEmp)) return false;
                  if (filterStatus !== 'all' && p.status !== filterStatus) return false;
                  if (filterBatch && p.batchName !== filterBatch) return false;
                  if (searchCode && !p.shipmentCode.toLowerCase().includes(searchCode.toLowerCase())) return false;
                  if (officeSel.length) {
                   const of = officeOf(p);
                   const ok = of ? officeSel.some(function(v) { return v !== '__none__' && v.toLowerCase() === of.toLowerCase(); }) : officeSel.indexOf('__none__') !== -1;
                   if (!ok) return false;
                  }
                  for (const cur of ['IQD','USD','GBP','EUR']) {
                   if (curHas[cur] === 'has' && !((parseFloat(p['amount' + cur]) || 0) > 0)) return false;
                  }
                  if (filterFrom && p.createdAt && p.createdAt.slice(0,10) < filterFrom) return false;
                  if (filterTo && p.createdAt && p.createdAt.slice(0,10) > filterTo) return false;
                  return true;
                });

                const statusColor = {pending:'bg-yellow-100 text-yellow-800', partial:'bg-blue-100 text-blue-700', collected:'bg-green-100 text-green-700'};

                /* ── Export helpers ── */
                const getReportMeta = function() {
                  const batches = filterBatch ? filterBatch : [...new Set(filtered.map(function(p){return p.batchName;}))].join(', ') || 'All Batches';
                  const emp = filterEmp ? (iraqPayments.find(function(p){return p.employeeId===parseInt(filterEmp);}) || {}).employeeName || '' : 'All Employees';
                  const totIQD = filtered.reduce(function(s,p){return s+(p.amountIQD||0);},0);
                  const totUSD = filtered.reduce(function(s,p){return s+(p.amountUSD||0);},0);
                  const totGBP = filtered.reduce(function(s,p){return s+(p.amountGBP||0);},0);
                  const totEUR = filtered.reduce(function(s,p){return s+(p.amountEUR||0);},0);
                  const colIQD = filtered.reduce(function(s,p){return s+(p.collectedIQD||0);},0);
                  const colUSD = filtered.reduce(function(s,p){return s+(p.collectedUSD||0);},0);
                  const colGBP = filtered.reduce(function(s,p){return s+(p.collectedGBP||0);},0);
                  const colEUR = filtered.reduce(function(s,p){return s+(p.collectedEUR||0);},0);
                  const dateRange = (filterFrom || filterTo) ? ((filterFrom||'?')+' → '+(filterTo||'?')) : 'All Dates';
                  return { batches, emp, totIQD, totUSD, totGBP, totEUR, colIQD, colUSD, colGBP, colEUR, dateRange, qty: filtered.length, collected: filtered.filter(function(p){return p.status==='collected';}).length };
                };

                const exportExcel = function() {
                  const meta = getReportMeta();
                  const wb = window.XLSX.utils.book_new();
                  // Header rows
                  const headerRows = [
                   ['Pay in Iraq — Collection Report'],
                   ['Batch:', meta.batches],
                   ['Employee:', meta.emp],
                   ['Date Range:', meta.dateRange],
                   ['Total Records:', meta.qty, '', 'Fully Collected:', meta.collected],
                   meta.colIQD>0 ? ['Total IQD Collected:', meta.colIQD] : [],
                   meta.colUSD>0 ? ['Total USD Collected:', '$'+fmt2(meta.colUSD)] : [],
                   meta.colGBP>0 ? ['Total GBP Collected:', '£'+fmt2(meta.colGBP)] : [],
                   meta.colEUR>0 ? ['Total EUR Collected:', '€'+fmt2(meta.colEUR)] : [],
                   [],
                   ['Employee','Batch','Original Batch','Shipment Code','Receiver','Receiver Mobile','To Office','IQD Due','USD Due','GBP Due','EUR Due','Collected IQD','Collected USD','Collected GBP','Collected EUR','Status','Notes'],
                  ];
                  const dataRows = filtered.map(function(p){
                   return [p.employeeName||'', p.batchName||'', (p.oldBatchName || p.batchName || ''), p.shipmentCode||'', p.receiver||'', p.receiverMobile||'', (p.notes||'').replace('Office:','').trim().split('|')[0].trim(),
                   p.amountIQD||0, p.amountUSD||0, p.amountGBP||0, p.amountEUR||0,
                   p.collectedIQD||0, p.collectedUSD||0, p.collectedGBP||0, p.collectedEUR||0, p.status||'', iraqNoteText(p.notes)];
                  });
                  const ws = window.XLSX.utils.aoa_to_sheet([...headerRows, ...dataRows]);
                  // Style header cols width
                  ws['!cols'] = [{wch:20},{wch:20},{wch:18},{wch:15},{wch:22},{wch:16},{wch:25},{wch:12},{wch:12},{wch:12},{wch:12},{wch:14},{wch:14},{wch:14},{wch:14},{wch:12},{wch:30}];
                  window.XLSX.utils.book_append_sheet(wb, ws, 'Pay in Iraq');
                  window.XLSX.writeFile(wb, 'PayInIraq_Report_' + new Date().toISOString().slice(0,10) + '.xlsx');
                };

                const exportPDF = function() {
                  const meta = getReportMeta();
                  const esc = function(v){ return String(v == null ? '' : v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); };
                  const fmt = function(v, sym){ return v > 0 ? sym + (sym==='IQD ' ? v.toLocaleString() : fmt2(v)) : '—'; };
                  const rows = filtered.map(function(p){
                   const off = (p.notes||'').replace('Office:','').trim().split('|')[0].trim();
                   const collectedParts = [fmt(p.collectedIQD,'IQD '),fmt(p.collectedUSD,'$'),fmt(p.collectedGBP,'£'),fmt(p.collectedEUR,'€')].filter(function(x){return x!=='—';});
                   return '<tr style="border-bottom:1px solid #e5e7eb">'
                    +'<td style="padding:4px 8px;font-size:11px">'+esc(p.shipmentCode)+'</td>'
                    +'<td style="padding:4px 8px;font-size:11px">'+(esc(p.oldBatchName || p.batchName)||'—')+'</td>'
                    +'<td style="padding:4px 8px;font-size:11px">'+(esc(p.receiver)||'—')+'</td>'
                    +'<td style="padding:4px 8px;font-size:11px;white-space:nowrap">'+(esc(p.receiverMobile)||'—')+'</td>'
                    +'<td style="padding:4px 8px;font-size:11px;color:#6b7280">'+esc(off)+'</td>'
                    +'<td style="padding:4px 8px;font-size:11px;text-align:right">'+fmt(p.amountIQD,'IQD ')+'</td>'
                    +'<td style="padding:4px 8px;font-size:11px;text-align:right">'+fmt(p.amountUSD,'$')+'</td>'
                    +'<td style="padding:4px 8px;font-size:11px;text-align:right">'+fmt(p.amountGBP,'£')+'</td>'
                    +'<td style="padding:4px 8px;font-size:11px;text-align:right">'+fmt(p.amountEUR,'€')+'</td>'
                    +'<td style="padding:4px 8px;font-size:11px;text-align:right;color:'+(collectedParts.length?'#16a34a':'#d1d5db')+'">'+(collectedParts.join(' / ')||'—')+'</td>'
                    +'<td style="padding:4px 8px;font-size:11px;text-align:center"><span style="padding:2px 8px;border-radius:9999px;font-size:10px;background:'+(p.status==='collected'?'#dcfce7':'#fef9c3')+';color:'+(p.status==='collected'?'#16a34a':'#854d0e')+'">'+p.status+'</span></td>'
                    +'<td style="padding:4px 8px;font-size:10px;color:#4b5563">'+(esc(iraqNoteText(p.notes))||'—')+'</td>'
                    +'</tr>';
                  }).join('');
                  const html = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Pay in Iraq Report</title><style>@page{size:A4 landscape;margin:10mm}</style></head><body style="font-family:Arial,sans-serif;padding:24px;color:#1f2937">'
                   +'<div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">'
                   +'<span style="font-size:28px">🇮🇶</span>'
                   +'<h1 style="margin:0;font-size:20px;color:#1e3a8a">Pay in Iraq — Collection Report</h1></div>'
                   +'<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;padding:12px 16px;margin-bottom:16px;display:grid;grid-template-columns:1fr 1fr;gap:8px">'
                   +'<div><b>Batch:</b> '+meta.batches+'</div>'
                   +'<div><b>Employee:</b> '+meta.emp+'</div>'
                   +'<div><b>Date Range:</b> '+meta.dateRange+'</div>'
                   +'<div><b>Records:</b> '+meta.qty+' total · '+meta.collected+' collected</div>'
                   +(meta.colIQD>0?'<div><b>Total IQD Collected:</b> '+meta.colIQD.toLocaleString()+'</div>':'')
                   +(meta.colGBP>0?'<div><b>Total GBP Collected:</b> £'+fmt2(meta.colGBP)+'</div>':'')
                   +(meta.colUSD>0?'<div><b>Total USD Collected:</b> $'+fmt2(meta.colUSD)+'</div>':'')
                   +(meta.colEUR>0?'<div><b>Total EUR Collected:</b> €'+fmt2(meta.colEUR)+'</div>':'')
                   +'</div>'
                   +'<table style="width:100%;border-collapse:collapse">'
                   +'<thead><tr style="background:#1e3a8a;color:white">'
                   +'<th style="padding:6px 8px;text-align:left;font-size:11px">Shipment Code</th>'
                   +'<th style="padding:6px 8px;text-align:left;font-size:11px">Original Batch</th>'
                   +'<th style="padding:6px 8px;text-align:left;font-size:11px">Receiver</th>'
                   +'<th style="padding:6px 8px;text-align:left;font-size:11px">Mobile</th>'
                   +'<th style="padding:6px 8px;text-align:left;font-size:11px">To Office</th>'
                   +'<th style="padding:6px 8px;text-align:right;font-size:11px">IQD</th>'
                   +'<th style="padding:6px 8px;text-align:right;font-size:11px">USD</th>'
                   +'<th style="padding:6px 8px;text-align:right;font-size:11px">GBP</th>'
                   +'<th style="padding:6px 8px;text-align:right;font-size:11px">EUR</th>'
                   +'<th style="padding:6px 8px;text-align:right;font-size:11px">Collected</th>'
                   +'<th style="padding:6px 8px;text-align:center;font-size:11px">Status</th>'
                   +'<th style="padding:6px 8px;text-align:left;font-size:11px">Notes</th>'
                   +'</tr></thead><tbody>'+rows+'</tbody></table>'
                   +'<p style="margin-top:16px;font-size:10px;color:#9ca3af;text-align:right">Generated: '+new Date().toLocaleString()+'</p>'
                   +'</body></html>';
                  const w = window.open('','_blank');
                  w.document.write(html);
                  w.document.close();
                  setTimeout(function(){ w.print(); }, 600);
                };

                return (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-50 p-4 overflow-y-auto" onClick={onClose}>
                  <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl my-8" onClick={function(e){e.stopPropagation();}}>
                   <div className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-t-2xl px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                   <span className="text-2xl">🇮🇶</span>
                   <h2 className="text-xl font-bold text-white">Pay in Iraq</h2>
                  </div>
                  <button type="button" onClick={onClose} className="bg-blue-800 hover:bg-blue-900 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2"><X className="w-4 h-4"/>Close</button>
                   </div>

                   {/* Tabs */}
                   <div className="flex border-b border-gray-200">
                  {[['view','📋 View Payments'],['upload','📤 Upload Batch']].map(function([t,l]){return(
                   <button key={t} onClick={function(){setActiveTab(t);}} className={'px-6 py-3 font-semibold text-sm transition ' + (activeTab===t?'border-b-2 border-blue-600 text-blue-600':'text-gray-500 hover:text-gray-700')}>{l}</button>
                  );})}
                   </div>

                   <div className="p-6">

                  {/* ── View Payments Tab ── */}
                  {activeTab === 'view' && (
                   <div>
                  {/* Global search bar + export buttons */}
                  <div className="flex gap-2 mb-3">
                   <div className="relative flex-1">
                  <input
                   type="text"
                   ref={searchRef}
                   defaultValue={searchCode}
                   onChange={function(e){setSearchCode(e.target.value);}}
                   placeholder="🔍 Search shipment code (e.g. XL13, YF66)..."
                   className="w-full border-2 border-blue-300 rounded-lg px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                  {searchCode && <button onClick={function(){setSearchCode(''); if(searchRef.current) searchRef.current.value='';}} className="absolute right-2 top-2 text-gray-400 hover:text-gray-600 text-base leading-none">✕</button>}
                   </div>
                  </div>
                  {filtered.length > 0 && (
                   <div className="flex gap-2">
                  <button onClick={exportExcel} className="px-3 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 flex items-center gap-1 whitespace-nowrap">📊 Excel</button>
                  <button onClick={exportPDF} className="px-3 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 flex items-center gap-1 whitespace-nowrap">📄 PDF</button>
                   </div>
                  )}
                  <div className="flex gap-3 mb-4 flex-wrap items-center">
                   <select value={filterEmp} onChange={function(e){setFilterEmp(e.target.value);}} className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                  <option value="">All Employees</option>
                  {[...new Set(iraqPayments.map(function(p){return p.employeeId;}))].map(function(id){
                   const p = iraqPayments.find(function(x){return x.employeeId===id;});
                   return <option key={id} value={id}>{p?p.employeeName:id}</option>;
                  })}
                   </select>
                   <select value={filterStatus} onChange={function(e){setFilterStatus(e.target.value);}} className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>

                  <option value="collected">Collected</option>
                   </select>
                   <SearchableSelect value={filterBatch} onChange={function(v){ setFilterBatch(String(v)); }} placeholder="All Batches" searchPlaceholder="Search batch name…"
                   options={(function() {
                  var MRE = /-(jan(uary)?|feb(ruary)?|mar(ch)?|apr(il)?|may|jun(e)?|jul(y)?|aug(ust)?|sep(t|tember)?|oct(ober)?|nov(ember)?|dec(ember)?)$/i;
                  var all = [...new Set(iraqPayments.map(function(p){return p.batchName;}))].filter(Boolean).sort();
                  var ordered = all.filter(function(x){ return MRE.test((x||'').trim()); }).concat(all.filter(function(x){ return !MRE.test((x||'').trim()); }));
                  return [{value:'',label:'All Batches'}].concat(ordered.map(function(x){
                   return {value:x, label:x+' ('+iraqPayments.filter(function(p){return p.batchName===x;}).length+')', search:x};
                  }));
                   })()} />
                   {filterBatch && (
                  <button onClick={handleDeleteBatch} disabled={deletingBatch} className="px-3 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 disabled:opacity-50 flex items-center gap-1">
                   {deletingBatch ? 'Deleting...' : '🗑 Delete Batch'}
                  </button>
                   )}
                   <button onClick={function(){ setShowDeletedBatches(true); }} className="px-3 py-2 bg-gray-100 text-gray-700 border border-gray-300 rounded-lg text-sm font-semibold hover:bg-gray-200 flex items-center gap-1">
                  🗂 Deleted Batches{deletedBatchGroups.length > 0 ? ' (' + deletedBatchGroups.length + ')' : ''}
                   </button>
                   {filterBatch && (
                  <button onClick={openMoveBatchModal} className="px-3 py-2 bg-amber-500 text-white rounded-lg text-sm font-semibold hover:bg-amber-600 flex items-center gap-1">
                   📦 Move Pending →
                  </button>
                   )}
                   <button onClick={openAddShipmentModal} className="px-3 py-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold hover:bg-emerald-700 flex items-center gap-1">
                  ➕ Add Shipment
                   </button>
                   <span className="text-sm text-gray-500 self-center">{filtered.length} record{filtered.length!==1?'s':''}</span>
                  </div>
                  {/* Date range row */}
                  <div className="flex gap-3 mb-4 flex-wrap items-center">
                   <div className="flex items-center gap-2 text-sm text-gray-600">
                  <label className="font-semibold text-xs">Uploaded From:</label>
                  <input type="date" value={filterFrom} onChange={function(e){setFilterFrom(e.target.value);}} className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm" />
                  <label className="font-semibold text-xs">To:</label>
                  <input type="date" value={filterTo} onChange={function(e){setFilterTo(e.target.value);}} className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm" />
                   </div>
                   {(filterFrom || filterTo) && (
                  <button onClick={function(){setFilterFrom('');setFilterTo('');}} className="text-xs text-blue-600 hover:underline">✕ Clear dates</button>
                   )}
                   {filterEmp && (filterFrom || filterTo) && (
                  <div className="ml-auto text-sm font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg px-3 py-1.5">
                   Collected: {(() => {
                  const c = filtered.reduce(function(s,p){return{
                   iqd:s.iqd+(p.collectedIQD||0), usd:s.usd+(p.collectedUSD||0),
                   gbp:s.gbp+(p.collectedGBP||0), eur:s.eur+(p.collectedEUR||0)
                  };},{iqd:0,usd:0,gbp:0,eur:0});
                  return [c.gbp>0?'£'+fmt2(c.gbp):'', c.usd>0?'$'+fmt2(c.usd):'', c.iqd>0?c.iqd.toLocaleString()+' IQD':'', c.eur>0?'€'+fmt2(c.eur):''].filter(Boolean).join(' · ') || '—';
                   })()}
                  </div>
                   )}
                  </div>

                  {focusBatch && (
                   <div className={'mb-3 rounded-lg border px-4 py-3 text-xs ' + (focusDups.length ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-green-50 border-green-200 text-green-800')}>
                  <div className="flex flex-wrap items-center gap-3">
                   <div className="flex-1" style={{minWidth:'14rem'}}>
                  <p className="font-semibold text-sm">🔍 Duplicate check — {focusBatch}{!filterBatch ? ' (latest batch)' : ''}</p>
                  {focusDups.length > 0 ? (
                   <p className="mt-0.5">
                  {focusDups.length} shipment{focusDups.length !== 1 ? 's' : ''} in this batch {focusDups.length !== 1 ? 'have' : 'has'} the same code and original amount as shipments in earlier batches:
                  {' '}<b className="text-red-700">{focusDupCollected} already collected / part-collected</b>,
                  {' '}<b className="text-amber-700">{focusDups.length - focusDupCollected} still pending</b>. Please double-check each highlighted row.
                   </p>
                  ) : (
                   <p className="mt-0.5">No shipment in this batch has the same code and original amount as a shipment in an earlier batch.</p>
                  )}
                   </div>
                   {totalDupRows > 0 && (
                  <button onClick={function(){ setShowDupOnly(!showDupOnly); }} className={'px-3 py-1.5 rounded-lg text-xs font-semibold border ' + (showDupOnly ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-amber-800 border-amber-400 hover:bg-amber-100')}>
                   {showDupOnly ? 'Show all rows' : '⚠ Show possible duplicates only (' + totalDupRows + ' rows)'}
                  </button>
                   )}
                  </div>
                  {totalDupRows > 0 && (
                   <p className="mt-2 text-gray-600">
                  <span className="inline-block w-3 h-3 align-middle rounded-sm bg-red-200 border border-red-400"></span> matching shipment already collected / part-collected
                  {'   '}
                  <span className="inline-block w-3 h-3 align-middle rounded-sm bg-amber-200 border border-amber-400"></span> matching shipment still pending
                   </p>
                  )}
                   </div>
                  )}
                  {editingId && (function() {
                   const ep = iraqPayments.find(function(r){ return r.id === editingId; });
                   if (!ep) return null;
                   const rt = getBatchRates(ep.batchName);
                   const parts = ['USD','GBP','EUR'].filter(function(c){ return rt[c]; }).map(function(c){ return '1 ' + c + ' = ' + rt[c].toLocaleString() + ' IQD'; });
                   return (
                  <div className="mb-3 flex flex-wrap items-center gap-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-xs text-blue-900">
                   <label className="flex items-center gap-2 font-semibold cursor-pointer">
                  <input type="checkbox" checked={autoConvert} onChange={function(e){ setAutoConvert(e.target.checked); }} />
                  Auto-convert the other currencies using the batch rate
                   </label>
                   <span>Batch <b>{ep.batchName}</b>: {parts.length ? parts.join(' · ') : 'no rate could be derived from this batch'}</span>
                   <span className="text-blue-700">You can still adjust any amount manually before saving.</span>
                  </div>
                   );
                  })()}
                  <div className="overflow-x-auto">
                   <table className="w-full text-sm border-collapse">
                  <thead><tr className="bg-blue-50">
                   {['Employee','Batch','Shipment Code','To Office','IQD','USD','GBP','EUR','Collected','Status','Actions'].map(function(h){return <th key={h} className="px-3 py-2 text-left text-xs font-semibold text-blue-700 border-b border-blue-100">{h}</th>;})}
                  </tr>
                  <tr className="bg-white border-b border-blue-100">
                   <td className="px-2 py-1" colSpan="3"><span className="text-xs text-gray-400">Column filters ▸</span></td>
                   <td className="px-2 py-1">
                  <MultiSelectFilter
                   selected={officeSel}
                   onChange={setOfficeSel}
                   placeholder="All offices"
                   searchPlaceholder="Search office…"
                   options={(function() {
                  const pool = iraqPayments.filter(function(r){ return !filterBatch || r.batchName === filterBatch; });
                  const cnt = {}; let none = 0;
                  pool.forEach(function(r){ const o = officeOf(r); if (o) cnt[o] = (cnt[o] || 0) + 1; else none++; });
                  const opts = Object.keys(cnt).sort().map(function(o){ return { value: o, label: o, count: cnt[o] }; });
                  officeSel.forEach(function(v){ if (v !== '__none__' && !cnt[v]) opts.push({ value: v, label: v, count: 0 }); });
                  return [{ value: '__none__', label: '(no office)', count: none }].concat(opts);
                   })()} />
                   </td>
                   {['IQD','USD','GBP','EUR'].map(function(cur){
                  return <td key={cur} className="px-2 py-1">
                   <select value={curHas[cur]} onChange={function(e){ setCurHas(Object.assign({}, curHas, {[cur]: e.target.value})); }} className="w-16 border border-gray-300 rounded px-1 py-1 text-xs">
                    <option value="all">All</option>
                    <option value="has">Has {cur}</option>
                   </select>
                  </td>;
                   })}
                   <td className="px-2 py-1" colSpan="3">
                  {(officeSel.length > 0 || ['IQD','USD','GBP','EUR'].some(function(c){ return curHas[c] !== 'all'; })) && (
                   <button onClick={function(){ setOfficeSel([]); setCurHas({ IQD:'all', USD:'all', GBP:'all', EUR:'all' }); }} className="px-2 py-1 bg-gray-100 text-gray-600 border border-gray-300 rounded text-xs font-semibold hover:bg-gray-200">✕ Clear column filters</button>
                  )}
                   </td>
                  </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                  {filtered.length === 0 && <tr><td colSpan="11" className="text-center py-8 text-gray-400">No records found</td></tr>}
                  {filtered.map(function(p){
                   const isEditing = editingId === p.id;
                   const inp = function(field, val) {
                  const isAmt = field.indexOf('amount') === 0;
                  return <input type="number" min="0" step="0.01" value={editRaw[field] !== undefined ? editRaw[field] : (val === undefined || val === null ? '' : val)} onChange={function(e){ if (isAmt) { handleAmountEdit(p, field, e.target.value); } else { setEditVals(Object.assign({},editVals,{[field]:parseFloat(e.target.value)||0})); setEditRaw(Object.assign({},editRaw,{[field]:e.target.value})); } }} className="w-20 border border-gray-300 rounded px-1 py-0.5 text-xs" />;
                   };
                   return (
                  <tr key={p.id} className={(dupMap[p.id] ? (dupMap[p.id].hasCollected ? 'bg-red-50 hover:bg-red-100 ' : 'bg-amber-50 hover:bg-amber-100 ') : 'hover:bg-gray-50 ') + (p.status==='collected'?'opacity-70':'')}>
                   <td className={'px-3 py-2 font-semibold text-gray-800 text-xs ' + (dupMap[p.id] ? (dupMap[p.id].hasCollected ? 'border-l-4 border-red-400' : 'border-l-4 border-amber-400') : '')}>{p.employeeName}<br/><span className="text-gray-400 font-normal">{p.employeeCode}</span></td>
                   <td className="px-3 py-2 text-xs text-gray-500">
                  {p.batchName}
                  {p.oldBatchName && p.oldBatchName !== p.batchName && (
                   <div className="text-gray-400 mt-0.5" title="Transferred from this batch">↩ {p.oldBatchName}</div>
                  )}
                   </td>
                   <td className="px-3 py-2 font-bold text-gray-900">{p.shipmentCode}
                  {dupMap[p.id] && (function() {
                   const d = dupMap[p.id];
                   const t0 = d.twins[0];
                   return (
                  <div className={'mt-1 inline-block px-1.5 py-0.5 rounded text-xs font-semibold ' + (d.hasCollected ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-800')}
                   title={'Same shipment code and original amount also found in:\n' + d.twins.map(function(o) {
                  const pa = phoneOf(p), pb = phoneOf(o);
                  return '• ' + twinLabel(o) + (pa && pb ? (pa === pb ? ' (same phone)' : ' (different phone)') : '');
                   }).join('\n')}>
                   ⚠ Also in {t0.batchName === p.batchName ? 'this batch' : t0.batchName} · {t0.status}{d.twins.length > 1 ? ' +' + (d.twins.length - 1) + ' more' : ''}
                  </div>
                   );
                  })()}
                   </td>
                   <td className="px-3 py-2 text-xs text-gray-500">{p.notes && p.notes.startsWith('Office:') ? p.notes.replace('Office:','').trim() : (p.notes||'—')}</td>
                   <td className="px-3 py-2 text-xs">{isEditing ? inp('amountIQD',p.amountIQD) : (p.amountIQD>0?<span className="font-semibold">{p.amountIQD.toLocaleString()}</span>:'—')}</td>
                   <td className="px-3 py-2 text-xs">{isEditing ? inp('amountUSD',p.amountUSD) : (p.amountUSD>0?<span className="font-semibold">${fmt2(p.amountUSD)}</span>:'—')}</td>
                   <td className="px-3 py-2 text-xs">{isEditing ? inp('amountGBP',p.amountGBP) : (p.amountGBP>0?<span className="font-semibold">£{fmt2(p.amountGBP)}</span>:'—')}</td>
                   <td className="px-3 py-2 text-xs">{isEditing ? inp('amountEUR',p.amountEUR) : (p.amountEUR>0?<span className="font-semibold">€{fmt2(p.amountEUR)}</span>:'—')}</td>
                   <td className="px-3 py-2 text-xs">
                  {isEditing ? (
                   <div className="space-y-1">
                  {p.amountIQD>0 && <div><label className="text-gray-400 text-xs">IQD</label>{inp('collectedIQD', p.collectedIQD)}</div>}
                  {p.amountUSD>0 && <div><label className="text-gray-400 text-xs">USD</label>{inp('collectedUSD', p.collectedUSD)}</div>}
                  {p.amountGBP>0 && <div><label className="text-gray-400 text-xs">GBP</label>{inp('collectedGBP', p.collectedGBP)}</div>}
                  {p.amountEUR>0 && <div><label className="text-gray-400 text-xs">EUR</label>{inp('collectedEUR', p.collectedEUR)}</div>}
                   </div>
                  ) : (
                   <div>
                  {(function() {
                   // Flag any currency where the collected amount is more than 2% short of
                   // the recorded/expected amount — a likely under-collection worth investigating.
                   const isShort = function(collected, amount) { return amount > 0 && collected > 0 && collected < amount * 0.98; };
                   const line = function(amt, col, fmt) {
                  if (!(col > 0)) return null;
                  const short = isShort(col, amt);
                  return (
                   <div className={(short ? 'text-red-600' : 'text-green-700') + ' font-semibold flex items-center gap-1'} title={short ? 'Collected is ' + (100 - (col/amt*100)).toFixed(1) + '% short of the recorded amount (' + fmt(amt) + ') — investigate' : undefined}>
                  {short && <span title="Under-collected">⚠️</span>}{fmt(col)}
                   </div>
                  );
                   };
                   return (
                  <React.Fragment>
                   {line(p.amountIQD, p.collectedIQD, function(v){ return 'IQD ' + v.toLocaleString(); })}
                   {line(p.amountUSD, p.collectedUSD, function(v){ return '$' + fmt2(v); })}
                   {line(p.amountGBP, p.collectedGBP, function(v){ return '£' + fmt2(v); })}
                   {line(p.amountEUR, p.collectedEUR, function(v){ return '€' + fmt2(v); })}
                  </React.Fragment>
                   );
                  })()}
                  {!p.collectedIQD&&!p.collectedUSD&&!p.collectedGBP&&!p.collectedEUR && <span className="text-gray-300">—</span>}
                   </div>
                  )}
                   </td>
                   <td className="px-3 py-2"><span className={'px-2 py-0.5 rounded-full text-xs font-semibold ' + (statusColor[p.status]||'bg-gray-100 text-gray-600')}>{p.status}</span></td>
                   <td className="px-3 py-2">
                  {isEditing ? (
                   <div className="flex gap-1">
                  <button onClick={function(){handleSaveEdit(p);}} className="px-2 py-1 bg-green-600 text-white rounded text-xs">Save</button>
                  <button onClick={function(){setEditingId(null);setEditVals({});setEditRaw({});}} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">Cancel</button>
                   </div>
                  ) : (
                   <div className="flex gap-1">
                  {hasPermission('canEditIraqPay') && <button onClick={function(){setEditingId(p.id);setEditRaw({});setEditVals({amountIQD:p.amountIQD,amountUSD:p.amountUSD,amountGBP:p.amountGBP,amountEUR:p.amountEUR,collectedIQD:p.collectedIQD,collectedUSD:p.collectedUSD,collectedGBP:p.collectedGBP,collectedEUR:p.collectedEUR});}} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">Edit</button>}
                  {hasPermission('canEditIraqPay') && <button onClick={function(){openShare(p);}} title="Assign this shipment to another employee as well, keeping it with the current employee" className="px-2 py-1 bg-teal-100 text-teal-700 rounded text-xs whitespace-nowrap">Also assign</button>}
                  {hasPermission('canEditIraqPay') && <button onClick={function(){openReassign(p);}} className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs whitespace-nowrap">Reassign</button>}
                  {hasPermission('canEditIraqPay') && <button onClick={function(){handleDelete(p);}} className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs">Delete</button>}
                   </div>
                  )}
                   </td>
                  </tr>
                   );})}
                  {filtered.length > 0 && (() => {
                  const totIQD = filtered.reduce(function(s,p){return s+(p.amountIQD||0);},0);
                  const totUSD = filtered.reduce(function(s,p){return s+(p.amountUSD||0);},0);
                  const totGBP = filtered.reduce(function(s,p){return s+(p.amountGBP||0);},0);
                  const totEUR = filtered.reduce(function(s,p){return s+(p.amountEUR||0);},0);
                  const colIQD = filtered.reduce(function(s,p){return s+(p.collectedIQD||0);},0);
                  const colUSD = filtered.reduce(function(s,p){return s+(p.collectedUSD||0);},0);
                  const colGBP = filtered.reduce(function(s,p){return s+(p.collectedGBP||0);},0);
                  const colEUR = filtered.reduce(function(s,p){return s+(p.collectedEUR||0);},0);
                  return (
                   <tr className="bg-blue-50 font-bold border-t-2 border-blue-200 text-xs">
                  <td className="px-3 py-2 text-blue-700" colSpan="3">TOTAL ({filtered.length} records)</td>
                  <td className="px-3 py-2 text-blue-600"></td>
                  <td className="px-3 py-2 text-blue-700">{totIQD>0?totIQD.toLocaleString():'—'}</td>
                  <td className="px-3 py-2 text-blue-700">{totUSD>0?'$'+fmt2(totUSD):'—'}</td>
                  <td className="px-3 py-2 text-blue-700">{totGBP>0?'£'+fmt2(totGBP):'—'}</td>
                  <td className="px-3 py-2 text-blue-700">{totEUR>0?'€'+fmt2(totEUR):'—'}</td>
                  <td className="px-3 py-2">
                   {colIQD>0 && <div className="text-green-700">IQD {colIQD.toLocaleString()}</div>}
                   {colUSD>0 && <div className="text-green-700">${fmt2(colUSD)}</div>}
                   {colGBP>0 && <div className="text-green-700">£{fmt2(colGBP)}</div>}
                   {colEUR>0 && <div className="text-green-700">€{fmt2(colEUR)}</div>}
                   {!colIQD&&!colUSD&&!colGBP&&!colEUR && <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-3 py-2 text-xs">
                  <span className="text-green-700 font-semibold">{filtered.filter(function(p){return p.status==='collected';}).length} fully collected</span>
                  {filtered.filter(function(p){return p.status==='partial';}).length > 0 && <span className="text-blue-600 font-semibold ml-1">· {filtered.filter(function(p){return p.status==='partial';}).length} partial</span>}
                  </td>
                  <td className="px-3 py-2"></td>
                   </tr>
                  );
                  })()}
                  </tbody>
                   </table>
                  </div>
                   </div>
                  )}

                  {/* ── Move Batch Modal ── */}
                  {reassignRec && (
                   <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
                  <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
                   <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">Reassign Shipment</h3>
                  <button onClick={closeReassign} className="text-purple-200 hover:text-white text-xl font-bold">×</button>
                   </div>
                   <div className="p-6 space-y-4">
                  <div className="bg-gray-50 rounded-lg p-3 text-sm">
                   <div className="flex justify-between"><span className="text-gray-500">Shipment</span><span className="font-bold text-gray-800">{reassignRec.shipmentCode}</span></div>
                   <div className="flex justify-between mt-1"><span className="text-gray-500">Currently</span><span className="font-medium text-gray-700">{reassignRec.employeeName || '—'}{reassignRec.batchName ? ' · ' + reassignRec.batchName : ''}</span></div>
                   <div className="flex justify-between mt-1 text-xs text-gray-400"><span>Amounts</span><span>{reassignRec.amountIQD ? reassignRec.amountIQD.toLocaleString()+' IQD ' : ''}{reassignRec.amountUSD ? '$'+reassignRec.amountUSD.toFixed(2)+' ' : ''}{reassignRec.amountGBP ? '£'+reassignRec.amountGBP.toFixed(2) : ''}</span></div>
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-1">Assign to Employee <span className="text-red-500">*</span></label>
                   <select value={reassignEmp} onChange={function(e){ setReassignEmp(e.target.value); }} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400">
                  <option value="">Select employee…</option>
                  {visEmp.slice().sort(function(a,b){ return (a.firstName+a.lastName).localeCompare(b.firstName+b.lastName); }).map(function(e){ return <option key={e.id} value={e.id}>{e.firstName} {e.lastName} ({e.employeeId})</option>; })}
                   </select>
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-1">Move to Batch</label>
                   <SearchableSelect value={reassignBatch} onChange={function(v){ setReassignBatch(String(v)); }} className="w-full" placeholder="Select batch" searchPlaceholder="Search batch name…"
                   options={[...new Set(iraqPayments.map(function(p){return p.batchName;}))].filter(Boolean).sort().map(function(x){ return {value:x, label:x, search:x}; })} />
                   <p className="text-xs text-gray-400 mt-1">Leave unchanged to keep the current batch, or select a different one.</p>
                  </div>
                  <div className="flex gap-2 justify-end pt-2">
                   <button onClick={closeReassign} className="px-5 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 text-sm">Cancel</button>
                   <button onClick={handleReassign} disabled={reassigning} className="px-5 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-50 text-sm">{reassigning ? 'Reassigning…' : 'Reassign'}</button>
                  </div>
                   </div>
                  </div>
                   </div>
                  )}

                  {shareRec && (
                   <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
                  <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
                   <div className="bg-gradient-to-r from-teal-600 to-emerald-600 px-6 py-4 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">Also Assign Shipment</h3>
                  <button onClick={closeShare} className="text-teal-100 hover:text-white text-xl font-bold">×</button>
                   </div>
                   <div className="p-6 space-y-4">
                  <div className="bg-gray-50 rounded-lg p-3 text-sm">
                   <div className="flex justify-between"><span className="text-gray-500">Shipment</span><span className="font-bold text-gray-800">{shareRec.shipmentCode}</span></div>
                   <div className="flex justify-between mt-1"><span className="text-gray-500">Stays with</span><span className="font-medium text-gray-700">{shareRec.employeeName || '—'}{shareRec.batchName ? ' · ' + shareRec.batchName : ''}</span></div>
                   <div className="flex justify-between mt-1 text-xs text-gray-400"><span>Amounts</span><span>{shareRec.amountIQD ? shareRec.amountIQD.toLocaleString()+' IQD ' : ''}{shareRec.amountUSD ? '$'+fmt2(shareRec.amountUSD)+' ' : ''}{shareRec.amountGBP ? '£'+fmt2(shareRec.amountGBP)+' ' : ''}{shareRec.amountEUR ? '€'+fmt2(shareRec.amountEUR) : ''}</span></div>
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-1">Also assign to Employee <span className="text-red-500">*</span></label>
                   <SearchableSelect value={shareEmp} onChange={function(v){ setShareEmp(String(v)); }} className="w-full" placeholder="Select employee…" searchPlaceholder="Search employee…"
                   options={[{value:'',label:'Select employee…'}].concat(visEmp.slice().sort(function(a,b){ return (a.firstName+a.lastName).localeCompare(b.firstName+b.lastName); }).filter(function(e){ return e.id !== parseInt(shareRec.employeeId); }).map(function(e){ return {value:String(e.id), label:e.firstName+' '+e.lastName+' ('+e.employeeId+')', search:e.firstName+' '+e.lastName+' '+e.employeeId}; }))} />
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-1">Batch for the new copy</label>
                   <SearchableSelect value={shareBatch} onChange={function(v){ setShareBatch(String(v)); }} className="w-full" placeholder="Select batch" searchPlaceholder="Search batch name…"
                   options={[...new Set(iraqPayments.map(function(r){return r.batchName;}))].filter(Boolean).sort().map(function(x){ return {value:x, label:x, search:x}; })} />
                   <p className="text-xs text-gray-400 mt-1">Defaults to the current batch.</p>
                  </div>
                  <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">The original stays with {shareRec.employeeName || 'the current employee'}. A second copy (pending, nothing collected) is created for the selected employee. Both employees can record a collection, and the amounts will be counted twice in the batch totals.</p>
                  <div className="flex gap-2 justify-end pt-2">
                   <button onClick={closeShare} className="px-5 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 text-sm">Cancel</button>
                   <button onClick={handleShare} disabled={sharing} className="px-5 py-2 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 disabled:opacity-50 text-sm">{sharing ? 'Assigning…' : 'Also assign'}</button>
                  </div>
                   </div>
                  </div>
                   </div>
                  )}

                  {showDeletedBatches && (
                   <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
                  <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-screen overflow-y-auto">
                   <div className="bg-gradient-to-r from-gray-700 to-gray-800 rounded-t-2xl px-6 py-4 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">🗂 Deleted Batches</h3>
                  <button onClick={function(){ setShowDeletedBatches(false); }} className="text-white text-xl px-2">✕</button>
                   </div>
                   <div className="p-6">
                  <p className="text-sm text-gray-500 mb-4">Deleted batches are hidden from Pay in Iraq, reports and the employee portal. Restore a batch to bring it back exactly as it was.</p>
                  {deletedBatchGroups.length === 0 ? (
                   <p className="text-gray-400 text-sm py-6 text-center">No deleted batches.</p>
                  ) : (
                   <div className="space-y-3">
                  {deletedBatchGroups.map(function(g) {
                   const collectedCount = g.records.filter(function(r){ return r.status === 'collected'; }).length;
                   const busy = busyDeletedBatch === g.key;
                   return (
                    <div key={g.key} className="border border-gray-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                   <div>
                  <p className="font-bold text-gray-800">{g.name}</p>
                  <p className="text-xs text-gray-500">{g.records.length} records · {collectedCount} collected · {Object.keys(g.employees).join(', ') || '—'}</p>
                   </div>
                   <div className="flex gap-2">
                  <button disabled={busy} onClick={function(){ restoreDeletedBatch(g); }} className="px-3 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 disabled:opacity-50">{busy ? 'Working…' : '↩ Restore'}</button>
                  <button disabled={busy} onClick={function(){ purgeDeletedBatch(g); }} className="px-3 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-semibold hover:bg-red-200 disabled:opacity-50">Delete permanently</button>
                   </div>
                    </div>
                   );
                  })}
                   </div>
                  )}
                   </div>
                  </div>
                   </div>
                  )}
                  {showMoveBatch && (
                   <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
                  <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-screen overflow-y-auto">
                   {/* Header — changes to green after move is confirmed */}
                   <div className={'bg-gradient-to-r ' + (moveBatchDone ? 'from-green-600 to-emerald-600' : 'from-amber-500 to-orange-500') + ' rounded-t-2xl px-6 py-4 flex items-center justify-between'}>
                  <div className="flex items-center gap-3">
                   <span className="text-2xl">{moveBatchDone ? '✅' : '📦'}</span>
                   <div>
                  <h3 className="text-lg font-bold text-white">{moveBatchDone ? 'Move Completed' : 'Move Pending to New Batch'}</h3>
                  {moveBatchDone && <p className="text-green-100 text-xs mt-0.5">{moveBatchRecords.length} records moved to <b>{moveBatchName}</b>{moveBatchAssignedEmpName ? ' · Assigned to ' + moveBatchAssignedEmpName : ''}</p>}
                   </div>
                  </div>
                  <button onClick={function(){setShowMoveBatch(false);setMoveBatchDone(false);}} className={(moveBatchDone ? 'bg-green-700 hover:bg-green-800' : 'bg-orange-600 hover:bg-orange-700') + ' text-white px-4 py-1.5 rounded-lg font-semibold text-sm flex items-center gap-1'}><X className="w-3 h-3"/>Close</button>
                   </div>

                   <div className="p-6">
                  {/* From → To inputs + export buttons */}
                  <div className="flex flex-wrap gap-4 items-end mb-5">
                   <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">From Batch</label>
                  <input readOnly value={filterBatch} className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50 font-semibold text-amber-700 min-w-40" />
                   </div>
                   <div className="text-2xl text-amber-500 pb-1">→</div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">New Batch Name *</label>
                  <input
                   type="text"
                   value={moveBatchName}
                   onChange={function(e){ if (!moveBatchDone) setMoveBatchName(e.target.value); }}
                   readOnly={moveBatchDone}
                   placeholder="e.g. 428-Slemani"
                   className={'border-2 ' + (moveBatchDone ? 'border-green-400 bg-green-50 text-green-700' : 'border-amber-400 focus:border-amber-600') + ' rounded-lg px-3 py-2 text-sm font-semibold min-w-52 outline-none'}
                  />
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Assign to Employee *</label>
                  <select
                   value={moveBatchAssignEmp}
                   onChange={function(e){ if (!moveBatchDone) setMoveBatchAssignEmp(e.target.value); }}
                   disabled={moveBatchDone}
                   className={'border-2 ' + (moveBatchDone ? 'border-green-400 bg-green-50 text-green-700' : 'border-blue-400 focus:border-blue-600') + ' rounded-lg px-3 py-2 text-sm font-semibold min-w-52 outline-none'}
                  >
                   <option value="">Select employee…</option>
                   {[...visEmp].filter(function(e){return !e.isAdmin;}).sort(function(a,b){return (a.firstName+a.lastName).localeCompare(b.firstName+b.lastName);}).map(function(e){return <option key={e.id} value={e.id}>{e.firstName} {e.lastName} ({e.employeeId})</option>;})}
                  </select>
                   </div>
                   <div className="flex gap-2 ml-auto">
                  <button onClick={exportMoveBatchExcel} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 flex items-center gap-1">📊 Excel</button>
                  <button onClick={printMoveBatchPDF}    className="px-4 py-2 bg-red-600   text-white rounded-lg text-sm font-semibold hover:bg-red-700   flex items-center gap-1">🖨 PDF</button>
                   </div>
                  </div>

                  {/* Summary */}
                  {moveBatchDone ? (
                   <div className="flex items-center gap-3 bg-green-50 border border-green-300 rounded-xl px-4 py-3 mb-3">
                  <span className="text-xl">✅</span>
                  <div>
                   <p className="text-sm font-bold text-green-800">{moveBatchRecords.length} records successfully moved to batch <span className="font-extrabold">"{moveBatchName}"</span></p>
                   {moveBatchAssignedEmpName && <p className="text-xs text-green-600 mt-0.5">Assigned to <b>{moveBatchAssignedEmpName}</b> — visible in their employee portal.</p>}
                  </div>
                   </div>
                  ) : (
                   <p className="text-sm text-gray-500 mb-3">
                  <span className="font-bold text-gray-800">{moveBatchRecords.length}</span> pending record{moveBatchRecords.length!==1?'s':''} will be moved.
                   </p>
                  )}

                  {/* Preview table */}
                  {moveBatchLoading ? (
                   <p className="text-center text-gray-400 py-8">Loading records…</p>
                  ) : (
                   <div className="overflow-x-auto border border-gray-200 rounded-xl">
                  <table className="w-full text-sm border-collapse">
                   <thead>
                  <tr className="bg-blue-900 text-white">
                   {['Employee','Old Batch','Shipment Code','New Batch','To Office','Receiver / Mobile','IQD','USD','GBP','EUR','Status'].map(function(h){
                  return <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold whitespace-nowrap">{h}</th>;
                   })}
                  </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100">
                  {moveBatchRecords.length === 0 && (
                   <tr><td colSpan="11" className="text-center py-8 text-gray-400">No pending records found for this filter.</td></tr>
                  )}
                  {moveBatchRecords.map(function(p, i){
                   const off = (p.notes||'').replace('Office:','').trim().split('|')[0].trim() || '—';
                   const cParts = (p.receiverContact||'').split(' | ');
                   const cName  = cParts[0] || '';
                   const cPhone = cParts[1] || '';
                   return (
                  <tr key={p.id} className={i%2===0?'bg-white':'bg-blue-50/30'}>
                   <td className="px-3 py-2 text-xs font-semibold text-gray-800">{p.employeeName}<br/><span className="text-gray-400 font-normal">{p.employeeCode}</span></td>
                   <td className="px-3 py-2 text-xs font-semibold text-amber-600">
                  {p.batchName}
                  {p.oldBatchName && p.oldBatchName !== p.batchName && (
                   <div className="text-gray-400 font-normal mt-0.5" title="Transferred from this batch">↩ {p.oldBatchName}</div>
                  )}
                   </td>
                   <td className="px-3 py-2 text-sm font-bold text-gray-900">{p.shipmentCode}</td>
                   <td className="px-3 py-2 text-xs font-semibold text-green-600">{moveBatchName || <span className="text-gray-300 font-normal">not set</span>}</td>
                   <td className="px-3 py-2 text-xs text-gray-600">{off}</td>
                   <td className="px-3 py-2 text-xs text-gray-600">{cName || '—'}{cPhone ? <span className="block text-blue-600 font-medium">{cPhone}</span> : null}</td>
                   <td className="px-3 py-2 text-xs">{p.amountIQD>0?<span className="font-semibold">{p.amountIQD.toLocaleString()}</span>:'—'}</td>
                   <td className="px-3 py-2 text-xs">{p.amountUSD>0?<span className="font-semibold">${fmt2(p.amountUSD)}</span>:'—'}</td>
                   <td className="px-3 py-2 text-xs">{p.amountGBP>0?<span className="font-semibold">£{fmt2(p.amountGBP)}</span>:'—'}</td>
                   <td className="px-3 py-2 text-xs">{p.amountEUR>0?<span className="font-semibold">€{fmt2(p.amountEUR)}</span>:'—'}</td>
                   <td className="px-3 py-2"><span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">{p.status}</span></td>
                  </tr>
                   );
                  })}
                  {moveBatchRecords.length > 0 && (
                  <tr className="bg-amber-50 font-bold border-t-2 border-amber-200 text-xs">
                   <td className="px-3 py-2 text-amber-700" colSpan="6">TOTAL ({moveBatchRecords.length} records)</td>
                   <td className="px-3 py-2 text-amber-700">{moveTotIQD>0?moveTotIQD.toLocaleString():'—'}</td>
                   <td className="px-3 py-2 text-amber-700">{moveTotUSD>0?'$'+fmt2(moveTotUSD):'—'}</td>
                   <td className="px-3 py-2 text-amber-700">{moveTotGBP>0?'£'+fmt2(moveTotGBP):'—'}</td>
                   <td className="px-3 py-2 text-amber-700">{moveTotEUR>0?'€'+fmt2(moveTotEUR):'—'}</td>
                   <td></td>
                  </tr>
                  )}
                   </tbody>
                  </table>
                   </div>
                  )}

                  {/* Confirm / Cancel — hidden after move is done */}
                  <div className="flex justify-end gap-3 mt-5">
                   {!moveBatchDone && (
                  <button onClick={function(){setShowMoveBatch(false);setMoveBatchDone(false);}} className="px-5 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 text-sm">Cancel</button>
                   )}
                   {!moveBatchDone ? (
                  <button
                   onClick={confirmMoveBatch}
                   disabled={moveBatchConfirming || !moveBatchName.trim() || !moveBatchAssignEmp || !moveBatchRecords.length}
                   className={'px-6 py-2.5 rounded-lg font-bold text-white text-sm ' + (moveBatchName.trim() && moveBatchAssignEmp && moveBatchRecords.length ? 'bg-amber-500 hover:bg-amber-600 cursor-pointer' : 'bg-gray-300 cursor-not-allowed')}
                  >
                   {moveBatchConfirming ? 'Moving…' : '✅ Confirm Move (' + moveBatchRecords.length + ' records)'}
                  </button>
                   ) : (
                  <button onClick={function(){setShowMoveBatch(false);setMoveBatchDone(false);}} className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold text-sm flex items-center gap-2">
                   <X className="w-4 h-4"/>Close Report
                  </button>
                   )}
                  </div>
                   </div>
                  </div>
                   </div>
                  )}

                  {/* ── Add Shipment Manually Modal ── */}
                  {showAddShipment && (
                   <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
                  <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-screen overflow-y-auto">
                   {/* Header */}
                   <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-t-2xl px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                   <span className="text-2xl">➕</span>
                   <h3 className="text-lg font-bold text-white">Add Shipment Manually</h3>
                  </div>
                  <button type="button" onClick={closeAddShipment} className="bg-green-700 hover:bg-green-800 text-white px-4 py-1.5 rounded-lg font-semibold text-sm flex items-center gap-1"><X className="w-3 h-3"/>Close</button>
                   </div>

                   <div className="p-6 space-y-4">
                  <p className="text-xs text-gray-500 bg-gray-50 rounded-lg px-3 py-2">Use this when a shipment is missing from the uploaded Excel sheet but needs to be on record.</p>

                  {/* Batch + Employee */}
                  <div className="grid grid-cols-2 gap-3">
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Batch Name *</label>
                  <input type="text" value={addShipForm.batchName}
                   onChange={function(e){setAddShipForm(Object.assign({}, addShipForm, {batchName: e.target.value}));}}
                   placeholder="e.g. 427-Slemani"
                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Assign to Employee *</label>
                  <select value={addShipForm.employeeId}
                   onChange={function(e){setAddShipForm(Object.assign({}, addShipForm, {employeeId: e.target.value}));}}
                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
                  <option value="">Select employee…</option>
                  {[...visEmp].filter(function(e){return !e.isAdmin;}).sort(function(a,b){return (a.firstName+a.lastName).localeCompare(b.firstName+b.lastName);}).map(function(e){return <option key={e.id} value={e.id}>{e.firstName} {e.lastName} ({e.employeeId})</option>;})}
                  </select>
                   </div>
                  </div>

                  {/* Shipment + To Office */}
                  <div className="grid grid-cols-2 gap-3">
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Shipment Code *</label>
                  <input type="text" value={addShipForm.shipmentCode}
                   onChange={function(e){setAddShipForm(Object.assign({}, addShipForm, {shipmentCode: e.target.value}));}}
                   placeholder="e.g. XL99"
                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm font-semibold" />
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">To Office</label>
                  <input type="text" value={addShipForm.toOffice}
                   onChange={function(e){setAddShipForm(Object.assign({}, addShipForm, {toOffice: e.target.value}));}}
                   placeholder="e.g. Slemani"
                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                   </div>
                  </div>

                  {/* Receiver */}
                  <div className="grid grid-cols-2 gap-3">
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Receiver Name</label>
                  <input type="text" value={addShipForm.receiverName}
                   onChange={function(e){setAddShipForm(Object.assign({}, addShipForm, {receiverName: e.target.value}));}}
                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Receiver Mobile</label>
                  <input type="text" value={addShipForm.receiverMobile}
                   onChange={function(e){setAddShipForm(Object.assign({}, addShipForm, {receiverMobile: e.target.value}));}}
                   placeholder="07XXXXXXXXX"
                   className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                   </div>
                  </div>

                  {/* Amounts */}
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-2">Amounts</label>
                   {(function() {
                  const rt = getBatchRates((addShipForm.batchName || '').trim());
                  const parts = ['USD','GBP','EUR'].filter(function(c){ return rt[c]; }).map(function(c){ return '1 ' + c + ' = ' + rt[c].toLocaleString() + ' IQD'; });
                  return (
                   <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs text-blue-900">
                  <label className="flex items-center gap-2 font-semibold cursor-pointer">
                   <input type="checkbox" checked={addAutoConv} onChange={function(e){ setAddAutoConv(e.target.checked); }} />
                   Auto-fill the other currencies using the batch rate
                  </label>
                  <span>{(addShipForm.batchName || '').trim() ? (parts.length ? parts.join(' · ') : 'No rate available for this batch — enter the amounts manually.') : 'Enter the batch name to load its rates.'}</span>
                   </div>
                  );
                   })()}
                   <div className="grid grid-cols-4 gap-3">
                  <div>
                   <label className="text-xs text-gray-400">GBP</label>
                   <input type="number" min="0" step="0.01" value={addShipForm.amountGBP}
                  onChange={function(e){handleAddAmount('GBP', e.target.value);}}
                  placeholder="0.00"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div>
                   <label className="text-xs text-gray-400">USD</label>
                   <input type="number" min="0" step="0.01" value={addShipForm.amountUSD}
                  onChange={function(e){handleAddAmount('USD', e.target.value);}}
                  placeholder="0.00"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div>
                   <label className="text-xs text-gray-400">IQD</label>
                   <input type="number" min="0" step="1" value={addShipForm.amountIQD}
                  onChange={function(e){handleAddAmount('IQD', e.target.value);}}
                  placeholder="0"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div>
                   <label className="text-xs text-gray-400">EUR</label>
                   <input type="number" min="0" step="0.01" value={addShipForm.amountEUR}
                  onChange={function(e){handleAddAmount('EUR', e.target.value);}}
                  placeholder="0.00"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                   </div>
                  </div>

                  {/* Notes */}
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Notes (optional)</label>
                   <input type="text" value={addShipForm.notes}
                  onChange={function(e){setAddShipForm(Object.assign({}, addShipForm, {notes: e.target.value}));}}
                  placeholder="Any additional information"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end gap-3 pt-2">
                   <button type="button" onClick={closeAddShipment} className="px-5 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 text-sm">Cancel</button>
                   <button type="button" onClick={submitAddShipment} disabled={addShipSaving}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 text-white rounded-lg font-bold text-sm flex items-center gap-2">
                  {addShipSaving ? 'Saving…' : '✅ Add Shipment'}
                   </button>
                  </div>
                   </div>
                  </div>
                   </div>
                  )}

                  {/* ── Upload Batch Tab ── */}
                  {activeTab === 'upload' && (
                   <div className="space-y-5 max-w-2xl">
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
                   <strong>Excel/CSV format:</strong> First column = Shipment Code, then columns named IQD, USD, GBP, EUR (any order). Column names are flexible — the system auto-detects them.
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Batch Name *</label>
                  <input type="text" value={batchName} onChange={function(e){setBatchName(e.target.value);}} placeholder="e.g. May 2026 Batch 1" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Assign to Employee *</label>
                  <select value={empId} onChange={function(e){setEmpId(e.target.value);}} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
                   <option value="">Select employee...</option>
                   {[...visEmp].filter(function(e){return !e.isAdmin;}).sort(function(a,b){return (a.firstName+a.lastName).localeCompare(b.firstName+b.lastName);}).map(function(e){return <option key={e.id} value={e.id}>{e.firstName} {e.lastName} ({e.employeeId})</option>;})}
                  </select>
                   </div>
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Upload Excel / CSV File</label>
                   <input type="file" accept=".xlsx,.xls,.csv" onChange={handleFile} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  {skippedRows.length > 0 && (
                   <div className="bg-amber-50 border border-amber-300 rounded-lg px-4 py-3 text-xs text-amber-800">
                  <p className="font-semibold mb-1">{skippedRows.length} row{skippedRows.length !== 1 ? 's' : ''} in the file {skippedRows.length !== 1 ? 'were' : 'was'} not imported</p>
                  <p>The shipment code doesn't look like a normal code (letters followed by a number): <b>{skippedRows.join(', ')}</b>. If any of these are real shipments, fix the code in the file and upload again, or add them with "Add Shipment".</p>
                   </div>
                  )}
                  {previewRows.length > 0 && (
                   <div>
                  <p className="text-sm font-semibold text-gray-700 mb-2">Preview — {previewRows.length} records</p>
                  {previewFlaggedIdx.length === 0 ? (
                   <div className="mb-2 text-xs bg-green-50 border border-green-200 text-green-800 rounded-lg px-3 py-2">✓ Duplicate check: none of these {previewRows.length} shipments match an existing record (shipment code, receiver phone and amount).</div>
                  ) : (
                   <div className="mb-2 text-xs bg-amber-50 border border-amber-300 text-amber-900 rounded-lg px-3 py-2">
                  <p className="font-semibold text-sm">⚠ {previewFlaggedIdx.length} possible duplicate{previewFlaggedIdx.length !== 1 ? 's' : ''} found — manual review required</p>
                  <p className="mt-0.5">These rows have the same shipment code and amount as a shipment that already exists (or appears twice in this file). A red row also has the same receiver phone number. For each one choose <b>Keep</b> to approve it as a new shipment, or <b>Skip</b> to reject it as a duplicate. The upload stays blocked until every flagged row has a decision.</p>
                  <div className="flex flex-wrap gap-2 mt-2 items-center">
                   <button onClick={function(){ const d = {}; previewFlaggedIdx.forEach(function(i){ d[i] = 'skip'; }); setDupDecisions(d); }} className="px-3 py-1 bg-red-600 text-white rounded font-semibold">Skip all duplicates</button>
                   <button onClick={function(){ const d = {}; previewFlaggedIdx.forEach(function(i){ d[i] = 'keep'; }); setDupDecisions(d); }} className="px-3 py-1 bg-green-600 text-white rounded font-semibold">Keep all</button>
                   <span className="font-semibold">{previewUnresolved} awaiting a decision · {previewSkipped} skipped</span>
                  </div>
                   </div>
                  )}
                  <div className="overflow-x-auto max-h-96 overflow-y-auto border border-gray-200 rounded-lg">
                   <table className="w-full text-xs">
                  <thead className="bg-gray-50 sticky top-0"><tr>
                   {['Shipment Code','Receiver','Mobile','To Office','IQD','USD','GBP','EUR','Notes','Duplicate check'].map(function(h){return <th key={h} className="px-3 py-2 text-left font-semibold text-gray-600">{h}</th>;})}
                  </tr></thead>
                  <tbody className="divide-y divide-gray-100">
                  {previewRows.map(function(r,i){
                   const rv = previewReview[i];
                   const dec = dupDecisions[i];
                   return(
                   <tr key={i} className={rv ? ((rv.level === 'exact' ? 'bg-red-50' : 'bg-amber-50') + (dec === 'skip' ? ' opacity-50' : '')) : 'hover:bg-gray-50'}>
                  <td className="px-3 py-1.5 font-semibold">{r.shipmentCode}</td>
                  <td className="px-3 py-1.5 text-gray-500">{r.receiver||'—'}</td>
                  <td className="px-3 py-1.5 text-gray-500 whitespace-nowrap">{(String(r.receiverContact||'').split('|')[1]||'').trim()||'—'}</td>
                  <td className="px-3 py-1.5 text-gray-500">{r.toOffice||'—'}</td>
                  <td className="px-3 py-1.5">{r.amountIQD>0?r.amountIQD.toLocaleString():'—'}</td>
                  <td className="px-3 py-1.5">{r.amountUSD>0?'$'+fmt2(r.amountUSD):'—'}</td>
                  <td className="px-3 py-1.5">{r.amountGBP>0?'£'+fmt2(r.amountGBP):'—'}</td>
                  <td className="px-3 py-1.5">{r.amountEUR>0?'€'+fmt2(r.amountEUR):'—'}</td>
                  <td className="px-3 py-1.5 text-gray-400">{r.notes||'—'}</td>
                  <td className="px-3 py-1.5 whitespace-nowrap">
                   {rv ? (
                  <div>
                   <div className={'font-semibold ' + (rv.level === 'exact' ? 'text-red-700' : 'text-amber-800')}>
                  {rv.level === 'exact' ? '⚠ Code, phone & amount match' : rv.level === 'partial' ? '⚠ Code & amount match (phone differs or missing)' : '⚠ Repeated in this file (preview row ' + (rv.firstRow + 1) + ')'}
                   </div>
                   {rv.matches.length > 0 && <div className="text-gray-500" title={rv.matches.map(twinLabel).join('\n')}>{twinLabel(rv.matches[0])}{rv.matches.length > 1 ? ' +' + (rv.matches.length - 1) + ' more' : ''}</div>}
                   <div className="flex gap-1 mt-1">
                  <button onClick={function(){ setDupDecisions(Object.assign({}, dupDecisions, {[i]: 'keep'})); }} className={'px-2 py-0.5 rounded font-semibold ' + (dec === 'keep' ? 'bg-green-600 text-white' : 'bg-green-100 text-green-700')}>Keep</button>
                  <button onClick={function(){ setDupDecisions(Object.assign({}, dupDecisions, {[i]: 'skip'})); }} className={'px-2 py-0.5 rounded font-semibold ' + (dec === 'skip' ? 'bg-red-600 text-white' : 'bg-red-100 text-red-700')}>Skip</button>
                   </div>
                  </div>
                   ) : <span className="text-green-600">✓ New</span>}
                  </td>
                   </tr>
                  );})}
                  </tbody>
                   </table>
                  </div>
                  <button onClick={handleUpload} disabled={uploading || previewUnresolved > 0} className="mt-3 px-6 py-2.5 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 disabled:opacity-50">
                   {uploading ? 'Uploading...' : (previewUnresolved > 0 ? 'Review ' + previewUnresolved + ' possible duplicate' + (previewUnresolved !== 1 ? 's' : '') + ' to continue' : 'Upload ' + previewSendCount + ' Records' + (previewSkipped ? ' (' + previewSkipped + ' skipped)' : ''))}
                  </button>
                   </div>
                  )}
                   </div>
                  )}

                   </div>
                  </div>
                  </div>
                );
            };
            /* ── End IraqPayManager ─────────────────────────────────────────────────── */

            const AccountCreditsTab = ({ visEmp, financialAdjustments, visibleEmpIds, loadAdjustmentsFromAPI, apiCall, API_ENDPOINTS, getCurrencySymbol }) => {
                const sym = getCurrencySymbol('GBP');
                const allCredits = financialAdjustments.filter(function(a){return a.type==='account_credit' && !parseFxTag(a.reason) && visibleEmpIds.has(a.employeeId);});
                const [filterEmpId, setFilterEmpId] = useState('');
                const [filterFrom, setFilterFrom] = useState('');
                const [filterTo, setFilterTo] = useState('');
                const filteredCredits = allCredits.filter(function(a) {
                  if (filterEmpId && a.employeeId !== parseInt(filterEmpId)) return false;
                  if (filterFrom && a.date < filterFrom) return false;
                  if (filterTo && a.date > filterTo) return false;
                  return true;
                });
                const filteredTotal = filteredCredits.reduce(function(s,a){return s+(parseFloat(a.amount)||0);},0);
                const [addingCredit, setAddingCredit] = useState(false);
                const [creditEmpId, setCreditEmpId] = useState('');
                const [creditAmt, setCreditAmt] = useState('');
                const [creditNote, setCreditNote] = useState('');
                const [creditDate, setCreditDate] = useState(new Date().toISOString().split('T')[0]);
                const [creditSaving, setCreditSaving] = useState(false);
                const handleAddCredit = async function() {
                  const amt = parseFloat(creditAmt);
                  if (!creditEmpId) { alert('Please select an employee'); return; }
                  if (!amt || amt <= 0) { alert('Please enter a valid amount'); return; }
                  setCreditSaving(true);
                  try {
                   await apiCall(API_ENDPOINTS.adjustments, { method: 'POST', body: JSON.stringify({ employeeId: parseInt(creditEmpId), type: 'account_credit', amount: amt, reason: creditNote || 'Account credit', date: creditDate }) });
                   await loadAdjustmentsFromAPI();
                   setCreditEmpId(''); setCreditAmt(''); setCreditNote(''); setAddingCredit(false);
                  } catch(e) { alert('Failed: ' + e.message); }
                  setCreditSaving(false);
                };
                const handleDeleteCredit = async function(a) {
                  if (!window.confirm('Delete credit of ' + sym + fmt2(parseFloat(a.amount)) + ' for ' + a.employeeName + '?')) return;
                  try { await apiCall(API_ENDPOINTS.adjustments + '/' + a.id, { method: 'DELETE' }); await loadAdjustmentsFromAPI(); }
                  catch(e) { alert('Failed: ' + e.message); }
                };
                const [editingCreditId, setEditingCreditId] = useState(null);
                const [editAmt, setEditAmt] = useState('');
                const [editNote, setEditNote] = useState('');
                const [editDate, setEditDate] = useState('');
                const [editSaving, setEditSaving] = useState(false);
                const startEditCredit = function(a) {
                  setEditingCreditId(a.id);
                  setEditAmt(String(a.amount));
                  setEditNote(a.reason || '');
                  setEditDate(a.date ? a.date.split('T')[0] : '');
                };
                const cancelEditCredit = function() {
                  setEditingCreditId(null); setEditAmt(''); setEditNote(''); setEditDate('');
                };
                const saveEditCredit = async function(a) {
                  const amt = parseFloat(editAmt);
                  if (!amt || amt <= 0) { alert('Please enter a valid amount'); return; }
                  if (!editDate) { alert('Please select a date'); return; }
                  setEditSaving(true);
                  try {
                   await apiCall(API_ENDPOINTS.adjustments + '/' + a.id, {
                  method: 'PUT',
                  body: JSON.stringify({ type: 'account_credit', amount: amt, reason: editNote || 'Account credit', date: editDate, employeeId: a.employeeId })
                   });
                   await loadAdjustmentsFromAPI();
                   cancelEditCredit();
                  } catch(e) { alert('Failed: ' + e.message); }
                  setEditSaving(false);
                };
                return (
                  <div className="space-y-4">
                   <div className="flex justify-between items-center">
                  <h3 className="text-base font-bold text-gray-700">Account Credits</h3>
                  <button onClick={function(){setAddingCredit(!addingCredit);}} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 flex items-center gap-2">
                   <DollarSign className="w-4 h-4" /> Add Credit
                  </button>
                   </div>
                   {addingCredit && (
                  <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 space-y-3">
                   <div className="grid grid-cols-2 gap-3">
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Employee *</label>
                   <select value={creditEmpId} onChange={function(e){setCreditEmpId(e.target.value);}} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
                  <option value="">Select employee...</option>
                  {[...visEmp].filter(function(e){return !e.isAdmin;}).sort(function(a,b){return (a.firstName+a.lastName).localeCompare(b.firstName+b.lastName);}).map(function(e){return <option key={e.id} value={e.id}>{e.firstName} {e.lastName} ({e.employeeId})</option>;})}
                   </select>
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Date *</label>
                   <input type="date" value={creditDate} onChange={function(e){setCreditDate(e.target.value);}} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                   </div>
                   <div className="grid grid-cols-2 gap-3">
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Amount *</label>
                   <input type="number" min="0.01" step="0.01" value={creditAmt} onChange={function(e){setCreditAmt(e.target.value);}} placeholder="0.00" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Note</label>
                   <input type="text" value={creditNote} onChange={function(e){setCreditNote(e.target.value);}} placeholder="e.g. Cash received from agent" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                   </div>
                   <div className="flex gap-2">
                  <button onClick={handleAddCredit} disabled={creditSaving} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50">{creditSaving?'Saving...':'Save Credit'}</button>
                  <button onClick={function(){setAddingCredit(false);}} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-200">Cancel</button>
                   </div>
                  </div>
                   )}
                   <div className="mb-3 grid grid-cols-1 gap-2">
                  <select value={filterEmpId} onChange={function(e){setFilterEmpId(e.target.value);}} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white">
                   <option value="">All Employees</option>
                   {[...new Set(allCredits.map(function(a){return a.employeeId;}))].map(function(id){
                  const emp = allCredits.find(function(a){return a.employeeId===id;});
                  return <option key={id} value={id}>{emp ? emp.employeeName : id}</option>;
                   })}
                  </select>
                  <div className="grid grid-cols-2 gap-2">
                   <div>
                  <label className="block text-xs text-gray-500 mb-1">From Date</label>
                  <input type="date" value={filterFrom} onChange={function(e){setFilterFrom(e.target.value);}} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                   </div>
                   <div>
                  <label className="block text-xs text-gray-500 mb-1">To Date</label>
                  <input type="date" value={filterTo} onChange={function(e){setFilterTo(e.target.value);}} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                   </div>
                  </div>
                  {(filterEmpId || filterFrom || filterTo) && (
                  <button onClick={function(){setFilterEmpId('');setFilterFrom('');setFilterTo('');}} className="text-xs text-indigo-600 hover:underline text-left">✕ Clear filters</button>
                  )}
                  </div>
                  <div className="space-y-2 max-h-80 overflow-y-auto">
                  {filteredCredits.length === 0 && <p className="text-gray-400 text-sm py-4">No account credits found.</p>}
                  {[...filteredCredits].reverse().map(function(a) {
                   if (editingCreditId === a.id) {
                  return (
                   <div key={a.id} className="bg-indigo-50 border border-indigo-300 rounded-lg p-3 space-y-2">
                  <p className="text-sm font-semibold text-gray-800">{a.employeeName}</p>
                  <div className="grid grid-cols-3 gap-2">
                   <input type="date" value={editDate} onChange={function(e){setEditDate(e.target.value);}} className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm" />
                   <input type="number" min="0.01" step="0.01" value={editAmt} onChange={function(e){setEditAmt(e.target.value);}} placeholder="Amount" className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm" />
                   <input type="text" value={editNote} onChange={function(e){setEditNote(e.target.value);}} placeholder="Note" className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm" />
                  </div>
                  <div className="flex gap-2">
                   <button onClick={function(){saveEditCredit(a);}} disabled={editSaving} className="px-3 py-1 bg-indigo-600 text-white rounded text-xs font-semibold hover:bg-indigo-700 disabled:opacity-50">{editSaving?'Saving...':'Save'}</button>
                   <button onClick={cancelEditCredit} className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-xs font-semibold hover:bg-gray-300">Cancel</button>
                  </div>
                   </div>
                  );
                   }
                   return (
                  <div key={a.id} className="bg-white border border-gray-200 rounded-lg p-3 flex items-center justify-between">
                   <div>
                  <p className="text-sm font-semibold text-gray-800">{a.employeeName}</p>
                  <p className="text-xs text-gray-500">{new Date(a.date).toLocaleDateString('en-GB')} · {a.reason}</p>
                   </div>
                   <div className="flex items-center gap-2">
                  <span className="font-bold text-indigo-700">{getCurrencySymbol('GBP')}{fmt2(parseFloat(a.amount))}</span>
                  <button onClick={function(){startEditCredit(a);}} className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs font-semibold hover:bg-indigo-200">Edit</button>
                  <button onClick={function(){handleDeleteCredit(a);}} className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-semibold hover:bg-red-200">Delete</button>
                   </div>
                  </div>
                   );
                  })}
                   </div>
                  {filteredCredits.length > 0 && (
                  <div className="mt-3 flex justify-between items-center bg-indigo-50 border border-indigo-200 rounded-lg px-4 py-3">
                   <span className="text-sm font-semibold text-gray-700">{(filterEmpId || filterFrom || filterTo) ? 'Filtered Total' : 'Grand Total'} ({filteredCredits.length} record{filteredCredits.length!==1?'s':''})</span>
                   <span className="text-lg font-bold text-indigo-700">{getCurrencySymbol('GBP')}{fmt2(filteredTotal)}</span>
                  </div>
                  )}
                  </div>
                );
            };

            const FinancialManager = ({ onClose, visibleEmployees: visEmp, persistedState, onStateChange }) => {
                const filteredByCountry = (visEmp || employees).filter(e => !e.isAdmin);
                const visibleEmpIds = new Set(filteredByCountry.map(e => e.id));
                const visibleAdjustments = financialAdjustments.filter(a => visibleEmpIds.has(a.employeeId));
                const mk = (k) => (v) => onStateChange && onStateChange(function(s){return{...s,[k]:typeof v==='function'?v(s[k]):v};});
                const adjAmountRef = React.useRef(null);
                const adjHoursRef = React.useRef(null);
                const adjReasonRef = React.useRef(null);
                const activeTab = persistedState ? persistedState.activeTab : 'add'; const setActiveTab = mk('activeTab');
                const adjustmentType = persistedState ? persistedState.adjustmentType : 'bonus'; const setAdjustmentType = mk('adjustmentType');
                const adjustmentData = persistedState ? persistedState.adjustmentData : { employeeId:'', type:'bonus', amount:'', reason:'', date: new Date().toISOString().split('T')[0], hours:'', paymentMethod:'cash' };
                const setAdjustmentData = (v) => onStateChange && onStateChange(function(s){return{...s,adjustmentData:typeof v==='function'?v(s.adjustmentData):v};});
                // Credits state stays local (inside AccountCreditsTab component)
                const [addingCredit, setAddingCredit] = useState(false);
                const [creditEmpId, setCreditEmpId] = useState('');
                const [creditAmt, setCreditAmt] = useState('');
                const [creditNote, setCreditNote] = useState('');
                const [creditDate, setCreditDate] = useState(new Date().toISOString().split('T')[0]);
                const [creditSaving, setCreditSaving] = useState(false);

                const handleAddAdjustment = async () => {
                  const amt = adjAmountRef.current ? adjAmountRef.current.value : adjustmentData.amount;
                  const hrs = adjHoursRef.current ? adjHoursRef.current.value : adjustmentData.hours;
                  const rsn = adjReasonRef.current ? adjReasonRef.current.value : adjustmentData.reason;
                  if (!adjustmentData.employeeId || !amt) {
                   alert('Please select an employee and enter an amount');
                   return;
                  }

                  if (adjustmentData.type === 'sick_pay' && !hrs) {
                   alert('Please enter hours for sick pay');
                   return;
                  }

                  const employee = employees.find(e => e.id === parseInt(adjustmentData.employeeId));
                  if (!employee) return;

                  try {
                   // Payment method is tagged into the reason text (same convention already used
                   // for settlement periods, e.g. [PERIOD:...]) so it needs no backend schema
                   // change, survives in the History list, and can be parsed out anywhere needed.
                   const isBankPayment = adjustmentData.type === 'payment' && (adjustmentData.paymentMethod || 'cash') === 'bank';
                   const taggedReason = isBankPayment ? '[BANK] ' + rsn : rsn;
                   const result = await apiCall(API_ENDPOINTS.adjustments, {
                  method: 'POST',
                  body: JSON.stringify({
                   employeeId: parseInt(adjustmentData.employeeId),
                   type: adjustmentData.type,
                   amount: parseFloat(amt),
                   reason: taggedReason,
                   date: adjustmentData.date,
                   hours: hrs ? parseFloat(hrs) : null
                  })
                   });
                   if (!result.success) throw new Error(result.error || 'API error');
                   await loadAdjustmentsFromAPI();

                   if (adjustmentData.type === 'expense_pay') {
                  const empApprovedExpenses = expenses.filter(e =>
                   e.employeeId === parseInt(adjustmentData.employeeId) && e.status === 'approved'
                  );
                  for (const exp of empApprovedExpenses) {
                   await apiCall(`${API_ENDPOINTS.expenses}/${exp.id}`, {
                  method: 'PUT',
                  body: JSON.stringify({ status: 'paid', paidBy: currentUser.firstName + ' ' + currentUser.lastName })
                   });
                  }
                  if (empApprovedExpenses.length > 0) await loadExpensesFromAPI();
                   }
                  } catch (error) {
                   alert('Failed to save adjustment: ' + error.message);
                   return;
                  }

                  if (adjustmentData.type === 'sick_pay' && hrs) {
                   const sickTimesheet = {
                  id: timesheets.length + 1,
                  employeeId: parseInt(adjustmentData.employeeId),
                  date: adjustmentData.date,
                  startTime: '09:00',
                  finishTime: '17:00',
                  regularHours: parseFloat(hrs),
                  overtimeHours: 0,
                  status: 'approved',
                  notes: `Sick Pay: ${rsn || 'Sick leave'}`,
                  locationId: null,
                  isSickPay: true,
                  checkInLocation: null,
                  checkOutLocation: null
                   };
                   setTimesheets([...timesheets, sickTimesheet]);
                  }

                  if (adjAmountRef.current) adjAmountRef.current.value = '';
                  if (adjHoursRef.current) adjHoursRef.current.value = '';
                  if (adjReasonRef.current) adjReasonRef.current.value = '';
                  setAdjustmentData({
                   employeeId: '',
                   type: 'bonus',
                   amount: '',
                   reason: '',
                   date: new Date().toISOString().split('T')[0],
                   hours: ''
                  });

                  alert(`${adjustmentData.type.replace('_', ' ').toUpperCase()} added successfully!`);
                };

                const handleDeleteAdjustment = async (id) => {
                  if (confirm('Are you sure you want to delete this adjustment?')) {
                   try {
                  const result = await apiCall(`${API_ENDPOINTS.adjustments}/${id}`, { method: 'DELETE' });
                  if (!result.success) throw new Error(result.error || 'API error');
                  await loadAdjustmentsFromAPI();
                   } catch (error) {
                  alert('Failed to delete adjustment: ' + error.message);
                   }
                  }
                };

                const getAdjustmentIcon = (type) => {
                  switch(type) {
                   case 'bonus': return <Gift className="w-5 h-5 text-green-600" />;
                   case 'penalty': return <TrendingDown className="w-5 h-5 text-red-600" />;
                   case 'advance': return <DollarSign className="w-5 h-5 text-blue-600" />;
                   case 'sick_pay': return <Heart className="w-5 h-5 text-purple-600" />;
                   case 'annual_leave': return <Calendar className="w-5 h-5 text-emerald-600" />;
                   default: return <DollarSign className="w-5 h-5" />;
                  }
                };

                const getAdjustmentColor = (type) => {
                  switch(type) {
                   case 'bonus': return 'bg-green-100 text-green-800';
                   case 'penalty': return 'bg-red-100 text-red-800';
                   case 'advance': return 'bg-blue-100 text-blue-800';
                   case 'sick_pay': return 'bg-purple-100 text-purple-800';
                   case 'annual_leave': return 'bg-emerald-100 text-emerald-800';
                   case 'payment': return 'bg-teal-100 text-teal-800';
                   case 'expense_pay': return 'bg-teal-100 text-teal-800';
                  case 'acct_settle': return 'bg-indigo-100 text-indigo-800';
                   default: return 'bg-gray-100 text-gray-800';
                  }
                };

                const employeeAdjustments = filteredByCountry.map(employee => {
                  const empAdjustments = financialAdjustments.filter(adj => adj.employeeId === employee.id);
                  const bonuses = empAdjustments.filter(a => a.type === 'bonus' || a.type === 'annual_leave').reduce((sum, a) => sum + a.amount, 0);
                  const penalties = empAdjustments.filter(a => a.type === 'penalty').reduce((sum, a) => sum + a.amount, 0);
                  const advances = empAdjustments.filter(a => a.type === 'advance').reduce((sum, a) => sum + a.amount, 0);
                  const sickPay = empAdjustments.filter(a => a.type === 'sick_pay').reduce((sum, a) => sum + a.amount, 0);

                  return {
                   employee,
                   adjustments: empAdjustments,
                   bonuses,
                   penalties,
                   advances,
                   sickPay,
                   netAdjustment: bonuses - penalties - advances + sickPay
                  };
                });

                return (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center p-4 z-50 overflow-y-auto">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl my-8">
                  <div className="sticky top-0 z-20 bg-white rounded-t-2xl">
                   <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                   <DollarSign className="w-7 h-7 text-green-600" />
                   Financial Adjustments Manager
                  </h2>
                  <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                   <X className="w-6 h-6" />
                  </button>
                   </div>

                   <div className="flex border-b border-gray-200 overflow-x-auto">
                  <button
                   onClick={() => setActiveTab('add')}
                   className={`flex-1 px-6 py-3 font-semibold transition whitespace-nowrap ${
                  activeTab === 'add'
                   ? 'bg-indigo-50 text-indigo-600 border-b-2 border-indigo-600'
                   : 'text-gray-600 hover:bg-gray-50'
                   }`}
                  >
                   Add Adjustment
                  </button>
                  <button
                  onClick={() => setActiveTab('history')}
                  className={`flex-1 px-6 py-3 font-semibold transition whitespace-nowrap ${
                   activeTab === 'history'
                  ? 'bg-indigo-50 text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-600 hover:bg-gray-50'
                  }`}
                   >
                  History
                   </button>
                   <button
                  onClick={() => setActiveTab('credits')}
                  className={`flex-1 px-6 py-3 font-semibold transition relative whitespace-nowrap ${
                   activeTab === 'credits'
                  ? 'bg-indigo-50 text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-600 hover:bg-gray-50'
                  }`}
                   >
                  Account Credits

                   </button>
                   <button
                  onClick={() => setActiveTab('summary')}
                  className={`flex-1 px-6 py-3 font-semibold transition whitespace-nowrap ${
                   activeTab === 'summary'
                  ? 'bg-indigo-50 text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-600 hover:bg-gray-50'
                  }`}
                   >
                  Summary
                   </button>
                  </div>
                   </div>

                  <div className="p-6">

                   {activeTab === 'add' && (
                  <div className="space-y-6">
                   <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                  <p className="text-sm text-blue-900">
                   <strong>Financial Adjustments:</strong> Add bonuses, penalties, advance payments, or sick pay for employees. All adjustments are tracked and reflected in payroll calculations.
                  </p>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Employee *</label>
                   <select
                  value={adjustmentData.employeeId}
                  onChange={(e) => setAdjustmentData({...adjustmentData, employeeId: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   >
                  <option value="">Select Employee</option>
                  {filteredByCountry.map(emp => (
                   <option key={emp.id} value={emp.id}>
                  {emp?.firstName || ""} {emp?.lastName || ""} ({emp.employeeId})
                   </option>
                  ))}
                   </select>
                  </div>

                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Type *</label>
                   <select
                  value={adjustmentData.type}
                  onChange={(e) => setAdjustmentData({...adjustmentData, type: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   >
                  <option value="bonus">Bonus (Add Money)</option>
                  <option value="penalty">Penalty (Deduct Money)</option>
                  <option value="advance">Advance Payment (Deduct from Wages)</option>
                  <option value="sick_pay">Sick Pay (Add Hours + Payment)</option>
                  <option value="payment">Pay Employee (Debit Balance)</option>
                  <option value="expense_pay">Expense Reimbursement (Pay Expenses)</option>
                   </select>
                  </div>
                   </div>

                   {adjustmentData.type === 'payment' && (
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Payment Method *</label>
                   <select
                  value={adjustmentData.paymentMethod || 'cash'}
                  onChange={(e) => setAdjustmentData({...adjustmentData, paymentMethod: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   >
                  <option value="cash">Cash</option>
                  <option value="bank">Bank Transfer</option>
                   </select>
                   <p className="text-sm text-gray-500 mt-1">
                  {(adjustmentData.paymentMethod || 'cash') === 'bank'
                   ? "Bank transfers are excluded from cash accounting — they'll be reconciled from the bank statement instead."
                   : 'Cash payments are counted in the branch/company cash accounting as usual.'}
                   </p>
                  </div>
                   )}

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Amount ({adjustmentData.employeeId ? getEmployeeCurrency(parseInt(adjustmentData.employeeId)) : "£"}) *</label>
                   <input
                  type="number"
                  step="0.01"
                  ref={adjAmountRef}
                  defaultValue={adjustmentData.amount}
                  placeholder="0.00"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   />
                  </div>

                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Date *</label>
                   <input
                  type="date"
                  value={adjustmentData.date}
                  onChange={(e) => setAdjustmentData({...adjustmentData, date: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   />
                  </div>
                   </div>

                   {adjustmentData.type === 'sick_pay' && (
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Hours (for sick pay) *</label>
                   <input
                  type="number"
                  step="0.5"
                  ref={adjHoursRef}
                  defaultValue={adjustmentData.hours}
                  placeholder="8.0"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   />
                   <p className="text-sm text-gray-500 mt-1">These hours will be added to the employee's timesheet</p>
                  </div>
                   )}

                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Reason / Notes *</label>
                  <textarea
                   ref={adjReasonRef}
                   defaultValue={adjustmentData.reason}
                   placeholder="Enter reason for this adjustment..."
                   rows="3"
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                   </div>

                   {adjustmentData.employeeId && (adjAmountRef.current ? adjAmountRef.current.value : adjustmentData.amount) && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                   <h3 className="font-semibold text-gray-700 mb-2">Preview:</h3>
                   <div className="flex items-center justify-between">
                  <span>
                   {employees.find(e => e.id === parseInt(adjustmentData.employeeId))?.firstName}{' '}
                   {employees.find(e => e.id === parseInt(adjustmentData.employeeId))?.lastName}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getAdjustmentColor(adjustmentData.type)}`}>
                   {adjustmentData.type === 'bonus' && '+'}
                   {adjustmentData.type === 'penalty' && '-'}
                   {adjustmentData.type === 'advance' && '-'}
                   {adjustmentData.type === 'sick_pay' && '+'}
                   {(adjustmentData.type === 'payment' || adjustmentData.type === 'expense_pay') && '-'}
                   {getEmployeeCurrency(parseInt(adjustmentData.employeeId))}{adjAmountRef.current ? adjAmountRef.current.value : adjustmentData.amount}
                   {adjustmentData.type === 'sick_pay' && adjustmentData.hours && ` (${adjustmentData.hours}h)`}
                  </span>
                   </div>
                  </div>
                   )}

                   <button
                  onClick={handleAddAdjustment}
                  className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
                   >
                  Add Financial Adjustment
                   </button>
                  </div>
                   )}

                   {activeTab === 'credits' && <AccountCreditsTab visEmp={visEmp} financialAdjustments={financialAdjustments} visibleEmpIds={visibleEmpIds} loadAdjustmentsFromAPI={loadAdjustmentsFromAPI} apiCall={apiCall} API_ENDPOINTS={API_ENDPOINTS} getCurrencySymbol={getCurrencySymbol} />}

                   {activeTab === 'history' && (
                  <div>
                   <div className="mb-4 flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-800">All Adjustments ({visibleAdjustments.length})</h3>
                   </div>

                   {visibleAdjustments.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                   <DollarSign className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                   <p className="text-gray-600">No financial adjustments yet</p>
                  </div>
                   ) : (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                   {[...visibleAdjustments].reverse().map(adjustment => (
                  <div key={adjustment.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                   <div className="flex justify-between items-start">
                  <div className="flex-1">
                   <div className="flex items-center gap-3 mb-2">
                  {getAdjustmentIcon(adjustment.type)}
                  <div>
                   <h4 className="font-semibold text-gray-800">{adjustment.employeeName}</h4>
                   <p className="text-sm text-gray-600">{new Date(adjustment.date).toLocaleDateString()}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getAdjustmentColor(adjustment.type)}`}>
                   {adjustment.type.replace('_', ' ').toUpperCase()}
                  </span>
                  {adjustment.type === 'payment' && (
                   <span className={'px-2 py-0.5 rounded-full text-xs font-semibold ' + (/^\[BANK\]/.test(adjustment.reason||'') ? 'bg-sky-100 text-sky-700' : 'bg-emerald-100 text-emerald-700')}>
                  {/^\[BANK\]/.test(adjustment.reason||'') ? '🏦 Bank Transfer' : '💵 Cash'}
                   </span>
                  )}
                   </div>
                   <p className="text-sm text-gray-600 mb-2">{(adjustment.reason||'').replace(/^\[BANK\]\s*/, '')}</p>
                   <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="font-semibold text-lg">
                   {adjustment.type === 'bonus' || adjustment.type === 'sick_pay' ? '+' : '-'}
                   {getEmployeeCurrency(adjustment.employeeId)}{fmt2(adjustment.amount)}
                  </span>
                  {adjustment.hours && (
                   <span className="text-purple-600">({adjustment.hours}h added)</span>
                  )}
                  <span>• Added by: {adjustment.createdBy}</span>
                   </div>
                  </div>
                  <button
                   onClick={() => handleDeleteAdjustment(adjustment.id)}
                   className="ml-4 text-red-600 hover:text-red-700"
                  >
                   <X className="w-5 h-5" />
                  </button>
                   </div>
                  </div>
                   ))}
                  </div>
                   )}
                  </div>
                   )}

                   {activeTab === 'summary' && (
                  <div>
                   <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                   <div className="flex items-center gap-2 mb-2">
                  <Gift className="w-5 h-5 text-green-600" />
                  <p className="text-sm text-green-600 font-semibold">Total Bonuses</p>
                   </div>
                   <p className="text-2xl font-bold text-green-700">
                  {fmt2(visibleAdjustments.filter(a => a.type === 'bonus').reduce((sum, a) => sum + a.amount, 0))}
                   </p>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                   <div className="flex items-center gap-2 mb-2">
                  <TrendingDown className="w-5 h-5 text-red-600" />
                  <p className="text-sm text-red-600 font-semibold">Total Penalties</p>
                   </div>
                   <p className="text-2xl font-bold text-red-700">
                  {fmt2(visibleAdjustments.filter(a => a.type === 'penalty').reduce((sum, a) => sum + a.amount, 0))}
                   </p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                   <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                  <p className="text-sm text-blue-600 font-semibold">Total Advances</p>
                   </div>
                   <p className="text-2xl font-bold text-blue-700">
                  {fmt2(visibleAdjustments.filter(a => a.type === 'advance').reduce((sum, a) => sum + a.amount, 0))}
                   </p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                   <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-5 h-5 text-purple-600" />
                  <p className="text-sm text-purple-600 font-semibold">Total Sick Pay</p>
                   </div>
                   <p className="text-2xl font-bold text-purple-700">
                  {fmt2(visibleAdjustments.filter(a => a.type === 'sick_pay').reduce((sum, a) => sum + a.amount, 0))}
                   </p>
                  </div>
                  <div className="bg-emerald-50 p-4 rounded-lg">
                   <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-5 h-5 text-emerald-600" />
                  <p className="text-sm text-emerald-600 font-semibold">💵 Cash Payments</p>
                   </div>
                   <p className="text-2xl font-bold text-emerald-700">
                  {fmt2(visibleAdjustments.filter(a => a.type === 'payment' && !/^\[BANK\]/.test(a.reason||'')).reduce((sum, a) => sum + a.amount, 0))}
                   </p>
                   <p className="text-xs text-emerald-600 mt-1">Counted in branch/company cash accounting</p>
                  </div>
                  <div className="bg-sky-50 p-4 rounded-lg">
                   <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-5 h-5 text-sky-600" />
                  <p className="text-sm text-sky-600 font-semibold">🏦 Bank Payments</p>
                   </div>
                   <p className="text-2xl font-bold text-sky-700">
                  {fmt2(visibleAdjustments.filter(a => a.type === 'payment' && /^\[BANK\]/.test(a.reason||'')).reduce((sum, a) => sum + a.amount, 0))}
                   </p>
                   <p className="text-xs text-sky-600 mt-1">Excluded — reconciled from bank statement instead</p>
                  </div>
                   </div>

                   <h3 className="text-lg font-semibold text-gray-800 mb-4">Employee Summary</h3>
                   <div className="overflow-x-auto overflow-y-auto max-h-[60vh] border border-gray-200 rounded-lg">
                  <table className="w-full">
                   <thead className="bg-gray-50 sticky top-0 z-10">
                  <tr>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 bg-gray-50">Employee</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 bg-gray-50">Bonuses</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 bg-gray-50">Penalties</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 bg-gray-50">Advances</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 bg-gray-50">Sick Pay</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 bg-gray-50">Net Adjustment</th>
                  </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-200">
                  {employeeAdjustments.filter(ea => ea.adjustments.length > 0).map(empAdj => (
                   <tr key={empAdj.employee.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                   <p className="font-medium text-gray-900">
                  {empAdj.employee.firstName} {empAdj.employee.lastName}
                   </p>
                   <p className="text-xs text-gray-500">{empAdj.employee.employeeId}</p>
                  </td>
                  <td className="px-4 py-3 text-green-700 font-semibold">+{getCurrencySymbol(empAdj.employee.currency || 'GBP')}{fmt2(empAdj.bonuses)}</td>
                  <td className="px-4 py-3 text-red-700 font-semibold">-{getCurrencySymbol(empAdj.employee.currency || 'GBP')}{fmt2(empAdj.penalties)}</td>
                  <td className="px-4 py-3 text-blue-700 font-semibold">-{getCurrencySymbol(empAdj.employee.currency || 'GBP')}{fmt2(empAdj.advances)}</td>
                  <td className="px-4 py-3 text-purple-700 font-semibold">+{getCurrencySymbol(empAdj.employee.currency || 'GBP')}{fmt2(empAdj.sickPay)}</td>
                  <td className={`px-4 py-3 font-bold ${empAdj.netAdjustment >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                   {empAdj.netAdjustment >= 0 ? '+' : ''}{getCurrencySymbol(empAdj.employee.currency || 'GBP')}{fmt2(empAdj.netAdjustment)}
                  </td>
                   </tr>
                  ))}
                   </tbody>
                  </table>
                  {employeeAdjustments.filter(ea => ea.adjustments.length > 0).length === 0 && (
                   <div className="text-center py-8 text-gray-500">
                  No adjustments to display
                   </div>
                  )}
                   </div>
                  </div>
                   )}
                  </div>
                   </div>
                  </div>
                );
            };

            const ReportGenerator = ({ onClose, visibleEmployees: visEmp, persistedState, onStateChange }) => {
                const filteredByCountry = visEmp || employees;
                const mk = (k) => (v) => onStateChange && onStateChange(function(s){return{...s,[k]:typeof v==='function'?v(s[k]):v};});
                const adjAmountRef = React.useRef(null);
                const adjHoursRef = React.useRef(null);
                const adjReasonRef = React.useRef(null);
                const expandedEmp = persistedState ? persistedState.expandedEmp : null; const setExpandedEmp = mk('expandedEmp');
                const reportType = persistedState ? persistedState.reportType : 'summary'; const setReportType = mk('reportType');
                const startDate = persistedState ? persistedState.startDate : (() => { const d=new Date(); d.setDate(d.getDate()-7); return d.toISOString().split('T')[0]; })();
                const setStartDate = mk('startDate');
                const endDate = persistedState ? persistedState.endDate : new Date().toISOString().split('T')[0]; const setEndDate = mk('endDate');
                const selectedDepartment = persistedState ? persistedState.selectedDepartment : 'all'; const setSelectedDepartment = mk('selectedDepartment');
                const selectedEmployee = persistedState ? persistedState.selectedEmployee : 'all'; const setSelectedEmployee = mk('selectedEmployee');
                const selectedBranch = persistedState ? persistedState.selectedBranch : 'all'; const setSelectedBranch = mk('selectedBranch');
                const selectedCountry = persistedState ? persistedState.selectedCountry : 'all'; const setSelectedCountry = mk('selectedCountry');
                const generatedReport = persistedState ? persistedState.generatedReport : null; const setGeneratedReport = mk('generatedReport');

                // ---- Single source of truth for one employee's report row -------------------
                // Used by generateReport AND by the in-report approve / fix-clock-out handlers,
                // so the numbers can never drift apart. Rules mirror the dashboard's
                // calculatePayroll: only APPROVED shifts are paid, the minimum-hours guarantee
                // is applied per shift, and payments made are tracked so a balance can be shown.
                // Pending/rejected/clocked-in shifts stay in `timesheets` so they remain visible
                // (and approvable) in the detail rows, but they are not counted in any total.
                // Pay for a list of APPROVED shifts, using the rate each shift was stamped with and the
                // per-shift minimum-hours guarantee (same rules as the dashboard's calculatePayroll).
                const approvedPay = (employee, list) => {
                  const empOtMult = (employee.overtimeRate != null && employee.overtimeRate !== '') ? parseFloat(employee.overtimeRate) : (payrollSettings.overtimeMultiplier || 1.5);
                  let minimumHoursBonus = 0;
                  let minimumHoursPay = 0;
                  let basePay = 0;
                  list.forEach(function(ts) {
                   const reg = ts.regularHours || 0;
                   const ot = ts.overtimeHours || 0;
                   const shiftRate = (ts.hourlyRate != null && ts.hourlyRate !== '') ? parseFloat(ts.hourlyRate) : (employee.hourlyRate || 0);
                   const shiftOtMult = (ts.overtimeRate != null && ts.overtimeRate !== '') ? parseFloat(ts.overtimeRate) : empOtMult;
                   let shiftRegular = reg;
                   if (employee.minimumHours) {
                  const minH = parseFloat(employee.minimumHours);
                  const dayTotal = reg + ot;
                  if (dayTotal > 0 && dayTotal < minH) {
                   const bonus = minH - dayTotal;
                   minimumHoursBonus += bonus;
                   minimumHoursPay += bonus * shiftRate;
                   shiftRegular += bonus;
                  }
                   }
                   basePay += (shiftRegular * shiftRate) + (ot * shiftRate * shiftOtMult);
                  });
                  return { basePay, minimumHoursBonus, minimumHoursPay, empOtMult };
                };
                const adjSums = (adjs) => {
                  const sumType = function(types) { return adjs.filter(a => types.indexOf(a.type) !== -1).reduce((sum, a) => sum + a.amount, 0); };
                  const bonuses = sumType(['bonus', 'annual_leave']);
                  const penalties = sumType(['penalty']);
                  const advances = sumType(['advance']);
                  const sickPay = sumType(['sick_pay']);
                  const payments = sumType(['payment']);
                  return { bonuses, penalties, advances, sickPay, payments, net: bonuses - penalties - advances + sickPay };
                };

                const buildRow = (employee, empTimesheets, rangeStart, rangeEnd) => {
                  const approved = empTimesheets.filter(ts => ts.status === 'approved');
                  const totalRegular = approved.reduce((sum, ts) => sum + (ts.regularHours || 0), 0);
                  const totalOvertime = approved.reduce((sum, ts) => sum + (ts.overtimeHours || 0), 0);
                  const totalHours = totalRegular + totalOvertime;

                  const pay = approvedPay(employee, approved);
                  const empOtMult = pay.empOtMult;
                  const basePay = pay.basePay;
                  const regularPay = totalRegular * employee.hourlyRate; // display-only aggregate at current rate
                  const overtimePay = totalOvertime * employee.hourlyRate * empOtMult; // display-only aggregate at current rate

                  // Break minutes are shown for transparency only (hours are already net of break).
                  const totalBreakMinutes = approved.reduce((sum, ts) => sum + (ts.breakMinutes || 0), 0);
                  const breakDeduction = 0;

                  const rs = new Date(rangeStart);
                  const re = new Date(rangeEnd);
                  const empAdjAll = financialAdjustments.filter(adj => adj.employeeId === employee.id);
                  const inRange = adj => { const d = new Date(adj.date); return d >= rs && d <= re; };
                  const a = adjSums(empAdjAll.filter(inRange));
                  const bonuses = a.bonuses, penalties = a.penalties, advances = a.advances, sickPay = a.sickPay, payments = a.payments;
                  const totalAdjustments = a.net;

                  const totalPay = basePay - breakDeduction + totalAdjustments;
                  // This period only: earned minus paid within the dates selected.
                  const periodBalance = totalPay - payments;

                  // BALANCE BROUGHT FORWARD: everything earned (approved shifts + guarantee + adjustments)
                  // minus everything paid BEFORE the report's start date. Positive = still owed to the
                  // employee from earlier; negative = they had already been paid more than they'd earned.
                  const priorApproved = timesheets.filter(ts => ts.employeeId === employee.id && ts.status === 'approved' && new Date(ts.date) < rs);
                  const priorAdj = adjSums(empAdjAll.filter(adj => new Date(adj.date) < rs));
                  const broughtForward = approvedPay(employee, priorApproved).basePay + priorAdj.net - priorAdj.payments;

                  // Balance owed at the END of the report period = brought forward + this period.
                  const balanceOwed = broughtForward + periodBalance;
                  // The dashboard's running balance to date, shown when it differs (i.e. something
                  // happened after the report's end date).
                  let allTimeBalance = 0;
                  try { allTimeBalance = calculatePayroll(employee.id).balance || 0; } catch (e) { allTimeBalance = 0; }

                  return {
                   employee,
                   timesheets: empTimesheets,
                   totalRegular, totalOvertime, totalHours,
                   regularPay, overtimePay, basePay, breakDeduction, totalBreakMinutes,
                   minimumHoursBonus: pay.minimumHoursBonus, minimumHoursPay: pay.minimumHoursPay,
                   bonuses, penalties, advances, sickPay, totalAdjustments,
                   payments, periodBalance, broughtForward, balanceOwed, allTimeBalance,
                   totalPay,
                   approvedShifts: empTimesheets.filter(ts => ts.status === 'approved').length,
                   pendingShifts: empTimesheets.filter(ts => ts.status === 'pending' || ts.status === 'checkedout').length,
                   rejectedShifts: empTimesheets.filter(ts => ts.status === 'rejected').length,
                   checkedInShifts: empTimesheets.filter(ts => ts.status === 'checkedin').length,
                   shiftsCount: empTimesheets.length
                  };
                };

                const summarize = (data) => {
                  const byCur = function(field) {
                   return data.reduce(function(acc, d) {
                  const sym = getCurrencySymbol(d.employee.currency || 'GBP');
                  acc[sym] = (acc[sym] || 0) + d[field];
                  return acc;
                   }, {});
                  };
                  return {
                   totalEmployees: data.length,
                   grandTotalHours: data.reduce((sum, d) => sum + d.totalHours, 0),
                   grandTotalPay: data.reduce((sum, d) => sum + d.totalPay, 0),
                   payByCurrency: byCur('totalPay'),
                   paidByCurrency: byCur('payments'),
                   bfByCurrency: byCur('broughtForward'),
                   balanceByCurrency: byCur('balanceOwed')
                  };
                };

                // Admin manually clocks out a shift that's stuck 'checkedin' (employee couldn't
                // check out themselves). Computes hours the same way the normal checkout flow
                // does, saves it as approved in one step, and patches the report snapshot.
                const [fixingTsId, setFixingTsId] = useState(null);
                const [fixFinishTime, setFixFinishTime] = useState('');
                const fixAndApproveShift = async (ts) => {
                  if (!fixFinishTime) { alert('Enter a finish time first'); return; }
                  let regular = 0, overtime = 0;
                  if (ts.startTime) {
                   const start = new Date('2000-01-01T' + ts.startTime);
                   const finish = new Date('2000-01-01T' + fixFinishTime);
                   let totalH = (finish - start) / 3600000;
                   if (totalH < 0) totalH += 24;
                   const autoBreak = getAutoBreakMinutes(totalH);
                   const calc = calculateHours(ts.startTime, fixFinishTime, ts.employeeId, autoBreak);
                   regular = calc.regular; overtime = calc.overtime;
                  }
                  try {
                   await apiCall(API_ENDPOINTS.timesheets + '/' + ts.id, {
                  method: 'PUT',
                  body: JSON.stringify({ finishTime: fixFinishTime, regularHours: regular, overtimeHours: overtime, status: 'approved' })
                   });
                   await loadTimesheetsFromAPI();
                   setGeneratedReport(function(prev) {
                  if (!prev || !prev.data) return prev;
                  const data = prev.data.map(function(r) {
                   const updatedTs = (r.timesheets || []).map(function(t) {
                  return t.id === ts.id ? Object.assign({}, t, { finishTime: fixFinishTime, regularHours: regular, overtimeHours: overtime, status: 'approved' }) : t;
                   });
                   return buildRow(r.employee, updatedTs, prev.startDate, prev.endDate);
                  });
                  return Object.assign({}, prev, { data: data }, summarize(data));
                   });
                   setFixingTsId(null);
                   setFixFinishTime('');
                  } catch(e) { alert('Failed to save: ' + e.message); }
                };

                // Approve/reject directly from the payroll report. The report is a snapshot taken
                // when "Generate Report" was clicked, so after updating the timesheet we patch the
                // snapshot's status in place — otherwise the badge would stay "pending" until the
                // report is regenerated. Approving/rejecting changes what is counted as pay, so the
                // whole row (and the report totals) are recomputed from the updated shifts.
                const approveFromReport = async (timesheetId, status) => {
                  await handleTimesheetStatus(timesheetId, status);
                  setGeneratedReport(function(prev) {
                   if (!prev || !prev.data) return prev;
                   const data = prev.data.map(function(r) {
                  const updatedTs = (r.timesheets || []).map(function(t) {
                   return t.id === timesheetId ? Object.assign({}, t, { status: status }) : t;
                  });
                  return buildRow(r.employee, updatedTs, prev.startDate, prev.endDate);
                   });
                   return Object.assign({}, prev, { data: data }, summarize(data));
                  });
                };

                // Lets an administrator correct a decision made by mistake (e.g. Approved -> Pending).
                const changeStatusFromReport = async (ts, newStatus) => {
                  if (!newStatus || newStatus === ts.status) return;
                  const labels = { pending: 'Pending', approved: 'Approved', rejected: 'Rejected' };
                  if (!window.confirm('Change this shift (' + ts.date + ') from ' + (labels[ts.status] || ts.status) + ' to ' + labels[newStatus] + '?\n\nThe payroll totals will be recalculated.')) return;
                  try {
                   const result = await apiCall(API_ENDPOINTS.timesheets + '/' + ts.id, {
                  method: 'PUT',
                  body: JSON.stringify({ status: newStatus })
                   });
                   if (result && result.success === false) throw new Error(result.error || 'API error');
                   await loadTimesheetsFromAPI();
                   setGeneratedReport(function(prev) {
                  if (!prev || !prev.data) return prev;
                  const data = prev.data.map(function(r) {
                   const updatedTs = (r.timesheets || []).map(function(t) {
                  return t.id === ts.id ? Object.assign({}, t, { status: newStatus }) : t;
                   });
                   return buildRow(r.employee, updatedTs, prev.startDate, prev.endDate);
                  });
                  return Object.assign({}, prev, { data: data }, summarize(data));
                   });
                  } catch (e) {
                   alert('Unable to change the status: ' + e.message);
                  }
                };

                const generateReport = () => {
                  if (!startDate || !endDate) {
                   alert('Please select both start and end dates');
                   return;
                  }

                  if (new Date(startDate) > new Date(endDate)) {
                   alert('Start date must be before end date');
                   return;
                  }

                  const filteredTimesheets = (() => {
                   // Deduplicate: if a date has both checkedin + pending/approved, keep only the pending/approved
                   const inRange = timesheets.filter(ts => {
                  const tsDate = new Date(ts.date);
                  return tsDate >= new Date(startDate) && tsDate <= new Date(endDate);
                   });
                   const betterExists = (ts) => (ts.status === 'checkedin' || ts.status === 'checkedout') && inRange.some(function(t) {
                  return t.employeeId === ts.employeeId && t.date === ts.date && (t.status === 'pending' || t.status === 'approved');
                   });
                   return inRange.filter(function(ts) { return !betterExists(ts); });
                  })();

                  let relevantEmployees = filteredByCountry.filter(emp => !emp.isAdmin);
                  if (selectedDepartment !== 'all') {
                   relevantEmployees = relevantEmployees.filter(emp => emp.department === selectedDepartment);
                  }
                  if (selectedBranch !== 'all') {
                   relevantEmployees = relevantEmployees.filter(emp => (emp.branches || []).includes(selectedBranch));
                  }
                  if (selectedCountry !== 'all') {
                   relevantEmployees = relevantEmployees.filter(emp => emp.country === selectedCountry);
                  }
                  if (selectedEmployee !== 'all') {
                   relevantEmployees = relevantEmployees.filter(emp => emp.id === parseInt(selectedEmployee));
                  }

                  const reportData = relevantEmployees.map(employee => {
                   const empTimesheets = filteredTimesheets.filter(ts => ts.employeeId === employee.id);
                   return buildRow(employee, empTimesheets, startDate, endDate);
                  }).filter(data => data.shiftsCount > 0);

                  setGeneratedReport(Object.assign({
                   startDate,
                   endDate,
                   department: selectedDepartment,
                   branch: selectedBranch,
                   country: selectedCountry,
                   employeeId: selectedEmployee,
                   data: reportData
                  }, summarize(reportData)));
                };

                const exportToCSV = () => {
                  if (!generatedReport) return;

                  let csv = 'Employee ID,Name,Department,Position,Total Hours,Regular Hours,Overtime Hours,Break Minutes,Hourly Rate,Regular Pay,Overtime Pay,Break Deduction,Bonus,Sick Pay,Penalty,Advance,Total Pay,Payments Made,Brought Forward,Balance Owed,Dashboard Balance (To Date),Approved Shifts,Pending Shifts,Rejected Shifts,Shift Notes\n';

                  generatedReport.data.forEach(row => {
                   csv += `${row.employee.employeeId},`;
                   csv += `"${row.employee.firstName} ${row.employee.lastName}",`;
                   csv += `${row.employee.department},`;
                   csv += `${row.employee.position},`;
                   csv += `${row.totalHours.toFixed(2)},`;
                   csv += `${row.totalRegular.toFixed(2)},`;
                   csv += `${row.totalOvertime.toFixed(2)},`;
                   csv += `${row.totalBreakMinutes||0},`;
                   csv += `${(parseFloat(row.employee.hourlyRate)||0).toFixed(2)},`;
                   csv += `${row.regularPay.toFixed(2)},`;
                   csv += `${row.overtimePay.toFixed(2)},`;
                   csv += `${(row.breakDeduction||0).toFixed(2)},`;
                   csv += `${(row.bonuses||0).toFixed(2)},`;
                   csv += `${(row.sickPay||0).toFixed(2)},`;
                   csv += `${(row.penalties||0).toFixed(2)},`;
                   csv += `${(row.advances||0).toFixed(2)},`;
                   csv += `${row.totalPay.toFixed(2)},`;
                   csv += `${(row.payments||0).toFixed(2)},`;
                   csv += `${(row.broughtForward||0).toFixed(2)},`;
                   csv += `${(row.balanceOwed||0).toFixed(2)},`;
                   csv += `${(row.allTimeBalance||0).toFixed(2)},`;
                   csv += `${row.approvedShifts},`;
                   csv += `${row.pendingShifts},`;
                   csv += `${row.rejectedShifts},`;
                    csv += '"' + (row.timesheets || []).filter(function(t){ return (t.notes||'').trim(); }).sort(function(x,y){ return new Date(x.date) - new Date(y.date); }).map(function(t){ return t.date + ': ' + (t.notes||'').trim(); }).join(' | ').replace(/"/g,'""') + '"\n';
                  });

                  const blob = new Blob([csv], { type: 'text/csv' });
                  const url = window.URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `payroll-report-${startDate}-to-${endDate}.csv`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  window.URL.revokeObjectURL(url);
                };

                // Opens a dedicated print layout in its own window (instead of printing the live
                // pop-up, which repeated the same screen on every page with the filters blanked).
                const printReport = () => {
                  if (!generatedReport) return;
                  const gr = generatedReport;
                  const esc = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                  const fmtDate = (d) => new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
                  const symOf = (emp) => getCurrencySymbol(emp.currency || 'GBP');
                  const curLines = (obj) => { const k = Object.keys(obj); return k.length ? k.map(function(c) { return c + fmt2(obj[c]); }).join(' + ') : '—'; };
                  const signedMoney = (sym, v) => (v < 0 ? '-' : '') + sym + fmt2(Math.abs(v));
                  const shiftPayFor = function(emp, ts) {
                   const rate = (ts.hourlyRate != null && ts.hourlyRate !== '') ? parseFloat(ts.hourlyRate) : emp.hourlyRate;
                   const empMult = (emp.overtimeRate != null && emp.overtimeRate !== '') ? parseFloat(emp.overtimeRate) : (payrollSettings.overtimeMultiplier || 1.5);
                   const mult = (ts.overtimeRate != null && ts.overtimeRate !== '') ? parseFloat(ts.overtimeRate) : empMult;
                   return ((ts.regularHours || 0) * rate) + ((ts.overtimeHours || 0) * rate * mult);
                  };

                  const filters = [];
                  if (gr.department && gr.department !== 'all') filters.push('Department: ' + gr.department);
                  if (gr.branch && gr.branch !== 'all') filters.push('Branch: ' + gr.branch);
                  if (gr.country && gr.country !== 'all') filters.push('Country: ' + gr.country);
                  if (gr.employeeId && gr.employeeId !== 'all' && gr.data[0]) filters.push('Employee: ' + gr.data[0].employee.firstName + ' ' + gr.data[0].employee.lastName);

                  const summaryRows = gr.data.map(function(r) {
                   const sy = symOf(r.employee);
                   const notes = [];
                   if (r.minimumHoursBonus > 0) notes.push('incl. minimum-hours guarantee +' + r.minimumHoursBonus.toFixed(1) + 'h');
                   if (r.bonuses > 0) notes.push('bonus +' + sy + fmt2(r.bonuses));
                   if (r.sickPay > 0) notes.push('sick pay +' + sy + fmt2(r.sickPay));
                   if (r.penalties > 0) notes.push('penalty -' + sy + fmt2(r.penalties));
                   if (r.advances > 0) notes.push('advance -' + sy + fmt2(r.advances));
                   const shifts = r.approvedShifts + ' approved' + (r.pendingShifts > 0 ? ', ' + r.pendingShifts + ' pending' : '') + (r.rejectedShifts > 0 ? ', ' + r.rejectedShifts + ' rejected' : '');
                   const showDash = Math.abs(r.allTimeBalance - Math.max(r.balanceOwed, 0)) > 0.005;
                   return '<tr>'
                    + '<td><b>' + esc(r.employee.firstName + ' ' + r.employee.lastName) + '</b><div class="sm">' + esc(r.employee.employeeId) + '</div></td>'
                    + '<td>' + esc(r.employee.department) + '</td>'
                    + '<td class="sm">' + esc(shifts) + '</td>'
                    + '<td class="n">' + r.totalRegular.toFixed(1) + '</td>'
                    + '<td class="n">' + r.totalOvertime.toFixed(1) + '</td>'
                    + '<td class="n"><b>' + r.totalHours.toFixed(1) + '</b></td>'
                    + '<td class="n">' + sy + fmt2((parseFloat(r.employee.hourlyRate)||0)) + '</td>'
                    + '<td class="n"><b>' + sy + fmt2(r.totalPay) + '</b>' + (notes.length ? '<div class="sm">' + esc(notes.join('; ')) + '</div>' : '') + '</td>'
                    + '<td class="n">' + sy + fmt2(r.payments) + '</td>'
                    + '<td class="n">' + signedMoney(sy, r.broughtForward) + (r.broughtForward < -0.005 ? '<div class="sm">paid ahead</div>' : '') + '</td>'
                    + '<td class="n"><b>' + signedMoney(sy, r.balanceOwed) + '</b>' + (showDash ? '<div class="sm">Dashboard balance: ' + sy + fmt2(r.allTimeBalance) + '</div>' : '') + '</td>'
                    + '</tr>';
                  }).join('');

                  // Shift-level detail: always for a single-employee report, otherwise only for
                  // the employee currently expanded on screen (keeps all-staff prints compact).
                  const detailRows = gr.data.length === 1 ? gr.data : gr.data.filter(function(r) { return r.employee.id === expandedEmp; });
                  const detailHtml = detailRows.map(function(r) {
                   const sy = symOf(r.employee);
                   const sorted = r.timesheets.slice().sort(function(a, b) { return new Date(a.date) - new Date(b.date); });
                   const trs = sorted.map(function(ts) {
                  const tHrs = (ts.regularHours || 0) + (ts.overtimeHours || 0);
                  const brk = (ts.breakMinutes || 0) > 0 ? ts.breakMinutes + 'm' : '—';
                  const counted = ts.status === 'approved';
                  return '<tr' + (counted ? '' : ' class="muted"') + '>'
                   + '<td>' + fmtDate(ts.date) + '</td>'
                   + '<td>' + esc(ts.startTime || '') + '</td>'
                   + '<td>' + esc(ts.finishTime || '') + '</td>'
                   + '<td class="n">' + (ts.regularHours || 0).toFixed(1) + 'h</td>'
                   + '<td class="n">' + (ts.overtimeHours || 0).toFixed(1) + 'h</td>'
                   + '<td class="n">' + brk + '</td>'
                   + '<td class="n">' + tHrs.toFixed(1) + 'h</td>'
                   + '<td class="n">' + sy + fmt2(shiftPayFor(r.employee, ts)) + '</td>'
                   + '<td>' + esc(ts.status) + (counted ? '' : ' (not counted)') + '</td>'
                   + '<td>' + (esc((ts.notes || '').trim()) || '—') + '</td>'
                   + '</tr>';
                   }).join('');
                   const extra = []
                   if (r.minimumHoursBonus > 0) extra.push('Minimum-hours guarantee: +' + r.minimumHoursBonus.toFixed(1) + 'h (+' + sy + fmt2(r.minimumHoursPay) + ')');
                   if (r.bonuses > 0) extra.push('Bonus: +' + sy + fmt2(r.bonuses));
                   if (r.sickPay > 0) extra.push('Sick pay: +' + sy + fmt2(r.sickPay));
                   if (r.penalties > 0) extra.push('Penalty: -' + sy + fmt2(r.penalties));
                   if (r.advances > 0) extra.push('Advance: -' + sy + fmt2(r.advances));
                   if (r.payments > 0) extra.push('Payments made: ' + sy + fmt2(r.payments));
                   if (Math.abs(r.broughtForward) > 0.005) extra.push('Brought forward: ' + signedMoney(sy, r.broughtForward));
                   return '<div class="sec"><div class="sec-title"><span>Shift details — ' + esc(r.employee.firstName + ' ' + r.employee.lastName) + '</span><span>' + esc(r.employee.employeeId) + '</span></div>'
                    + '<table><thead><tr><th>Date</th><th>Start</th><th>Finish</th><th class="n">Regular</th><th class="n">Overtime</th><th class="n">Break</th><th class="n">Total</th><th class="n">Pay</th><th>Status</th><th>Notes</th></tr></thead><tbody>' + trs + '</tbody></table>'
                    + (extra.length ? '<div class="extra">' + esc(extra.join('   ·   ')) + '</div>' : '')
                    + '</div>';
                  }).join('');

                  const css = '<style>*{margin:0;padding:0;box-sizing:border-box;}body{font-family:Arial,sans-serif;font-size:10px;color:#1f2937;padding:16px;}h1{font-size:17px;color:#4338ca;margin-bottom:2px;}.sub{color:#6b7280;font-size:10px;margin-bottom:10px;}.meta{display:flex;justify-content:space-between;padding:8px 12px;background:#f3f4f6;border-radius:6px;margin:6px 0 10px;}.meta b{font-size:12px;}.cards{display:flex;gap:8px;margin-bottom:12px;}.card{flex:1;border:1px solid #e5e7eb;border-radius:6px;padding:7px 10px;}.card .l{font-size:8px;text-transform:uppercase;color:#6b7280;letter-spacing:.04em;}.card .v{font-size:14px;font-weight:bold;margin-top:2px;}.sec{margin-bottom:12px;page-break-inside:auto;}.sec-title{font-size:9px;font-weight:bold;text-transform:uppercase;letter-spacing:.05em;color:#374151;margin-bottom:4px;padding-bottom:3px;border-bottom:2px solid #e5e7eb;display:flex;justify-content:space-between;}table{width:100%;border-collapse:collapse;font-size:9px;}th{background:#f9fafb;text-align:left;padding:4px 6px;font-size:8px;text-transform:uppercase;color:#6b7280;border-bottom:1px solid #e5e7eb;}td{padding:4px 6px;border-bottom:1px solid #f3f4f6;vertical-align:top;}tr{page-break-inside:avoid;}.n{text-align:right;}th.n{text-align:right;}.sm{font-size:8px;color:#6b7280;font-weight:normal;}.muted td{color:#9ca3af;}.tot td{background:#f3f4f6;font-weight:bold;border-top:2px solid #e5e7eb;}.extra{margin-top:5px;font-size:9px;color:#374151;}.note{margin:8px 0 12px;font-size:8px;color:#6b7280;}.footer{margin-top:14px;text-align:center;font-size:8px;color:#9ca3af;}@page{size:A4 landscape;margin:10mm;}@media print{body{padding:6px;}}</style>';
                  const body = '<h1>Payroll &amp; Hours Report</h1>'
                   + '<div class="sub">Generated ' + new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }) + '</div>'
                   + '<div class="meta"><div><b>' + (filters.length ? esc(filters.join('  ·  ')) : 'All employees') + '</b></div><div style="text-align:right;"><div class="sm">PERIOD</div><b>' + fmtDate(gr.startDate) + ' — ' + fmtDate(gr.endDate) + '</b></div></div>'
                   + '<div class="cards">'
                   + '<div class="card"><div class="l">Employees</div><div class="v">' + gr.totalEmployees + '</div></div>'
                   + '<div class="card"><div class="l">Total payroll</div><div class="v">' + curLines(gr.payByCurrency) + '</div></div>'
                   + '<div class="card"><div class="l">Payments made</div><div class="v">' + curLines(gr.paidByCurrency || {}) + '</div></div>'
                   + '<div class="card"><div class="l">Brought forward</div><div class="v">' + curLines(gr.bfByCurrency || {}) + '</div></div>'
                   + '<div class="card"><div class="l">Balance owed</div><div class="v">' + curLines(gr.balanceByCurrency || {}) + '</div></div>'
                   + '</div>'
                   + '<div class="sec"><div class="sec-title"><span>Summary by employee</span><span>' + gr.totalEmployees + ' employee(s)</span></div>'
                   + '<table><thead><tr><th>Employee</th><th>Department</th><th>Shifts</th><th class="n">Regular Hrs</th><th class="n">Overtime Hrs</th><th class="n">Total Hrs</th><th class="n">Rate</th><th class="n">Total Pay</th><th class="n">Payments Made</th><th class="n">Brought Forward</th><th class="n">Balance Owed</th></tr></thead><tbody>'
                   + summaryRows
                   + '<tr class="tot"><td colspan="5">TOTAL</td><td class="n">' + gr.grandTotalHours.toFixed(1) + '</td><td></td><td class="n">' + curLines(gr.payByCurrency) + '</td><td class="n">' + curLines(gr.paidByCurrency || {}) + '</td><td class="n">' + curLines(gr.bfByCurrency || {}) + '</td><td class="n">' + curLines(gr.balanceByCurrency || {}) + '</td></tr>'
                   + '</tbody></table>'
                   + '<div class="note">Totals include approved shifts only (plus any minimum-hours guarantee and adjustments in the period). Pending and rejected shifts are not paid. Balance Owed = Brought Forward (balance from before the start date; negative means the employee had been paid ahead) + Total Pay − Payments Made in this period. "Dashboard balance" is the running balance to date shown on the dashboard.</div></div>'
                   + detailHtml
                   + '<div class="footer">B-Post Employee Management System &nbsp;·&nbsp; Printed ' + new Date().toLocaleString('en-GB') + '</div>';
                  const w = window.open('', '_blank', 'width=1100,height=800');
                  if (!w) { alert('Please allow pop-ups for this site to use the print feature.'); return; }
                  w.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Payroll Report ' + gr.startDate + ' to ' + gr.endDate + '</title>' + css + '</head><body>' + body + '</body></html>');
                  w.document.close();
                  w.focus();
                  setTimeout(function() { w.print(); }, 500);
                };

                const departments = [...new Set(filteredByCountry.filter(e => !e.isAdmin).map(e => e.department))];

                React.useEffect(() => {
                  const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
                  window.addEventListener('keydown', handleEsc);
                  return () => window.removeEventListener('keydown', handleEsc);
                }, []);

                return (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center p-4 z-50 overflow-y-auto">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-7xl my-8">
                  <div className="sticky top-0 z-10 bg-white p-6 border-b border-gray-200 flex justify-between items-center rounded-t-2xl">
                   <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                  <FileText className="w-7 h-7 text-indigo-600" />
                  Payroll & Hours Report Generator
                   </h2>
                   <button onClick={onClose} className="bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-600 rounded-lg px-4 py-2 flex items-center gap-2 font-semibold transition">
                  <X className="w-5 h-5" /> Close
                   </button>
                  </div>

                  <div className="p-6">
                   <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
                  <p className="text-sm text-blue-900">
                   <strong>Generate Reports:</strong> Select a date range and filters to generate comprehensive payroll and hours reports for your employees.
                  </p>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Start Date *</label>
                   <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   />
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">End Date *</label>
                   <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   />
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Department</label>
                   <select value={selectedDepartment} onChange={(e) => setSelectedDepartment(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500">
                  <option value="all">All Departments</option>
                  {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
                   </select>
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Branch</label>
                   <select value={selectedBranch} onChange={(e) => setSelectedBranch(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500">
                  <option value="all">All Branches</option>
                  {branchList.map(b => <option key={b} value={b}>{b}</option>)}
                   </select>
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Country</label>
                   <select value={selectedCountry} onChange={(e) => setSelectedCountry(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500">
                  <option value="all">All Countries</option>
                  {[...new Set(filteredByCountry.filter(e => !e.isAdmin && e.country).map(e => e.country))].sort().map(c => <option key={c} value={c}>{c}</option>)}
                   </select>
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Employee</label>
                   <SearchableSelect value={selectedEmployee} onChange={function(v) { setSelectedEmployee(String(v)); }} placeholder="All Employees" searchPlaceholder="Search employee name…" className="w-full"
                   options={[{value:'all',label:'All Employees'}].concat(filteredByCountry.filter(e => !e.isAdmin
                  && (selectedDepartment === 'all' || e.department === selectedDepartment)
                  && (selectedBranch === 'all' || (e.branches||[]).includes(selectedBranch))
                  && (selectedCountry === 'all' || e.country === selectedCountry)
                  ).map(function(emp) { var nm=(emp.firstName||'')+' '+(emp.lastName||''); return {value:String(emp.id), label:nm, search:nm}; }))} />
                  </div>
                   </div>

                   <div className="flex gap-4 mb-6">
                  <button
                   onClick={generateReport}
                   className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center gap-2"
                  >
                   <FileText className="w-5 h-5" />
                   Generate Report
                  </button>
                  {generatedReport && (
                   <>
                  <button
                   onClick={exportToCSV}
                   className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition flex items-center gap-2"
                  >
                   <Download className="w-5 h-5" />
                   Export to CSV
                  </button>
                  <button
                   onClick={printReport}
                   className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition flex items-center gap-2"
                  >
                   <FileText className="w-5 h-5" />
                   Print Report
                  </button>
                   </>
                  )}
                   </div>

                   {generatedReport && (
                  <div className="border-t border-gray-200 pt-6">
                   <div className="mb-6 grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-4">
                  <div className="bg-indigo-50 p-4 rounded-lg">
                   <p className="text-sm text-indigo-600 font-semibold">Report Period</p>
                   <p className="text-lg font-bold text-indigo-900">
                  {new Date(generatedReport.startDate).toLocaleDateString()} - {new Date(generatedReport.endDate).toLocaleDateString()}
                   </p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                   <p className="text-sm text-blue-600 font-semibold">Employees Worked</p>
                   <p className="text-lg font-bold text-blue-900">{generatedReport.totalEmployees}</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                   <p className="text-sm text-green-600 font-semibold">Total Payroll</p>
                   {Object.entries(generatedReport.payByCurrency).map(function(entry) {
                   return <p key={entry[0]} className="text-lg font-bold text-green-900">{entry[0]}{fmt2(entry[1])}</p>;
                   })}
                  </div>
                   <div className="bg-emerald-50 p-4 rounded-lg">
                   <p className="text-sm text-emerald-600 font-semibold">Payments Made</p>
                   {Object.entries(generatedReport.paidByCurrency || {}).map(function(entry) {
                   return <p key={entry[0]} className="text-lg font-bold text-emerald-900">{entry[0]}{fmt2(entry[1])}</p>;
                   })}
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg">
                   <p className="text-sm text-slate-600 font-semibold">Brought Forward</p>
                   {Object.entries(generatedReport.bfByCurrency || {}).map(function(entry) {
                   return <p key={entry[0]} className="text-lg font-bold text-slate-900">{entry[1] < 0 ? '-' : ''}{entry[0]}{fmt2(Math.abs(entry[1]))}</p>;
                   })}
                  </div>
                  <div className="bg-amber-50 p-4 rounded-lg">
                   <p className="text-sm text-amber-600 font-semibold">Balance Owed</p>
                   {Object.entries(generatedReport.balanceByCurrency || {}).map(function(entry) {
                   return <p key={entry[0]} className="text-lg font-bold text-amber-900">{entry[1] < 0 ? '-' : ''}{entry[0]}{fmt2(Math.abs(entry[1]))}</p>;
                   })}
                  </div>
                   </div>

                   <p className="text-xs text-gray-500 mb-3">Totals count <strong>approved shifts only</strong> (plus any minimum-hours guarantee and adjustments in the period). Pending and rejected shifts are listed in the details but not paid. Balance Owed = Brought Forward (balance from before the start date) + Total Pay − Payments Made in this period. A negative Brought Forward means the employee had been paid more than they had earned before this period.</p>
                   <div className="overflow-x-auto">
                  <table className="w-full">
                   <thead className="bg-gray-50 sticky top-0">
                  <tr>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Employee</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Department</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Shifts</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Regular Hrs</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Overtime Hrs</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Total Hrs</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Rate</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Total Pay</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Payments Made</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Brought Forward</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Balance Owed</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Details</th>
                  </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-200">
                  {generatedReport.data.map(row => (
                   <React.Fragment key={row.employee.id}>
                   <tr className="hover:bg-gray-50 cursor-pointer" onClick={() => setExpandedEmp(expandedEmp === row.employee.id ? null : row.employee.id)}>
                  <td className="px-4 py-3">
                   <div className="flex items-center gap-2">
                  <span className="text-gray-400 text-xs">{expandedEmp === row.employee.id ? '▼' : '▶'}</span>
                  <div>
                   <p className="font-medium text-gray-900">{row.employee.firstName} {row.employee.lastName}</p>
                   <p className="text-xs text-gray-500">{row.employee.employeeId}</p>
                  </div>
                   </div>
                  </td>
                  <td className="px-4 py-3 text-sm">{row.employee.department}</td>
                  <td className="px-4 py-3 text-sm">
                   <div className="text-xs">
                  <span className="text-green-600">{row.approvedShifts} approved</span>
                  {row.pendingShifts > 0 && <span className="text-yellow-600 ml-1">{row.pendingShifts} pending</span>}
                  {row.rejectedShifts > 0 && <span className="text-red-600 ml-1">{row.rejectedShifts} rejected</span>}
                   </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium">{row.totalRegular.toFixed(1)}</td>
                  <td className="px-4 py-3 text-sm font-medium text-amber-600">{row.totalOvertime.toFixed(1)}</td>
                  <td className="px-4 py-3 text-sm font-bold">{row.totalHours.toFixed(1)}</td>
                  <td className="px-4 py-3 text-sm">{getCurrencySymbol(row.employee.currency || "GBP")}{fmt2((parseFloat(row.employee.hourlyRate)||0))}</td>
                  <td className="px-4 py-3 text-sm font-bold text-green-700">{getCurrencySymbol(row.employee.currency || "GBP")}{fmt2(row.totalPay)}
                   {row.totalBreakMinutes > 0 && <div className="text-xs font-normal text-gray-400">{row.totalBreakMinutes}m break (already excluded from hours)</div>}
                   {row.minimumHoursBonus > 0 && <div className="text-xs font-normal text-amber-600">incl. minimum-hours guarantee +{row.minimumHoursBonus.toFixed(1)}h</div>}
                   {row.bonuses > 0 && <div className="text-xs font-normal text-emerald-600">incl. bonus +{getCurrencySymbol(row.employee.currency || "GBP")}{fmt2(row.bonuses)}</div>}
                   {row.sickPay > 0 && <div className="text-xs font-normal text-emerald-600">incl. sick pay +{getCurrencySymbol(row.employee.currency || "GBP")}{fmt2(row.sickPay)}</div>}
                   {row.penalties > 0 && <div className="text-xs font-normal text-red-500">less penalty -{getCurrencySymbol(row.employee.currency || "GBP")}{fmt2(row.penalties)}</div>}
                   {row.advances > 0 && <div className="text-xs font-normal text-red-500">less advance -{getCurrencySymbol(row.employee.currency || "GBP")}{fmt2(row.advances)}</div>}
                  </td>
                  <td className="px-4 py-3 text-sm font-medium">{getCurrencySymbol(row.employee.currency || "GBP")}{fmt2(row.payments)}</td>
                  <td className="px-4 py-3 text-sm">
                   <div className={'font-medium ' + (row.broughtForward < -0.005 ? 'text-red-600' : 'text-gray-700')}>{row.broughtForward < 0 ? '-' : ''}{getCurrencySymbol(row.employee.currency || "GBP")}{fmt2(Math.abs(row.broughtForward))}</div>
                   {row.broughtForward < -0.005 && <div className="text-xs font-normal text-red-400">paid ahead</div>}
                  </td>
                  <td className="px-4 py-3 text-sm">
                   <div className={'font-bold ' + (row.balanceOwed > 0.005 ? 'text-green-700' : 'text-gray-500')}>{row.balanceOwed < 0 ? '-' : ''}{getCurrencySymbol(row.employee.currency || "GBP")}{fmt2(Math.abs(row.balanceOwed))}</div>
                   {Math.abs(row.allTimeBalance - Math.max(row.balanceOwed, 0)) > 0.005 && <div className="text-xs font-normal text-gray-400">Dashboard balance (to date): {getCurrencySymbol(row.employee.currency || "GBP")}{fmt2(row.allTimeBalance)}</div>}
                  </td>
                  <td className="px-4 py-3 text-xs text-indigo-600 font-medium">{expandedEmp === row.employee.id ? 'Hide ▲' : 'Show ▼'}</td>
                   </tr>
                   {expandedEmp === row.employee.id && (
                  <tr>
                   <td colSpan="12" className="bg-indigo-50 px-6 py-3">
                  <table className="w-full text-sm">
                   <thead>
                  <tr className="text-indigo-700 text-xs font-semibold border-b border-indigo-200">
                   <th className="py-2 text-left">Date</th>
                   <th className="py-2 text-left">Start</th>
                   <th className="py-2 text-left">Finish</th>
                   <th className="py-2 text-left">Regular</th>
                   <th className="py-2 text-left">Overtime</th>
                   <th className="py-2 text-left">Break</th>
                   <th className="py-2 text-left">Total</th>
                   <th className="py-2 text-left">Pay</th>
                   <th className="py-2 text-left">Status</th>
                   <th className="py-2 text-left">Notes</th>
                   {hasPermission('canApproveTimesheets') && <th className="py-2 text-left">Actions</th>}
                  </tr>
                   </thead>
                   <tbody>
                  {row.timesheets.sort((a,b) => new Date(a.date)-new Date(b.date)).map(ts => {
                   const tHrs = (ts.regularHours||0) + (ts.overtimeHours||0);
                   const shiftBreakMin = (ts.breakMinutes||0) > 0 ? ts.breakMinutes : getAutoBreakMinutes(tHrs);
                   // Use the rate stamped on this shift when it was worked (falls back to the
                   // employee's current rate for older records with no stamp) — this keeps each
                   // row consistent with the report total above, which is computed the same way.
                   const shiftRateForRow = (ts.hourlyRate != null && ts.hourlyRate !== '') ? parseFloat(ts.hourlyRate) : row.employee.hourlyRate;
                   const shiftOtMultForRow = (ts.overtimeRate != null && ts.overtimeRate !== '') ? parseFloat(ts.overtimeRate) : ((row.employee.overtimeRate != null && row.employee.overtimeRate !== '') ? parseFloat(row.employee.overtimeRate) : (payrollSettings.overtimeMultiplier || 1.5));
                   const shiftPay = ((ts.regularHours||0) * shiftRateForRow) + ((ts.overtimeHours||0) * shiftRateForRow * shiftOtMultForRow);
                   const sym = getCurrencySymbol(row.employee.currency||'GBP');
                   return (
                   <tr key={ts.id} className="border-b border-indigo-100 last:border-0">
                  <td className="py-1.5 font-medium">{new Date(ts.date+'T12:00:00').toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}</td>
                  <td className="py-1.5 text-blue-700 font-semibold">
                   {ts.startTime}
                   {ts.checkInLocation && (
                  <div className="text-xs text-gray-500 font-normal mt-0.5">{ts.checkInLocation}</div>
                   )}
                  </td>
                  <td className="py-1.5 text-blue-700 font-semibold">
                   {ts.finishTime}
                   {ts.checkOutLocation && (
                  <div className="text-xs text-gray-500 font-normal mt-0.5">{ts.checkOutLocation}</div>
                   )}
                  </td>
                  <td className="py-1.5">{(ts.regularHours||0).toFixed(1)}h</td>
                  <td className="py-1.5 text-amber-600">{(ts.overtimeHours||0).toFixed(1)}h</td>
                  <td className="py-1.5 text-gray-500">{shiftBreakMin > 0 ? shiftBreakMin + 'm' : '—'}</td>
                  <td className="py-1.5 font-semibold">{tHrs.toFixed(1)}h</td>
                  <td className={'py-1.5 font-semibold ' + (ts.status === 'approved' ? 'text-green-700' : 'text-gray-400')} title={ts.status === 'approved' ? '' : 'Not included in totals — only approved shifts are paid'}>{sym}{fmt2(shiftPay)}</td>
                  <td className="py-1.5">
                   <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${ts.status==='approved'?'bg-green-100 text-green-700':ts.status==='rejected'?'bg-red-100 text-red-700':'bg-yellow-100 text-yellow-700'}`}>
                  {ts.status}
                   </span>
                  </td>
                  <td className="py-1.5 text-xs text-gray-600 max-w-xs whitespace-normal break-words">{(ts.notes||'').trim() || <span className="text-gray-300">—</span>}</td>
                  {hasPermission('canApproveTimesheets') && (
                   <td className="py-1.5">
                  {(ts.status === 'pending' || ts.status === 'checkedout') ? (
                   <div className="flex items-center gap-1">
                  <button onClick={() => approveFromReport(ts.id, 'approved')} title="Approve"
                   className="text-green-600 hover:text-green-800"><CheckCircle className="w-4 h-4" /></button>
                  <button onClick={() => approveFromReport(ts.id, 'rejected')} title="Reject"
                   className="text-red-600 hover:text-red-800"><XCircle className="w-4 h-4" /></button>
                   </div>
                  ) : ts.status === 'checkedin' ? (
                   fixingTsId === ts.id ? (
                  <div className="flex items-center gap-1">
                   <input type="time" value={fixFinishTime} onChange={function(e){ setFixFinishTime(e.target.value); }}
                  className="border border-gray-300 rounded px-1.5 py-0.5 text-xs w-24" autoFocus />
                   <button onClick={() => fixAndApproveShift(ts)} title="Save finish time & approve"
                  className="text-green-600 hover:text-green-800"><CheckCircle className="w-4 h-4" /></button>
                   <button onClick={function(){ setFixingTsId(null); setFixFinishTime(''); }} title="Cancel"
                  className="text-gray-400 hover:text-gray-600"><X className="w-4 h-4" /></button>
                  </div>
                   ) : (
                  <button onClick={function(){ setFixingTsId(ts.id); setFixFinishTime(''); }}
                   title="Employee never clocked out — set a finish time and approve"
                   className="text-amber-600 hover:text-amber-800 text-xs font-semibold underline">Fix clock-out</button>
                   )
                  ) : (ts.status === 'approved' || ts.status === 'rejected') ? (
                   <select value={ts.status} onChange={function(e){ changeStatusFromReport(ts, e.target.value); }}
                  title="Change the status of this shift"
                  className="border border-gray-300 rounded px-1.5 py-0.5 text-xs bg-white">
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                   </select>
                  ) : <span className="text-gray-300 text-xs">—</span>}
                   </td>
                  )}
                   </tr>
                   );
                  })}
                  {(row.bonuses > 0 || row.sickPay > 0 || row.penalties > 0 || row.advances > 0 || row.minimumHoursBonus > 0 || row.payments > 0 || Math.abs(row.broughtForward) > 0.005) && (
                   <tr className="border-t-2 border-indigo-200 bg-indigo-50/50">
                  <td className="py-1.5 font-semibold text-gray-600" colSpan="6">Adjustments</td>
                  <td className="py-1.5 font-semibold" colSpan={hasPermission('canApproveTimesheets') ? "4" : "3"}>
                   {row.bonuses > 0 && <span className="text-emerald-600 mr-3">Bonus +{getCurrencySymbol(row.employee.currency||'GBP')}{fmt2(row.bonuses)}</span>}
                   {row.sickPay > 0 && <span className="text-emerald-600 mr-3">Sick Pay +{getCurrencySymbol(row.employee.currency||'GBP')}{fmt2(row.sickPay)}</span>}
                   {row.penalties > 0 && <span className="text-red-500 mr-3">Penalty -{getCurrencySymbol(row.employee.currency||'GBP')}{fmt2(row.penalties)}</span>}
                   {row.advances > 0 && <span className="text-red-500 mr-3">Advance -{getCurrencySymbol(row.employee.currency||'GBP')}{fmt2(row.advances)}</span>}
                   {row.minimumHoursBonus > 0 && <span className="text-amber-600 mr-3">Guarantee +{row.minimumHoursBonus.toFixed(1)}h (+{getCurrencySymbol(row.employee.currency||'GBP')}{fmt2(row.minimumHoursPay)})</span>}
                   {row.payments > 0 && <span className="text-blue-600 mr-3">Payments made {getCurrencySymbol(row.employee.currency||'GBP')}{fmt2(row.payments)}</span>}
                   {Math.abs(row.broughtForward) > 0.005 && <span className={(row.broughtForward < 0 ? 'text-red-600' : 'text-gray-700') + ' mr-3'}>Brought forward {row.broughtForward < 0 ? '-' : ''}{getCurrencySymbol(row.employee.currency||'GBP')}{fmt2(Math.abs(row.broughtForward))}</span>}
                  </td>
                   </tr>
                  )}
                   </tbody>
                  </table>
                   </td>
                  </tr>
                  )}
                   </React.Fragment>
                  ))}
                  <tr className="bg-gray-100 font-bold">
                   <td className="px-4 py-3" colSpan="5">TOTAL</td>
                   <td className="px-4 py-3 text-sm">{generatedReport.grandTotalHours.toFixed(1)}</td>
                   <td className="px-4 py-3 text-sm"></td>
                   <td className="px-4 py-3 text-sm text-green-700">
                   {Object.entries(generatedReport.payByCurrency).map(function(entry) {
                   return <div key={entry[0]}>{entry[0]}{fmt2(entry[1])}</div>;
                   })}
                   </td>
                   <td className="px-4 py-3 text-sm">
                   {Object.entries(generatedReport.paidByCurrency || {}).map(function(entry) {
                   return <div key={entry[0]}>{entry[0]}{fmt2(entry[1])}</div>;
                   })}
                   </td>
                   <td className="px-4 py-3 text-sm">
                   {Object.entries(generatedReport.bfByCurrency || {}).map(function(entry) {
                   return <div key={entry[0]}>{entry[1] < 0 ? '-' : ''}{entry[0]}{fmt2(Math.abs(entry[1]))}</div>;
                   })}
                   </td>
                   <td className="px-4 py-3 text-sm text-green-700">
                   {Object.entries(generatedReport.balanceByCurrency || {}).map(function(entry) {
                   return <div key={entry[0]}>{entry[1] < 0 ? '-' : ''}{entry[0]}{fmt2(Math.abs(entry[1]))}</div>;
                   })}
                   </td>
                   <td className="px-4 py-3"></td>
                  </tr>
                   </tbody>
                  </table>
                   </div>
                  </div>
                   )}

                   {generatedReport && generatedReport.data.length === 0 && (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                   <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                   <p className="text-gray-600">No timesheet data found for the selected criteria</p>
                  </div>
                   )}
                  </div>
                   </div>
                  </div>
                );
            };

            // Country list used by the Employee Management forms (a drop-down instead of free typing)
            const EMPLOYEE_COUNTRIES = ['United Kingdom', 'Iraq', 'United States', 'Germany', 'France', 'Netherlands', 'Belgium', 'Turkey', 'UAE', 'Other'];
            const EmployeeCountrySelect = ({ value, onChange, className }) => {
                const v = value || '';
                const list = (v && EMPLOYEE_COUNTRIES.indexOf(v) === -1) ? EMPLOYEE_COUNTRIES.concat([v]) : EMPLOYEE_COUNTRIES;
                return (
                  <select value={v} onChange={(e) => onChange(e.target.value)} className={className}>
                   <option value="">Select country…</option>
                   {list.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                );
            };

            const EmployeeManager = ({ onClose, visibleEmployees: visEmp, store: storeProp }) => {
                // This component is re-created whenever the page refreshes its data (every minute, or when the tab
                // becomes visible again), which used to wipe whatever was being typed. Everything entered here is
                // therefore kept in a store owned by the parent and restored after such a refresh. The new-employee
                // draft is also kept in this browser (without the password) so it survives a full page reload.
                const store = storeProp || {};
                const NEW_EMP_DRAFT_KEY = 'bpost_new_employee_draft';
                const emptyNewEmployee = { firstName: '', lastName: '', email: '', department: '', position: '', password: '', hourlyRate: '0.00', country: '', currency: 'GBP' };
                const loadNewEmpDraft = function() {
                  if (store.newEmployeeData) return store.newEmployeeData;
                  try { const raw = localStorage.getItem(NEW_EMP_DRAFT_KEY); if (raw) return Object.assign({}, emptyNewEmployee, JSON.parse(raw), { password: '' }); } catch (e) {}
                  return emptyNewEmployee;
                };
                const [activeTab, setActiveTabL] = useState(store.activeTab || 'list');
                const setActiveTab = function(v) { store.activeTab = v; setActiveTabL(v); };
                const [resetPasswordFor, setResetPasswordForL] = useState(store.resetPasswordFor || null);
                const setResetPasswordFor = function(v) { store.resetPasswordFor = v; setResetPasswordForL(v); };
                const [newEmployeeData, setNewEmployeeDataL] = useState(loadNewEmpDraft);
                const setNewEmployeeData = function(v) {
                  store.newEmployeeData = v; setNewEmployeeDataL(v);
                  try {
                   const hasAny = v && (v.firstName || v.lastName || v.email || v.department || v.position || v.country);
                   if (hasAny) localStorage.setItem(NEW_EMP_DRAFT_KEY, JSON.stringify(Object.assign({}, v, { password: '' })));
                   else localStorage.removeItem(NEW_EMP_DRAFT_KEY);
                  } catch (e) {}
                };
                const [editingEmployee, setEditingEmployeeL] = useState(store.editingEmployee || null);
                const setEditingEmployee = function(v) { store.editingEmployee = v; setEditingEmployeeL(v); };
                const [editData, setEditDataL] = useState(store.editData || null);
                const setEditData = function(v) { store.editData = v; setEditDataL(v); };
                const closePanel = function() { store.editingEmployee = null; store.editData = null; store.scrolled = false; onClose(); };
                // Bring the panel into view the first time it opens (not after a refresh-driven remount)
                React.useEffect(function() {
                  if (!store.scrolled) {
                   store.scrolled = true;
                   const el = document.getElementById('employee-manager-panel');
                   if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }, []);

                const nonAdminEmployees = (visEmp || employees).filter(emp => !emp.isAdmin);

                const handleAddNewEmployee = () => {
                  if (!newEmployeeData.firstName || !newEmployeeData.lastName || !newEmployeeData.email || !newEmployeeData.password) {
                   alert('Please fill in all required fields');
                   return;
                  }

                  if (employees.find(e => e.email === newEmployeeData.email)) {
                   alert('An account with this email already exists');
                   return;
                  }

                  if (newEmployeeData.password.length < 6) {
                   alert('Password must be at least 6 characters');
                   return;
                  }

                  handleAdminAddEmployee(newEmployeeData);
                  setNewEmployeeData({
                   firstName: '',
                   lastName: '',
                   email: '',
                   department: '',
                   position: '',
                   password: '',
                   hourlyRate: '0.00',
                   country: '',
                   currency: 'GBP'
                  });
                  alert('Employee account created successfully!');
                  setActiveTab('list');
                };

                const startEditEmployee = (employee) => {
                  setEditingEmployee(employee.id);
                  setEditData({
                   firstName: employee.firstName,
                   lastName: employee.lastName,
                   email: employee.email,
                   department: employee.department,
                   position: employee.position,
                   hourlyRate: String(employee.hourlyRate == null ? '' : employee.hourlyRate),
                   assignedLocations: employee.assignedLocations || [],
                   branches: employee.branches || [],
                   country: employee.country || '',
                   currency: employee.currency || 'GBP',
                   standardHours: employee.standardHours !== null && employee.standardHours !== undefined ? employee.standardHours.toString() : '',
                   overtimeRate: employee.overtimeRate !== null && employee.overtimeRate !== undefined ? employee.overtimeRate.toString() : '',
                   minimumHoursEnabled: !!(employee.minimumHours),
                   minimumHours: employee.minimumHours !== null && employee.minimumHours !== undefined ? employee.minimumHours.toString() : '10',
                   multiCurrency: isMultiCurrencyEmployee(employee)
                  });
                };

                const saveEmployeeChanges = async (employeeId) => {
                  await handleUpdateEmployee(employeeId, {
                   ...editData,
                   hourlyRate: parseFloat(editData.hourlyRate),
                   standardHours: editData.standardHours !== '' ? parseFloat(editData.standardHours) : null,
                   overtimeRate: editData.overtimeRate !== '' ? parseFloat(editData.overtimeRate) : null,
                   minimumHours: editData.minimumHoursEnabled ? (parseFloat(editData.minimumHours) || 10) : null,
                   multiCurrency: !!editData.multiCurrency
                  });
                  setEditingEmployee(null);
                  setEditData(null);
                  alert('Employee details updated successfully!');
                };

                const cancelEdit = () => {
                  setEditingEmployee(null);
                  setEditData(null);
                };

                const deleteEmployee = async (employeeId) => {
                  const employee = employees.find(e => e.id === employeeId);
                  if (window.confirm(`Are you sure you want to delete ${employee?.firstName || ""} ${employee?.lastName || ""}?`)) {
                   await handleDeleteEmployee(employeeId);
                   alert('Employee deleted successfully!');
                  }
                };

                return (
                  <div id="employee-manager-panel" className="mb-8">
                   <div className="bg-white rounded-xl shadow-lg border-2 border-indigo-200 w-full">
                  <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                   <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                  <UserCog className="w-7 h-7 text-indigo-600" />
                  Employee Management
                   </h2>
                   <button onClick={closePanel} title="Close" className="text-gray-500 hover:text-gray-700">
                  <X className="w-6 h-6" />
                   </button>
                  </div>

                  <div className="p-6">
                   <div className="flex gap-4 mb-6">
                  <button
                   onClick={() => setActiveTab('list')}
                   className={`px-6 py-2 rounded-lg font-semibold transition ${
                  activeTab === 'list'
                   ? 'bg-indigo-600 text-white'
                   : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                   }`}
                  >
                   Employee List ({nonAdminEmployees.length})
                  </button>
                  <button
                   onClick={() => setActiveTab('add')}
                   className={`px-6 py-2 rounded-lg font-semibold transition ${
                  activeTab === 'add'
                   ? 'bg-indigo-600 text-white'
                   : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                   }`}
                  >
                   Add New Employee
                  </button>
                   </div>

                   {activeTab === 'list' && (
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                   {nonAdminEmployees.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                   <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                   <p className="text-gray-600">No employees added yet</p>
                   <button
                  onClick={() => setActiveTab('add')}
                  className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
                   >
                  Add First Employee
                   </button>
                  </div>
                   ) : (
                  nonAdminEmployees.map(employee => (
                   <div key={employee.id} className="border border-gray-200 rounded-xl p-6">
                  {editingEmployee === employee.id ? (
                   <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                  <input
                   type="text"
                   value={editData.firstName}
                   onChange={(e) => setEditData({...editData, firstName: e.target.value})}
                   className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                   </div>
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                  <input
                   type="text"
                   value={editData.lastName}
                   onChange={(e) => setEditData({...editData, lastName: e.target.value})}
                   className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                   </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Department</label>
                  <select
                   value={editData.department}
                   onChange={(e) => setEditData({...editData, department: e.target.value})}
                   className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                   <option value="Engineering">Engineering</option>
                   <option value="Sales">Sales</option>
                   <option value="Marketing">Marketing</option>
                   <option value="Finance">Finance</option>
                   <option value="Operations">Operations</option>
                   <option value="Human Resources">Human Resources</option>
                  </select>
                   </div>
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Position</label>
                  <input
                   type="text"
                   value={editData.position}
                   onChange={(e) => setEditData({...editData, position: e.target.value})}
                   className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                   </div>
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Hourly Rate (£)</label>
                   <input
                  type="number"
                  step="0.01"
                  value={editData.hourlyRate}
                  onChange={(e) => setEditData({...editData, hourlyRate: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                   />
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Assigned Locations</label>
                   <div className="grid grid-cols-2 gap-2 border border-gray-300 rounded-lg p-3">
                  {workLocations.filter(loc => loc.active).map(location => (
                   <label key={location.id} className="flex items-center gap-2 text-sm">
                  <input
                   type="checkbox"
                   checked={editData.assignedLocations?.includes(location.id)}
                   onChange={(e) => {
                  const current = editData.assignedLocations || [];
                  if (e.target.checked) {
                   setEditData({...editData, assignedLocations: [...current, location.id]});
                  } else {
                   setEditData({...editData, assignedLocations: current.filter(id => id !== location.id)});
                  }
                   }}
                   className="w-4 h-4 text-indigo-600 rounded"
                  />
                  <span>{location.name}</span>
                   </label>
                  ))}
                  {workLocations.filter(loc => loc.active).length === 0 && (
                   <p className="text-sm text-gray-500 col-span-2">No active locations available</p>
                  )}
                   </div>
                  </div>

                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">🏢 Assigned Branches</label>
                   <div className="grid grid-cols-2 gap-2 border border-gray-300 rounded-lg p-3">
                  {branchList.map(branch => (
                   <label key={branch} className="flex items-center gap-2 text-sm">
                  <input
                   type="checkbox"
                   checked={(editData.branches || []).includes(branch)}
                   onChange={(e) => {
                  const current = editData.branches || [];
                  if (e.target.checked) {
                   setEditData({...editData, branches: [...current, branch]});
                  } else {
                   setEditData({...editData, branches: current.filter(b => b !== branch)});
                  }
                   }}
                   className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span>{branch}</span>
                   </label>
                  ))}
                  {branchList.length === 0 && (
                   <p className="text-sm text-gray-500 col-span-2">No branches defined yet. Use the "Branches" button in the top nav to create branches.</p>
                  )}
                   </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Country</label>
                  <EmployeeCountrySelect
                   value={editData.country || ''}
                   onChange={(c) => setEditData({...editData, country: c})}
                   className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white"
                  />
                   </div>
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Currency</label>
                  <select
                   value={editData.currency || 'GBP'}
                   onChange={(e) => setEditData({...editData, currency: e.target.value})}
                   className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                   <option value="GBP">£ GBP</option>
                   <option value="USD">$ USD</option>
                   <option value="EUR">€ EUR</option>
                   <option value="IQD">IQD</option>
                  </select>
                   </div>
                  </div>
                  <div className="border border-indigo-100 bg-indigo-50 rounded-lg p-3">
                   <p className="text-xs font-semibold text-indigo-700 mb-2 uppercase tracking-wide">⏱ Working Hours & Overtime</p>
                   <div className="grid grid-cols-2 gap-3">
                  <div>
                   <label className="block text-xs font-semibold text-gray-700 mb-1">Standard Hours/Day</label>
                   <input
                  type="number"
                  step="0.5"
                  min="1"
                  max="24"
                  value={editData.standardHours}
                  onChange={(e) => setEditData({...editData, standardHours: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder={`Default: ${payrollSettings.regularHoursThreshold}h`}
                   />
                   <p className="text-xs text-gray-400 mt-1">Leave blank to use global default ({payrollSettings.regularHoursThreshold}h)</p>
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-700 mb-1">Overtime Rate (×)</label>
                   <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="5"
                  value={editData.overtimeRate}
                  onChange={(e) => setEditData({...editData, overtimeRate: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder={`Default: ${payrollSettings.overtimeMultiplier}×`}
                   />
                   <p className="text-xs text-gray-400 mt-1">Leave blank to use global default ({payrollSettings.overtimeMultiplier}×)</p>
                  </div>
                   </div>
                  </div>
                  <div className="border border-amber-200 bg-amber-50 rounded-lg p-3">
                   <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-amber-800 uppercase tracking-wide">💰 Minimum Guaranteed Hours</p>
                  <label className="flex items-center gap-2 cursor-pointer">
                   <input
                  type="checkbox"
                  checked={editData.minimumHoursEnabled || false}
                  onChange={(e) => setEditData({...editData, minimumHoursEnabled: e.target.checked})}
                  className="w-4 h-4 text-amber-600 rounded"
                   />
                   <span className="text-xs font-semibold text-amber-800">Enable</span>
                  </label>
                   </div>
                   {editData.minimumHoursEnabled ? (
                  <div>
                   <label className="block text-xs font-semibold text-gray-700 mb-1">Minimum Hours Per Day</label>
                   <input
                  type="number"
                  step="0.5"
                  min="1"
                  max="24"
                  value={editData.minimumHours}
                  onChange={(e) => setEditData({...editData, minimumHours: e.target.value})}
                  className="w-full px-3 py-2 border border-amber-300 rounded-lg text-sm"
                  placeholder="e.g. 10"
                   />
                   <p className="text-xs text-amber-700 mt-1">
                  If employee works fewer than <strong>{editData.minimumHours || 10}h</strong> in a day, pay will be calculated as <strong>{editData.minimumHours || 10}h × {getCurrencySymbol(editData.currency || 'GBP')}{fmt2(parseFloat(editData.hourlyRate || 0))}/hr = {getCurrencySymbol(editData.currency || 'GBP')}{fmt2(((editData.minimumHours || 10) * parseFloat(editData.hourlyRate || 0)))}</strong> minimum per day.
                   </p>
                  </div>
                   ) : (
                  <p className="text-xs text-amber-700">When enabled, employees will be paid for a minimum number of hours per day even if they work less.</p>
                   )}
                  </div>
                  <div className="border border-sky-200 bg-sky-50 rounded-lg p-3">
                   <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-sky-800 uppercase tracking-wide">🌍 Multi-Currency Account</p>
                  <label className="flex items-center gap-2 cursor-pointer">
                   <input
                  type="checkbox"
                  checked={!!editData.multiCurrency}
                  onChange={(e) => setEditData({...editData, multiCurrency: e.target.checked})}
                  className="w-4 h-4 text-sky-600 rounded"
                   />
                   <span className="text-xs font-semibold text-sky-800">Enable</span>
                  </label>
                   </div>
                   <p className="text-xs text-sky-700">
                  {editData.multiCurrency
                   ? 'This employee holds four separate accounts (IQD, USD, GBP, EUR). They can record expenses and collections in any of them, and exchange between them at a set rate. Wages are paid in ' + (getCurrencyForCountry(editData.country) || editData.currency || 'GBP') + '.'
                   : 'When enabled, this employee gets four separate currency accounts instead of a single balance, plus an internal exchange tool.'}
                   </p>
                  </div>
                  <div className="flex gap-2 pt-2">
                   <button
                  onClick={() => saveEmployeeChanges(employee.id)}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
                   >
                  Save Changes
                   </button>
                   <button
                  onClick={cancelEdit}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-semibold"
                   >
                  Cancel
                   </button>
                  </div>
                   </div>
                  ) : (
                   <div className="flex justify-between items-start">
                  <div className="flex-1">
                   <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-bold text-gray-800">
                   {employee?.firstName || ""} {employee?.lastName || ""}
                  </h3>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                   {employee.employeeId}
                  </span>
                   </div>
                   <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                  <div>
                   <span className="text-gray-600">Email:</span>
                   <span className="ml-2 font-medium">{employee.email}</span>
                  </div>
                  <div>
                   <span className="text-gray-600">Department:</span>
                   <span className="ml-2 font-medium">{employee.department}</span>
                  </div>
                  <div>
                   <span className="text-gray-600">Position:</span>
                   <span className="ml-2 font-medium">{employee.position}</span>
                  </div>
                  <div>
                   <span className="text-gray-600">Hourly Rate:</span>
                   <span className="ml-2 font-medium text-green-700">{getCurrencySymbol(employee.currency || "GBP")}{fmt2((parseFloat(employee.hourlyRate)||0))}</span>
                  </div>
                  <div className="col-span-2">
                   <span className="text-gray-600">Assigned Locations:</span>
                   <div className="ml-2 inline-flex flex-wrap gap-1">
                  {employee.assignedLocations && employee.assignedLocations.length > 0 ? (
                   employee.assignedLocations.map(locId => {
                  const loc = workLocations.find(l => l.id === locId);
                  return loc ? (
                   <span key={locId} className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded text-xs font-medium">
                  {loc.name}
                   </span>
                  ) : null;
                   })
                  ) : (
                   <span className="text-amber-600 text-xs">No locations assigned</span>
                  )}
                   </div>
                  </div>
                  {(employee.standardHours || employee.overtimeRate || employee.minimumHours) && (
                   <div className="col-span-2 flex gap-2 mt-1 flex-wrap">
                  {employee.standardHours && (
                   <span className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-200 rounded text-xs font-medium">
                  ⏱ {employee.standardHours}h/day
                   </span>
                  )}
                  {employee.overtimeRate && (
                   <span className="px-2 py-0.5 bg-orange-50 text-orange-700 border border-orange-200 rounded text-xs font-medium">
                  OT: {employee.overtimeRate}×
                   </span>
                  )}
                  {employee.minimumHours && (
                   <span className="px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 rounded text-xs font-medium">
                  Min: {employee.minimumHours}h guaranteed
                   </span>
                  )}
                   </div>
                  )}
                   </div>
                  </div>
                  <div className="flex flex-col gap-2 ml-4">
                   <button
                  onClick={() => startEditEmployee(employee)}
                  className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition text-sm font-semibold flex items-center gap-2"
                   >
                  <Edit2 className="w-4 h-4" />
                  Edit
                   </button>
                   <button
                  onClick={() => setResetPasswordFor(employee)}
                  className="px-4 py-2 bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200 transition text-sm font-semibold flex items-center gap-2"
                   >
                  <Shield className="w-4 h-4" />
                  Reset PW
                   </button>
                   {hasPermission('canDeleteEmployees') && (
                  <button
                   onClick={() => deleteEmployee(employee.id)}
                   className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition text-sm font-semibold flex items-center gap-2"
                  >
                   <Trash2 className="w-4 h-4" />
                   Delete
                  </button>
                   )}
                  </div>
                   </div>
                  )}
                   </div>
                  ))
                   )}
                  </div>
                   )}

                   {resetPasswordFor && (
                  <ChangePasswordModal
                   onClose={() => setResetPasswordFor(null)}
                   adminReset={true}
                   targetEmployee={resetPasswordFor}
                  />
                   )}
                   {activeTab === 'add' && (
                  <div className="space-y-6">
                   <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                  <p className="text-sm text-blue-900">
                   <strong>Add Employee:</strong> Create a new employee account with login credentials and hourly rate. The employee will be able to log in immediately.
                  </p>
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">First Name *</label>
                   <input
                  type="text"
                  value={newEmployeeData.firstName}
                  onChange={(e) => setNewEmployeeData({...newEmployeeData, firstName: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  placeholder="John"
                   />
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name *</label>
                   <input
                  type="text"
                  value={newEmployeeData.lastName}
                  onChange={(e) => setNewEmployeeData({...newEmployeeData, lastName: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  placeholder="Doe"
                   />
                  </div>
                   </div>

                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                  <input
                   type="email"
                   value={newEmployeeData.email}
                   onChange={(e) => setNewEmployeeData({...newEmployeeData, email: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   placeholder="employee@company.com"
                  />
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Department *</label>
                   <select
                  value={newEmployeeData.department}
                  onChange={(e) => setNewEmployeeData({...newEmployeeData, department: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   >
                  <option value="">Select Department</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Sales">Sales</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Finance">Finance</option>
                  <option value="Operations">Operations</option>
                  <option value="Human Resources">Human Resources</option>
                   </select>
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Position *</label>
                   <input
                  type="text"
                  value={newEmployeeData.position}
                  onChange={(e) => setNewEmployeeData({...newEmployeeData, position: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  placeholder="Software Developer"
                   />
                  </div>
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Password *</label>
                   <input
                  type="password"
                  value={newEmployeeData.password}
                  onChange={(e) => setNewEmployeeData({...newEmployeeData, password: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  placeholder="Minimum 6 characters"
                  minLength={6}
                   />
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Hourly Rate (£) *</label>
                   <input
                  type="number"
                  step="0.01"
                  value={newEmployeeData.hourlyRate}
                  onChange={(e) => setNewEmployeeData({...newEmployeeData, hourlyRate: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  placeholder="25.00"
                   />
                  </div>
                   </div>

                  <div className="grid grid-cols-2 gap-4">
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Country</label>
                  <EmployeeCountrySelect
                   value={newEmployeeData.country}
                   onChange={(c) => { const cur = getCurrencyForCountry(c); setNewEmployeeData({...newEmployeeData, country: c, currency: cur && ['GBP','USD','EUR','IQD'].indexOf(cur) !== -1 ? cur : newEmployeeData.currency}); }}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white"
                  />
                   </div>
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Currency</label>
                  <select
                   value={newEmployeeData.currency}
                   onChange={(e) => setNewEmployeeData({...newEmployeeData, currency: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                   <option value="GBP">£ GBP - British Pound</option>
                   <option value="USD">$ USD - US Dollar</option>
                   <option value="EUR">€ EUR - Euro</option>
                   <option value="IQD">IQD - Iraqi Dinar</option>
                  </select>
                   </div>
                  </div>
                   <div className="flex gap-4 pt-4">
                  <button
                   onClick={handleAddNewEmployee}
                   className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                  >
                   <UserPlus className="w-5 h-5" />
                   Add Employee
                  </button>
                  <button
                   onClick={() => setActiveTab('list')}
                   className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
                  >
                   Cancel
                  </button>
                   </div>
                  </div>
                   )}
                  </div>
                   </div>
                  </div>
                );
            };

            const EXPENSE_CATEGORIES = ['Fuel', 'Parking', 'Travel', 'Transport', 'Accommodation', 'Food & Meals', 'Tools & Equipment', 'Uniform', 'Communication', 'Salary', 'Wages', 'Warehouse/Office Rent', 'Other'];

            const ExpenseForm = ({ onClose }) => {
                const today = new Date().toISOString().split('T')[0];
                const myEmpRec = employees.find(e => e.id === currentUser.id) || currentUser;
                const multiCur = isMultiCurrencyEmployee(myEmpRec);
                const myDefaultCur = resolveEmployeeCurrency(myEmpRec);
                const emptyForm = { date: today, category: '', receiptImage: null, currency: myDefaultCur };
                const [form, setForm] = useState(() => {
                  try {
                   const saved = JSON.parse(localStorage.getItem('bpost_pending_form') || 'null');
                   return { date: saved ? saved.date || today : today, category: saved ? saved.category || '' : '', receiptImage: null, currency: (saved && saved.currency) || myDefaultCur };
                  } catch(e) { return emptyForm; }
                });
                // Text inputs as uncontrolled refs — no re-render on keystroke
                const descriptionRef = React.useRef(null);
                const amountRef = React.useRef(null);
                const receiptNoteRef = React.useRef(null);
                const [items, setItems] = useState(() => {
                  try { return JSON.parse(localStorage.getItem('bpost_pending_expenses') || '[]'); }
                  catch(e) { return []; }
                });
                const [saving, setSaving] = useState(false);
                const [capturing, setCapturing] = useState(false);

                React.useEffect(() => {
                  localStorage.setItem('bpost_pending_form', JSON.stringify(form));
                }, [form]);

                React.useEffect(() => {
                  localStorage.setItem('bpost_pending_expenses', JSON.stringify(items));
                }, [items]);

                const handleImageCapture = (e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  setCapturing(true);
                  const reader = new FileReader();
                  reader.onload = function(evt) {
                   const img = new Image();
                   img.onload = function() {
                  const canvas = document.createElement('canvas');
                  const MAX = 800;
                  let w = img.width, h = img.height;
                  if (w > MAX) { h = Math.round(h * MAX / w); w = MAX; }
                  if (h > MAX) { w = Math.round(w * MAX / h); h = MAX; }
                  canvas.width = w; canvas.height = h;
                  canvas.getContext('2d').drawImage(img, 0, 0, w, h);
                  const compressed = canvas.toDataURL('image/jpeg', 0.7);
                  setForm(prev => ({...prev, receiptImage: compressed}));
                  setCapturing(false);
                   };
                   img.src = evt.target.result;
                  };
                  reader.readAsDataURL(file);
                };

                // ---- Duplicate warning ------------------------------------------------------------------
                // Compares an expense against what this employee has ALREADY submitted (any status except
                // rejected) and against the other items waiting in the list below. Same amount and currency,
                // plus same date / same receipt ref, or a close date in the same category.
                const myCurOf = (e) => MULTI_CURRENCIES.indexOf(e.currency) !== -1 ? e.currency : myDefaultCur;
                const similarFor = (candidate, otherItems) => {
                  const submitted = expenses.filter(e => e.employeeId === currentUser.id);
                  const inList = otherItems.map(i => ({ id: 'item-' + i.id, employeeId: currentUser.id, date: i.date, category: i.category, description: i.description, amount: i.amount, currency: i.currency, receiptNote: i.receiptNote, status: 'pending', _inList: true }));
                  const probe = { id: '__probe__', employeeId: currentUser.id, date: candidate.date, category: candidate.category, description: candidate.description, amount: parseFloat(candidate.amount), currency: candidate.currency, receiptNote: candidate.receiptNote, status: 'pending' };
                  const found = findDuplicateExpenses(submitted.concat(inList, [probe]), myCurOf);
                  return found['__probe__'] ? found['__probe__'].twins : [];
                };
                const describeTwins = (twins) => twins.map(t => {
                  const e = t.exp;
                  return '• ' + new Date(e.date).toLocaleDateString('en-GB') + ' · ' + e.category + ' · ' + getCurrencySymbol(myCurOf(e)) + fmt2((parseFloat(e.amount) || 0))
                    + (e.description ? ' · "' + e.description + '"' : '') + ' — ' + (e._inList ? 'already in your list below' : 'already submitted (' + e.status + ')');
                }).join('\n');

                const addItem = () => {
                  const desc = descriptionRef.current ? descriptionRef.current.value : '';
                  const amt = amountRef.current ? amountRef.current.value : '';
                  const rNote = receiptNoteRef.current ? receiptNoteRef.current.value : '';
                  if (!form.category || !amt) { alert('Category and amount are required fields.'); return; }
                  const isDuplicate = items.some(i => i.category === form.category && i.date === form.date && parseFloat(i.amount) === parseFloat(amt) && i.description === desc);
                  if (isDuplicate) { alert('An identical item is already in your list.'); return; }
                  let dupAck = false;
                  const twins = similarFor({ date: form.date, category: form.category, description: desc, amount: amt, currency: form.currency || myDefaultCur, receiptNote: rNote }, items);
                  if (twins.length) {
                   if (!window.confirm('⚠ This looks like an expense you may have already entered:\n\n' + describeTwins(twins) + '\n\nOnly add it if it is a genuinely separate expense.\n\nAdd it anyway?')) return;
                   dupAck = true;
                  }
                  setItems([...items, { date: form.date, category: form.category, description: desc, amount: parseFloat(amt), currency: form.currency || myDefaultCur, receiptNote: rNote, receiptImage: form.receiptImage, dupAck: dupAck, id: Date.now() }]);
                  // Clear refs and reset category/image
                  if (descriptionRef.current) descriptionRef.current.value = '';
                  if (amountRef.current) amountRef.current.value = '';
                  if (receiptNoteRef.current) receiptNoteRef.current.value = '';
                  const cleared = { date: form.date, category: '', receiptImage: null };
                  setForm(cleared);
                  localStorage.setItem('bpost_pending_form', JSON.stringify(cleared));
                };

                const removeItem = (id) => setItems(items.filter(i => i.id !== id));

                const _submitGuard = React.useRef(false);
                const submitAll = async () => {
                  if (_submitGuard.current || saving) return;
                  if (items.length === 0) { alert('Please add at least one expense item.'); return; }
                  // Final safety net: items you haven't already been warned about that now match an expense
                  // you've submitted (e.g. a submission that timed out part-way and is being retried).
                  const flaggedItems = [];
                  items.filter(i => !i.dupAck).forEach(function(item) {
                   const prior = similarFor(item, items.filter(o => o.id !== item.id)).filter(t => !t.exp._inList);
                   if (prior.length) flaggedItems.push({ item: item, twins: prior });
                  });
                  if (flaggedItems.length && !window.confirm('⚠ ' + flaggedItems.length + ' of your items look like expenses you have already submitted:\n\n'
                    + flaggedItems.map(f => '— ' + f.item.category + ' ' + getCurrencySymbol(myCurOf(f.item)) + fmt2(f.item.amount) + ' (' + new Date(f.item.date).toLocaleDateString('en-GB') + ')\n' + describeTwins(f.twins)).join('\n\n')
                    + '\n\nPress OK to submit anyway, or Cancel to go back and remove them.')) return;
                  _submitGuard.current = true;
                  setSaving(true);
                  const countToSubmit = items.length;
                  try {
                   for (const item of items) {
                  await apiCall(API_ENDPOINTS.expenses, {
                   method: 'POST',
                   body: JSON.stringify({ date: item.date, category: item.category, description: item.description, amount: item.amount, currency: item.currency || resolveEmployeeCurrency(currentUser), receiptNote: item.receiptNote || '', receiptImage: item.receiptImage || null })
                  });
                   }
                   await loadExpensesFromAPI();
                   setItems([]);
                   const emptyF = { date: today, category: '', description: '', amount: '', receiptNote: '', receiptImage: null };
                   setForm(emptyF);
                   localStorage.removeItem('bpost_pending_expenses');
                   localStorage.removeItem('bpost_pending_form');
                   alert(`✓ ${countToSubmit} expense${countToSubmit > 1 ? 's' : ''} submitted for approval`);
                   onClose();
                  } catch(e) { alert('Unable to submit the expenses: ' + e.message); }
                  setSaving(false);
                  _submitGuard.current = false;
                };

                const sym = getCurrencySymbol(resolveEmployeeCurrency(currentUser));
                const total = items.reduce((s, i) => s + i.amount, 0);

                return (
                  <div className="fixed inset-0 bg-black bg-opacity-60 flex items-start justify-center z-50 p-4 overflow-y-auto">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl my-8">
                  <div className="bg-gradient-to-r from-teal-600 to-teal-800 rounded-t-2xl px-6 py-5 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                  <Receipt className="w-6 h-6 text-white" />
                  <div>
                   <h2 className="text-xl font-bold text-white">Submit Expenses</h2>
                   {items.length > 0 && <p className="text-teal-200 text-xs mt-0.5">📋 {items.length} saved item{items.length!==1?'s':''} — your list is preserved</p>}
                  </div>
                   </div>
                   <button onClick={onClose} className="text-teal-200 hover:text-white text-2xl font-bold">✕</button>
                  </div>
                  <div className="p-6">
                   <p className="text-sm text-gray-600 mb-4">Add each expense item below, then submit all at once for approval.</p>
                   <div className="bg-gray-50 rounded-xl p-4 mb-4 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Date</label>
                  <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-400 focus:outline-none" />
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Category *</label>
                  <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-400 focus:outline-none bg-white">
                   <option value="">Select Category</option>
                   {EXPENSE_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                   </div>
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                   <input ref={descriptionRef} defaultValue="" placeholder="e.g. Fuel to Birmingham warehouse" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-400 focus:outline-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                   Amount ({getCurrencySymbol(multiCur ? (form.currency || myDefaultCur) : resolveEmployeeCurrency(currentUser))}) *
                  </label>
                  <input type="number" min="0.01" step="0.01" ref={amountRef} defaultValue="" placeholder="0.00" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-400 focus:outline-none" />
                  {multiCur && (
                   <div className="mt-2">
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Paid from account *</label>
                  <select value={form.currency || myDefaultCur} onChange={function(e){ setForm(Object.assign({}, form, {currency: e.target.value})); }}
                   className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-400 focus:outline-none">
                   {MULTI_CURRENCIES.map(function(c){ return <option key={c} value={c}>{getCurrencySymbol(c)} {c}</option>; })}
                  </select>
                  <p className="text-[11px] text-gray-400 mt-1">This expense will be deducted from your {form.currency || myDefaultCur} account only.</p>
                   </div>
                  )}
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Receipt Photo</label>
                  {form.receiptImage ? (
                   <div className="relative">
                  <img src={form.receiptImage} alt="Receipt" className="w-full h-24 object-cover rounded-lg border border-teal-300" />
                  <button onClick={() => setForm({...form, receiptImage: null})} className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold hover:bg-red-600">X</button>
                   </div>
                  ) : (
                   <label className={'flex flex-col items-center justify-center h-24 rounded-lg border-2 border-dashed cursor-pointer transition ' + (capturing ? 'border-teal-400 bg-teal-50' : 'border-gray-300 bg-gray-50 hover:border-teal-400 hover:bg-teal-50')}>
                  {capturing ? (
                   <span className="text-teal-600 text-xs font-semibold">Processing...</span>
                  ) : (
                   <>
                  <svg className="w-8 h-8 text-gray-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                   <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
                  </svg>
                  <span className="text-xs text-gray-500 font-medium">Tap to take photo or upload</span>
                  <span className="text-xs text-gray-400 mt-0.5">Opens camera on mobile</span>
                   </>
                  )}
                  <input type="file" accept="image/*" capture="environment" onChange={handleImageCapture} className="hidden" />
                   </label>
                  )}
                   </div>
                  </div>
                  <button onClick={addItem} className="w-full bg-teal-600 text-white py-2 rounded-lg font-semibold hover:bg-teal-700 transition text-sm">+ Add to List</button>
                   </div>
                   {items.length > 0 && (
                  <div className="mb-4">
                   <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Items to Submit ({items.length})</div>
                  <button onClick={() => { if(window.confirm('Clear all saved items?')) { setItems([]); localStorage.removeItem('bpost_pending_expenses'); } }} className="text-xs text-red-400 hover:text-red-600 font-semibold">Clear All</button>
                   </div>
                   <div className="space-y-2">
                  {items.map(item => (
                   <div key={item.id} className="flex items-center justify-between bg-teal-50 border border-teal-200 rounded-lg px-3 py-2">
                  <div className="flex items-center gap-2">
                   {item.receiptImage && (
                  <img src={item.receiptImage} alt="Receipt" className="w-10 h-10 object-cover rounded border border-teal-300 flex-shrink-0" />
                   )}
                   <div>
                  <span className="text-sm font-semibold text-teal-800">{item.category}</span>
                  {item.description && <span className="text-xs text-gray-500 ml-2">— {item.description}</span>}
                  <div className="text-xs text-gray-500">{item.date}</div>
                  {item.dupAck && <div className="text-xs text-amber-700 font-semibold">⚠ Similar to an expense already entered — added anyway</div>}
                   </div>
                  </div>
                  <div className="flex items-center gap-3">
                   <span className="font-bold text-teal-700">{sym}{fmt2(item.amount)}</span>
                   <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-600 font-bold text-lg leading-none">✕</button>
                  </div>
                   </div>
                  ))}
                   </div>
                   <div className="flex items-center justify-between mt-3 px-3 py-2 bg-gray-100 rounded-lg">
                  <span className="text-sm font-semibold text-gray-700">Total</span>
                  <span className="text-lg font-bold text-teal-700">{sym}{fmt2(total)}</span>
                   </div>
                  </div>
                   )}
                   <div className="flex gap-3">
                  <button onClick={submitAll} disabled={saving||items.length===0} className={`flex-1 py-3 rounded-xl font-bold transition ${saving||items.length===0?'bg-gray-200 text-gray-500 cursor-not-allowed':'bg-teal-600 text-white hover:bg-teal-700'}`}>
                   {saving ? 'Submitting...' : `Submit ${items.length > 0 ? items.length + ' Item' + (items.length>1?'s':'') : 'Expenses'}`}
                  </button>
                  <button onClick={onClose} className="px-5 py-3 bg-gray-100 text-gray-600 rounded-xl font-semibold hover:bg-gray-200 transition">Cancel</button>
                   </div>
                  </div>
                   </div>
                  </div>
                );
            };

            const ExpenseManager = ({ onClose, visibleEmployees: visEmp, persistedState, onStateChange, editStore }) => {
                // Filters (tab, branch, employee, date range) are kept in the parent's
                // persisted state — same pattern as the Payroll Report and Financial
                // Adjustments screens — so a periodic background refresh doesn't wipe
                // them out. They only reset when the admin actually closes this manager.
                const mk = (k) => (v) => onStateChange && onStateChange(function(s){return{...s,[k]:typeof v==='function'?v(s[k]):v};});
                const activeTab = persistedState ? persistedState.activeTab : 'all'; const setActiveTab = mk('activeTab');
                const expBranchFilter = persistedState ? persistedState.expBranchFilter : ''; const setExpBranchFilter = mk('expBranchFilter');
                const expEmpFilter = persistedState ? persistedState.expEmpFilter : ''; const setExpEmpFilter = mk('expEmpFilter');
                const [showAddForm, setShowAddForm] = useState(false);
                const [lightboxImage, setLightboxImage] = useState(null);
                const [loadingReceiptId, setLoadingReceiptId] = useState(null);
                // Receipt photos are large, so the list loads without them and each photo is fetched on demand.
                const openReceipt = async function(exp) {
                  if (exp.receiptImage) { setLightboxImage(exp.receiptImage); return; }
                  setLoadingReceiptId(exp.id);
                  try {
                   const data = await apiCall(API_ENDPOINTS.expenses + '/' + exp.id + '/receipt');
                   if (data && data.receiptImage) setLightboxImage(data.receiptImage);
                   else alert('No receipt image is stored for this expense.');
                  } catch (e) { alert('Unable to load the receipt: ' + e.message); }
                  setLoadingReceiptId(null);
                };
                const today = new Date().toISOString().split('T')[0];
                // Default the visible list to the current week (Mon-Sun) so it doesn't keep
                // growing forever as more expenses are added — admin can widen the range anytime.
                const getMonday = function(d) {
                  const dt = new Date(d);
                  const day = dt.getDay(); // 0=Sun..6=Sat
                  const diff = day === 0 ? -6 : 1 - day; // shift back to Monday
                  dt.setDate(dt.getDate() + diff);
                  return dt.toISOString().split('T')[0];
                };
                const getSunday = function(mondayStr) {
                  const dt = new Date(mondayStr);
                  dt.setDate(dt.getDate() + 6);
                  return dt.toISOString().split('T')[0];
                };
                const defaultWeekStart = getMonday(today);
                const defaultWeekEnd = getSunday(defaultWeekStart);
                const expDateFrom = persistedState ? persistedState.expDateFrom : defaultWeekStart; const setExpDateFrom = mk('expDateFrom');
                const expDateTo = persistedState ? persistedState.expDateTo : defaultWeekEnd; const setExpDateTo = mk('expDateTo');
                const showDupOnly = !!(persistedState && persistedState.showDupOnly); const setShowDupOnly = mk('showDupOnly');
                const [addForm, setAddForm] = useState({ employeeId: '', date: today, category: '', description: '', amount: '', currency: '', receiptNote: '', status: 'approved' });
                const [addSaving, setAddSaving] = useState(false);

                // Each expense carries its own currency (an admin can record e.g. a USD expense for a
                // GBP employee). Use the stored currency when valid; otherwise the employee's usual one.
                const expCurOf = function(exp) {
                  if (MULTI_CURRENCIES.indexOf(exp.currency) !== -1) return exp.currency;
                  const em = visEmp.find(function(e){ return e.id === exp.employeeId; });
                  return em ? resolveEmployeeCurrency(em) : 'GBP';
                };
                const sumByCur = function(list) {
                  const t = {};
                  list.forEach(function(e){ const c = expCurOf(e); t[c] = (t[c] || 0) + (e.amount || 0); });
                  return t;
                };
                const fmtByCur = function(t) {
                  const k = Object.keys(t);
                  return k.length ? k.map(function(c){ return getCurrencySymbol(c) + fmt2(t[c]); }).join(' + ') : '0.00';
                };
                const renderCurLines = function(t) {
                  const k = Object.keys(t);
                  if (!k.length) return '0.00';
                  return k.map(function(c){ return <div key={c}>{getCurrencySymbol(c)}{fmt2(t[c])}</div>; });
                };
                const addDefaultCur = addForm.employeeId
                  ? resolveEmployeeCurrency(visEmp.find(function(e){ return e.id === parseInt(addForm.employeeId); }))
                  : 'GBP';

                // Possible duplicates across ALL expenses (not just the filtered view), so a twin dated
                // outside the current date range is still caught.
                const expDupMap = findDuplicateExpenses(expenses.filter(function(e){ return visEmp.some(function(v){ return v.id === e.employeeId; }); }), expCurOf);
                const dupMessage = function(exp, action) {
                  const d = expDupMap[exp.id];
                  const sym0 = getCurrencySymbol(expCurOf(exp));
                  return '⚠ POSSIBLE DUPLICATE\n\n' + exp.employeeName + ' · ' + new Date(exp.date).toLocaleDateString('en-GB') + ' · ' + exp.category + ' · ' + sym0 + fmt2(exp.amount)
                    + '\n\nSimilar expense(s):\n' + d.twins.map(function(t){ return describeExpenseTwin(t, getCurrencySymbol(expCurOf(t.exp))); }).join('\n')
                    + '\n\n' + action + ' this expense anyway?';
                };

                const handleAdminAdd = async () => {
                  if (!addForm.employeeId || !addForm.category || !addForm.amount) {
                   alert('Employee, category and amount are required fields.');
                   return;
                  }
                  // Warn if a similar expense already exists for this employee (same amount/currency and
                  // same date, same receipt, or a close date in the same category).
                  {
                   const probeCur = MULTI_CURRENCIES.indexOf(addForm.currency) !== -1 ? addForm.currency : addDefaultCur;
                   const probe = { id: -1, employeeId: parseInt(addForm.employeeId), date: addForm.date, category: addForm.category, description: addForm.description, amount: parseFloat(addForm.amount), currency: probeCur, receiptNote: addForm.receiptNote, status: 'pending' };
                   const probeMap = findDuplicateExpenses(expenses.filter(function(e){ return e.employeeId === probe.employeeId; }).concat([probe]), function(e){ return e.id === -1 ? probeCur : expCurOf(e); });
                   if (probeMap[-1] && !window.confirm('⚠ A similar expense already exists for this employee:\n\n' + probeMap[-1].twins.map(function(t){ return describeExpenseTwin(t, getCurrencySymbol(expCurOf(t.exp))); }).join('\n') + '\n\nAdd this expense anyway?')) return;
                  }
                  setAddSaving(true);
                  try {
                   const data = await apiCall(API_ENDPOINTS.expenses, {
                  method: 'POST',
                  body: JSON.stringify({
                   employeeId: parseInt(addForm.employeeId),
                   date: addForm.date,
                   category: addForm.category,
                   description: addForm.description,
                   amount: parseFloat(addForm.amount),
                   currency: MULTI_CURRENCIES.indexOf(addForm.currency) !== -1 ? addForm.currency : addDefaultCur,
                   receiptNote: addForm.receiptNote,
                  })
                   });
                   if (data.success) {
                  if (addForm.status !== 'pending') {
                   await apiCall(API_ENDPOINTS.expenses + '/' + data.expense.Id, {
                  method: 'PUT',
                  body: JSON.stringify({ status: addForm.status })
                   });
                  }
                  await loadExpensesFromAPI();
                  setAddForm({ employeeId: '', date: today, category: '', description: '', amount: '', currency: '', receiptNote: '', status: 'approved' });
                  setShowAddForm(false);
                  setActiveTab(addForm.status);
                  alert('The expense has been added successfully.');
                   } else { alert('Unable to complete the request: ' + data.error); }
                  } catch(e) { alert('Unable to complete the request: ' + e.message); }
                  setAddSaving(false);
                };

                // Expenses within the selected branch and date range, before the employee filter is applied.
                // This set drives the Employee dropdown so that only employees who actually have
                // expense claims in the current view are offered for selection.
                const expensesInScope = expenses.filter(function(exp) {
                  if (!visEmp.some(function(e) { return e.id === exp.employeeId; })) return false;
                  if (expBranchFilter) {
                   const emp = employees.find(function(e) { return e.id === exp.employeeId; });
                   if (!emp || !(emp.branches||[]).includes(expBranchFilter)) return false;
                  }
                  if (expDateFrom && exp.date < expDateFrom) return false;
                  if (expDateTo && exp.date > expDateTo) return false;
                  return true;
                });
                const employeeIdsWithExpenses = new Set(expensesInScope.map(function(exp) { return exp.employeeId; }));
                const employeesWithExpenses = visEmp.filter(function(e) {
                  return !e.isAdmin && employeeIdsWithExpenses.has(e.id);
                });
                // If the selected employee no longer has expenses under the current branch/date range,
                // fall back to "All Employees" so the list and the dropdown never disagree.
                const activeEmpFilter = (expEmpFilter && employeeIdsWithExpenses.has(parseInt(expEmpFilter))) ? expEmpFilter : '';

                const baseFiltered = expensesInScope.filter(function(exp) {
                  if (activeEmpFilter && exp.employeeId !== parseInt(activeEmpFilter)) return false;
                  return true;
                });
                const allFiltered = baseFiltered.filter(function(exp) {
                  if (showDupOnly && !expDupMap[exp.id]) return false;
                  return activeTab === 'all' ? true : exp.status === activeTab;
                });
                // Duplicate review summary for what's currently in scope (branch / employee / dates)
                const dupInView = baseFiltered.filter(function(e){ return expDupMap[e.id]; });
                const dupPendingInView = dupInView.filter(function(e){ return e.status === 'pending'; });
                const dupHighInView = dupInView.filter(function(e){ return expDupMap[e.id].level === 'high'; });

                // Summary cards: totals kept separately per currency so e.g. £, € and IQD amounts are
                // never added together into one meaningless number.
                const inScope = function(exp) { return visEmp.some(function(e) { return e.id === exp.employeeId; }); };
                const totalBalanceByCur = sumByCur(expenses.filter(function(exp) { return inScope(exp) && exp.status === 'approved'; }));
                const totalPaidByCur = sumByCur(expenses.filter(function(exp) { return inScope(exp) && exp.status === 'paid'; }));
                const totalPendingByCur = sumByCur(expenses.filter(function(exp) { return inScope(exp) && exp.status === 'pending'; }));

                const [bulkPaying, setBulkPaying] = useState(false);
                // Bulk approve/reject: tick rows, then act on all of them in one go. Avoids the
                // full expense-list reload that handleAction does after every single approval,
                // which is what made one-at-a-time approving so slow.
                const [selectedIds, setSelectedIds] = useState([]);
                const [bulkActing, setBulkActing] = useState(false);
                const selectableRows = allFiltered.filter(function(e){ return e.status === 'pending'; });
                const allSelectableSelected = selectableRows.length > 0 && selectableRows.every(function(e){ return selectedIds.includes(e.id); });
                const toggleSelectAllExp = function() {
                  const ids = selectableRows.map(function(e){ return e.id; });
                  if (allSelectableSelected) setSelectedIds(selectedIds.filter(function(id){ return ids.indexOf(id) === -1; }));
                  else setSelectedIds(Array.from(new Set(selectedIds.concat(ids))));
                };
                const toggleSelectExp = function(id) {
                  setSelectedIds(selectedIds.includes(id) ? selectedIds.filter(function(x){ return x !== id; }) : selectedIds.concat([id]));
                };
                const handleBulkAction = async function(status) {
                  const targets = allFiltered.filter(function(e){ return selectedIds.includes(e.id) && e.status === 'pending'; });
                  if (!targets.length) { alert('No pending expenses have been selected.'); return; }
                  const total = targets.reduce(function(s,e){ return s + (e.amount||0); }, 0);
                  const verb = status === 'approved' ? 'APPROVE' : 'REJECT';
                  const flaggedTargets = targets.filter(function(e){ return expDupMap[e.id]; });
                  if (!window.confirm(verb + ' ' + targets.length + ' selected expense claim(s)?\n\nTotal: ' + fmtByCur(sumByCur(targets))
                    + (status === 'approved' && flaggedTargets.length ? '\n\n⚠ ' + flaggedTargets.length + ' of these ' + (flaggedTargets.length !== 1 ? 'are' : 'is') + ' flagged as possible duplicates (highlighted in the list). Approving them confirms you have checked them.' : ''))) return;
                  setBulkActing(true);
                  let ok = 0;
                  const failedIds = [];
                  // The backend runs on serverless functions with a request timeout, so an
                  // individual call can time out even though the update actually went through.
                  // Retry once per record, and keep any still-failing ones SELECTED so they can
                  // be retried by clicking again — rather than losing track of what didn't apply.
                  for (const exp of targets) {
                   let done = false;
                   for (let attempt = 0; attempt < 2 && !done; attempt++) {
                  try {
                   const data = await apiCall(API_ENDPOINTS.expenses + '/' + exp.id, { method: 'PUT', body: JSON.stringify({ status: status }) });
                   if (data && data.success) { ok++; done = true; }
                  } catch(e) { /* fall through to retry, then record as failed */ }
                   }
                   if (!done) failedIds.push(exp.id);
                  }
                  // Reload ONCE at the end rather than after each record.
                  await loadExpensesFromAPI();
                  setSelectedIds(failedIds);
                  setBulkActing(false);
                  if (failedIds.length) {
                   alert('✅ ' + ok + ' expense(s) ' + status + '.\n\n⚠️ ' + failedIds.length + ' did not complete (server timeout) and are still selected.\nCheck whether they applied, then click the button again to retry just those.');
                  } else {
                   alert('✅ ' + ok + ' expense(s) ' + status + '.');
                  }
                };
                const handleBulkPayApproved = async () => {
                  // Pay every APPROVED expense currently visible under the active filters.
                  const toPay = allFiltered.filter(function(e){ return e.status === 'approved'; });
                  if (!toPay.length) { alert('There are no approved expenses to pay under the current filters.'); return; }
                  const total = toPay.reduce(function(s,e){ return s + (e.amount||0); }, 0);
                  const who = activeEmpFilter ? ((visEmp.find(function(e){return e.id===parseInt(activeEmpFilter);})||{}).firstName + "'s") : "all employees'";
                  const flaggedPay = toPay.filter(function(e){ return expDupMap[e.id]; });
                  if (!window.confirm('Mark ' + toPay.length + ' approved expense(s) for ' + who + ' as PAID?\n\nTotal: ' + fmtByCur(sumByCur(toPay))
                    + (flaggedPay.length ? '\n\n⚠ ' + flaggedPay.length + ' of these ' + (flaggedPay.length !== 1 ? 'are' : 'is') + ' flagged as possible duplicates. Check the highlighted rows first.' : ''))) return;
                  setBulkPaying(true);
                  const paidBy = currentUser.firstName + ' ' + currentUser.lastName;
                  let ok = 0;
                  const payFailed = [];
                  for (const exp of toPay) {
                   let done = false;
                   for (let attempt = 0; attempt < 2 && !done; attempt++) {
                  try {
                   const data = await apiCall(API_ENDPOINTS.expenses + '/' + exp.id, { method: 'PUT', body: JSON.stringify({ status: 'paid', paidBy: paidBy }) });
                   if (data && data.success) { ok++; done = true; }
                  } catch(e) { /* retry once, then record as failed */ }
                   }
                   if (!done) payFailed.push(exp.id);
                  }
                  await loadExpensesFromAPI();
                  setBulkPaying(false);
                  if (payFailed.length) {
                   alert('✅ ' + ok + ' expense(s) marked as paid.\n\n⚠️ ' + payFailed.length + ' did not complete (server timeout). Re-check the Approved tab and run it again for those.');
                  } else {
                   setActiveTab('paid');
                   alert('✅ ' + ok + ' expense(s) marked as paid.');
                  }
                };

                // ---- Edit an existing expense (pending or approved) ----------------------------------------
                const eStore = editStore || {};
                const [editId, setEditIdLocal] = useState(eStore.id || null);
                const [editForm, setEditFormLocal] = useState(eStore.form || {});
                const [editSaving, setEditSaving] = useState(false);
                const openEdit = function(exp) {
                  const f = { date: exp.date, category: exp.category, description: exp.description || '', amount: String(exp.amount), currency: expCurOf(exp), receiptNote: exp.receiptNote || '' };
                  eStore.id = exp.id; eStore.form = f;
                  setEditIdLocal(exp.id); setEditFormLocal(f);
                };
                const updateEdit = function(patch) {
                  const f = Object.assign({}, editForm, patch);
                  eStore.form = f; setEditFormLocal(f);
                };
                const closeEdit = function() { eStore.id = null; eStore.form = {}; setEditIdLocal(null); setEditFormLocal({}); };
                const editingExp = editId ? expenses.find(function(e){ return e.id === editId; }) : null;

                const handleSaveEdit = async function() {
                  const exp = expenses.find(function(e){ return e.id === editId; });
                  if (!exp) { closeEdit(); return; }
                  const amt = parseFloat(editForm.amount);
                  if (!editForm.date || !editForm.category || !(amt > 0)) { alert('Date, category and a valid amount are required fields.'); return; }
                  const cur = MULTI_CURRENCIES.indexOf(editForm.currency) !== -1 ? editForm.currency : expCurOf(exp);
                  const edited = Object.assign({}, exp, { date: editForm.date, category: editForm.category, description: editForm.description || '', amount: amt, currency: cur, receiptNote: editForm.receiptNote || '' });
                  // Would the edited expense now look like a duplicate of another one?
                  const dupAfter = findDuplicateExpenses(expenses.filter(function(e){ return visEmp.some(function(v){ return v.id === e.employeeId; }); }).map(function(e){ return e.id === exp.id ? edited : e; }), expCurOf);
                  if (dupAfter[exp.id] && !window.confirm('⚠ After this change the expense would look like a duplicate:\n\n' + dupAfter[exp.id].twins.map(function(t){ return describeExpenseTwin(t, getCurrencySymbol(expCurOf(t.exp))); }).join('\n') + '\n\nSave the changes anyway?')) return;
                  setEditSaving(true);
                  try {
                   const data = await apiCall(API_ENDPOINTS.expenses + '/' + exp.id, {
                  method: 'PUT',
                  body: JSON.stringify({ date: edited.date, category: edited.category, description: edited.description, amount: edited.amount, currency: edited.currency, receiptNote: edited.receiptNote })
                   });
                   if (!data.success) { alert('Unable to save the changes: ' + (data.error || 'Unknown error')); setEditSaving(false); return; }
                   // Confirm the server really stored the new values (an API that only understands status
                   // changes would answer "success" without applying anything).
                   let applied = true;
                   try {
                  const fresh = await apiCall(API_ENDPOINTS.expenses);
                  const row = fresh && fresh.expenses ? fresh.expenses.find(function(e){ return (e.Id || e.id) === exp.id; }) : null;
                  if (row) applied = String(row.Date || row.date || '').split('T')[0] === edited.date && Math.abs(parseFloat(row.Amount || row.amount || 0) - edited.amount) < 0.005;
                   } catch(e2) { /* verification is best-effort */ }
                   if (applied) closeEdit();
                   await loadExpensesFromAPI();
                   if (applied) alert('The expense has been updated.');
                   else alert('The server accepted the request but did not apply the changes. The expenses update route in the API needs to allow editing date, category, description, amount, currency and receipt reference.');
                  } catch(e) { alert('Unable to save the changes: ' + e.message); }
                  setEditSaving(false);
                };

                const handleAction = async (id, status, extra) => {
                  // Approving or paying something flagged as a possible duplicate needs an explicit decision.
                  if ((status === 'approved' || status === 'paid') && expDupMap[id]) {
                   const ex = expenses.find(function(e){ return e.id === id; });
                   if (ex && !window.confirm(dupMessage(ex, status === 'approved' ? 'Approve' : 'Mark as paid'))) return;
                  }
                  const payload = Object.assign({ status: status }, extra || {});
                  try {
                   const data = await apiCall(API_ENDPOINTS.expenses + '/' + id, { method: 'PUT', body: JSON.stringify(payload) });
                   // Deliberately does NOT switch tabs — jumping to the target tab after each
                   // action broke the flow of working down the Pending list one by one.
                   if (data.success) { await loadExpensesFromAPI(); }
                   else alert('Unable to complete the request: ' + data.error);
                  } catch(e) { alert('Unable to complete the request: ' + e.message); }
                };

                const handleDelete = async (id) => {
                  if (!window.confirm('Delete this expense claim?')) return;
                  try {
                   await apiCall(API_ENDPOINTS.expenses + '/' + id, { method: 'DELETE' });
                   await loadExpensesFromAPI();
                  } catch(e) { alert('Unable to complete the request: ' + e.message); }
                };

                const tabs = ['all', 'pending', 'approved', 'paid', 'rejected'];
                const tabColors = { all: 'text-gray-700 bg-gray-200 border-gray-400', pending: 'text-amber-700 bg-amber-100 border-amber-300', approved: 'text-green-700 bg-green-100 border-green-300', paid: 'text-blue-700 bg-blue-100 border-blue-300', rejected: 'text-red-700 bg-red-100 border-red-300' };

                const getStatusBadgeClass = (status) => {
                  if (status === 'pending') return 'bg-amber-100 text-amber-700';
                  if (status === 'approved') return 'bg-green-100 text-green-700';
                  if (status === 'paid') return 'bg-blue-100 text-blue-700';
                  return 'bg-red-100 text-red-700';
                };

                return (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-50 p-4 overflow-y-auto">
                   {lightboxImage && (
                  <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-[60] p-4" onClick={() => setLightboxImage(null)}>
                   <div className="relative max-w-2xl w-full">
                  <img src={lightboxImage} alt="Receipt" className="w-full rounded-xl shadow-2xl" />
                  <button onClick={() => setLightboxImage(null)} className="absolute top-2 right-2 bg-white text-gray-800 rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg hover:bg-gray-100 shadow">✕</button>
                  <p className="text-center text-gray-400 text-xs mt-2">Click anywhere to close</p>
                   </div>
                  </div>
                   )}
                   {editingExp && (
                  <div className="fixed inset-0 bg-black bg-opacity-60 flex items-start justify-center z-[65] p-4 overflow-y-auto">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg my-8">
                  <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-t-2xl px-6 py-4 flex items-center justify-between">
                   <h3 className="text-lg font-bold text-white">Edit Expense</h3>
                   <button onClick={closeEdit} className="text-white text-xl font-bold leading-none hover:text-indigo-200">✕</button>
                  </div>
                  <div className="p-6">
                   <p className="text-sm text-gray-600 mb-4"><b>{editingExp.employeeName}</b> <span className="text-gray-400">{editingExp.employeeCode}</span> · <span className="capitalize">{editingExp.status}</span> <span className="text-xs text-gray-400">(editing doesn't change the status)</span></p>
                   <div className="grid grid-cols-2 gap-3">
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Date *</label>
                   <input type="date" value={editForm.date || ''} onChange={e => updateEdit({date: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Category *</label>
                   <select value={editForm.category || ''} onChange={e => updateEdit({category: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400">
                  {EXPENSE_CATEGORIES.concat(EXPENSE_CATEGORIES.indexOf(editForm.category) === -1 && editForm.category ? [editForm.category] : []).map(function(cat){ return <option key={cat} value={cat}>{cat}</option>; })}
                   </select>
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Amount *</label>
                   <input type="number" min="0.01" step="0.01" value={editForm.amount || ''} onChange={e => updateEdit({amount: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Currency</label>
                   <select value={editForm.currency || ''} onChange={e => updateEdit({currency: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400">
                  {MULTI_CURRENCIES.map(function(c){ return <option key={c} value={c}>{c} ({getCurrencySymbol(c).trim()})</option>; })}
                   </select>
                  </div>
                  <div className="col-span-2">
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                   <input type="text" value={editForm.description || ''} onChange={e => updateEdit({description: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                  </div>
                  <div className="col-span-2">
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Receipt Ref</label>
                   <input type="text" value={editForm.receiptNote || ''} onChange={e => updateEdit({receiptNote: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                  </div>
                   </div>
                   <div className="flex gap-2 mt-5">
                  <button onClick={handleSaveEdit} disabled={editSaving} className="px-5 py-2 bg-indigo-600 text-white rounded-lg font-semibold text-sm hover:bg-indigo-700 disabled:opacity-50">{editSaving ? 'Saving…' : 'Save Changes'}</button>
                  <button onClick={closeEdit} className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold text-sm hover:bg-gray-300">Cancel</button>
                   </div>
                  </div>
                   </div>
                  </div>
                   )}
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl my-8">
                  <div className="sticky top-0 z-10 bg-gradient-to-r from-teal-600 to-teal-800 rounded-t-2xl px-6 py-4 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                  <Receipt className="w-7 h-7 text-white" />
                  <h2 className="text-xl font-bold text-white">Expense Claims Manager</h2>
                   </div>
                   <div className="flex items-center gap-2">
                  <button onClick={() => setShowAddForm(!showAddForm)} className="bg-white text-teal-700 px-4 py-2 rounded-lg font-semibold hover:bg-teal-50 transition flex items-center gap-2 text-sm">
                   <Receipt className="w-4 h-4" />+ Add Expense
                  </button>
                  <button onClick={onClose} className="bg-teal-700 hover:bg-teal-900 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition">
                   <X className="w-4 h-4" />Close
                  </button>
                   </div>
                  </div>

                  {showAddForm && (
                   <div className="bg-teal-50 border-b border-teal-200 p-6">
                  <h3 className="text-sm font-bold text-teal-800 uppercase tracking-wider mb-4">Add Expense on Behalf of Employee</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Employee *</label>
                  <select value={addForm.employeeId} onChange={e => setAddForm(Object.assign({}, addForm, {employeeId: e.target.value, currency: ''}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-400">
                   <option value="">Select Employee</option>
                   {visEmp.filter(function(e) { return !e.isAdmin; }).map(function(e) { return <option key={e.id} value={e.id}>{e.firstName} {e.lastName}</option>; })}
                  </select>
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Date</label>
                  <input type="date" value={addForm.date} onChange={e => setAddForm(Object.assign({}, addForm, {date: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" />
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Category *</label>
                  <select value={addForm.category} onChange={e => setAddForm(Object.assign({}, addForm, {category: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-400">
                   <option value="">Select Category</option>
                   {EXPENSE_CATEGORIES.map(function(cat) { return <option key={cat} value={cat}>{cat}</option>; })}
                  </select>
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Amount *</label>
                  <input type="number" min="0.01" step="0.01" value={addForm.amount} onChange={e => setAddForm(Object.assign({}, addForm, {amount: e.target.value}))} placeholder="0.00" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" />
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Currency</label>
                  <select value={addForm.currency || addDefaultCur} onChange={e => setAddForm(Object.assign({}, addForm, {currency: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400">
                   {MULTI_CURRENCIES.map(function(c){ return <option key={c} value={c}>{c} ({getCurrencySymbol(c).trim()})</option>; })}
                  </select>
                  {addForm.employeeId && addForm.currency && addForm.currency !== addDefaultCur && (
                   isMultiCurrencyEmployee(visEmp.find(function(e){ return e.id === parseInt(addForm.employeeId); }))
                    ? <p className="text-xs text-amber-600 mt-1">This employee's usual currency is {addDefaultCur}; this expense will be kept in its own currency account.</p>
                    : <p className="text-xs text-amber-600 mt-1">This employee isn't set up for multiple currencies (usual currency {addDefaultCur}), so their accounting balance will add this amount to their {addDefaultCur} total. Enable multi-currency for them to keep it separate.</p>
                  )}
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                  <input value={addForm.description} onChange={e => setAddForm(Object.assign({}, addForm, {description: e.target.value}))} placeholder="e.g. Fuel receipt" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" />
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Receipt Ref</label>
                  <input value={addForm.receiptNote} onChange={e => setAddForm(Object.assign({}, addForm, {receiptNote: e.target.value}))} placeholder="e.g. Receipt #1234" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" />
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Status</label>
                  <select value={addForm.status} onChange={e => setAddForm(Object.assign({}, addForm, {status: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-400">
                   <option value="pending">Pending</option>
                   <option value="approved">Approved</option>
                   <option value="paid">Paid</option>
                  </select>
                   </div>
                  </div>
                  <div className="flex gap-3 mt-4">
                   <button onClick={handleAdminAdd} disabled={addSaving} className={'px-5 py-2 rounded-lg font-semibold text-sm transition ' + (addSaving ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-teal-600 text-white hover:bg-teal-700')}>
                  {addSaving ? 'Saving…' : 'Save Expense'}
                   </button>
                   <button onClick={() => setShowAddForm(false)} className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold text-sm hover:bg-gray-300 transition">Cancel</button>
                  </div>
                   </div>
                  )}

                  <div className="grid grid-cols-3 gap-4 p-6 border-b border-gray-200">
                   <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
                  <p className="text-xs text-amber-600 font-semibold uppercase tracking-wide">Awaiting Approval</p>
                  <div className="text-2xl font-bold text-amber-700 mt-1">{renderCurLines(totalPendingByCur)}</div>
                   </div>
                   <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                  <p className="text-xs text-green-600 font-semibold uppercase tracking-wide">Approved - Unpaid Balance</p>
                  <div className="text-2xl font-bold text-green-700 mt-1">{renderCurLines(totalBalanceByCur)}</div>
                   </div>
                   <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
                  <p className="text-xs text-blue-600 font-semibold uppercase tracking-wide">Total Paid Out</p>
                  <div className="text-2xl font-bold text-blue-700 mt-1">{renderCurLines(totalPaidByCur)}</div>
                   </div>
                  </div>

                  <div className="px-6 pt-4 pb-4 flex items-center gap-4 flex-wrap border-b border-gray-100">
                   <div className="flex gap-2">
                  {tabs.map(function(tab) {
                   const count = baseFiltered.filter(function(e) {
                  return tab === 'all' ? true : e.status === tab;
                   }).length;
                   const isActive = activeTab === tab;
                   return (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                   className={'px-4 py-1.5 rounded-full text-sm font-semibold border capitalize transition ' + (isActive ? tabColors[tab] : 'text-gray-500 bg-gray-100 border-gray-200 hover:bg-gray-200')}>
                   {tab} ({count})
                  </button>
                   );
                  })}
                   </div>
                   <div className="ml-auto flex items-center gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5">
                   <label className="text-xs text-gray-500">From</label>
                   <input type="date" value={expDateFrom} onChange={e => setExpDateFrom(e.target.value)} className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm bg-white focus:outline-none" />
                   <label className="text-xs text-gray-500">To</label>
                   <input type="date" value={expDateTo} onChange={e => setExpDateTo(e.target.value)} className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm bg-white focus:outline-none" />
                   {(expDateFrom !== defaultWeekStart || expDateTo !== defaultWeekEnd) && (
                  <button onClick={function(){ setExpDateFrom(defaultWeekStart); setExpDateTo(defaultWeekEnd); }} className="text-xs text-teal-600 hover:underline font-semibold">This week</button>
                   )}
                   {(expDateFrom || expDateTo) && (
                  <button onClick={function(){ setExpDateFrom(''); setExpDateTo(''); }} className="text-xs text-gray-400 hover:underline">✕ All Dates</button>
                   )}
                  </div>
                  <select value={activeEmpFilter} onChange={e => setExpEmpFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none">
                   <option value="">All Employees</option>
                   {employeesWithExpenses.map(function(e) {
                  return <option key={e.id} value={e.id}>{e.firstName} {e.lastName}</option>;
                   })}
                  </select>
                  {branchList.length > 0 && (
                   <select value={expBranchFilter} onChange={e => setExpBranchFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none">
                  <option value="">All Branches</option>
                  {branchList.map(function(b) { return <option key={b} value={b}>{b}</option>; })}
                   </select>
                  )}
                  {allFiltered.some(function(e){return e.status==='approved';}) && (
                   <button onClick={handleBulkPayApproved} disabled={bulkPaying} className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 flex items-center gap-1.5">
                  {bulkPaying ? 'Paying…' : '💳 Pay All Approved (' + allFiltered.filter(function(e){return e.status==='approved';}).length + ')'}
                   </button>
                  )}
                   </div>
                  </div>
                  {selectedIds.length > 0 && (
                   <div className="bg-teal-50 border-y border-teal-200 px-6 py-3 flex items-center justify-between flex-wrap gap-2">
                  <span className="text-sm font-semibold text-teal-800">{selectedIds.length} selected</span>
                  <div className="flex gap-2">
                   <button onClick={function(){ handleBulkAction('approved'); }} disabled={bulkActing}
                  className="bg-green-600 text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-green-700 disabled:opacity-50">
                  {bulkActing ? 'Working…' : '✓ Approve Selected'}
                   </button>
                   <button onClick={function(){ handleBulkAction('rejected'); }} disabled={bulkActing}
                  className="bg-red-600 text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-red-700 disabled:opacity-50">
                  ✕ Reject Selected
                   </button>
                   <button onClick={function(){ setSelectedIds([]); }}
                  className="bg-white border border-teal-300 text-teal-700 px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-teal-50">
                  Clear
                   </button>
                  </div>
                   </div>
                  )}

                  {dupInView.length > 0 && (
                   <div className={'mx-6 mt-4 rounded-lg border px-4 py-3 text-xs ' + (dupPendingInView.length ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-gray-50 border-gray-200 text-gray-700')}>
                  <div className="flex flex-wrap items-center gap-3">
                   <div className="flex-1" style={{minWidth:'14rem'}}>
                  <p className="font-semibold text-sm">🔍 Duplicate check</p>
                  <p className="mt-0.5">
                   {dupInView.length} expense{dupInView.length !== 1 ? 's' : ''} in this view {dupInView.length !== 1 ? 'look' : 'looks'} like {dupInView.length !== 1 ? 'duplicates' : 'a duplicate'} of another expense from the same employee (same amount and currency).
                   {' '}<b className="text-red-700">{dupHighInView.length} likely (same date or receipt ref)</b>,
                   {' '}<b className="text-amber-700">{dupInView.length - dupHighInView.length} possible (within {EXPENSE_DUP_WINDOW_DAYS} days, same category)</b>.
                   {dupPendingInView.length > 0 ? ' ' + dupPendingInView.length + ' still pending — please check each one, then Approve or Reject.' : ' All of them have already been approved or paid.'}
                  </p>
                   </div>
                   <button onClick={function(){ setShowDupOnly(!showDupOnly); }} className={'px-3 py-1.5 rounded-lg text-xs font-semibold border ' + (showDupOnly ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-amber-800 border-amber-400 hover:bg-amber-100')}>
                  {showDupOnly ? 'Show all rows' : '⚠ Show possible duplicates only'}
                   </button>
                  </div>
                  <p className="mt-2 text-gray-600">
                   <span className="inline-block w-3 h-3 align-middle rounded-sm bg-red-200 border border-red-400"></span> likely duplicate
                   {'   '}
                   <span className="inline-block w-3 h-3 align-middle rounded-sm bg-amber-200 border border-amber-400"></span> possible duplicate
                   {'   ·   '}Rejecting the duplicate clears the flag on the original.
                  </p>
                   </div>
                  )}
                  <div className="p-6">
                   {allFiltered.length === 0 ? (
                  <div className="text-center py-12 text-gray-400">
                   <Receipt className="w-12 h-12 mx-auto mb-3 opacity-40" />
                   <p>{activeTab === 'all' ? 'No expense claims found' : 'No ' + activeTab + ' expense claims found'}</p>
                  </div>
                   ) : (
                  <div className="overflow-x-auto">
                   <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                   <tr>
                  <th className="px-3 py-3 text-left">
                   {selectableRows.length > 0 && <input type="checkbox" checked={allSelectableSelected} onChange={toggleSelectAllExp} className="w-4 h-4" title="Select all pending" />}
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600">Employee</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600">Date</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600">Category</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600">Description</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600">Amount</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600">Receipt</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600">Actions</th>
                   </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                   {allFiltered.map(function(exp) {
                  const expCur = expCurOf(exp);
                  return (
                   <tr key={exp.id} className={(expDupMap[exp.id] && exp.status === 'pending' ? (expDupMap[exp.id].level === 'high' ? 'bg-red-50 hover:bg-red-100 ' : 'bg-amber-50 hover:bg-amber-100 ') : 'hover:bg-gray-50 ') + (selectedIds.includes(exp.id) ? 'bg-teal-50' : '')}>
                  <td className={'px-3 py-3 ' + (expDupMap[exp.id] ? (expDupMap[exp.id].level === 'high' ? 'border-l-4 border-red-400' : 'border-l-4 border-amber-400') : '')}>
                   {exp.status === 'pending' && <input type="checkbox" checked={selectedIds.includes(exp.id)} onChange={function(){ toggleSelectExp(exp.id); }} className="w-4 h-4" />}
                  </td>
                  <td className="px-3 py-3">
                   <div className="font-medium text-gray-800">{exp.employeeName}</div>
                   <div className="text-xs text-gray-500">{exp.employeeCode}</div>
                  </td>
                  <td className="px-3 py-3 text-gray-600 whitespace-nowrap">{new Date(exp.date).toLocaleDateString('en-GB')}</td>
                  <td className="px-3 py-3">
                   <span className="px-2 py-0.5 bg-teal-100 text-teal-700 rounded-full text-xs font-semibold">{exp.category}</span>
                  </td>
                  <td className="px-3 py-3 text-gray-600 max-w-xs">
                   <div className="truncate">{exp.description || ''}</div>
                   {exp.receiptNote && <div className="text-xs text-gray-500 italic whitespace-normal break-words" title="Employee note">Note: {exp.receiptNote}</div>}
                   {expDupMap[exp.id] && (function() {
                  const d = expDupMap[exp.id];
                  const t0 = d.twins[0];
                  return (
                   <div className={'mt-1 inline-block px-1.5 py-0.5 rounded text-xs font-semibold whitespace-normal ' + (d.level === 'high' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-800')}
                    title={'Similar expense(s):\n' + d.twins.map(function(t){ return describeExpenseTwin(t, getCurrencySymbol(expCurOf(t.exp))); }).join('\n')}>
                  ⚠ {d.level === 'high' ? 'Likely duplicate' : 'Possible duplicate'} · {t0.reasons.slice(1).join(', ')} · {new Date(t0.exp.date).toLocaleDateString('en-GB')} {t0.exp.status}{d.twins.length > 1 ? ' +' + (d.twins.length - 1) + ' more' : ''}
                   </div>
                  );
                   })()}
                  </td>
                  <td className="px-3 py-3 font-bold text-gray-800 whitespace-nowrap">{getCurrencySymbol(expCur)}{fmt2(exp.amount)}</td>
                  <td className="px-3 py-3">
                   {exp.receiptImage ? (
                  <img src={exp.receiptImage} alt="Receipt"
                   onClick={() => setLightboxImage(exp.receiptImage)}
                   className="w-12 h-12 object-cover rounded-lg border border-gray-300 hover:opacity-80 transition cursor-zoom-in" title="Click to view full size" />
                   ) : exp.hasReceipt ? (
                  <button onClick={function(){ openReceipt(exp); }} disabled={loadingReceiptId === exp.id} className="px-2 py-1 bg-teal-50 text-teal-700 border border-teal-200 rounded text-xs font-semibold hover:bg-teal-100 disabled:opacity-50">{loadingReceiptId === exp.id ? 'Loading…' : '📎 View receipt'}</button>
                   ) : (
                  <span className="text-gray-400 text-xs">{exp.receiptNote || '—'}</span>
                   )}
                  </td>
                  <td className="px-3 py-3">
                   <div className="flex gap-1.5 flex-wrap">
                  {exp.status === 'pending' && (
                   <button onClick={() => handleAction(exp.id, 'approved')} className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold hover:bg-green-200">Approve</button>
                  )}
                  {exp.status === 'pending' && (
                   <button onClick={() => handleAction(exp.id, 'rejected')} className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-semibold hover:bg-red-200">Reject</button>
                  )}
                  {exp.status === 'approved' && (
                   <button onClick={() => handleAction(exp.id, 'paid', { paidBy: currentUser.firstName + ' ' + currentUser.lastName })} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold hover:bg-blue-200">Mark as Paid</button>
                  )}
                  {(exp.status === 'pending' || exp.status === 'approved') && (
                   <button onClick={() => openEdit(exp)} className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs font-semibold hover:bg-indigo-200">Edit</button>
                  )}
                  {hasPermission('canDeleteAgentCollections') && (
                   <button onClick={() => handleDelete(exp.id)} className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-semibold hover:bg-red-200">Delete</button>
                  )}
                   </div>
                  </td>
                   </tr>
                  );
                   })}
                  </tbody>
                   <tfoot>
                  <tr className="bg-gray-50 border-t-2 border-gray-200 font-bold">
                   <td className="px-3 py-3 text-gray-700" colSpan="5">Total ({allFiltered.length} claim{allFiltered.length!==1?'s':''})</td>
                   <td className="px-3 py-3 text-gray-800">
                  {(function() {
                   // Sum per currency in case the filtered claims span more than one (different
                   // employees' countries) — show each on its own line rather than mixing symbols.
                   const totals = {};
                   allFiltered.forEach(function(exp) {
                  const cur = expCurOf(exp);
                  totals[cur] = (totals[cur] || 0) + (exp.amount || 0);
                   });
                   const keys = Object.keys(totals);
                   if (keys.length === 0) return <span className="text-gray-400 font-normal">—</span>;
                   return keys.map(function(cur) {
                  return <div key={cur}>{getCurrencySymbol(cur)}{fmt2(totals[cur])}</div>;
                   });
                  })()}
                   </td>
                   <td colSpan="2"></td>
                  </tr>
                   </tfoot>
                  </table>
                  </div>
                   )}
                  </div>
                   </div>
                  </div>
                );
            };

            const ExpenseReport = ({ onClose, visibleEmployees: visEmp, persistedState, onStateChange }) => {
                const today = new Date().toISOString().split('T')[0];
                const mk = (k) => (v) => onStateChange && onStateChange(function(s){return{...s,[k]:typeof v==='function'?v(s[k]):v};});
                // Internal modal scroll preservation (see AgentReport for full explanation).
                const modalScrollRef = React.useRef(null);
                const modalScrollY = React.useRef(0);
                const handleModalScroll = (e) => { modalScrollY.current = e.target.scrollTop; };
                React.useLayoutEffect(() => {
                  const el = modalScrollRef.current;
                  if (el && Math.abs(el.scrollTop - modalScrollY.current) > 2) {
                   el.scrollTop = modalScrollY.current;
                  }
                });
                const [receiptView, setReceiptView] = useState(null);
                const [loadingReceiptId, setLoadingReceiptId] = useState(null);
                // Receipt photos are not loaded with the list (they are large); fetch one when asked.
                const openReceipt = async function(exp) {
                  if (exp.receiptImage) { setReceiptView(exp.receiptImage); return; }
                  setLoadingReceiptId(exp.id);
                  try {
                   const data = await apiCall(API_ENDPOINTS.expenses + '/' + exp.id + '/receipt');
                   if (data && data.receiptImage) setReceiptView(data.receiptImage);
                   else alert('No receipt image is stored for this expense.');
                  } catch (e) { alert('Unable to load the receipt: ' + e.message); }
                  setLoadingReceiptId(null);
                };
                const adjAmountRef = React.useRef(null);
                const adjHoursRef = React.useRef(null);
                const adjReasonRef = React.useRef(null);
                const fromDate = persistedState ? persistedState.fromDate : today.slice(0,8)+'01'; const setFromDate = mk('fromDate');
                const toDate = persistedState ? persistedState.toDate : today; const setToDate = mk('toDate');
                const empFilter = persistedState ? persistedState.empFilter : ''; const setEmpFilter = mk('empFilter');
                const branchFilter = persistedState ? persistedState.branchFilter : ''; const setBranchFilter = mk('branchFilter');
                const reportData = persistedState ? persistedState.reportData : null; const setReportData = mk('reportData');

                React.useEffect(function() {
                  const handleEsc = function(e) { if (e.key === 'Escape') onClose(); };
                  window.addEventListener('keydown', handleEsc);
                  return function() { window.removeEventListener('keydown', handleEsc); };
                }, []);

                const generateReport = () => {
                  const filtered = expenses.filter(function(exp) {
                   if (!visEmp.some(function(e) { return e.id === exp.employeeId; })) return false;
                   if (empFilter && exp.employeeId !== parseInt(empFilter)) return false;
                   if (branchFilter) {
                  const emp = employees.find(function(e) { return e.id === exp.employeeId; });
                  if (!emp || !(emp.branches||[]).includes(branchFilter)) return false;
                   }
                   return exp.date >= fromDate && exp.date <= toDate;
                  });
                  const byEmployee = {};
                  filtered.forEach(function(exp) {
                   if (!byEmployee[exp.employeeId]) {
                  byEmployee[exp.employeeId] = { employeeId: exp.employeeId, employeeName: exp.employeeName, employeeCode: exp.employeeCode, items: [], totalPending: 0, totalApproved: 0, totalPaid: 0, totalRejected: 0 };
                   }
                   byEmployee[exp.employeeId].items.push(exp);
                   if (exp.status === 'pending') byEmployee[exp.employeeId].totalPending += exp.amount;
                   else if (exp.status === 'approved') byEmployee[exp.employeeId].totalApproved += exp.amount;
                   else if (exp.status === 'paid') byEmployee[exp.employeeId].totalPaid += exp.amount;
                   else if (exp.status === 'rejected') byEmployee[exp.employeeId].totalRejected += exp.amount;
                  });
                  setReportData(Object.values(byEmployee));
                };

                const exportCSV = () => {
                  if (!reportData) return;
                  let csv = 'Employee,ID,Date,Category,Description,Amount,Currency,Status,Receipt Ref\n';
                  reportData.forEach(function(row) {
                   row.items.forEach(function(exp) {
                  csv += '"' + row.employeeName + '","' + row.employeeCode + '","' + exp.date + '","' + exp.category + '","' + (exp.description||'') + '",' + exp.amount.toFixed(2) + ',"' + exp.currency + '","' + exp.status + '","' + (exp.receiptNote||'') + '"\n';
                   });
                  });
                  const blob = new Blob([csv], { type: 'text/csv' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url; a.download = 'expense_report_' + fromDate + '_' + toDate + '.csv'; a.click();
                };

                // Opens a print-ready (PDF-capable) copy of the report in a new window.
                const printReport = function() {
                  if (!reportData || reportData.length === 0) { alert('Generate a report first.'); return; }
                  const esc = escHtmlNote;
                  const fmtD = function(d) { return new Date(d).toLocaleDateString('en-GB'); };
                  const stColor = { pending:'#b45309', approved:'#15803d', paid:'#1d4ed8', rejected:'#b91c1c' };
                  const branchTxt = branchFilter || 'All Branches';
                  const empTxt = empFilter ? ((visEmp.find(function(e){ return e.id === parseInt(empFilter); }) || {}).firstName || '') + ' ' + ((visEmp.find(function(e){ return e.id === parseInt(empFilter); }) || {}).lastName || '') : 'All Employees';
                  let dupTotal = 0;
                  const sections = reportData.map(function(row) {
                   const rowTotal = row.items.filter(function(e){ return e.status !== 'rejected'; }).reduce(function(a,e){ return a + e.amount; }, 0);
                   const _re = visEmp.find(function(e){ return e.id === row.employeeId || e.employeeId === row.employeeCode; });
                   const rs = getCurrencySymbol(_re ? resolveEmployeeCurrency(_re) : ((row.items[0] && row.items[0].currency) || 'GBP'));
                   const sums = [];
                   if (row.totalPending > 0) sums.push('Pending: ' + curTotals(row.items, function(e){return e.status==='pending';}));
                   if (row.totalApproved > 0) sums.push('Approved: ' + curTotals(row.items, function(e){return e.status==='approved';}));
                   if (row.totalPaid > 0) sums.push('Paid: ' + curTotals(row.items, function(e){return e.status==='paid';}));
                   if (row.totalRejected > 0) sums.push('Rejected: ' + curTotals(row.items, function(e){return e.status==='rejected';}));
                   const body = row.items.map(function(exp) {
                  const d = reportDupMap[exp.id];
                  if (d) dupTotal++;
                  return '<tr' + (d ? ' class="dup"' : '') + '>'
                   + '<td class="nw">' + fmtD(exp.date) + '</td>'
                   + '<td>' + esc(exp.category) + '</td>'
                   + '<td dir="auto">' + esc(exp.description || '') + (d ? '<div class="dflag">&#9888; ' + (d.level === 'high' ? 'Likely duplicate' : 'Possible duplicate') + '</div>' : '') + '</td>'
                   + '<td dir="auto">' + esc(exp.receiptNote || '') + '</td>'
                   + '<td class="c">' + ((exp.hasReceipt || exp.receiptImage) ? 'Yes' : '&mdash;') + '</td>'
                   + '<td class="r b nw">' + getCurrencySymbol(reportCurOf(exp)) + fmt2(exp.amount) + '</td>'
                   + '<td class="c b" style="color:' + (stColor[exp.status] || '#374151') + ';text-transform:capitalize">' + esc(exp.status) + '</td>'
                   + '</tr>';
                   }).join('');
                   return '<div class="emp"><div class="emph"><span><b>' + esc(row.employeeName) + '</b> <span class="mut">' + esc(row.employeeCode || '') + '</span></span><span class="mut">' + sums.join(' &nbsp;·&nbsp; ') + '</span></div>'
                   + '<table><thead><tr><th>Date</th><th>Category</th><th>Description</th><th>Notes</th><th class="c">Receipt</th><th class="r">Amount</th><th class="c">Status</th></tr></thead><tbody>'
                   + body
                   + '<tr class="tot"><td colspan="5" class="r">TOTAL (excluding rejected)</td><td class="r nw">' + curTotals(row.items, notRejected).split(' + ').join('<br>') + '</td><td></td></tr>'
                   + '</tbody></table></div>';
                  }).join('');
                  const html = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Expense Report ' + esc(fromDate) + ' to ' + esc(toDate) + '</title><style>'
                   + '@page{size:A4 landscape;margin:12mm}'
                   + '*{box-sizing:border-box}body{font-family:Arial,"Segoe UI",Tahoma,sans-serif;color:#1f2937;font-size:11px;margin:0}'
                   + 'h1{font-size:20px;margin:0}.top{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #0d9488;padding-bottom:8px;margin-bottom:10px}'
                   + '.mut{color:#6b7280}.meta{font-size:11px;text-align:right;line-height:1.5}'
                   + '.grand{background:#f0fdfa;border:1px solid #99f6e4;border-radius:6px;padding:8px 12px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center}'
                   + '.grand b{font-size:18px;color:#0f766e}'
                   + '.emp{margin-bottom:14px}.emph{background:#f3f4f6;padding:6px 8px;display:flex;justify-content:space-between;border:1px solid #e5e7eb;border-bottom:0;font-size:12px}'
                   + 'table{width:100%;border-collapse:collapse;border:1px solid #e5e7eb}th{background:#0d9488;color:#fff;padding:5px 6px;text-align:left;font-size:10px}'
                   + 'td{padding:4px 6px;border-top:1px solid #e5e7eb;vertical-align:top}tr{page-break-inside:avoid}thead{display:table-header-group}'
                   + '.r{text-align:right}.c{text-align:center}.b{font-weight:bold}.nw{white-space:nowrap}'
                   + 'tr.dup td{background:#fef2f2}.dflag{color:#b91c1c;font-size:9px;font-weight:bold;margin-top:2px}'
                   + 'tr.tot td{background:#f9fafb;font-weight:bold;border-top:2px solid #9ca3af}'
                   + '.footer{margin-top:10px;font-size:9px;color:#9ca3af;text-align:center}'
                   + '</style></head><body>'
                   + '<div class="top"><div><h1>Expense Report</h1><div class="mut">B-Post Employee Management System</div></div>'
                   + '<div class="meta"><div><b>Period:</b> ' + fmtD(fromDate) + ' &ndash; ' + fmtD(toDate) + '</div><div><b>Branch:</b> ' + esc(branchTxt) + '</div><div><b>Employee:</b> ' + esc(empTxt.trim()) + '</div></div></div>'
                   + '<div class="grand"><span>TOTAL EXPENSES (excluding rejected)</span><b>' + (curTotals(reportData.reduce(function(a,r){ return a.concat(r.items); }, []), notRejected) || (grandSym + '0.00')) + '</b></div>'
                   + sections
                   + (dupTotal > 0 ? '<div class="mut" style="margin-top:6px">&#9888; ' + dupTotal + ' expense' + (dupTotal !== 1 ? 's are' : ' is') + ' flagged as a possible duplicate (shaded red) and should be reviewed.</div>' : '')
                   + '<div class="footer">Printed ' + new Date().toLocaleString('en-GB') + '</div>'
                   + '</body></html>';
                  const w = window.open('', '_blank');
                  if (!w) { alert('The print window was blocked. Please allow pop-ups for this site and try again.'); return; }
                  w.document.write(html);
                  w.document.close();
                  setTimeout(function(){ w.focus(); w.print(); }, 500);
                };

                const getStatusBadgeClass = function(status) {
                  if (status === 'pending') return 'bg-amber-100 text-amber-700';
                  if (status === 'approved') return 'bg-green-100 text-green-700';
                  if (status === 'paid') return 'bg-blue-100 text-blue-700';
                  return 'bg-red-100 text-red-700';
                };

                // Possible duplicates (same employee, amount and currency; same date/receipt, or close date + category)
                const reportCurOf = function(e) {
                  const em = visEmp.find(function(v){ return v.id === e.employeeId; });
                  return MULTI_CURRENCIES.indexOf(e.currency) !== -1 ? e.currency : (em ? resolveEmployeeCurrency(em) : 'GBP');
                };
                const reportDupMap = findDuplicateExpenses(expenses.filter(function(e){ return visEmp.some(function(v){ return v.id === e.employeeId; }); }), reportCurOf);
                const reportDupCount = reportData ? reportData.reduce(function(n, r){ return n + r.items.filter(function(e){ return reportDupMap[e.id]; }).length; }, 0) : 0;

                // Totals per currency (an employee can have expenses in several currencies).
                const curTotals = function(items, pred) {
                  const by = {};
                  items.forEach(function(e) { if (pred && !pred(e)) return; const c = reportCurOf(e); by[c] = (by[c] || 0) + (parseFloat(e.amount) || 0); });
                  const keys = MULTI_CURRENCIES.filter(function(c){ return by[c] !== undefined; });
                  return keys.map(function(c){ return getCurrencySymbol(c) + fmt2(by[c]); }).join(' + ');
                };
                const notRejected = function(e) { return e.status !== 'rejected'; };
                const grandTotal = reportData ? reportData.reduce(function(s,r) {
                  return s + r.items.filter(function(e) { return e.status !== 'rejected'; }).reduce(function(ss,e) { return ss+e.amount; }, 0);
                }, 0) : 0;
                // Grand-total currency: from the employee/branch filter, or the report set if uniform.
                const grandSym = (function() {
                  if (empFilter) { return getCurrencySymbol(resolveEmployeeCurrency(visEmp.find(function(e){return e.id===parseInt(empFilter);}))); }
                  if (!reportData || reportData.length === 0) return getCurrencySymbol('GBP');
                  const curs = new Set(reportData.map(function(r){ const em = visEmp.find(function(e){return e.id===r.employeeId;}); return em ? resolveEmployeeCurrency(em) : ((r.items[0] && r.items[0].currency) || 'GBP'); }));
                  return curs.size === 1 ? getCurrencySymbol(Array.from(curs)[0]) : '';
                })();

                return (
                  <div ref={modalScrollRef} onScroll={handleModalScroll} className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-50 p-4 overflow-y-auto">
                   {receiptView && (
                  <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-[60] p-4" onClick={function(){ setReceiptView(null); }}>
                   <div className="relative max-w-3xl max-h-full">
                  <button onClick={function(){ setReceiptView(null); }} className="absolute top-2 right-2 bg-white text-gray-800 rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg hover:bg-gray-100 shadow">✕</button>
                  <img src={receiptView} alt="Receipt" className="max-h-[90vh] max-w-full rounded-lg" onClick={function(e){ e.stopPropagation(); }} />
                   </div>
                  </div>
                   )}
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl my-8">
                  <div className="sticky top-0 z-10 bg-white rounded-t-2xl p-6 border-b border-gray-200 flex justify-between items-center">
                   <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                  <Receipt className="w-7 h-7 text-teal-600" />
                  Expense Report
                   </h2>
                   <button onClick={onClose} className="bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-600 px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition">
                  <X className="w-4 h-4" />Close
                   </button>
                  </div>
                  <div className="p-6 border-b border-gray-200 flex flex-wrap gap-3 items-end">
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Start Date</label>
                  <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">End Date</label>
                  <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Branch</label>
                  <select value={branchFilter} onChange={e => setBranchFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white">
                   <option value="">All Branches</option>
                   {branchList.map(function(b) { return <option key={b} value={b}>{b}</option>; })}
                  </select>
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Employee</label>
                  <SearchableSelect value={empFilter} onChange={function(v) { setEmpFilter(String(v)); }} placeholder="All Employees" searchPlaceholder="Search employee name…"
                   options={[{value:'',label:'All Employees'}].concat(visEmp.filter(function(e) {
                   return !e.isAdmin && (!branchFilter || (e.branches||[]).includes(branchFilter));
                   }).map(function(e) { var nm=(e.firstName||'')+' '+(e.lastName||''); return {value:String(e.id), label:nm, search:nm}; }))} />
                   </div>
                   <button onClick={generateReport} className="bg-teal-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-teal-700 transition text-sm">Generate Report</button>
                   {reportData && (
                  <button onClick={exportCSV} className="bg-green-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-green-700 transition text-sm">Export CSV</button>
                   )}
                   {reportData && reportData.length > 0 && (
                  <button onClick={printReport} className="bg-red-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-red-700 transition text-sm">🖨 Print / PDF</button>
                   )}
                  </div>
                  <div className="p-6">
                   {!reportData ? (
                  <div className="text-center py-16 text-gray-400">
                   <Receipt className="w-16 h-16 mx-auto mb-4 opacity-30" />
                   <p>Select a date range and click Generate Report</p>
                  </div>
                   ) : reportData.length === 0 ? (
                  <div className="text-center py-16 text-gray-400">
                   <p>No expenses found for this period</p>
                  </div>
                   ) : (
                  <div className="space-y-6">
                   <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 text-center mb-6">
                  <p className="text-xs text-teal-600 font-semibold uppercase">Total Expenses ({fromDate} to {toDate})</p>
                  <p className="text-3xl font-bold text-teal-700 mt-1">{curTotals(reportData.reduce(function(a,r){ return a.concat(r.items); }, []), notRejected) || (grandSym + '0.00')}</p>
                   </div>
                   {reportDupCount > 0 && (
                  <div className="bg-amber-50 border border-amber-300 text-amber-900 rounded-lg px-4 py-3 text-xs">
                   <p className="font-semibold text-sm">🔍 {reportDupCount} expense{reportDupCount !== 1 ? 's' : ''} in this report may be duplicate{reportDupCount !== 1 ? 's' : ''}</p>
                   <p className="mt-0.5">Same employee, amount and currency, and either the same date / receipt ref (red) or within {EXPENSE_DUP_WINDOW_DAYS} days in the same category (amber). Review and approve or reject them in the Expense Claims Manager.</p>
                  </div>
                   )}
                   {reportData.map(function(row, idx) {
                  const rowTotal = row.items.filter(function(e) { return e.status !== 'rejected'; }).reduce(function(s,e) { return s+e.amount; }, 0);
                  const _rowEmp = visEmp.find(function(e){ return e.id === row.employeeId || e.employeeId === row.employeeCode; });
                  const rowSym = getCurrencySymbol(_rowEmp ? resolveEmployeeCurrency(_rowEmp) : ((row.items[0] && row.items[0].currency) || 'GBP'));
                  return (
                   <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden">
                  <div className="bg-gray-50 px-5 py-3 flex justify-between items-center flex-wrap gap-2">
                   <div>
                  <span className="font-bold text-gray-800">{row.employeeName}</span>
                  <span className="text-gray-500 text-sm ml-2">{row.employeeCode}</span>
                   </div>
                   <div className="flex gap-4 text-xs flex-wrap">
                  {row.totalPending > 0 && <span className="text-amber-600 font-semibold">Pending: {curTotals(row.items, function(e){return e.status==='pending';})}</span>}
                  {row.totalApproved > 0 && <span className="text-green-600 font-semibold">Approved: {curTotals(row.items, function(e){return e.status==='approved';})}</span>}
                  {row.totalPaid > 0 && <span className="text-blue-600 font-semibold">Paid: {curTotals(row.items, function(e){return e.status==='paid';})}</span>}
                  {row.totalRejected > 0 && <span className="text-red-400 font-semibold">Rejected: {curTotals(row.items, function(e){return e.status==='rejected';})}</span>}
                   </div>
                  </div>
                  <table className="w-full text-sm">
                   <thead>
                  <tr className="bg-gray-50 border-t border-gray-200">
                   <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500">Date</th>
                   <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500">Category</th>
                   <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500">Description</th>
                   <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500">Notes</th>
                   <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500">Receipt</th>
                   <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500">Amount</th>
                   <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500">Status</th>
                  </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100">
                  {row.items.map(function(exp) {
                   return (
                  <tr key={exp.id} className={reportDupMap[exp.id] ? (reportDupMap[exp.id].level === 'high' ? 'bg-red-50' : 'bg-amber-50') : 'hover:bg-gray-50'}>
                   <td className={'px-4 py-2 text-gray-600 whitespace-nowrap ' + (reportDupMap[exp.id] ? (reportDupMap[exp.id].level === 'high' ? 'border-l-4 border-red-400' : 'border-l-4 border-amber-400') : '')}>{new Date(exp.date).toLocaleDateString('en-GB')}</td>
                   <td className="px-4 py-2">
                  <span className="px-2 py-0.5 bg-teal-100 text-teal-700 rounded-full text-xs font-semibold">{exp.category}</span>
                   </td>
                   <td className="px-4 py-2 text-gray-600">
                  {exp.description || ''}
                  {reportDupMap[exp.id] && (function() {
                   const d = reportDupMap[exp.id];
                   const t0 = d.twins[0];
                   return (
                  <div className={'mt-1 inline-block px-1.5 py-0.5 rounded text-xs font-semibold ' + (d.level === 'high' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-800')}
                   title={'Similar expense(s):\n' + d.twins.map(function(t){ return describeExpenseTwin(t, getCurrencySymbol(reportCurOf(t.exp))); }).join('\n')}>
                   ⚠ {d.level === 'high' ? 'Likely duplicate' : 'Possible duplicate'} · {t0.reasons.slice(1).join(', ')} · {new Date(t0.exp.date).toLocaleDateString('en-GB')} {t0.exp.status}{d.twins.length > 1 ? ' +' + (d.twins.length - 1) + ' more' : ''}
                  </div>
                   );
                  })()}
                   </td>
                   <td className="px-4 py-2 text-xs text-gray-600 whitespace-normal break-words max-w-xs">{exp.receiptNote || <span className="text-gray-300">—</span>}</td>
                   <td className="px-4 py-2">{(exp.hasReceipt || exp.receiptImage) ? <button onClick={function(){ openReceipt(exp); }} disabled={loadingReceiptId === exp.id} className="px-2 py-1 bg-teal-50 text-teal-700 border border-teal-200 rounded text-xs font-semibold hover:bg-teal-100 disabled:opacity-50 whitespace-nowrap">{loadingReceiptId === exp.id ? 'Loading…' : '📎 View receipt'}</button> : <span className="text-gray-300">—</span>}</td>
                   <td className="px-4 py-2 font-bold text-gray-800 whitespace-nowrap">{getCurrencySymbol(reportCurOf(exp))}{fmt2(exp.amount)}</td>
                   <td className="px-4 py-2">
                  <span className={'px-2 py-0.5 rounded-full text-xs font-semibold capitalize ' + getStatusBadgeClass(exp.status)}>{exp.status}</span>
                   </td>
                  </tr>
                   );
                  })}
                  <tr className="bg-gray-50 font-bold border-t-2 border-gray-300">
                   <td colSpan="5" className="px-4 py-2 text-right text-gray-700">TOTAL</td>
                   <td className="px-4 py-2 text-gray-800">{curTotals(row.items, notRejected).split(' + ').map(function(t,i){ return <div key={i}>{t}</div>; })}</td>
                   <td></td>
                  </tr>
                   </tbody>
                  </table>
                   </div>
                  );
                   })}
                  </div>
                   )}
                  </div>
                   </div>
                  </div>
                );
            };

            const AgentCollectionForm = ({ onClose }) => {
                const today = new Date().toISOString().split('T')[0];
                // Dropdowns/date as controlled (selection events only); text/number as uncontrolled refs
                const [agentId, setAgentId] = useState('');
                const [date, setDate] = useState(today);
                const fromSuffixRef = React.useRef(null);
                const toSuffixRef = React.useRef(null);
                const amountCollectedRef = React.useRef(null);
                const amountPaidRef = React.useRef(null);
                const bankAmountRef = React.useRef(null);
                const notesRef = React.useRef(null);
                const [saving, setSaving] = useState(false);
                const myEmpRecCol = employees.find(e => e.id === currentUser.id) || currentUser;
                const multiCurCol = isMultiCurrencyEmployee(myEmpRecCol);
                const defaultCurCol = resolveEmployeeCurrency(myEmpRecCol);
                const [colCurrency, setColCurrency] = useState(defaultCurCol);
                const sym = getCurrencySymbol(multiCurCol ? colCurrency : resolveEmployeeCurrency(currentUser));

                const selectedAgent = myAgents.find(function(a) { return a.id === parseInt(agentId); });

                const todayCollections = agentCollections.filter(function(c) {
                  return c.employeeId === currentUser.id && c.date === date;
                });

                const handleSubmit = async function() {
                  const collected = amountCollectedRef.current ? amountCollectedRef.current.value : '';
                  if (!agentId || !collected) { alert('Agent and amount collected are required fields.'); return; }
                  setSaving(true);
                  try {
                   const fromSuffix = fromSuffixRef.current ? fromSuffixRef.current.value : '';
                   const toSuffix = toSuffixRef.current ? toSuffixRef.current.value : '';
                   const fromCode = selectedAgent ? selectedAgent.agentCode + fromSuffix : fromSuffix;
                   const toCode = selectedAgent ? selectedAgent.agentCode + toSuffix : toSuffix;
                   const data = await apiCall(API_ENDPOINTS.agentCollections, {
                  method: 'POST',
                  body: JSON.stringify({
                   agentId: parseInt(agentId),
                   date: date,
                   fromCode: fromCode,
                   toCode: toCode,
                   amountCollected: parseFloat(collected) || 0,
                   amountPaid: parseFloat(amountPaidRef.current ? amountPaidRef.current.value : '') || 0,
                   bankAmount: parseFloat(bankAmountRef.current ? bankAmountRef.current.value : '') || 0,
                   boxesQty: 0,
                   currency: multiCurCol ? colCurrency : resolveEmployeeCurrency(currentUser),
                   notes: notesRef.current ? notesRef.current.value : ''
                  })
                   });
                   if (data.success) {
                  await loadAgentCollectionsFromAPI();
                  if (fromSuffixRef.current) fromSuffixRef.current.value = '';
                  if (toSuffixRef.current) toSuffixRef.current.value = '';
                  if (amountCollectedRef.current) amountCollectedRef.current.value = '';
                  if (amountPaidRef.current) amountPaidRef.current.value = '';
                  if (bankAmountRef.current) bankAmountRef.current.value = '';
                  if (notesRef.current) notesRef.current.value = '';
                  alert('The collection record has been saved.');
                   } else alert('Unable to save the collection record: ' + data.error);
                  } catch(e) { alert('Unable to save the collection record: ' + e.message); }
                  setSaving(false);
                };

                const handleDelete = async function(id) {
                  if (!window.confirm('Delete this collection record?')) return;
                  try {
                   await apiCall(API_ENDPOINTS.agentCollections + '/' + id, { method: 'DELETE' });
                   await loadAgentCollectionsFromAPI();
                  } catch(e) { alert('Unable to delete the collection record: ' + e.message); }
                };

                const fc = 'w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-400';

                return (
                  <div className="fixed inset-0 bg-black bg-opacity-60 flex items-start justify-center z-50 p-4 overflow-y-auto">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl my-8">
                  <div className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-t-2xl px-6 py-5 flex items-center justify-between">
                   <div className="flex items-center gap-3"><Truck className="w-6 h-6 text-white" /><h2 className="text-xl font-bold text-white">Agent Collection</h2></div>
                   <button onClick={onClose} className="text-orange-200 hover:text-white text-2xl font-bold">X</button>
                  </div>
                  <div className="p-6">
                   <div className="grid grid-cols-1 gap-3 mb-4">
                  <div className="grid grid-cols-2 gap-3">
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Agent *</label>
                  <select value={agentId} onChange={function(e) { setAgentId(e.target.value); }} className={fc + ' bg-white'}>
                   <option value="">Select Agent</option>
                   {myAgents.map(function(a) { return <option key={a.id} value={a.id}>{a.agentCode} — {a.city}</option>; })}
                  </select>
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Date</label>
                  <input type="date" value={date} onChange={function(e) { setDate(e.target.value); }} className={fc} />
                   </div>
                  </div>
                  {multiCurCol && (
                   <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
                  <label className="block text-xs font-semibold text-indigo-800 mb-1">Collected in currency *</label>
                  <select value={colCurrency} onChange={function(e){ setColCurrency(e.target.value); }} className={fc}>
                   {MULTI_CURRENCIES.map(function(c){ return <option key={c} value={c}>{getCurrencySymbol(c)} {c}</option>; })}
                  </select>
                  <p className="text-[11px] text-indigo-600 mt-1">This collection will be added to your {colCurrency} account.</p>
                   </div>
                  )}
                  {selectedAgent && (
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">From Code</label>
                   <div className="flex items-center">
                  <span className="px-3 py-2 bg-orange-100 text-orange-700 font-bold rounded-l-lg border border-r-0 border-gray-300 text-sm whitespace-nowrap">{selectedAgent.agentCode}</span>
                  <input ref={fromSuffixRef} defaultValue="" placeholder="33" className="flex-1 min-w-0 px-3 py-2 border border-gray-300 rounded-r-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
                   </div>
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">To Code</label>
                   <div className="flex items-center">
                  <span className="px-3 py-2 bg-orange-100 text-orange-700 font-bold rounded-l-lg border border-r-0 border-gray-300 text-sm whitespace-nowrap">{selectedAgent.agentCode}</span>
                  <input ref={toSuffixRef} defaultValue="" placeholder="38" className="flex-1 min-w-0 px-3 py-2 border border-gray-300 rounded-r-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
                   </div>
                  </div>
                   </div>
                  )}
                  <div className="grid grid-cols-2 gap-3">
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Collected Cash ({sym}) *</label>
                  <input type="number" min="0" step="0.01" ref={amountCollectedRef} defaultValue="" placeholder="0.00" className={fc} />
                   </div>
                   <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Paid to Agent ({sym})</label>
                  <input type="number" min="0" step="0.01" ref={amountPaidRef} defaultValue="" placeholder="0.00" className={fc} />
                   </div>
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">
                  Bank Transfer ({sym})
                  <span className="ml-1 text-blue-500 font-normal text-xs">— paid directly to company bank, not included in your cash accounting</span>
                   </label>
                   <input type="number" min="0" step="0.01" ref={bankAmountRef} defaultValue="" placeholder="0.00" className={fc} />
                  </div>
                  <div>
                   <label className="block text-xs font-semibold text-gray-600 mb-1">Notes</label>
                   <input ref={notesRef} defaultValue="" className={fc} placeholder="Optional notes" />
                  </div>
                   </div>
                   <button onClick={handleSubmit} disabled={saving} className={'w-full py-3 rounded-xl font-bold transition mb-6 ' + (saving ? 'bg-gray-300 text-gray-500' : 'bg-orange-600 text-white hover:bg-orange-700')}>
                  {saving ? 'Saving...' : 'Save Collection Record'}
                   </button>

                   {todayCollections.length > 0 && (
                  <div>
                   <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Today's Records</p>
                   <div className="space-y-2">
                  {todayCollections.map(function(col) {
                   const colSym = getCurrencySymbol(col.currency || defaultCurCol);
                   return (
                  <div key={col.id} className="bg-orange-50 border border-orange-200 rounded-lg px-4 py-2.5 flex items-center justify-between">
                   <div>
                  <span className="font-bold text-orange-700">{col.agentCode}</span>
                  <span className="text-gray-500 text-xs ml-2">{col.fromCode} to {col.toCode}</span>
                   </div>
                   <div className="flex items-center gap-3 text-sm">
                  <span className="text-green-600 font-bold">+{colSym}{fmt2(col.amountCollected)}</span>
                  {col.amountPaid > 0 && <span className="text-red-500 font-semibold">-{colSym}{fmt2(col.amountPaid)}</span>}
                  {col.bankAmount > 0 && <span className="text-blue-600 font-semibold">Bank:{colSym}{fmt2(col.bankAmount)}</span>}
                  <button onClick={function() { handleDelete(col.id); }} className="text-red-400 hover:text-red-600 font-bold">X</button>
                   </div>
                  </div>
                   );
                  })}
                  <div className="flex justify-between px-4 py-2 bg-gray-100 rounded-lg text-sm font-bold">
                   <span>Today's Total</span>
                   <span className="text-green-700">
                   {(function() {
                  // Group today's totals by currency in case more than one was used today,
                  // rather than mixing them under a single (wrong) symbol.
                  const byCur = {};
                  todayCollections.forEach(function(c) {
                   const cur = c.currency || defaultCurCol;
                   if (!byCur[cur]) byCur[cur] = { cash: 0, bank: 0 };
                   byCur[cur].cash += c.amountCollected;
                   byCur[cur].bank += (c.bankAmount || 0);
                  });
                  return Object.keys(byCur).map(function(cur) {
                   const s = getCurrencySymbol(cur);
                   const t = byCur[cur];
                   return (
                  <span key={cur} className="mr-3">
                   {s}{fmt2(t.cash)} cash
                   {t.bank > 0 && <span className="text-blue-600 ml-1">+ {s}{fmt2(t.bank)} bank</span>}
                  </span>
                   );
                  });
                   })()}
                   </span>
                  </div>
                   </div>
                  </div>
                   )}
                  </div>
                   </div>
                  </div>
                );
            };

            const EmployeeAccounting = ({ onClose, visibleEmployees: visEmp, persistedState, onStateChange }) => {
                const today = new Date().toISOString().split('T')[0];
                // Internal modal scroll preservation (see AgentReport for full explanation).
                const modalScrollRef = React.useRef(null);
                const modalScrollY = React.useRef(0);
                const handleModalScroll = (e) => { modalScrollY.current = e.target.scrollTop; };
                React.useLayoutEffect(() => {
                  const el = modalScrollRef.current;
                  if (el && Math.abs(el.scrollTop - modalScrollY.current) > 2) {
                   el.scrollTop = modalScrollY.current;
                  }
                });
                // Use persisted state from parent so remounts don't wipe the report
                const empId = persistedState ? persistedState.empId : '';
                const setEmpId = (v) => onStateChange && onStateChange(function(s) { return {...s, empId: typeof v === 'function' ? v(s.empId) : v}; });
                const fromDate = persistedState ? persistedState.fromDate : today.slice(0,8)+'01';
                const setFromDate = (v) => onStateChange && onStateChange(function(s) { return {...s, fromDate: typeof v === 'function' ? v(s.fromDate) : v}; });
                // Grey out dates up to and including the employee's last settlement — a new period
                // must start the day after, so it can never overlap a period already settled.
                const empLastSettleDate = empId ? (function() {
                  const settles = financialAdjustments.filter(function(a){ return a.employeeId === parseInt(empId) && a.type === 'acct_settle'; });
                  if (!settles.length) return null;
                  return settles.map(function(a){ return a.date; }).sort().slice(-1)[0];
                })() : null;
                const minFromDate = empLastSettleDate ? (function() {
                  const d = new Date(empLastSettleDate);
                  d.setDate(d.getDate() + 1);
                  return d.toISOString().split('T')[0];
                })() : null;
                const toDate = persistedState ? persistedState.toDate : today;
                const setToDate = (v) => onStateChange && onStateChange(function(s) { return {...s, toDate: typeof v === 'function' ? v(s.toDate) : v}; });
                const report = persistedState ? persistedState.report : null;
                const setReport = (v) => onStateChange && onStateChange(function(s) { return {...s, report: typeof v === 'function' ? v(s.report) : v}; });
                const [settling, setSettling] = useState(false);
                const [settleNote, setSettleNote] = useState('');
                // Per-currency settling: which currency's inline settle form is open, plus its
                // own amount/date/note. A mixed-currency employee can't meaningfully settle one
                // combined figure (it's adding IQD and USD together), so each account is settled
                // independently, tagged with [CUR:XXX] so it lands in the right ledger.
                const [curSettleOpen, setCurSettleOpen] = useState(null);
                const [curSettleAmt, setCurSettleAmt] = useState('');
                const [curSettleDate, setCurSettleDate] = useState('');
                const [curSettleNoteVal, setCurSettleNoteVal] = useState('');
                const [curSettling, setCurSettling] = useState(false);
                // If the current From Date would overlap the employee's last settlement,
                // auto-advance it to the day after — same convenience the date-picker's greyed-out
                // days used to provide, since a manually-typed or stale date can bypass the min.
                // This must only happen ONCE per employee, tracked via a flag in the persisted root
                // state (autoAdvancedFor) rather than relying on [empId, minFromDate] alone — this
                // component's parent screen gets periodically recreated by background polling, which
                // would otherwise re-run this effect on every such remount and silently snap a
                // deliberately-chosen historical review date back to "next period", wiping out
                // whatever the admin was reviewing.
                const autoAdvancedFor = persistedState ? persistedState.autoAdvancedFor : null;
                React.useEffect(function() {
                  if (minFromDate && fromDate && fromDate < minFromDate && autoAdvancedFor !== empId) {
                   setFromDate(minFromDate);
                   onStateChange && onStateChange(function(s){ return {...s, autoAdvancedFor: empId}; });
                  }
                }, [empId, minFromDate]);
                // Independent, general safeguard: whenever From Date ends up AFTER To Date for
                // ANY reason (the settlement auto-advance above, a stale date left over from
                // switching employees, or the user typing one directly), push To Date forward to
                // match. Deliberately NOT nested inside the effect above — that only fired when
                // From Date itself needed correcting, so a stale To Date sitting behind an
                // ALREADY-correct From Date was silently missed.
                React.useEffect(function() {
                  if (fromDate && toDate && fromDate > toDate) {
                   setToDate(today > fromDate ? today : fromDate);
                  }
                }, [fromDate, toDate]);
                const [settleAmount, setSettleAmount] = useState('');
                const [settleDate, setSettleDate] = useState('');

                React.useEffect(function() {
                  if (report) { setSettleAmount(Math.abs(report.balance).toFixed(2)); setSettleDate(toDate); }
                  else { setSettleAmount(''); setSettleDate(''); }
                }, [report]);

                const emp = visEmp.find(function(e) { return e.id === parseInt(empId); });
                const sym = emp ? getCurrencySymbol(resolveEmployeeCurrency(emp)) : getCurrencySymbol('GBP');
                // Groups a set of records by their own currency and returns a joined
                // string like "$49091.00 + IQD358000.00" — used wherever this screen would
                // otherwise wrongly add different currencies' raw numbers together.
                const groupByCur = function(items, field) {
                  const byCur = {};
                  (items || []).forEach(function(it) {
                   const cur = recordCurrency(it, emp);
                   byCur[cur] = (byCur[cur] || 0) + (parseFloat(it[field]) || 0);
                  });
                  return Object.keys(byCur).map(function(cur) { return getCurrencySymbol(cur) + fmt2(byCur[cur]); }).join(' + ');
                };

                const generateReport = function() {
                  if (!empId) { alert('Please select an employee'); return; }
                  if (fromDate && toDate && fromDate > toDate) {
                   alert('From Date (' + fromDate + ') is after To Date (' + toDate + ') — the range is inverted, so nothing would match. Please fix the dates.');
                   return;
                  }
                  const empTimesheets = timesheets.filter(function(ts) {
                  return ts.employeeId === parseInt(empId) && ts.status === 'approved' && ts.date >= fromDate && ts.date <= toDate;
                  }).sort(function(a,b) { return a.date > b.date ? 1 : -1; });

                  const empExpenses = expenses.filter(function(ex) {
                  return ex.employeeId === parseInt(empId) && (ex.status === 'approved' || ex.status === 'paid') && ex.date >= fromDate && ex.date <= toDate;
                  }).sort(function(a,b) { return a.date > b.date ? 1 : -1; });

                  const empCollections = agentCollections.filter(function(c) {
                  return c.employeeId === parseInt(empId) && c.date >= fromDate && c.date <= toDate;
                  }).sort(function(a,b) { return a.date > b.date ? 1 : -1; });

                  const empIraqPay = iraqPayments.filter(function(p) {
                  return parseInt(p.employeeId) === parseInt(empId) && p.status === 'collected'
                   && p.collectedAt && p.collectedAt.slice(0,10) >= fromDate && p.collectedAt.slice(0,10) <= toDate;
                  }).sort(function(a,b) { return (a.collectedAt||'') > (b.collectedAt||'') ? 1 : -1; });

                  const hourlyRate = parseFloat(emp.hourlyRate) || 0;
                  const overtimeMultiplier = (emp.overtimeRate != null && emp.overtimeRate !== '') ? parseFloat(emp.overtimeRate) : (payrollSettings.overtimeMultiplier || 1.5);

                  const empAdjustments = financialAdjustments.filter(function(a) {
                  return a.employeeId === parseInt(empId) && a.date >= fromDate && a.date <= toDate;
                  });

                  // Per-period statement. A settlement is attributed to the period it was made FOR,
                  // parsed from the reason text — NOT the date it was recorded. This prevents a
                  // settlement recorded on (say) 28 May FOR an earlier period from polluting this report.
                  // Supported formats in reason: "[PERIOD:from..to]" (new) or "YYYY-MM-DD to YYYY-MM-DD" (legacy).
                  const parseSettlePeriod = function(reason) {
                   let m = (reason||'').match(/\[PERIOD:(\d{4}-\d{2}-\d{2})\.\.(\d{4}-\d{2}-\d{2})\]/);
                   if (m) return { from: m[1], to: m[2] };
                   m = (reason||'').match(/(\d{4}-\d{2}-\d{2})\s+to\s+(\d{4}-\d{2}-\d{2})/);
                   if (m) return { from: m[1], to: m[2] };
                   return null;
                  };

                  const allSettlements = financialAdjustments.filter(function(a){
                   return a.employeeId === parseInt(empId) && a.type === 'acct_settle';
                  });

                  // Settled This Period = settlements RECORDED within the period (consistent with
                  // opening-balance which also uses record date). Using record date everywhere is the
                  // only way to keep a running ledger free of double-counting.
                  const settlementRecords = allSettlements.filter(function(a){ return a.date >= fromDate && a.date <= toDate; });
                  const previousPayments = settlementRecords.reduce(function(s,a) { return s + (parseFloat(a.amount)||0); }, 0);

                  // Informational only (does NOT affect the maths): warn if a settlement's tagged
                  // period differs from where its record date places it — helps spot mis-dated entries.
                  const overlaps = [];
                  settlementRecords.forEach(function(a){
                   const p = parseSettlePeriod(a.reason);
                   if (p && (p.from < fromDate || p.to > toDate)) {
                  overlaps.push({ from: p.from, to: p.to, amount: parseFloat(a.amount)||0, date: a.date });
                   }
                  });

                  const accountCredits = financialAdjustments.filter(function(a) {
                  return a.employeeId === parseInt(empId) && a.type === 'account_credit' && !parseFxTag(a.reason) && a.date >= fromDate && a.date <= toDate;
                  });
                  const approvedCredits = accountCredits;
                  const totalAccountCredits = approvedCredits.reduce(function(s,a) { return s + (parseFloat(a.amount)||0); }, 0);
                  const pendingCreditsTotal = 0; // deprecated — credits now admin-only
                  const previousBonuses = 0;
                  const previousPenalties = 0;

                  const tsRows = empTimesheets.map(function(ts) {
                  const reg = parseFloat(ts.regularHours) || 0;
                  const ot = parseFloat(ts.overtimeHours) || 0;
                  // Stored hours are already net of break (deducted at submission), so earned is
                  // simply hours × rate. Break minutes kept for display only.
                  const breakMin = parseInt(ts.breakMinutes) || 0;
                  // Use the rate stamped on this shift when it was worked, not the employee's
                  // current rate — a rate change today must not retroactively re-price this shift.
                  const shiftRate = (ts.hourlyRate != null && ts.hourlyRate !== '') ? parseFloat(ts.hourlyRate) : hourlyRate;
                  const shiftOtMult = (ts.overtimeRate != null && ts.overtimeRate !== '') ? parseFloat(ts.overtimeRate) : overtimeMultiplier;
                  const earned = (reg * shiftRate) + (ot * shiftRate * shiftOtMult);
                  return { date: ts.date, regularHours: reg, overtimeHours: ot, breakMinutes: breakMin, earned: earned, note: (ts.notes || '').trim() };
                  });

                  const totalEarned = tsRows.reduce(function(s,r) { return s+r.earned; }, 0);
                  const totalExpenses = empExpenses.reduce(function(s,e) { return s+e.amount; }, 0);
                  const totalCollected = empCollections.reduce(function(s,c) { return s+c.amountCollected; }, 0);
                  const totalPaidToAgents = empCollections.reduce(function(s,c) { return s+c.amountPaid; }, 0);

                  // ── Opening balance (carry-forward) ───────────────────────────────────────
                  // Net unsettled balance from ALL activity strictly BEFORE this period's start.
                  // Positive = employee owed company at period start; negative = company owed employee.
                  const priorCollections = agentCollections.filter(function(c){ return c.employeeId === parseInt(empId) && c.date < fromDate; });
                  const priorCollected   = priorCollections.reduce(function(s,c){ return s + (c.amountCollected||0); }, 0);
                  const priorPaidAgents  = priorCollections.reduce(function(s,c){ return s + (c.amountPaid||0); }, 0);
                  const priorEarned = timesheets.filter(function(ts){ return ts.employeeId === parseInt(empId) && ts.status === 'approved' && ts.date < fromDate; })
                   .reduce(function(s,ts){
                  const reg=parseFloat(ts.regularHours)||0, ot=parseFloat(ts.overtimeHours)||0;
                  const shiftRate = (ts.hourlyRate != null && ts.hourlyRate !== '') ? parseFloat(ts.hourlyRate) : hourlyRate;
                  const shiftOtMult = (ts.overtimeRate != null && ts.overtimeRate !== '') ? parseFloat(ts.overtimeRate) : overtimeMultiplier;
                  return s + (reg*shiftRate)+(ot*shiftRate*shiftOtMult);
                   }, 0);
                  const priorExpenses = expenses.filter(function(ex){ return ex.employeeId === parseInt(empId) && (ex.status==='approved'||ex.status==='paid') && ex.date < fromDate; })
                   .reduce(function(s,ex){ return s + (ex.amount||0); }, 0);
                  const priorSettlements = allSettlements.filter(function(a){ return a.date < fromDate; })
                   .reduce(function(s,a){ return s + (parseFloat(a.amount)||0); }, 0);
                  const priorCredits = financialAdjustments.filter(function(a){ return a.employeeId === parseInt(empId) && a.type === 'account_credit' && !parseFxTag(a.reason) && a.date < fromDate; })
                   .reduce(function(s,a){ return s + (parseFloat(a.amount)||0); }, 0);
                  const openingBalance = (priorCollected - priorPaidAgents - priorEarned - priorExpenses) - priorSettlements - priorCredits;

                  const periodActivity = totalCollected - totalPaidToAgents - totalEarned - totalExpenses;
                  const grossBalance = openingBalance + periodActivity;
                  const balance = grossBalance - previousPayments - totalAccountCredits;
                  console.log('[EmployeeAccounting] Balance breakdown:', {
                   openingBalance, periodActivity, totalCollected, totalPaidToAgents, totalEarned, totalExpenses,
                   grossBalance, previousPayments, totalAccountCredits, balance
                  });

                  // ── Per-currency breakdown (multi-currency employees only) ─────────────
                  // Same ledger rules as the employee portal: each currency is independent,
                  // wages land in the employee's default currency, FX moves value between them.
                  const empIsMulti = isMultiCurrencyEmployee(emp);
                  const empDefaultCur = resolveEmployeeCurrency(emp);
                  const currencyBreakdown = (function() {
                   if (!empIsMulti) return null;
                   const led = {};
                   MULTI_CURRENCIES.forEach(function(c) {
                  led[c] = { collected:0, paidAgents:0, earned:0, expenses:0, settled:0, credits:0, fxIn:0, fxOut:0, opening:0, balance:0 };
                   });
                   // Period activity
                   empCollections.forEach(function(c) {
                  const cur = recordCurrency(c, emp);
                  if (led[cur]) { led[cur].collected += (c.amountCollected||0); led[cur].paidAgents += (c.amountPaid||0); }
                   });
                   // Pay in Iraq collections within this period — a separate system with its own
                   // per-currency columns, added directly rather than through recordCurrency.
                   iraqPayments.filter(function(p){
                  return parseInt(p.employeeId) === parseInt(empId) && p.status === 'collected'
                   && p.collectedAt && p.collectedAt.slice(0,10) >= fromDate && p.collectedAt.slice(0,10) <= toDate;
                   }).forEach(function(p) {
                  if (led.IQD) led.IQD.collected += (p.collectedIQD||0);
                  if (led.USD) led.USD.collected += (p.collectedUSD||0);
                  if (led.GBP) led.GBP.collected += (p.collectedGBP||0);
                  if (led.EUR) led.EUR.collected += (p.collectedEUR||0);
                   });
                   if (led[empDefaultCur]) led[empDefaultCur].earned += totalEarned;
                   empExpenses.forEach(function(e) {
                  const cur = recordCurrency(e, emp);
                  if (led[cur]) led[cur].expenses += (e.amount||0);
                   });
                   settlementRecords.forEach(function(a) {
                  const cur = recordCurrency(a, emp);
                  if (led[cur]) led[cur].settled += (parseFloat(a.amount)||0);
                   });
                   accountCredits.forEach(function(a) {
                  if (parseFxTag(a.reason)) return;
                  const cur = recordCurrency(a, emp);
                  if (led[cur]) led[cur].credits += (parseFloat(a.amount)||0);
                   });
                   // FX within the period
                   financialAdjustments.filter(function(a){
                  return a.employeeId === parseInt(empId) && parseFxTag(a.reason) && a.date >= fromDate && a.date <= toDate;
                   }).forEach(function(a) {
                  const fx = parseFxTag(a.reason);
                  if (led[fx.from]) led[fx.from].fxOut += fx.sell;
                  if (led[fx.to]) led[fx.to].fxIn += fx.buy;
                   });
                   // Opening balances (everything strictly before fromDate), per currency
                   priorCollections.forEach(function(c) {
                  const cur = recordCurrency(c, emp);
                  if (led[cur]) led[cur].opening += (c.amountCollected||0) - (c.amountPaid||0);
                   });
                   iraqPayments.filter(function(p){
                  return parseInt(p.employeeId) === parseInt(empId) && p.status === 'collected'
                   && p.collectedAt && p.collectedAt.slice(0,10) < fromDate;
                   }).forEach(function(p) {
                  if (led.IQD) led.IQD.opening += (p.collectedIQD||0);
                  if (led.USD) led.USD.opening += (p.collectedUSD||0);
                  if (led.GBP) led.GBP.opening += (p.collectedGBP||0);
                  if (led.EUR) led.EUR.opening += (p.collectedEUR||0);
                   });
                   if (led[empDefaultCur]) led[empDefaultCur].opening -= priorEarned;
                   expenses.filter(function(ex){ return ex.employeeId === parseInt(empId) && (ex.status==='approved'||ex.status==='paid') && ex.date < fromDate; })
                  .forEach(function(ex) { const cur = recordCurrency(ex, emp); if (led[cur]) led[cur].opening -= (ex.amount||0); });
                   allSettlements.filter(function(a){ return a.date < fromDate; })
                  .forEach(function(a) { const cur = recordCurrency(a, emp); if (led[cur]) led[cur].opening -= (parseFloat(a.amount)||0); });
                   financialAdjustments.filter(function(a){ return a.employeeId === parseInt(empId) && a.type === 'account_credit' && a.date < fromDate; })
                  .forEach(function(a) {
                   const fx = parseFxTag(a.reason);
                   if (fx) {
                  if (led[fx.from]) led[fx.from].opening -= fx.sell;
                  if (led[fx.to]) led[fx.to].opening += fx.buy;
                   } else {
                  const cur = recordCurrency(a, emp);
                  if (led[cur]) led[cur].opening -= (parseFloat(a.amount)||0);
                   }
                  });
                   MULTI_CURRENCIES.forEach(function(c) {
                  const L = led[c];
                  L.balance = L.opening + L.collected - L.paidAgents - L.earned - L.expenses - L.settled - L.credits - L.fxOut + L.fxIn;
                   });
                   return led;
                  })();

                  setReport({ tsRows, empExpenses, empCollections, empIraqPay, empAdjustments, accountCredits, totalEarned, totalExpenses, totalCollected, totalPaidToAgents, grossBalance, previousPayments, previousBonuses, previousPenalties, totalAccountCredits, pendingCreditsTotal, balance, hourlyRate, settlementRecords, overlaps, openingBalance, periodActivity, currencyBreakdown, empIsMulti, empDefaultCur });
                };

                const handleDeleteSettlement = async function(s) {
                  if (!window.confirm('Delete this settlement of ' + sym + fmt2(parseFloat(s.amount)) + ' dated ' + s.date + '?\n\nThis will recalculate the balance.')) return;
                  try {
                   await apiCall(API_ENDPOINTS.adjustments + '/' + s.id, { method: 'DELETE' });
                   await loadAdjustmentsFromAPI();
                   generateReport();
                  } catch(e) { alert('Failed to delete: ' + e.message); }
                };

                const handleSettle = async function() {
                  if (!report) return;
                  const amount = parseFloat(settleAmount);
                  if (!amount || amount <= 0) { alert('Please enter a valid amount'); return; }
                  if (amount > Math.abs(report.balance) + 0.005) { alert('Amount cannot exceed the balance of ' + sym + fmt2(Math.abs(report.balance))); return; }
                  // This period overlaps one or more periods already settled — block accidental
                  // double-settlement here specifically, while still allowing the period to be
                  // freely VIEWED/reviewed above (the date picker no longer restricts that).
                  if (report.overlaps && report.overlaps.length > 0) {
                   const list = report.overlaps.map(function(o){ return o.from + ' to ' + o.to + ' (' + sym + fmt2(o.amount) + ' on ' + o.date + ')'; }).join('\n');
                   if (!window.confirm('\u26a0\ufe0f This period overlaps ' + report.overlaps.length + ' already-settled period(s):\n\n' + list + '\n\nSettling again may double-count that activity. Are you SURE you want to record another settlement for this range?')) return;
                  }
                  const effectiveDate = settleDate || toDate;
                  if (effectiveDate < fromDate || effectiveDate > toDate) {
                   if (!window.confirm('\u26a0\ufe0f The settlement date (' + effectiveDate + ') is OUTSIDE this period (' + fromDate + ' to ' + toDate + ').\n\nIt will appear in a different period. Continue anyway?')) return;
                  }
                  const isPartial = amount < Math.abs(report.balance) - 0.005;
                  const confirmMsg = isPartial
                  ? 'Record partial settlement of ' + sym + fmt2(amount) + ' dated ' + effectiveDate + '?\nRemaining balance: ' + sym + fmt2((Math.abs(report.balance) - amount)) + ' will carry forward.'
                  : 'Record full settlement of ' + sym + fmt2(amount) + ' dated ' + effectiveDate + '?';
                  if (!window.confirm(confirmMsg)) return;
                  setSettling(true);
                  try {
                  const periodTag = '[PERIOD:' + fromDate + '..' + toDate + ']';
                  const reason = periodTag + ' ' + (settleNote || ((isPartial ? 'Partial accounting settlement' : 'Full accounting settlement') + ' ' + fromDate + ' to ' + toDate));
                  // Sign the settlement by DIRECTION:
                  //   balance > 0 (employee owes company) → employee pays → +amount  (reduces positive balance)
                  //   balance < 0 (company owes employee) → company pays  → -amount  (brings negative balance toward zero)
                  const signedAmount = report.balance >= 0 ? amount : -amount;
                  const data = await apiCall(API_ENDPOINTS.adjustments, {
                  method: 'POST',
                  body: JSON.stringify({ employeeId: parseInt(empId), type: 'acct_settle', amount: signedAmount, reason: reason, date: effectiveDate })
                  });
                  if (data.success) {
                  await loadAdjustmentsFromAPI();
                  alert(isPartial
                  ? 'Partial settlement of ' + sym + fmt2(amount) + ' recorded on ' + effectiveDate + '. Remaining ' + sym + fmt2((Math.abs(report.balance) - amount)) + ' carries forward.'
                  : 'Full settlement recorded successfully on ' + effectiveDate + '.'
                  );
                  setReport(null);
                  setSettleNote('');
                  setSettleAmount('');
                  setSettleDate('');
                  } else alert('Error: ' + data.error);
                  } catch(e) { alert('Failed: ' + e.message); }
                  setSettling(false);
                };

                const handleSettleCurrency = async function(cur) {
                  if (!report || !report.currencyBreakdown) return;
                  const L = report.currencyBreakdown[cur];
                  const amount = parseFloat(curSettleAmt);
                  if (!amount || amount <= 0) { alert('Please enter a valid amount'); return; }
                  if (amount > Math.abs(L.balance) + 0.005) { alert('Amount cannot exceed this account\'s balance of ' + getCurrencySymbol(cur) + fmt2(Math.abs(L.balance))); return; }
                  const effectiveDate = curSettleDate || toDate;
                  const isPartial = amount < Math.abs(L.balance) - 0.005;
                  const confirmMsg = (isPartial
                   ? 'Record partial settlement of ' + getCurrencySymbol(cur) + fmt2(amount) + ' on the ' + cur + ' account, dated ' + effectiveDate + '?\nRemaining: ' + getCurrencySymbol(cur) + fmt2((Math.abs(L.balance) - amount)) + ' will carry forward.'
                   : 'Record full settlement of the ' + cur + ' account — ' + getCurrencySymbol(cur) + fmt2(amount) + ' dated ' + effectiveDate + '?');
                  if (!window.confirm(confirmMsg)) return;
                  setCurSettling(true);
                  try {
                   const periodTag = '[PERIOD:' + fromDate + '..' + toDate + ']';
                   const curTag = buildCurTag(cur);
                   const reason = periodTag + ' ' + curTag + ' ' + (curSettleNoteVal || ((isPartial ? 'Partial' : 'Full') + ' settlement of ' + cur + ' account ' + fromDate + ' to ' + toDate));
                   // Same direction convention as the combined settle: positive balance (employee
                   // owes) → employee pays in → +amount; negative (company owes) → company pays
                   // out → -amount, moving that specific currency's balance toward zero.
                   const signedAmount = L.balance >= 0 ? amount : -amount;
                   const data = await apiCall(API_ENDPOINTS.adjustments, {
                  method: 'POST',
                  body: JSON.stringify({ employeeId: parseInt(empId), type: 'acct_settle', amount: signedAmount, reason: reason, date: effectiveDate })
                   });
                   if (data.success) {
                  await loadAdjustmentsFromAPI();
                  alert((isPartial ? 'Partial' : 'Full') + ' settlement of the ' + cur + ' account recorded on ' + effectiveDate + '.');
                  setReport(null);
                  setCurSettleOpen(null);
                  setCurSettleAmt(''); setCurSettleDate(''); setCurSettleNoteVal('');
                   } else alert('Error: ' + data.error);
                  } catch(e) { alert('Failed: ' + e.message); }
                  setCurSettling(false);
                };

                const printReport = function() {
                  if (!report || !emp) return;
                  const periodStr = new Date(fromDate).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}) + ' — ' + new Date(toDate).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
                  const balanceLabel = report.balance > 0 ? 'Employee Owes Company' : report.balance < 0 ? 'Company Owes Employee' : 'Balance Clear';
                  const balanceColor = report.balance > 0 ? '#dc2626' : report.balance < 0 ? '#16a34a' : '#6b7280';
                  const tsRows = report.tsRows.map(function(r) {
                  return '<tr><td>'+new Date(r.date).toLocaleDateString('en-GB')+'</td><td>'+r.regularHours.toFixed(1)+'h</td><td>'+(r.overtimeHours>0?r.overtimeHours.toFixed(1)+'h':'—')+'</td><td>'+sym+fmt2((parseFloat(report.hourlyRate)||0))+'/hr</td><td><b>'+sym+fmt2(r.earned)+'</b></td><td>'+(escHtmlNote(r.note)||'—')+'</td></tr>';
                  }).join('');
                  const collRows = report.empCollections.map(function(c) {
                  const cSym = getCurrencySymbol(recordCurrency(c, emp));
                  return '<tr><td>'+new Date(c.date).toLocaleDateString('en-GB')+'</td><td>'+c.agentCode+' – '+c.agentCity+'</td><td>'+c.fromCode+'</td><td>'+c.toCode+'</td><td><b>'+cSym+fmt2(c.amountCollected)+'</b></td><td>'+(c.amountPaid>0?'-'+cSym+fmt2(c.amountPaid):'—')+'</td><td>'+(escHtmlNote(noteText(c.notes))||'—')+'</td></tr>';
                  }).join('');
                  const expRows = report.empExpenses.map(function(e) {
                  const eSym = getCurrencySymbol(recordCurrency(e, emp));
                  return '<tr><td>'+new Date(e.date).toLocaleDateString('en-GB')+'</td><td>'+e.category+'</td><td>'+escHtmlNote(e.description||'—')+'</td><td>'+(escHtmlNote(e.receiptNote)||'—')+'</td><td>'+e.status+'</td><td><b>'+eSym+fmt2(e.amount)+'</b></td></tr>';
                  }).join('');
                  // Groups a set of records by their own currency (e.g. an employee who
                  // collects in both USD and IQD) and returns a joined string like
                  // "$49091.00 + IQD358000.00" instead of wrongly adding raw numbers
                  // from different currencies together.
                  const groupByCur = function(items, field) {
                   const byCur = {};
                   items.forEach(function(it) {
                  const cur = recordCurrency(it, emp);
                  byCur[cur] = (byCur[cur] || 0) + (parseFloat(it[field]) || 0);
                   });
                   return Object.keys(byCur).map(function(cur) { return getCurrencySymbol(cur) + fmt2(byCur[cur]); }).join(' + ');
                  };
                  const currencyAccountsHtml = (function() {
                   if (!report.empIsMulti || !report.currencyBreakdown) return '';
                   const cards = MULTI_CURRENCIES.map(function(cur) {
                  const L = report.currencyBreakdown[cur];
                  const csym = getCurrencySymbol(cur);
                  const active = L.opening || L.collected || L.paidAgents || L.earned || L.expenses || L.settled || L.credits || L.fxIn || L.fxOut;
                  if (!active) return '';
                  const balColor = L.balance > 0.005 ? '#dc2626' : L.balance < -0.005 ? '#16a34a' : '#6b7280';
                  const balLabel = L.balance > 0.005 ? 'Employee owes' : L.balance < -0.005 ? 'Company owes' : 'Clear';
                  const rows = ''
                   + (Math.abs(L.opening) >= 0.005 ? '<div class="crow"><span>Opening</span><span>'+(L.opening>0?'+':'-')+csym+fmt2(Math.abs(L.opening))+'</span></div>' : '')
                   + (L.collected ? '<div class="crow"><span>Collected</span><span>+'+csym+fmt2(L.collected)+'</span></div>' : '')
                   + (L.paidAgents ? '<div class="crow"><span>Paid agents</span><span>-'+csym+fmt2(L.paidAgents)+'</span></div>' : '')
                   + (L.earned ? '<div class="crow"><span>Earnings</span><span>-'+csym+fmt2(L.earned)+'</span></div>' : '')
                   + (L.expenses ? '<div class="crow"><span>Expenses</span><span>-'+csym+fmt2(L.expenses)+'</span></div>' : '')
                   + (L.credits ? '<div class="crow"><span>Credits</span><span>-'+csym+fmt2(L.credits)+'</span></div>' : '')
                   + (L.settled ? '<div class="crow"><span>Settled</span><span>-'+csym+fmt2(L.settled)+'</span></div>' : '')
                   + (L.fxIn ? '<div class="crow" style="color:#0284c7;"><span>FX bought</span><span>+'+csym+fmt2(L.fxIn)+'</span></div>' : '')
                   + (L.fxOut ? '<div class="crow" style="color:#d97706;"><span>FX sold</span><span>-'+csym+fmt2(L.fxOut)+'</span></div>' : '');
                  return '<div class="ccard"><div class="ccard-head"><b>'+cur+'</b>'+(cur===report.empDefaultCur?'<span class="wage-badge">wages</span>':'')+'</div>'
                   +'<div class="ccard-bal" style="color:'+balColor+';">'+csym+fmt2(Math.abs(L.balance))+'</div>'
                   +'<div class="ccard-label" style="color:'+balColor+';">'+balLabel+'</div>'
                   + rows + '</div>';
                   }).join('');
                   return '<div class="sec"><div class="sec-title"><span>Currency Accounts</span><span style="font-weight:normal;text-transform:none;">Each settled independently</span></div><div class="ccards">'+cards+'</div></div>';
                  })();
                  const creditRows = (report.accountCredits||[]).map(function(cr) {
                  const crSym = getCurrencySymbol(recordCurrency(cr, emp));
                  return '<tr><td>'+new Date(cr.date).toLocaleDateString('en-GB')+'</td><td>'+(cr.reason||'Cash to accountant')+'</td><td><b>'+crSym+fmt2((parseFloat(cr.amount)||0))+'</b></td></tr>';
                  }).join('');
                  const css = '<style>*{margin:0;padding:0;box-sizing:border-box;}body{font-family:Arial,sans-serif;font-size:10px;color:#1f2937;padding:16px;}h1{font-size:16px;color:#4338ca;margin-bottom:3px;}.meta{display:flex;justify-content:space-between;padding:8px 12px;background:#f3f4f6;border-radius:6px;margin:8px 0 14px;}.sec-title{font-size:9px;font-weight:bold;text-transform:uppercase;letter-spacing:.05em;color:#374151;margin-bottom:4px;padding-bottom:3px;border-bottom:2px solid #e5e7eb;display:flex;justify-content:space-between;}.sec{margin-bottom:12px;}table{width:100%;border-collapse:collapse;font-size:9px;}th{background:#f9fafb;text-align:left;padding:3px 6px;font-size:8px;text-transform:uppercase;color:#6b7280;border-bottom:1px solid #e5e7eb;}td{padding:3px 6px;border-bottom:1px solid #f3f4f6;}.sum{background:#fef2f2;border:2px solid #fecaca;border-radius:6px;padding:10px;margin-top:12px;}.srow{display:flex;justify-content:space-between;padding:2px 0;font-size:10px;}.stotal{display:flex;justify-content:space-between;padding-top:7px;margin-top:6px;border-top:2px solid #e5e7eb;font-size:13px;font-weight:bold;}.footer{margin-top:14px;text-align:center;font-size:8px;color:#9ca3af;}.ccards{display:flex;flex-wrap:wrap;gap:6px;}.ccard{flex:1 1 100px;border:1px solid #e5e7eb;border-radius:6px;padding:6px;}.ccard-head{display:flex;justify-content:space-between;align-items:center;font-size:8px;color:#6b7280;margin-bottom:2px;}.wage-badge{background:#e0e7ff;color:#4338ca;border-radius:8px;padding:0 4px;font-size:6px;}.ccard-bal{font-size:13px;font-weight:bold;}.ccard-label{font-size:7px;font-weight:600;margin-bottom:3px;}.crow{display:flex;justify-content:space-between;font-size:7px;color:#6b7280;padding:0.5px 0;}@page{size:A4 portrait;margin:10mm;}@media print{html,body{height:100%;width:100%;}body{padding:8px;font-size:9px;}h1{font-size:14px;}.meta{padding:6px 10px;margin:6px 0 10px;}.sec{margin-bottom:8px;}.sum{padding:8px;margin-top:8px;}.footer{margin-top:8px;}}</style>';
                  const body = '<h1>Employee Accounting Report</h1><p style="color:#6b7280;font-size:11px;margin-bottom:4px;">Generated: '+new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'long',year:'numeric'})+'</p>'
                  +'<div class="meta"><div><b style="font-size:15px;">'+emp.firstName+' '+emp.lastName+'</b><br><span style="color:#6b7280;">'+emp.employeeId+' · '+emp.department+' · '+sym+fmt2((parseFloat(emp.hourlyRate)||0))+'/hr</span></div><div style="text-align:right;"><span style="font-size:10px;color:#6b7280;text-transform:uppercase;">Period</span><br><b>'+periodStr+'</b></div></div>'
                  +(report.empCollections.length>0?'<div class="sec"><div class="sec-title"><span>Agent Collections</span><span>'+groupByCur(report.empCollections,'amountCollected')+'</span></div><table><thead><tr><th>Date</th><th>Agent</th><th>From</th><th>To</th><th>Collected</th><th>Paid to Agent</th><th>Notes</th></tr></thead><tbody>'+collRows+'<tr style="background:#f0fdf4;font-weight:bold;"><td colspan="4" style="text-align:right;padding-right:8px;">Net</td><td>'+groupByCur(report.empCollections,'amountCollected')+'</td><td style="color:#dc2626;">-'+groupByCur(report.empCollections,'amountPaid')+'</td><td></td></tr></tbody></table></div>':'')
                  +(report.tsRows.length>0?'<div class="sec"><div class="sec-title"><span>Earnings from Timesheets</span><span>'+sym+fmt2(report.totalEarned)+'</span></div><table><thead><tr><th>Date</th><th>Regular</th><th>Overtime</th><th>Rate</th><th>Earned</th><th>Notes</th></tr></thead><tbody>'+tsRows+'<tr style="background:#eff6ff;font-weight:bold;"><td colspan="4" style="text-align:right;padding-right:8px;">Total</td><td>'+sym+fmt2(report.totalEarned)+'</td><td></td></tr></tbody></table></div>':'')
                  +(report.empExpenses.length>0?'<div class="sec"><div class="sec-title"><span>Approved Expenses</span><span>'+(function(){var byCur={};report.empExpenses.forEach(function(e){var cur=recordCurrency(e,emp);byCur[cur]=(byCur[cur]||0)+e.amount;});return Object.keys(byCur).map(function(cur){return getCurrencySymbol(cur)+fmt2(byCur[cur]);}).join(' + ');})()+'</span></div><table><thead><tr><th>Date</th><th>Category</th><th>Description</th><th>Notes</th><th>Status</th><th>Amount</th></tr></thead><tbody>'+expRows+'<tr style="background:#f0fdfa;font-weight:bold;"><td colspan="5" style="text-align:right;padding-right:8px;">Total</td><td>'+(function(){var byCur={};report.empExpenses.forEach(function(e){var cur=recordCurrency(e,emp);byCur[cur]=(byCur[cur]||0)+e.amount;});return Object.keys(byCur).map(function(cur){return getCurrencySymbol(cur)+fmt2(byCur[cur]);}).join(' + ');})()+'</td></tr></tbody></table></div>':'')
                  +((report.accountCredits&&report.accountCredits.length>0)?'<div class="sec"><div class="sec-title"><span>Account Credits (Cash to Accountant)</span><span>'+groupByCur(report.accountCredits,'amount')+'</span></div><table><thead><tr><th>Date</th><th>Note</th><th>Amount</th></tr></thead><tbody>'+creditRows+'<tr style="background:#eef2ff;font-weight:bold;"><td colspan="2" style="text-align:right;padding-right:8px;">Total</td><td>'+groupByCur(report.accountCredits,'amount')+'</td></tr></tbody></table></div>':'')
                  +currencyAccountsHtml
                  +'<div class="sum" style="'+(report.empIsMulti?'background:#f8fafc;border-color:#e2e8f0;':'')+'"><div style="font-size:10px;font-weight:bold;text-transform:uppercase;letter-spacing:.05em;color:#6b7280;margin-bottom:10px;">'+(report.empIsMulti?'Combined Summary (all currencies — reference only)':'Final Balance Summary')+'</div>'
                  +(Math.abs(report.openingBalance)>=0.01?'<div class="srow" style="border-bottom:1px dashed #e5e7eb;padding-bottom:5px;margin-bottom:3px;"><span style="font-weight:600;">Opening Balance (carried forward)</span><span style="color:'+(report.openingBalance>0?'#dc2626':'#16a34a')+';font-weight:600;">'+(report.openingBalance>0?'+':'-')+sym+fmt2(Math.abs(report.openingBalance))+'</span></div>':'')
                  +'<div class="srow"><span>Agent Collections Received</span><span style="color:#16a34a;font-weight:600;">+'+groupByCur(report.empCollections,'amountCollected')+'</span></div>'
                  +(report.totalPaidToAgents>0?'<div class="srow"><span>Paid to Agents</span><span style="color:#dc2626;font-weight:600;">-'+groupByCur(report.empCollections,'amountPaid')+'</span></div>':'')
                  +(report.totalAccountCredits>0?'<div class="srow"><span>Account Credits (Cash to Accountant)</span><span style="color:#7c3aed;font-weight:600;">-'+groupByCur(report.accountCredits,'amount')+'</span></div>':'')
                  +'<div class="srow"><span>Earnings (timesheets)</span><span style="color:#dc2626;font-weight:600;">-'+sym+fmt2(report.totalEarned)+'</span></div>'
                  +'<div class="srow"><span>Approved Expenses</span><span style="color:#dc2626;font-weight:600;">-'+groupByCur(report.empExpenses,'amount')+'</span></div>'
                  +(report.previousPayments!==0?'<div class="srow" style="border-top:1px dashed #e5e7eb;padding-top:5px;margin-top:3px;"><span>'+(report.previousPayments>0?'Settled This Period':'Company Payment This Period')+'</span><span style="color:'+(report.previousPayments>0?'#2563eb':'#ea580c')+';font-weight:600;">'+(report.previousPayments>0?'-':'+')+sym+fmt2(Math.abs(report.previousPayments))+'</span></div>':'')
                  +(report.empIsMulti
                   ? '<div style="font-size:8px;color:#94a3b8;text-align:center;border-top:1px dashed #e2e8f0;padding-top:8px;margin-top:6px;">This combined figure adds different currencies together and is not a real amount — see the Currency Accounts above for the actual balance owed in each currency.</div>'
                   : '<div class="stotal"><span style="color:'+balanceColor+'">'+balanceLabel+'</span><span style="color:'+balanceColor+';">'+(report.balance>0?'+':'')+sym+fmt2(Math.abs(report.balance))+'</span></div>')
                  +'</div>'
                  +'<div class="footer">B-Post Employee Management System &nbsp;·&nbsp; Printed '+new Date().toLocaleString('en-GB')+'</div>';
                  const w = window.open('','_blank','width=860,height=1100');
                  if (!w) { alert('Please allow pop-ups for this site to use the print feature.'); return; }
                  w.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Accounting — '+emp.firstName+' '+emp.lastName+'</title>'+css+'</head><body>'+body+'</body></html>');
                  w.document.close();
                  w.focus();
                  setTimeout(function() { w.print(); }, 500);
                };

                const exportCSV = function() {
                  if (!report) return;
                  let csv = 'Section,Date,Description,Amount,Notes\n';
                  report.tsRows.forEach(function(r) { csv += '"Timesheet","'+r.date+'","'+r.regularHours+'h reg + '+r.overtimeHours+'h OT",'+r.earned.toFixed(2)+',"'+csvNote(r.note)+'"\n'; });
                  report.empExpenses.forEach(function(e) { csv += '"Expense","'+e.date+'","'+e.category+(e.description?' - '+e.description:'')+'",'+e.amount.toFixed(2)+',"'+csvNote(e.receiptNote)+'"\n'; });
                  report.empCollections.forEach(function(c) { csv += '"Collection","'+c.date+'","'+c.agentCode+' '+c.agentCity+' ('+c.fromCode+'-'+c.toCode+')",'+c.amountCollected.toFixed(2)+',"'+csvNote(noteText(c.notes))+'"\n'; });
                  (report.accountCredits||[]).forEach(function(cr) { csv += '"Account Credit","'+cr.date+'","'+(cr.reason||'Cash to accountant').replace(/"/g,'')+'",'+(parseFloat(cr.amount)||0).toFixed(2)+'\n'; });
                  csv += '"","","FINAL BALANCE",'+report.balance.toFixed(2)+'\n';
                  const blob = new Blob([csv], {type:'text/csv'});
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href=url; a.download='accounting_'+(emp?emp.firstName+'_'+emp.lastName:'')+'_'+fromDate+'_'+toDate+'.csv'; a.click();
                };

                const Section = function(props) {
                  return (
                  <div className="mb-6">
                  <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <span className={'w-2 h-2 rounded-full inline-block ' + props.color}></span>{props.title}
                  <span className="ml-auto font-bold text-base">{props.total}</span>
                  </h3>
                  {props.children}
                  </div>
                  );
                };

                return (
                  <div ref={modalScrollRef} onScroll={handleModalScroll} className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-50 p-4 overflow-y-auto">
                  <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl my-8">
                  <div className="sticky top-0 z-10 bg-gradient-to-r from-indigo-700 to-purple-700 rounded-t-2xl px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                  <FileText className="w-7 h-7 text-white" />
                  <h2 className="text-xl font-bold text-white">Employee Accounting</h2>
                  </div>
                  <button onClick={onClose} className="bg-indigo-800 hover:bg-indigo-900 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition">
                  <X className="w-4 h-4" />Close
                  </button>
                  </div>

                  <div className="p-6 border-b border-gray-200 flex flex-wrap gap-3 items-end">
                  <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Employee *</label>
                  <SearchableSelect value={empId} onChange={function(v){ setEmpId(String(v)); setReport(null); }} className="min-w-48" placeholder="Select Employee" searchPlaceholder="Search name or employee code…"
                   options={[{value:'',label:'Select Employee'}].concat(visEmp.filter(function(e){return !e.isAdmin;}).map(function(e){ var lb=(e.firstName||'')+' '+(e.lastName||'')+' ('+e.employeeId+')'; return {value:String(e.id), label:lb, search:lb}; }))} />
                  </div>
                  <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">From Date</label>
                  <input type="date" value={fromDate} onChange={function(e){setFromDate(e.target.value);setReport(null);}} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  {minFromDate && <p className="text-xs text-gray-400 mt-1">Settled up to {new Date(empLastSettleDate).toLocaleDateString('en-GB')} — pick an earlier date to review that period</p>}
                  </div>
                  <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">To Date</label>
                  <input type="date" value={toDate} onChange={function(e){setToDate(e.target.value);setReport(null);}} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <button onClick={generateReport} className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition text-sm">Generate Report</button>
                  {report && <button onClick={exportCSV} className="bg-green-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-green-700 transition text-sm">Export CSV</button>}
                  {report && <button onClick={printReport} className="bg-gray-700 text-white px-5 py-2 rounded-lg font-semibold hover:bg-gray-800 transition text-sm flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6z"/></svg>
                  Print / PDF
                  </button>}
                  </div>

                  {!report ? (
                  <div className="text-center py-16 text-gray-400">
                  <FileText className="w-16 h-16 mx-auto mb-4 opacity-30" />
                  <p>Select an employee and date range, then click Generate Report</p>
                  </div>
                  ) : (
                  <div className="p-6">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                  {(emp.firstName||'')[0]}{(emp.lastName||'')[0]}
                  </div>
                  <div>
                  <p className="font-bold text-gray-900 text-lg">{emp.firstName} {emp.lastName}</p>
                  <p className="text-gray-500 text-sm">{emp.employeeId} · {emp.department} · {sym}{fmt2((parseFloat(emp.hourlyRate)||0))}/hr</p>
                  </div>
                  <div className="ml-auto text-right">
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Period</p>
                  <p className="text-sm font-semibold text-gray-700">{new Date(fromDate).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})} — {new Date(toDate).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}</p>
                  </div>
                  </div>

                  <Section title="Agent Collections" color="bg-green-500" total={sym + fmt2(report.totalCollected)}>
                  {report.empCollections.length === 0 ? <p className="text-gray-400 text-sm">No collections in this period</p> : (
                  <table className="w-full text-sm">
                  <thead><tr className="bg-green-50">{['Date','Agent','From','To','Collected','Paid to Agent','Bank Transfer (→ Company)','Notes'].map(function(h){return <th key={h} className="px-3 py-2 text-left text-xs font-semibold text-green-700">{h}</th>;})}</tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {report.empCollections.map(function(c){
                    const cSym = getCurrencySymbol(recordCurrency(c, emp));
                    return (
                    <tr key={c.id} className="hover:bg-green-50">
                    <td className="px-3 py-2 text-gray-600 whitespace-nowrap">{new Date(c.date).toLocaleDateString('en-GB')}</td>
                    <td className="px-3 py-2"><span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded-full text-xs font-bold">{c.agentCode}</span><span className="text-gray-400 text-xs ml-1">{c.agentCity}</span></td>
                    <td className="px-3 py-2 font-semibold">{c.fromCode||'—'}</td>
                    <td className="px-3 py-2 font-semibold">{c.toCode||'—'}</td>
                    <td className="px-3 py-2 font-bold text-green-700">{cSym}{fmt2(c.amountCollected)}</td>
                    <td className="px-3 py-2 text-red-600 font-semibold">{c.amountPaid>0?'-'+cSym+fmt2(c.amountPaid):'—'}</td>
                    <td className="px-3 py-2 text-blue-600 font-semibold">{(c.bankAmount||0)>0?<span className="flex items-center gap-1"><span className="text-xs">🏦</span>{cSym}{fmt2((c.bankAmount||0))}</span>:'—'}</td>
                    <td className="px-3 py-2 text-xs text-gray-600 whitespace-normal break-words max-w-xs">{noteText(c.notes) || <span className="text-gray-300">—</span>}</td>
                    </tr>
                    );})}
                    <tr className="bg-green-50 font-bold border-t-2 border-green-200">
                    <td colSpan="4" className="px-3 py-2 text-right text-gray-700 text-xs uppercase">Net Collections</td>
                    <td className="px-3 py-2 text-green-700" colSpan="3">
                    {(function() {
                      // Split the net totals by currency rather than adding mismatched
                      // currencies together under one (wrong) symbol.
                      const byCur = {};
                      report.empCollections.forEach(function(c) {
                        const cur = recordCurrency(c, emp);
                        if (!byCur[cur]) byCur[cur] = { collected: 0, paid: 0, bank: 0 };
                        byCur[cur].collected += c.amountCollected;
                        byCur[cur].paid += (c.amountPaid || 0);
                        byCur[cur].bank += (c.bankAmount || 0);
                      });
                      return Object.keys(byCur).map(function(cur) {
                        const s = getCurrencySymbol(cur);
                        const t = byCur[cur];
                        return (
                          <span key={cur} className="inline-flex items-center gap-3 mr-4">
                            <span className="text-green-700">{s}{fmt2(t.collected)}</span>
                            {t.paid > 0 && <span className="text-red-600">-{s}{fmt2(t.paid)}</span>}
                            {t.bank > 0 && <span className="text-blue-600">{s}{fmt2(t.bank)} (co.)</span>}
                          </span>
                        );
                      });
                    })()}
                    </td>
                    </tr>
                  </tbody>
                  </table>
                  )}
                  </Section>

                  {(report.empIraqPay && report.empIraqPay.length > 0) && (
                  <Section title="Pay in Iraq Collections" color="bg-indigo-500" total={(function() {
                   const byCur = { IQD:0, USD:0, GBP:0, EUR:0 };
                   report.empIraqPay.forEach(function(p){
                  byCur.IQD += (p.collectedIQD||0); byCur.USD += (p.collectedUSD||0);
                  byCur.GBP += (p.collectedGBP||0); byCur.EUR += (p.collectedEUR||0);
                   });
                   return Object.keys(byCur).filter(function(c){return byCur[c]>0;}).map(function(c){return getCurrencySymbol(c)+(c==='IQD'?byCur[c].toLocaleString():fmt2(byCur[c]));}).join(' + ') || sym+'0.00';
                  })()}>
                  <table className="w-full text-sm">
                  <thead><tr className="bg-indigo-50">{['Date','Shipment','Batch','To Office','Notes','Collected'].map(function(h){return <th key={h} className="px-3 py-2 text-left text-xs font-semibold text-indigo-700">{h}</th>;})}</tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {report.empIraqPay.map(function(p){
                    const amounts = [];
                    if (p.collectedIQD>0) amounts.push(getCurrencySymbol('IQD')+p.collectedIQD.toLocaleString());
                    if (p.collectedUSD>0) amounts.push(getCurrencySymbol('USD')+fmt2(p.collectedUSD));
                    if (p.collectedGBP>0) amounts.push(getCurrencySymbol('GBP')+fmt2(p.collectedGBP));
                    if (p.collectedEUR>0) amounts.push(getCurrencySymbol('EUR')+fmt2(p.collectedEUR));
                    return (
                    <tr key={p.id} className="hover:bg-indigo-50">
                    <td className="px-3 py-2 text-gray-600 whitespace-nowrap">{p.collectedAt ? new Date(p.collectedAt).toLocaleDateString('en-GB') : '—'}</td>
                    <td className="px-3 py-2"><span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold">{p.shipmentCode}</span></td>
                    <td className="px-3 py-2 text-gray-600">{p.batchName||'—'}</td>
                    <td className="px-3 py-2 text-gray-600">{p.toOffice||'—'}</td>
                    <td className="px-3 py-2 text-xs text-gray-600 whitespace-normal break-words max-w-xs">{iraqNoteText(p.notes) || <span className="text-gray-300">—</span>}</td>
                    <td className="px-3 py-2 font-bold text-indigo-700">{amounts.join(' / ')||'—'}</td>
                    </tr>
                    );})}
                    <tr className="bg-indigo-50 font-bold border-t-2 border-indigo-200">
                    <td colSpan="5" className="px-3 py-2 text-right text-gray-700 text-xs uppercase">Total ({report.empIraqPay.length} shipment{report.empIraqPay.length!==1?'s':''})</td>
                    <td className="px-3 py-2 text-indigo-700">
                    {(function() {
                      const byCur = { IQD:0, USD:0, GBP:0, EUR:0 };
                      report.empIraqPay.forEach(function(p){
                        byCur.IQD += (p.collectedIQD||0); byCur.USD += (p.collectedUSD||0);
                        byCur.GBP += (p.collectedGBP||0); byCur.EUR += (p.collectedEUR||0);
                      });
                      return Object.keys(byCur).filter(function(c){return byCur[c]>0;}).map(function(c){
                        return <div key={c}>{getCurrencySymbol(c)}{c==='IQD'?byCur[c].toLocaleString():fmt2(byCur[c])}</div>;
                      });
                    })()}
                    </td>
                    </tr>
                  </tbody>
                  </table>
                  </Section>
                  )}

                  <Section title="Earnings from Approved Timesheets" color="bg-blue-500" total={sym + fmt2(report.totalEarned)}>
                  {report.tsRows.length === 0 ? <p className="text-gray-400 text-sm">No approved timesheets in this period</p> : (
                  <table className="w-full text-sm">
                  <thead><tr className="bg-blue-50">{['Date','Regular Hrs','Overtime Hrs','Rate','Earned','Notes'].map(function(h){return <th key={h} className="px-3 py-2 text-left text-xs font-semibold text-blue-700">{h}</th>;})}</tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {report.tsRows.map(function(r,i){return (
                    <tr key={i} className="hover:bg-blue-50">
                    <td className="px-3 py-2 text-gray-600 whitespace-nowrap">{new Date(r.date).toLocaleDateString('en-GB')}</td>
                    <td className="px-3 py-2 text-gray-700">{r.regularHours.toFixed(1)}h</td>
                    <td className="px-3 py-2 text-amber-600 font-semibold">{r.overtimeHours > 0 ? r.overtimeHours.toFixed(1)+'h' : '—'}</td>
                    <td className="px-3 py-2 text-gray-500">{sym}{fmt2((parseFloat(report.hourlyRate)||0))}/hr</td>
                    <td className="px-3 py-2 font-bold text-blue-700">{sym}{fmt2(r.earned)}</td>
                    <td className="px-3 py-2 text-xs text-gray-600 whitespace-normal break-words max-w-xs">{r.note || <span className="text-gray-300">—</span>}</td>
                    </tr>
                    );})}
                    <tr className="bg-blue-50 font-bold border-t-2 border-blue-200">
                    <td colSpan="4" className="px-3 py-2 text-right text-gray-700 text-xs uppercase">Total Earned</td>
                    <td className="px-3 py-2 text-blue-700" colSpan="2">{sym}{fmt2(report.totalEarned)}</td>
                    </tr>
                  </tbody>
                  </table>
                  )}
                  </Section>

                  {report.accountCredits && report.accountCredits.length > 0 && (
                  <Section title="Account Credits" color="bg-indigo-500" total={'-' + sym + fmt2((report.totalAccountCredits||0))}>
                  <table className="w-full text-sm">
                  <thead><tr className="bg-indigo-50">{['Date','Note','Amount'].map(function(h){return <th key={h} className="px-3 py-2 text-left text-xs font-semibold text-indigo-700">{h}</th>;})}</tr></thead>
                  <tbody className="divide-y divide-gray-100">
                  {report.accountCredits.map(function(a){return (
                   <tr key={a.id} className="hover:bg-indigo-50">
                  <td className="px-3 py-2 text-gray-600 whitespace-nowrap">{new Date(a.date).toLocaleDateString('en-GB')}</td>
                  <td className="px-3 py-2 text-gray-700">{a.reason || 'Cash to accountant'}</td>
                  <td className="px-3 py-2 font-bold text-indigo-700">-{sym}{fmt2((parseFloat(a.amount)||0))}</td>
                   </tr>
                  );})}
                  <tr className="bg-indigo-50 font-bold border-t-2 border-indigo-200">
                  <td colSpan="2" className="px-3 py-2 text-right text-gray-700 text-xs uppercase">Total Credits</td>
                  <td className="px-3 py-2 text-indigo-700">-{sym}{fmt2((report.totalAccountCredits||0))}</td>
                  </tr>
                  </tbody>
                  </table>
                  </Section>
                  )}

                  <Section title="Approved Expenses" color="bg-teal-500" total={(function() {
                   const byCur = {};
                   report.empExpenses.forEach(function(e){ const cur = recordCurrency(e, emp); byCur[cur] = (byCur[cur]||0) + e.amount; });
                   const keys = Object.keys(byCur);
                   if (keys.length === 0) return sym + '0.00';
                   return keys.map(function(cur){ return getCurrencySymbol(cur) + fmt2(byCur[cur]); }).join(' + ');
                  })()}>
                  {report.empExpenses.length === 0 ? <p className="text-gray-400 text-sm">No approved expenses in this period</p> : (
                  <table className="w-full text-sm">
                  <thead><tr className="bg-teal-50">{['Date','Category','Description','Notes','Status','Amount'].map(function(h){return <th key={h} className="px-3 py-2 text-left text-xs font-semibold text-teal-700">{h}</th>;})}</tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {report.empExpenses.map(function(e){
                    const eSym = getCurrencySymbol(recordCurrency(e, emp));
                    return (
                    <tr key={e.id} className="hover:bg-teal-50">
                    <td className="px-3 py-2 text-gray-600 whitespace-nowrap">{new Date(e.date).toLocaleDateString('en-GB')}</td>
                    <td className="px-3 py-2"><span className="px-2 py-0.5 bg-teal-100 text-teal-700 rounded-full text-xs font-semibold">{e.category}</span></td>
                    <td className="px-3 py-2 text-gray-600">{e.description||'—'}</td>
                    <td className="px-3 py-2 text-xs text-gray-600 whitespace-normal break-words max-w-xs">{e.receiptNote || <span className="text-gray-300">—</span>}</td>
                    <td className="px-3 py-2"><span className={'px-2 py-0.5 rounded-full text-xs font-semibold capitalize ' + (e.status==='paid'?'bg-blue-100 text-blue-700':'bg-green-100 text-green-700')}>{e.status}</span></td>
                    <td className="px-3 py-2 font-bold text-teal-700">{eSym}{fmt2(e.amount)}</td>
                    </tr>
                    );})}
                    <tr className="bg-teal-50 font-bold border-t-2 border-teal-200">
                    <td colSpan="5" className="px-3 py-2 text-right text-gray-700 text-xs uppercase">Total Expenses</td>
                    <td className="px-3 py-2 text-teal-700">
                    {(function() {
                      const byCur = {};
                      report.empExpenses.forEach(function(e){ const cur = recordCurrency(e, emp); byCur[cur] = (byCur[cur]||0) + e.amount; });
                      const keys = Object.keys(byCur);
                      if (keys.length === 0) return sym + '0.00';
                      return keys.map(function(cur){ return <div key={cur}>{getCurrencySymbol(cur)}{fmt2(byCur[cur])}</div>; });
                    })()}
                    </td>
                    </tr>
                  </tbody>
                  </table>
                  )}
                  </Section>

                  {report.overlaps && report.overlaps.length > 0 && (
                  <div className="rounded-xl border-2 border-amber-400 bg-amber-50 p-4 mb-4">
                    <div className="flex items-start gap-3">
                    <span className="text-2xl">⚠️</span>
                    <div className="flex-1">
                      <p className="font-bold text-amber-800 text-sm mb-1">Date Range Overlap Warning</p>
                      <p className="text-xs text-amber-700 mb-2">This period overlaps with {report.overlaps.length} already-settled period{report.overlaps.length>1?'s':''}. Collections, earnings, or expenses on the overlapping days may be counted twice. Review before settling:</p>
                      <ul className="text-xs text-amber-800 space-y-1">
                      {report.overlaps.map(function(o,i){
                       return <li key={i} className="bg-amber-100 rounded px-2 py-1">• Already settled <b>{o.from}</b> to <b>{o.to}</b> ({sym}{fmt2(o.amount)}) on {o.date}</li>;
                      })}
                      </ul>
                    </div>
                    </div>
                  </div>
                  )}

                  {report.empIsMulti && report.currencyBreakdown && (
                  <div className="rounded-2xl border-2 border-sky-300 bg-sky-50 p-6 mb-6">
                    <p className="text-sm font-bold text-sky-800 uppercase tracking-wider mb-1">Currency Accounts</p>
                    <p className="text-xs text-sky-600 mb-4">This employee holds separate accounts per currency. Each is settled independently — wages are paid in {report.empDefaultCur}.</p>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {MULTI_CURRENCIES.map(function(cur) {
                      const L = report.currencyBreakdown[cur];
                      const csym = getCurrencySymbol(cur);
                      const active = L.opening || L.collected || L.paidAgents || L.earned || L.expenses || L.settled || L.credits || L.fxIn || L.fxOut;
                      return (
                      <div key={cur} className={'rounded-xl border-2 p-3 bg-white ' + (L.balance > 0.005 ? 'border-red-200' : L.balance < -0.005 ? 'border-green-200' : 'border-gray-200')}>
                        <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-gray-600">{cur}</span>
                        {cur === report.empDefaultCur && <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded-full font-semibold">wages</span>}
                        </div>
                        <p className="text-lg font-bold" style={{color: L.balance > 0.005 ? '#dc2626' : L.balance < -0.005 ? '#16a34a' : '#6b7280'}}>
                        {csym}{Math.abs(L.balance) < 0.005 ? '0.00' : fmt2(Math.abs(L.balance))}
                        </p>
                        <p className="text-[10px] font-semibold" style={{color: L.balance > 0.005 ? '#dc2626' : L.balance < -0.005 ? '#16a34a' : '#9ca3af'}}>
                        {L.balance > 0.005 ? 'Employee owes' : L.balance < -0.005 ? 'Company owes' : 'Clear'}
                        </p>
                        {active ? (
                        <div className="mt-2 pt-2 border-t border-gray-100 space-y-0.5 text-[10px] text-gray-500">
                          {Math.abs(L.opening) >= 0.005 ? <div className="flex justify-between"><span>Opening</span><span>{L.opening>0?'+':''}{csym}{fmt2(L.opening)}</span></div> : null}
                          {L.collected ? <div className="flex justify-between"><span>Collected</span><span>+{csym}{fmt2(L.collected)}</span></div> : null}
                          {L.paidAgents ? <div className="flex justify-between"><span>Paid agents</span><span>-{csym}{fmt2(L.paidAgents)}</span></div> : null}
                          {L.earned ? <div className="flex justify-between"><span>Earnings</span><span>-{csym}{fmt2(L.earned)}</span></div> : null}
                          {L.expenses ? <div className="flex justify-between"><span>Expenses</span><span>-{csym}{fmt2(L.expenses)}</span></div> : null}
                          {L.credits ? <div className="flex justify-between"><span>Credits</span><span>-{csym}{fmt2(L.credits)}</span></div> : null}
                          {L.settled ? <div className="flex justify-between"><span>Settled</span><span>-{csym}{fmt2(L.settled)}</span></div> : null}
                          {L.fxIn ? <div className="flex justify-between text-sky-600"><span>FX bought</span><span>+{csym}{fmt2(L.fxIn)}</span></div> : null}
                          {L.fxOut ? <div className="flex justify-between text-amber-600"><span>FX sold</span><span>-{csym}{fmt2(L.fxOut)}</span></div> : null}
                        </div>
                        ) : <p className="text-[10px] text-gray-300 mt-2">No activity</p>}
                        {Math.abs(L.balance) >= 0.005 && (
                        <div className="mt-2 pt-2 border-t border-gray-100">
                          {curSettleOpen === cur ? (
                          <div className="space-y-1.5">
                            <input type="number" min="0.01" step="0.01" max={Math.abs(L.balance)} value={curSettleAmt}
                              onChange={function(e){ setCurSettleAmt(e.target.value); }} placeholder={Math.abs(L.balance).toFixed(2)}
                              className="w-full border border-gray-300 rounded px-2 py-1 text-xs" />
                            <input type="date" value={curSettleDate || toDate}
                              onChange={function(e){ setCurSettleDate(e.target.value); }}
                              className="w-full border border-gray-300 rounded px-2 py-1 text-xs" />
                            <div className="flex gap-1">
                              <button onClick={function(){ handleSettleCurrency(cur); }} disabled={curSettling}
                                className={'flex-1 py-1 rounded text-[10px] font-bold text-white ' + (L.balance > 0 ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700')}>
                                {curSettling ? '…' : 'Confirm'}
                              </button>
                              <button onClick={function(){ setCurSettleOpen(null); }} className="px-2 py-1 rounded text-[10px] font-semibold bg-gray-100 text-gray-600 hover:bg-gray-200">✕</button>
                            </div>
                          </div>
                          ) : (
                          <button onClick={function(){ setCurSettleOpen(cur); setCurSettleAmt(Math.abs(L.balance).toFixed(2)); setCurSettleDate(toDate); setCurSettleNoteVal(''); }}
                            className={'w-full py-1 rounded text-[10px] font-bold ' + (L.balance > 0 ? 'bg-red-50 text-red-700 hover:bg-red-100' : 'bg-green-50 text-green-700 hover:bg-green-100')}>
                            Settle this account
                          </button>
                          )}
                        </div>
                        )}
                      </div>
                      );
                    })}
                    </div>
                  </div>
                  )}

                  <div className={'rounded-2xl border-2 p-6 mb-6 ' + (report.empIsMulti ? 'bg-gray-50 border-gray-200' : report.balance > 0 ? 'bg-red-50 border-red-300' : report.balance < 0 ? 'bg-green-50 border-green-300' : 'bg-gray-50 border-gray-300')}>
                  <p className="text-sm font-bold text-gray-600 uppercase tracking-wider mb-4">
                    {report.empIsMulti ? 'Combined Summary (all currencies — reference only)' : 'Final Balance Summary'}
                  </p>
                  <div className="space-y-2 mb-4">
                  {Math.abs(report.openingBalance) >= 0.01 && (
                  <div className="flex justify-between text-sm pb-2 mb-1 border-b border-dashed border-gray-300">
                  <span className="text-gray-600 font-semibold">Opening Balance (carried forward)</span>
                  <span className={'font-semibold ' + (report.openingBalance > 0 ? 'text-red-600' : 'text-green-600')}>
                    {report.openingBalance > 0 ? '+' : '−'}{sym}{fmt2(Math.abs(report.openingBalance))}
                  </span>
                  </div>
                  )}
                  <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Agent Collections Received</span>
                  <span className="font-semibold text-green-700">+{groupByCur(report.empCollections,'amountCollected')}</span>
                  </div>
                  {report.totalPaidToAgents > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Paid to Agents</span>
                    <span className="font-semibold text-red-600">-{groupByCur(report.empCollections,'amountPaid')}</span>
                  </div>
                  )}
                  {(report.totalAccountCredits||0) > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Account Credits (Cash to Accountant)</span>
                    <span className="font-semibold text-indigo-600">-{groupByCur(report.accountCredits,'amount')}</span>
                  </div>
                  )}
                  <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Earnings (timesheets)</span>
                  <span className="font-semibold text-red-600">-{sym}{fmt2(report.totalEarned)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Approved Expenses</span>
                  <span className="font-semibold text-red-600">-{groupByCur(report.empExpenses,'amount')}</span>
                  </div>
                  {report.settlementRecords && report.settlementRecords.length > 0 && (
                  <div className="border-t border-dashed border-gray-300 pt-2">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600 font-semibold">Settled This Period {report.previousPayments < 0 ? '(company → employee)' : report.previousPayments > 0 ? '(employee → company)' : ''}</span>
                      <span className={'font-semibold ' + (report.previousPayments > 0 ? 'text-blue-600' : 'text-orange-600')}>
                        {report.previousPayments > 0 ? '-' : '+'}{sym}{fmt2(Math.abs(report.previousPayments))}
                      </span>
                    </div>
                    {report.settlementRecords.map(function(s,i){
                      const cleanNote = (s.reason||'').replace(/\[PERIOD:[^\]]+\]\s*/,'');
                      const amt = parseFloat(s.amount);
                      const dir = amt < 0 ? 'Company paid employee' : 'Employee paid company';
                      return (
                      <div key={s.id||i} className="flex justify-between items-center text-xs text-gray-500 bg-white/60 rounded px-2 py-1 mb-1">
                        <span>{s.date} · {sym}{fmt2(Math.abs(amt))} · <span className={amt < 0 ? 'text-orange-600' : 'text-blue-600'}>{dir}</span>{cleanNote ? ' · ' + cleanNote : ''}</span>
                        <button onClick={function(){handleDeleteSettlement(s);}} className="ml-2 px-2 py-0.5 bg-red-100 text-red-700 rounded hover:bg-red-200 text-xs font-semibold">Remove</button>
                      </div>
                      );
                    })}
                  </div>
                  )}
                  {report.previousBonuses > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Bonuses / Sick Pay</span>
                    <span className="font-semibold text-red-600">-{sym}{fmt2(report.previousBonuses)}</span>
                  </div>
                  )}
                  {report.previousPenalties > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Penalties / Advances</span>
                    <span className="font-semibold text-green-600">+{sym}{fmt2(report.previousPenalties)}</span>
                  </div>
                  )}
                  {report.empIsMulti ? (
                  <p className="text-xs text-gray-400 text-center border-t border-dashed border-gray-300 pt-3 mt-2">
                    This combined figure adds different currencies together and is not a real amount — see the Currency Accounts above for the actual balance owed in each currency.
                  </p>
                  ) : (
                  <div className="flex justify-between font-bold text-lg border-t-2 border-gray-300 pt-3 mt-2">
                  <span className="text-gray-800">
                    {report.balance > 0 ? 'Employee Owes Company' : report.balance < 0 ? 'Company Owes Employee' : 'Balance Clear'}
                  </span>
                  <span className={report.balance > 0 ? 'text-red-700' : report.balance < 0 ? 'text-green-700' : 'text-gray-500'}>
                    {report.balance > 0 ? '+' : ''}{sym}{fmt2(Math.abs(report.balance))}
                  </span>
                  </div>
                  )}
                  </div>

                  {report.balance !== 0 && report.empIsMulti && (
                  <div className="border-t border-gray-200 pt-4 mt-4">
                  <p className="text-sm text-gray-500">This employee holds separate currency accounts — settle each one individually using the "Settle this account" button on its card in the Currency Accounts panel above.</p>
                  </div>
                  )}

                  {report.balance !== 0 && !report.empIsMulti && (
                  <div className="border-t border-gray-200 pt-4 mt-4">
                  <p className="text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide">Settle Balance</p>
                  <div className="flex gap-3 items-end flex-wrap mb-2">
                    <div>
                    <label className="block text-xs text-gray-500 mb-1">Amount to Settle ({sym})</label>
                    <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    max={fmt2(Math.abs(report.balance))}
                    value={settleAmount}
                    onChange={function(e){setSettleAmount(e.target.value);}}
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-36 focus:outline-none focus:ring-2 focus:ring-indigo-400 font-semibold"
                    />
                    </div>
                    <div>
                    <label className="block text-xs text-gray-500 mb-1">Settlement Date</label>
                    <input
                    type="date"
                    value={settleDate}
                    min={fromDate}
                    max={toDate}
                    onChange={function(e){setSettleDate(e.target.value);}}
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                    </div>
                    <div className="flex-1 min-w-48">
                    <label className="block text-xs text-gray-500 mb-1">Settlement Note (optional)</label>
                    <input value={settleNote} onChange={function(e){setSettleNote(e.target.value);}} placeholder="e.g. Cash collected on 06/05/2026" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                    </div>
                    <button onClick={handleSettle} disabled={settling || !settleAmount || parseFloat(settleAmount) <= 0} className={'px-5 py-2 rounded-lg font-bold text-sm transition whitespace-nowrap ' + (settling || !settleAmount || parseFloat(settleAmount) <= 0 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : report.balance > 0 ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-green-600 text-white hover:bg-green-700')}>
                    {settling ? 'Processing...' : report.balance > 0 ? 'Collect ' + sym + fmt2((parseFloat(settleAmount)||0)) : 'Pay ' + sym + fmt2((parseFloat(settleAmount)||0))}
                    </button>
                  </div>
                  {settleAmount && parseFloat(settleAmount) > 0 && parseFloat(settleAmount) < Math.abs(report.balance) && (
                    <p className="text-xs text-amber-600 font-semibold mt-1">
                    Remaining balance after settlement: {sym}{fmt2((Math.abs(report.balance) - parseFloat(settleAmount)))} — will carry forward to next period
                    </p>
                  )}
                  {settleAmount && parseFloat(settleAmount) >= Math.abs(report.balance) && (
                    <p className="text-xs text-green-600 font-semibold mt-1">
                    Full balance will be cleared
                    </p>
                  )}
                  </div>
                  )}
                  {report.balance === 0 && (
                  <div className="flex items-center gap-2 text-green-700 font-semibold mt-2">
                  <span className="text-2xl">✓</span> All accounts balanced
                  </div>
                  )}
                  </div>
                  </div>
                  )}
                  </div>
                  </div>
                );
            };

            const CompanyAccounting = ({ onClose, visibleEmployees: visEmp, persistedState, onStateChange }) => {
                const today = new Date().toISOString().split('T')[0];
                const mk = (k) => (v) => onStateChange && onStateChange(function(s){return{...s,[k]:typeof v==='function'?v(s[k]):v};});
                const adjAmountRef = React.useRef(null);
                const adjHoursRef = React.useRef(null);
                const adjReasonRef = React.useRef(null);
                const fromDate = persistedState ? persistedState.fromDate : today.slice(0,8)+'01'; const setFromDate = mk('fromDate');
                const toDate = persistedState ? persistedState.toDate : today; const setToDate = mk('toDate');
                const branchFilter = persistedState ? persistedState.branchFilter : ''; const setBranchFilter = mk('branchFilter');
                const countryFilter = persistedState ? persistedState.countryFilter : ''; const setCountryFilter = mk('countryFilter');
                const report = persistedState ? persistedState.report : null; const setReport = mk('report');
                const collapsed = persistedState ? persistedState.collapsed : {collections:false,payroll:false,expenses:false,summary:false};
                const setCollapsed = mk('collapsed');
                const toggleSection = function(key) { setCollapsed(function(prev) { return Object.assign({}, prev, {[key]: !prev[key]}); }); };
                const [coSettling, setCoSettling] = useState(false);
                const [coSettleAmount, setCoSettleAmount] = useState('');
                const [coSettleDate, setCoSettleDate] = useState('');
                const [coSettleNote, setCoSettleNote] = useState('');
                // Currency symbol follows the selected Country filter (Netherlands/Belgium → €,
                // Iraq → IQD, etc). Falls back to £ when no country is selected (mixed/all).
                const sym = getCurrencySymbol(getCurrencyForCountry(countryFilter) || 'GBP');

                const countryList = [...new Set(visEmp.filter(function(e) { return !e.isAdmin && e.country; }).map(function(e) { return e.country; }))].sort();

                // Restrict branch & country options based on the current admin's permissions.
                // If admin has canViewBranchOnly, they may only filter within their assigned branches.
                // If admin has canViewCountryOnly, they may only filter within their assigned country.
                const perms = (currentUser && currentUser.adminPermissions) || {};
                const allowedBranches = (perms.canViewBranchOnly && Array.isArray(perms.restrictedBranches) && perms.restrictedBranches.length > 0)
                  ? perms.restrictedBranches
                  : null; // null = no restriction
                const allowedCountry = perms.canViewCountryOnly
                  ? ((perms.restrictedCountry || currentUser.country || '').trim() || null)
                  : null;

                const visibleBranchList = allowedBranches
                  ? branchList.filter(function(b){ return allowedBranches.includes(b); })
                  : branchList;
                const visibleCountryList = allowedCountry
                  ? countryList.filter(function(c){ return c && c.toLowerCase().trim() === allowedCountry.toLowerCase().trim(); })
                  : countryList;

                // If the admin is restricted to a single branch/country, auto-select it and lock the field
                React.useEffect(function(){
                  if (allowedBranches && allowedBranches.length === 1 && branchFilter !== allowedBranches[0]) {
                   setBranchFilter(allowedBranches[0]);
                  }
                  if (allowedCountry && countryFilter !== allowedCountry) {
                   setCountryFilter(allowedCountry);
                  }
                }, []);

                const handleAddCredit = async function() {
                  const amt = parseFloat(creditAmt);
                  if (!creditEmpId) { alert('Please select an employee.'); return; }
                  if (!amt || amt <= 0) { alert('Please enter a valid amount.'); return; }
                  setCreditSaving(true);
                  try {
                   await apiCall(API_ENDPOINTS.adjustments, { method: 'POST', body: JSON.stringify({ employeeId: parseInt(creditEmpId), type: 'account_credit', amount: amt, reason: creditNote || 'Account credit', date: creditDate }) });
                   await loadAdjustmentsFromAPI();
                   setCreditEmpId(''); setCreditAmt(''); setCreditNote(''); setAddingCredit(false);
                  } catch(e) { alert('Unable to save the account credit: ' + e.message); }
                  setCreditSaving(false);
                };
                const handleDeleteCredit = async function(a) {
                  if (!window.confirm('Delete credit of ' + sym + fmt2(parseFloat(a.amount)) + ' for ' + a.employeeName + '?')) return;
                  try { await apiCall(API_ENDPOINTS.adjustments + '/' + a.id, { method: 'DELETE' }); await loadAdjustmentsFromAPI(); }
                  catch(e) { alert('Unable to delete the account credit: ' + e.message); }
                };

                const filteredEmp = visEmp.filter(function(e) {
                  if (e.isAdmin) return false;
                  if (branchFilter && !(e.branches||[]).includes(branchFilter)) return false;
                  if (countryFilter && e.country !== countryFilter) return false;
                  // Enforce admin's allowed branches even if no explicit branchFilter is set
                  if (!branchFilter && allowedBranches) {
                   if (!(e.branches||[]).some(function(b){return allowedBranches.includes(b);})) return false;
                  }
                  if (!countryFilter && allowedCountry) {
                   if (!e.country || e.country.toLowerCase().trim() !== allowedCountry.toLowerCase().trim()) return false;
                  }
                  return true;
                });

                const generateReport = function() {
                  const cols = agentCollections.filter(function(c) {
                  return filteredEmp.some(function(e) { return e.id === c.employeeId; }) && c.date >= fromDate && c.date <= toDate;
                  });
                  const totalCashCollected = cols.reduce(function(s,c) { return s + c.amountCollected; }, 0);
                  const totalBankCollected = cols.reduce(function(s,c) { return s + (c.bankAmount||0); }, 0);
                  const totalPaidToAgents = cols.reduce(function(s,c) { return s + c.amountPaid; }, 0);
                  const totalCollections = totalCashCollected + totalBankCollected;
                  // Bank transfers go straight into the company's MAIN account, not through the branch,
                  // so they are excluded from the branch's net collections and profit. Cash only.
                  const netCollections = totalCashCollected - totalPaidToAgents;

                  const exps = expenses.filter(function(e) {
                  return filteredEmp.some(function(v) { return v.id === e.employeeId; }) && (e.status === 'approved' || e.status === 'paid') && e.date >= fromDate && e.date <= toDate;
                  });
                  const totalExpenses = exps.reduce(function(s,e) { return s + e.amount; }, 0);
                  // Expenses in this period that belong to the selected branch but are NOT counted
                  // (still pending or rejected), plus expenses recorded against admin accounts.
                  const excludedExps = expenses.filter(function(e) {
                  return e.date >= fromDate && e.date <= toDate && (e.status === 'pending' || e.status === 'rejected')
                    && filteredEmp.some(function(v) { return v.id === e.employeeId; });
                  });

                  const empPayroll = [];
                  filteredEmp.forEach(function(emp) {
                  const empTs = timesheets.filter(function(ts) {
                  return ts.employeeId === emp.id && ts.status === 'approved' && ts.date >= fromDate && ts.date <= toDate;
                  });
                  if (empTs.length === 0) return;
                  const rate = parseFloat(emp.hourlyRate) || 0;
                  const otMult = (emp.overtimeRate != null && emp.overtimeRate !== '') ? parseFloat(emp.overtimeRate) : (payrollSettings.overtimeMultiplier || 1.5);
                  let pay = 0;
                  empTs.forEach(function(ts) {
                  const reg = parseFloat(ts.regularHours)||0;
                  const ot = parseFloat(ts.overtimeHours)||0;
                  // Use the rate stamped on this shift when it was worked, not the employee's
                  // current rate — a rate change today must not re-price shifts already worked.
                  const shiftRate = (ts.hourlyRate != null && ts.hourlyRate !== '') ? parseFloat(ts.hourlyRate) : rate;
                  const shiftOtMult = (ts.overtimeRate != null && ts.overtimeRate !== '') ? parseFloat(ts.overtimeRate) : otMult;
                  // Stored hours already exclude break; pay is simply hours × rate.
                  pay += reg * shiftRate + ot * shiftRate * shiftOtMult;
                  });
                  if (pay > 0) empPayroll.push({ name: emp.firstName + ' ' + emp.lastName, code: emp.employeeId, currency: getCurrencySymbol(emp.currency), pay: pay });
                  });
                  const totalPayroll = empPayroll.reduce(function(s,e) { return s + e.pay; }, 0);

                  const byAgent = {};
                  cols.forEach(function(c) {
                  const key = c.agentCode + '|' + c.agentCity;
                  if (!byAgent[key]) byAgent[key] = { code: c.agentCode, city: c.agentCity, cash: 0, bank: 0, paid: 0, count: 0 };
                  byAgent[key].cash += c.amountCollected;
                  byAgent[key].bank += (c.bankAmount||0);
                  byAgent[key].paid += c.amountPaid;
                  byAgent[key].count++;
                  });

                  const margin = netCollections - totalExpenses - totalPayroll;

                  // Branch cash settlements: cash the branch has handed over to the company HQ.
                  // Tagged by branch name so each branch settles independently. Bank transfers are
                  // excluded from what the branch owes (they already went to the main account).
                  const branchKey = branchFilter || '__ALL__';
                  const branchSettlements = financialAdjustments.filter(function(a){
                   if (a.type !== 'branch_settle') return false;
                   const m = (a.reason||'').match(/\[BRANCH:([^\]]*)\]/);
                   const bk = m ? m[1] : '__ALL__';
                   return bk === branchKey && a.date >= fromDate && a.date <= toDate;
                  });
                  const totalSettled = branchSettlements.reduce(function(s,a){ return s + (parseFloat(a.amount)||0); }, 0);

                  // ── Carry-forward opening balance ──────────────────────────────
                  // Everything the branch owed from BEFORE this period that wasn't settled yet.
                  // = (net cash − payroll − expenses) for all dates < fromDate, minus settlements < fromDate.
                  // This mirrors the Employee Accounting running ledger so unsettled cash rolls forward.
                  const calcBranchPosition = function(empSet, dateFilter) {
                   const pCols = agentCollections.filter(function(c){ return empSet.some(function(e){return e.id===c.employeeId;}) && dateFilter(c.date); });
                   const pCash = pCols.reduce(function(s,c){ return s + c.amountCollected; }, 0);
                   const pPaid = pCols.reduce(function(s,c){ return s + c.amountPaid; }, 0);
                   const pNet = pCash - pPaid;
                   const pExp = expenses.filter(function(e){ return empSet.some(function(v){return v.id===e.employeeId;}) && (e.status==='approved'||e.status==='paid') && dateFilter(e.date); })
                  .reduce(function(s,e){ return s + e.amount; }, 0);
                   let pPay = 0;
                   empSet.forEach(function(emp){
                  const rate = parseFloat(emp.hourlyRate)||0;
                  const otMult = (emp.overtimeRate != null && emp.overtimeRate !== '') ? parseFloat(emp.overtimeRate) : (payrollSettings.overtimeMultiplier || 1.5);
                  timesheets.filter(function(ts){ return ts.employeeId===emp.id && ts.status==='approved' && dateFilter(ts.date); })
                   .forEach(function(ts){
                  const shiftRate = (ts.hourlyRate != null && ts.hourlyRate !== '') ? parseFloat(ts.hourlyRate) : rate;
                  const shiftOtMult = (ts.overtimeRate != null && ts.overtimeRate !== '') ? parseFloat(ts.overtimeRate) : otMult;
                  pPay += (parseFloat(ts.regularHours)||0)*shiftRate + (parseFloat(ts.overtimeHours)||0)*shiftRate*shiftOtMult;
                   });
                   });
                   return pNet - pExp - pPay;
                  };
                  const priorActivity = calcBranchPosition(filteredEmp, function(d){ return d < fromDate; });
                  const priorSettled = financialAdjustments.filter(function(a){
                   if (a.type !== 'branch_settle') return false;
                   const m = (a.reason||'').match(/\[BRANCH:([^\]]*)\]/);
                   const bk = m ? m[1] : '__ALL__';
                   return bk === branchKey && a.date < fromDate;
                  }).reduce(function(s,a){ return s + (parseFloat(a.amount)||0); }, 0);
                  // A settlement payment always moves the balance TOWARD zero, regardless of which
                  // way the debt runs. If priorActivity is positive (branch owed company), a
                  // settlement reduces it; if negative (company owed branch), a settlement
                  // increases it back toward zero. Always subtracting here was double-counting
                  // any settlement made while the company owed the branch.
                  const openingBalance = priorActivity >= 0 ? (priorActivity - priorSettled) : (priorActivity + priorSettled);

                  // Cash the branch should hand to company = brought-forward balance + this period's net,
                  // minus expenses/payroll paid from branch cash this period. A settlement this period
                  // always moves the balance TOWARD zero — subtract if the branch owed company,
                  // add back if the company owed the branch (otherwise a settlement while the
                  // company owes the branch would double the debt instead of clearing it).
                  const rawBalance = openingBalance + netCollections - totalExpenses - totalPayroll;
                  const branchCashDue = rawBalance >= 0 ? (rawBalance - totalSettled) : (rawBalance + totalSettled);

                  setReport({ totalCashCollected, totalBankCollected, totalCollections, totalPaidToAgents, netCollections, totalExpenses, totalPayroll, empPayroll, margin, byAgent: Object.values(byAgent), exps, excludedExps, periodStart: fromDate, periodEnd: toDate, branchSettlements, totalSettled, branchCashDue, openingBalance, branchName: branchFilter || 'All Branches' });
                };

                React.useEffect(function(){
                  if (report) { setCoSettleAmount(Math.abs(report.branchCashDue).toFixed(2)); setCoSettleDate(toDate); }
                  else { setCoSettleAmount(''); setCoSettleDate(''); }
                }, [report]);

                const handleBranchSettle = async function() {
                  if (!report) return;
                  const amount = parseFloat(coSettleAmount);
                  if (!amount || amount <= 0) { alert('Please enter a valid amount.'); return; }
                  if (amount > Math.abs(report.branchCashDue) + 0.005) { alert('Amount cannot exceed the outstanding cash of ' + sym + fmt2(Math.abs(report.branchCashDue))); return; }
                  const effDate = coSettleDate || toDate;
                  if (effDate < fromDate || effDate > toDate) {
                   if (!window.confirm('\u26a0\ufe0f The settlement date (' + effDate + ') is outside this period (' + fromDate + ' to ' + toDate + '). Continue?')) return;
                  }
                  const isPartial = amount < Math.abs(report.branchCashDue) - 0.005;
                  if (!window.confirm((isPartial ? 'Record partial branch settlement of ' : 'Record full branch settlement of ') + sym + fmt2(amount) + ' for ' + report.branchName + ' dated ' + effDate + '?\nThis records cash handed from the branch to the company main account.')) return;
                  setCoSettling(true);
                  try {
                   const branchTag = '[BRANCH:' + (branchFilter || '__ALL__') + ']';
                   const reason = branchTag + ' ' + (coSettleNote || ('Branch cash settlement ' + report.branchName + ' ' + fromDate + ' to ' + toDate));
                   const data = await apiCall(API_ENDPOINTS.adjustments, {
                  method: 'POST',
                  body: JSON.stringify({ employeeId: currentUser.id, type: 'branch_settle', amount: amount, reason: reason, date: effDate })
                   });
                   if (data.success) {
                  await loadAdjustmentsFromAPI();
                  alert('\u2705 Branch settlement of ' + sym + fmt2(amount) + ' recorded for ' + report.branchName + ' on ' + effDate + '.');
                  setCoSettleNote('');
                  generateReport();
                   } else alert('Unable to record the settlement: ' + (data.error || 'Unknown error'));
                  } catch(e) { alert('Unable to record the settlement: ' + e.message); }
                  setCoSettling(false);
                };

                const handleDeleteBranchSettle = async function(s) {
                  if (!window.confirm('Delete this branch settlement of ' + sym + fmt2(parseFloat(s.amount)) + ' dated ' + s.date + '?')) return;
                  try {
                   await apiCall(API_ENDPOINTS.adjustments + '/' + s.id, { method: 'DELETE' });
                   await loadAdjustmentsFromAPI();
                   generateReport();
                  } catch(e) { alert('Unable to delete the settlement: ' + e.message); }
                };

                const exportCSV = function() {
                  if (!report) return;
                  let csv = 'COMPANY ACCOUNTING REPORT\n';
                  csv += 'Period,' + report.periodStart + ' to ' + report.periodEnd + '\n\n';
                  csv += 'COLLECTIONS\n';
                  csv += 'Cash Collected,' + report.totalCashCollected.toFixed(2) + '\n';
                  csv += 'Bank Transfers,' + report.totalBankCollected.toFixed(2) + '\n';
                  csv += 'Paid to Agents,-' + report.totalPaidToAgents.toFixed(2) + '\n';
                  csv += 'Net Collections,' + report.netCollections.toFixed(2) + '\n\n';
                  csv += 'PAYROLL\n';
                  report.empPayroll.forEach(function(e) { csv += '"'+e.name+'",'+e.pay.toFixed(2)+'\n'; });
                  csv += 'Total Payroll,-' + report.totalPayroll.toFixed(2) + '\n\n';
                  csv += 'EXPENSES\n';
                  csv += 'Total Expenses,-' + report.totalExpenses.toFixed(2) + '\n\n';
                  csv += 'NET MARGIN,' + report.margin.toFixed(2) + '\n';
                  const blob = new Blob([csv], { type: 'text/csv' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url; a.download = 'company_accounting_' + fromDate + '_' + toDate + '.csv'; a.click();
                };

                const printReport = function() {
                  if (!report) return;
                  const marginColor = report.margin >= 0 ? '#16a34a' : '#dc2626';
                  const agentRows = report.byAgent.map(function(a) {
                  return '<tr><td>'+a.code+'</td><td>'+a.city+'</td><td>'+a.count+'</td><td>'+sym+fmt2(a.cash)+'</td><td>'+(a.bank>0?sym+fmt2(a.bank):'—')+'</td><td>'+(a.paid>0?'-'+sym+fmt2(a.paid):'—')+'</td><td><b>'+sym+fmt2((a.cash-a.paid))+'</b></td></tr>';
                  }).join('');
                  const payRows = report.empPayroll.map(function(e) {
                  return '<tr><td>'+e.name+'</td><td>'+e.code+'</td><td><b>'+e.currency+fmt2(e.pay)+'</b></td></tr>';
                  }).join('');
                  const html = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Company Accounting</title>'
                  +'<style>*{margin:0;padding:0;box-sizing:border-box;}body{font-family:Arial,sans-serif;font-size:11px;padding:20px;color:#1f2937;}h1{font-size:18px;color:#4338ca;margin-bottom:2px;}.sub{color:#6b7280;font-size:11px;margin-bottom:16px;}.sec{margin-bottom:16px;}.sec-title{font-size:10px;font-weight:bold;text-transform:uppercase;letter-spacing:.05em;color:#374151;padding-bottom:3px;border-bottom:2px solid #e5e7eb;margin-bottom:6px;display:flex;justify-content:space-between;}table{width:100%;border-collapse:collapse;font-size:10px;margin-bottom:4px;}th{background:#f9fafb;text-align:left;padding:4px 6px;font-size:9px;text-transform:uppercase;color:#6b7280;border-bottom:1px solid #e5e7eb;}td{padding:4px 6px;border-bottom:1px solid #f3f4f6;}.sum{background:#f0fdf4;border:2px solid #bbf7d0;border-radius:6px;padding:12px;margin-top:12px;}.srow{display:flex;justify-content:space-between;padding:2px 0;font-size:11px;}.stotal{display:flex;justify-content:space-between;padding-top:8px;margin-top:6px;border-top:2px solid #e5e7eb;font-size:15px;font-weight:bold;}.footer{margin-top:20px;text-align:center;font-size:9px;color:#9ca3af;}@page{size:A4 portrait;margin:10mm;}@media print{body{padding:8px;}}</style>'
                  +'</head><body>'
                  +'<h1>Company Accounting Report</h1>'
                  +'<div class="sub">Period: '+new Date(report.periodStart).toLocaleDateString('en-GB',{day:'2-digit',month:'long',year:'numeric'})+' — '+new Date(report.periodEnd).toLocaleDateString('en-GB',{day:'2-digit',month:'long',year:'numeric'})+'</div>'
                  +'<div class="sec"><div class="sec-title"><span>Agent Collections</span><span>Net: '+sym+fmt2(report.netCollections)+'</span></div>'
                  +'<table><thead><tr><th>Code</th><th>City</th><th>Records</th><th>Cash</th><th>Bank</th><th>Paid to Agent</th><th>Net</th></tr></thead><tbody>'+agentRows
                  +'<tr style="background:#f0fdf4;font-weight:bold;"><td colspan="3" style="text-align:right;">TOTAL</td><td>'+sym+fmt2(report.totalCashCollected)+'</td><td>'+sym+fmt2(report.totalBankCollected)+'</td><td>-'+sym+fmt2(report.totalPaidToAgents)+'</td><td>'+sym+fmt2(report.netCollections)+'</td></tr>'
                  +'</tbody></table></div>'
                  +'<div class="sec"><div class="sec-title"><span>Employee Payroll</span><span>Total: '+sym+fmt2(report.totalPayroll)+'</span></div>'
                  +'<table><thead><tr><th>Employee</th><th>ID</th><th>Pay</th></tr></thead><tbody>'+payRows
                  +'<tr style="background:#eff6ff;font-weight:bold;"><td colspan="2" style="text-align:right;">TOTAL PAYROLL</td><td>'+sym+fmt2(report.totalPayroll)+'</td></tr>'
                  +'</tbody></table></div>'
                  +'<div class="sec"><div class="sec-title"><span>Approved Expenses</span><span>Total: '+sym+fmt2(report.totalExpenses)+'</span></div>'
                  +'<table><thead><tr><th>Date</th><th>Employee</th><th>Category</th><th>Description</th><th>Amount</th></tr></thead><tbody>'
                  +report.exps.map(function(e){return '<tr><td>'+new Date(e.date).toLocaleDateString('en-GB')+'</td><td>'+e.employeeName+'</td><td>'+e.category+'</td><td>'+(e.description||'')+'</td><td>'+sym+fmt2(e.amount)+'</td></tr>';}).join('')
                  +'<tr style="background:#f0fdfa;font-weight:bold;"><td colspan="4" style="text-align:right;">TOTAL EXPENSES</td><td>'+sym+fmt2(report.totalExpenses)+'</td></tr>'
                  +'</tbody></table></div>'
                  +'<div class="sum"><div style="font-size:9px;font-weight:bold;text-transform:uppercase;letter-spacing:.05em;color:#374151;margin-bottom:8px;">Profit & Loss Summary</div>'
                  +'<div class="srow"><span>Net Agent Collections</span><span style="color:#16a34a;font-weight:600;">+'+sym+fmt2(report.netCollections)+'</span></div>'
                  +'<div class="srow"><span>Total Payroll</span><span style="color:#dc2626;font-weight:600;">-'+sym+fmt2(report.totalPayroll)+'</span></div>'
                  +'<div class="srow"><span>Total Expenses</span><span style="color:#dc2626;font-weight:600;">-'+sym+fmt2(report.totalExpenses)+'</span></div>'
                  +'<div class="stotal"><span style="color:'+marginColor+';">'+(report.margin>=0?'Net Profit':'Net Loss')+'</span><span style="color:'+marginColor+';">'+(report.margin>=0?'+':'')+sym+fmt2(report.margin)+'</span></div>'
                  +'</div>'
                  +'<div class="footer">B-Post Employee Management System &nbsp;·&nbsp; Generated '+new Date().toLocaleString('en-GB')+'</div>'
                  +'</body></html>';
                  const w = window.open('','_blank','width=860,height=1100');
                  if (!w) { alert('Please allow pop-ups to use the print feature.'); return; }
                  w.document.write(html);
                  w.document.close();
                  w.focus();
                  setTimeout(function() { w.print(); }, 500);
                };

                return (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-50 p-4 overflow-y-auto">
                  <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl my-8">
                  <div className="sticky top-0 z-10 bg-gradient-to-r from-purple-700 to-indigo-700 rounded-t-2xl px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <BarChart3 className="w-7 h-7 text-white" />
                    <h2 className="text-xl font-bold text-white">Company Accounting</h2>
                  </div>
                  <button onClick={onClose} className="bg-purple-800 hover:bg-purple-900 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition">
                    <X className="w-4 h-4" />Close
                  </button>
                  </div>

                  <div className="p-6 border-b border-gray-200 flex flex-wrap gap-3 items-end">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Start Date</label>
                    <input type="date" value={fromDate} onChange={function(e){setFromDate(e.target.value);setReport(null);}} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">End Date</label>
                    <input type="date" value={toDate} onChange={function(e){setToDate(e.target.value);setReport(null);}} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  {visibleBranchList.length > 0 && (
                    <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Branch {allowedBranches && <span className="text-amber-600 text-[10px]">(restricted)</span>}</label>
                    <select value={branchFilter} onChange={function(e){setBranchFilter(e.target.value);setReport(null);}}
                     disabled={allowedBranches && allowedBranches.length === 1}
                     className={'border border-gray-300 rounded-lg px-3 py-2 text-sm ' + (allowedBranches && allowedBranches.length === 1 ? 'bg-gray-100 text-gray-700 cursor-not-allowed' : 'bg-white')}>
                    {!allowedBranches && <option value="">All Branches</option>}
                    {allowedBranches && allowedBranches.length > 1 && <option value="">All My Branches</option>}
                    {visibleBranchList.map(function(b){return <option key={b} value={b}>{b}</option>;})}
                    </select>
                    </div>
                  )}
                  {visibleCountryList.length > 0 && (
                    <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Country {allowedCountry && <span className="text-amber-600 text-[10px]">(restricted)</span>}</label>
                    <select value={countryFilter} onChange={function(e){setCountryFilter(e.target.value);setReport(null);}}
                     disabled={!!allowedCountry}
                     className={'border border-gray-300 rounded-lg px-3 py-2 text-sm ' + (allowedCountry ? 'bg-gray-100 text-gray-700 cursor-not-allowed' : 'bg-white')}>
                    {!allowedCountry && <option value="">All Countries</option>}
                    {visibleCountryList.map(function(c){return <option key={c} value={c}>{c}</option>;})}
                    </select>
                    </div>
                  )}
                  <button onClick={generateReport} className="bg-purple-700 text-white px-5 py-2 rounded-lg font-semibold hover:bg-purple-800 transition text-sm">Generate Report</button>
                  {report && <button onClick={exportCSV} className="bg-green-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-green-700 transition text-sm">Export CSV</button>}
                  {report && <button onClick={printReport} className="bg-gray-700 text-white px-5 py-2 rounded-lg font-semibold hover:bg-gray-800 transition text-sm flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6z"/></svg>
                    Print / PDF
                  </button>}
                  </div>

                  {!report ? (
                  <div className="text-center py-16 text-gray-400">
                    <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-30" />
                    <p>Select a date range and choose Generate Report</p>
                  </div>
                  ) : (
                  <div className="p-6 space-y-6">

                    {/* Summary tiles */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                    <p className="text-xs text-green-600 font-semibold uppercase">Cash Collected</p>
                    <p className="text-xl font-bold text-green-700 mt-1">{sym}{fmt2(report.totalCashCollected)}</p>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
                    <p className="text-xs text-blue-600 font-semibold uppercase">Bank Transfer</p>
                    <p className="text-xl font-bold text-blue-700 mt-1">{sym}{fmt2(report.totalBankCollected)}</p>
                    <p className="text-[10px] text-blue-400 mt-1">→ company main account (excluded from branch net)</p>
                    </div>
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
                    <p className="text-xs text-red-600 font-semibold uppercase">Payroll + Expenses</p>
                    <p className="text-xl font-bold text-red-700 mt-1">{sym}{fmt2((report.totalPayroll + report.totalExpenses))}</p>
                    </div>
                    <div className={'border-2 rounded-xl p-4 text-center ' + (report.margin >= 0 ? 'bg-emerald-50 border-emerald-400' : 'bg-red-50 border-red-400')}>
                    <p className={'text-xs font-bold uppercase ' + (report.margin >= 0 ? 'text-emerald-600' : 'text-red-600')}>{report.margin >= 0 ? 'Net Profit' : 'Net Loss'}</p>
                    <p className={'text-2xl font-bold mt-1 ' + (report.margin >= 0 ? 'text-emerald-700' : 'text-red-700')}>{report.margin >= 0 ? '+' : ''}{sym}{fmt2(Math.abs(report.margin))}</p>
                    </div>
                    </div>

                    {/* Agent Collections */}
                    <div className="border border-gray-200 rounded-xl overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3 bg-green-50 cursor-pointer select-none" onClick={() => toggleSection('collections')}>
                    <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>Agent Collections</h3>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-green-700">Net: {sym}{fmt2(report.netCollections)}</span>
                      <span className="text-gray-400 text-xs px-2 py-0.5 bg-white rounded border border-gray-200">{collapsed.collections ? '▼ Show' : '▲ Hide'}</span>
                    </div>
                    </div>
                    {!collapsed.collections && (
                    <table className="w-full text-sm">
                    <thead><tr className="bg-green-50 border-t border-gray-100">{['Agent','City','Records','Cash','Bank','Paid to Agent','Net'].map(function(h){return <th key={h} className="px-3 py-2 text-left text-xs font-semibold text-green-700">{h}</th>;})}</tr></thead>
                    <tbody className="divide-y divide-gray-100">
                    {report.byAgent.map(function(a, i) {
                      return (
                      <tr key={i} className="hover:bg-green-50">
                      <td className="px-3 py-2"><span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded-full text-xs font-bold">{a.code}</span></td>
                      <td className="px-3 py-2 text-gray-600">{a.city}</td>
                      <td className="px-3 py-2 text-gray-500">{a.count}</td>
                      <td className="px-3 py-2 font-semibold text-green-700">{sym}{fmt2(a.cash)}</td>
                      <td className="px-3 py-2 font-semibold text-blue-600">{a.bank > 0 ? sym+fmt2(a.bank) : '—'}</td>
                      <td className="px-3 py-2 text-red-500">{a.paid > 0 ? '-'+sym+fmt2(a.paid) : '—'}</td>
                      <td className="px-3 py-2 font-bold text-gray-800">{sym}{fmt2((a.cash-a.paid))}</td>
                      </tr>
                      );
                    })}
                    <tr className="bg-green-50 font-bold border-t-2 border-green-200">
                      <td colSpan="3" className="px-3 py-2 text-right text-gray-700 text-xs uppercase">Total</td>
                      <td className="px-3 py-2 text-green-700">{sym}{fmt2(report.totalCashCollected)}</td>
                      <td className="px-3 py-2 text-blue-600">{sym}{fmt2(report.totalBankCollected)}</td>
                      <td className="px-3 py-2 text-red-600">-{sym}{fmt2(report.totalPaidToAgents)}</td>
                      <td className="px-3 py-2 text-gray-800">{sym}{fmt2(report.netCollections)}</td>
                    </tr>
                    </tbody>
                    </table>
                    )}
                    </div>

                    {/* Payroll */}
                    <div className="border border-gray-200 rounded-xl overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3 bg-blue-50 cursor-pointer select-none" onClick={() => toggleSection('payroll')}>
                    <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block"></span>Employee Payroll (Approved Timesheets)</h3>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-red-600">-{sym}{fmt2(report.totalPayroll)}</span>
                      <span className="text-gray-400 text-xs px-2 py-0.5 bg-white rounded border border-gray-200">{collapsed.payroll ? '▼ Show' : '▲ Hide'}</span>
                    </div>
                    </div>
                    {!collapsed.payroll && (
                    report.empPayroll.length === 0 ? <p className="text-gray-400 text-sm p-4">No approved timesheets in this period</p> : (
                    <table className="w-full text-sm">
                    <thead><tr className="bg-blue-50 border-t border-gray-100">{['Employee','ID','Earned'].map(function(h){return <th key={h} className="px-3 py-2 text-left text-xs font-semibold text-blue-700">{h}</th>;})}</tr></thead>
                    <tbody className="divide-y divide-gray-100">
                      {report.empPayroll.map(function(e, i) {
                      return <tr key={i} className="hover:bg-blue-50"><td className="px-3 py-2 font-medium text-gray-800">{e.name}</td><td className="px-3 py-2 text-gray-500">{e.code}</td><td className="px-3 py-2 font-bold text-blue-700">{e.currency}{fmt2(e.pay)}</td></tr>;
                      })}
                      <tr className="bg-blue-50 font-bold border-t-2 border-blue-200">
                      <td colSpan="2" className="px-3 py-2 text-right text-gray-700 text-xs uppercase">Total Payroll</td>
                      <td className="px-3 py-2 text-red-600">-{sym}{fmt2(report.totalPayroll)}</td>
                      </tr>
                    </tbody>
                    </table>
                    )
                    )}
                    </div>

                    {/* Expenses */}
                    <div className="border border-gray-200 rounded-xl overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3 bg-teal-50 cursor-pointer select-none" onClick={() => toggleSection('expenses')}>
                    <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-teal-500 inline-block"></span>Approved Expenses</h3>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-red-600">-{sym}{fmt2(report.totalExpenses)}</span>
                      <span className="text-gray-400 text-xs px-2 py-0.5 bg-white rounded border border-gray-200">{collapsed.expenses ? '▼ Show' : '▲ Hide'}</span>
                    </div>
                    </div>
                    {!collapsed.expenses && (
                    report.exps.length === 0 ? <div className="text-gray-400 text-sm p-4">No approved expenses in this period{(report.excludedExps||[]).length > 0 && <div className="mt-2 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-xs">{report.excludedExps.length} expense{report.excludedExps.length>1?'s':''} for this branch in the period {report.excludedExps.length>1?'are':'is'} not counted because {report.excludedExps.length>1?'they are':'it is'} still Pending or was Rejected ({report.excludedExps.filter(function(x){return x.status==='pending';}).length} pending, {report.excludedExps.filter(function(x){return x.status==='rejected';}).length} rejected). Approve {report.excludedExps.length>1?'them':'it'} in the Expense Claims Manager to include {report.excludedExps.length>1?'them':'it'} here.</div>}</div> : (
                    <table className="w-full text-sm">
                    <thead><tr className="bg-teal-50 border-t border-gray-100">{['Date','Employee','Category','Description','Amount'].map(function(h){return <th key={h} className="px-3 py-2 text-left text-xs font-semibold text-teal-700">{h}</th>;})}</tr></thead>
                    <tbody className="divide-y divide-gray-100">
                      {report.exps.map(function(e) {
                      return <tr key={e.id} className="hover:bg-teal-50"><td className="px-3 py-2 text-gray-600 whitespace-nowrap">{new Date(e.date).toLocaleDateString('en-GB')}</td><td className="px-3 py-2 text-gray-700">{e.employeeName}</td><td className="px-3 py-2"><span className="px-2 py-0.5 bg-teal-100 text-teal-700 rounded-full text-xs font-semibold">{e.category}</span></td><td className="px-3 py-2 text-gray-600">{e.description||'—'}</td><td className="px-3 py-2 font-bold text-teal-700">{sym}{fmt2(e.amount)}</td></tr>;
                      })}
                      <tr className="bg-teal-50 font-bold border-t-2 border-teal-200">
                      <td colSpan="4" className="px-3 py-2 text-right text-gray-700 text-xs uppercase">Total Expenses</td>
                      <td className="px-3 py-2 text-red-600">-{sym}{fmt2(report.totalExpenses)}</td>
                      </tr>
                    </tbody>
                    </table>
                    )
                    )}
                    </div>

                    {/* P&L Summary */}
                    <div className={'rounded-2xl border-2 overflow-hidden ' + (report.margin >= 0 ? 'border-emerald-300' : 'border-red-300')}>
                    <div className={'flex items-center justify-between px-4 py-3 cursor-pointer select-none ' + (report.margin >= 0 ? 'bg-emerald-50' : 'bg-red-50')} onClick={() => toggleSection('summary')}>
                    <p className="text-xs font-bold text-gray-600 uppercase tracking-wider">Profit & Loss Summary</p>
                    <div className="flex items-center gap-3">
                      <span className={'text-lg font-bold ' + (report.margin >= 0 ? 'text-emerald-700' : 'text-red-700')}>{report.margin >= 0 ? '+' : ''}{sym}{fmt2(Math.abs(report.margin))}</span>
                      <span className="text-gray-400 text-xs px-2 py-0.5 bg-white rounded border border-gray-200">{collapsed.summary ? '▼ Show' : '▲ Hide'}</span>
                    </div>
                    </div>
                    {!collapsed.summary && (
                    <div className={'p-6 ' + (report.margin >= 0 ? 'bg-emerald-50' : 'bg-red-50')}>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm"><span className="text-gray-600">Cash Collected</span><span className="font-semibold text-green-700">+{sym}{fmt2(report.totalCashCollected)}</span></div>
                      <div className="flex justify-between text-sm"><span className="text-gray-400">Bank Transfers <span className="text-[10px]">(to main account — not in branch profit)</span></span><span className="font-semibold text-gray-400">{sym}{fmt2(report.totalBankCollected)}</span></div>
                      {report.totalPaidToAgents > 0 && <div className="flex justify-between text-sm"><span className="text-gray-600">Paid to Agents</span><span className="font-semibold text-red-600">-{sym}{fmt2(report.totalPaidToAgents)}</span></div>}
                      <div className="flex justify-between text-sm"><span className="text-gray-600">Total Payroll</span><span className="font-semibold text-red-600">-{sym}{fmt2(report.totalPayroll)}</span></div>
                      <div className="flex justify-between text-sm"><span className="text-gray-600">Total Expenses</span><span className="font-semibold text-red-600">-{sym}{fmt2(report.totalExpenses)}</span></div>
                      <div className={'flex justify-between font-bold text-xl border-t-2 border-gray-300 pt-3 mt-2 ' + (report.margin >= 0 ? 'text-emerald-700' : 'text-red-700')}>
                      <span>{report.margin >= 0 ? 'Net Profit' : 'Net Loss'}</span>
                      <span>{report.margin >= 0 ? '+' : ''}{sym}{fmt2(Math.abs(report.margin))}</span>
                      </div>
                    </div>
                    </div>
                    )}
                    </div>

                  <div className="rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-6 mt-6">
                  <p className="text-xs font-bold text-indigo-700 uppercase tracking-wider mb-4">Branch Cash Settlement — {report.branchName}</p>
                  <div className="space-y-2 mb-4">
                    {Math.abs(report.openingBalance || 0) >= 0.005 && (
                    <div className="flex justify-between text-sm border-b border-dashed border-indigo-200 pb-2 mb-1">
                      <span className="text-gray-600 font-semibold">Brought forward (unsettled from before {new Date(report.periodStart).toLocaleDateString('en-GB',{day:'2-digit',month:'short'})})</span>
                      <span className={'font-semibold ' + (report.openingBalance >= 0 ? 'text-red-600' : 'text-green-700')}>{report.openingBalance >= 0 ? '+' : ''}{sym}{fmt2(report.openingBalance)}</span>
                    </div>
                    )}
                    <div className="flex justify-between text-sm"><span className="text-gray-600">Net Cash Collected (cash − paid to agents)</span><span className="font-semibold text-green-700">+{sym}{fmt2((report.totalCashCollected - report.totalPaidToAgents))}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-gray-600">Less: Payroll paid from branch cash</span><span className="font-semibold text-red-600">-{sym}{fmt2(report.totalPayroll)}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-gray-600">Less: Expenses paid from branch cash</span><span className="font-semibold text-red-600">-{sym}{fmt2(report.totalExpenses)}</span></div>
                    {report.totalSettled !== 0 && (
                    <div className="border-t border-dashed border-indigo-300 pt-2">
                      <div className="flex justify-between text-sm"><span className="text-gray-600 font-semibold">Already Settled to Company</span><span className="font-semibold text-blue-600">-{sym}{fmt2(report.totalSettled)}</span></div>
                      {report.branchSettlements.map(function(s,i){
                       const cleanNote = (s.reason||'').replace(/\[BRANCH:[^\]]*\]\s*/,'');
                       return (
                       <div key={s.id||i} className="flex justify-between items-center text-xs text-gray-500 bg-white/70 rounded px-2 py-1 mt-1">
                      <span>{s.date} · {sym}{fmt2(parseFloat(s.amount))}{cleanNote ? ' · ' + cleanNote : ''}</span>
                      <button onClick={function(){handleDeleteBranchSettle(s);}} className="ml-2 px-2 py-0.5 bg-red-100 text-red-700 rounded hover:bg-red-200 text-xs font-semibold">Remove</button>
                       </div>
                       );
                      })}
                    </div>
                    )}
                    <div className={'flex justify-between font-bold text-lg border-t-2 border-indigo-300 pt-3 mt-2 ' + (Math.abs(report.branchCashDue) < 0.005 ? 'text-gray-600' : report.branchCashDue > 0 ? 'text-red-700' : 'text-green-700')}>
                      <span>{Math.abs(report.branchCashDue) < 0.005 ? 'Fully Settled' : report.branchCashDue > 0 ? 'Cash Owed to Company' : 'Company Owes Branch'}</span>
                      <span>{sym}{fmt2(Math.abs(report.branchCashDue))}</span>
                    </div>
                  </div>

                  {Math.abs(report.branchCashDue) >= 0.005 && (
                  <div className="bg-white rounded-xl p-4 border border-indigo-200">
                    <p className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-3">Settle Branch Cash</p>
                    <div className="flex flex-wrap gap-3 items-end">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Amount ({sym})</label>
                      <input type="number" min="0.01" step="0.01" max={Math.abs(report.branchCashDue).toFixed(2)} value={coSettleAmount} onChange={function(e){setCoSettleAmount(e.target.value);}} className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-36 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Settlement Date</label>
                      <input type="date" value={coSettleDate} min={report.periodStart} max={report.periodEnd} onChange={function(e){setCoSettleDate(e.target.value);}} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                    </div>
                    <div className="flex-1 min-w-48">
                      <label className="block text-xs text-gray-500 mb-1">Note (optional)</label>
                      <input value={coSettleNote} onChange={function(e){setCoSettleNote(e.target.value);}} placeholder="e.g. Cash handed to HQ 31/05" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                    </div>
                    <button onClick={handleBranchSettle} disabled={coSettling} className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50">
                      {coSettling ? 'Settling…' : 'Settle ' + sym + fmt2((parseFloat(coSettleAmount)||0))}
                    </button>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">{parseFloat(coSettleAmount) >= Math.abs(report.branchCashDue) - 0.005 ? 'Full balance will be cleared.' : 'Remaining ' + sym + fmt2((Math.abs(report.branchCashDue) - (parseFloat(coSettleAmount)||0))) + ' carries forward.'}</p>
                  </div>
                  )}
                  </div>
                  </div>
                  )}
                  </div>
                  </div>
                );
            };

            const BranchManager = ({ onClose }) => {
                const [newBranch, setNewBranch] = useState('');
                const [editingIdx, setEditingIdx] = useState(null);
                const [editValue, setEditValue] = useState('');

                const addBranch = () => {
                  const name = newBranch.trim();
                  if (!name) {
                   alert('Please enter a branch name first');
                   return;
                  }
                  if (branchList.some(b => b.toLowerCase() === name.toLowerCase())) {
                   alert('A branch with this name already exists');
                   return;
                  }
                  setBranchList([...branchList, name].sort());
                  setNewBranch('');
                };

                const saveEdit = (idx) => {
                  const name = editValue.trim();
                  if (!name) return;
                  const oldName = branchList[idx];
                  if (branchList.some((b, i) => i !== idx && b.toLowerCase() === name.toLowerCase())) {
                   alert('A branch with this name already exists');
                   return;
                  }
                  const updated = [...branchList];
                  updated[idx] = name;
                  setBranchList(updated.sort());
                  setEditingIdx(null);
                  if (oldName !== name) {
                   alert(`Branch renamed from "${oldName}" to "${name}". Remember to reassign employees who had the old branch.`);
                  }
                };

                const deleteBranch = (branch) => {
                  const assignedCount = employees.filter(e => (e.branches || []).includes(branch)).length;
                  if (assignedCount > 0) {
                   if (!confirm(`${assignedCount} employee(s) are currently assigned to "${branch}". Removing this branch will not unassign them automatically. Continue?`)) return;
                  } else if (!confirm(`Remove branch "${branch}"?`)) return;
                  setBranchList(branchList.filter(b => b !== branch));
                };

                return (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-50 p-4 overflow-y-auto">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl my-8">
                  <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-t-2xl">
                   <div className="flex items-center gap-3">
                  <Building className="w-7 h-7 text-white" />
                  <h2 className="text-xl font-bold text-white">Branch Management</h2>
                   </div>
                   <button onClick={onClose} className="text-blue-200 hover:text-white text-2xl font-bold">✕</button>
                  </div>
                  <div className="p-6">
                   <p className="text-sm text-gray-600 mb-4">Branches organise employees into operational units. Restricted admins can be limited to seeing only employees from specific branches.</p>

                   <div className="flex gap-2 mb-6">
                  <input
                   type="text"
                   value={newBranch}
                   onChange={e => setNewBranch(e.target.value)}
                   onKeyDown={e => e.key === 'Enter' && addBranch()}
                   placeholder="e.g. London HQ, Manchester, Baghdad"
                   className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                  <button onClick={addBranch} className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition text-sm whitespace-nowrap">
                   + Add Branch
                  </button>
                   </div>

                   {branchList.length === 0 ? (
                  <div className="text-center py-10 bg-gray-50 rounded-lg">
                   <Building className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                   <p className="text-gray-500 text-sm">No branches defined yet</p>
                   <p className="text-gray-400 text-xs mt-1">Add your first branch above to get started</p>
                  </div>
                   ) : (
                  <div className="space-y-2">
                   <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2 pb-1">
                  {branchList.length} Branch{branchList.length !== 1 ? 'es' : ''}
                   </div>
                   {branchList.map((branch, idx) => {
                  const assignedCount = employees.filter(e => (e.branches || []).includes(branch)).length;
                  return (
                   <div key={idx} className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 hover:bg-blue-50 transition">
                  <Building className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  {editingIdx === idx ? (
                   <>
                  <input
                   type="text"
                   value={editValue}
                   onChange={e => setEditValue(e.target.value)}
                   onKeyDown={e => e.key === 'Enter' && saveEdit(idx)}
                   className="flex-1 px-3 py-1.5 border border-blue-400 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                   autoFocus
                  />
                  <button onClick={() => saveEdit(idx)} className="text-green-600 hover:text-green-700 font-bold text-lg">✓</button>
                  <button onClick={() => setEditingIdx(null)} className="text-red-400 hover:text-red-600 font-bold text-lg">✕</button>
                   </>
                  ) : (
                   <>
                  <span className="flex-1 font-medium text-gray-800">{branch}</span>
                  <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded border border-gray-200">
                   {assignedCount} employee{assignedCount !== 1 ? 's' : ''}
                  </span>
                  <button onClick={() => { setEditingIdx(idx); setEditValue(branch); }} className="text-blue-600 hover:text-blue-700 text-xs font-semibold px-2 py-1 rounded hover:bg-blue-100 transition">Edit</button>
                  <button onClick={() => deleteBranch(branch)} className="text-red-600 hover:text-red-700 text-xs font-semibold px-2 py-1 rounded hover:bg-red-100 transition">Delete</button>
                   </>
                  )}
                   </div>
                  );
                   })}
                  </div>
                   )}

                   <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
                  <strong>💡 Tip:</strong> To assign employees to branches, open the Employees manager, edit any employee, and select their branches from the 🏢 Assigned Branches list.
                   </div>
                  </div>
                   </div>
                  </div>
                );
            };

            const VehicleManager = ({ onClose, visibleEmployees: visEmp }) => {
                const drivers = (visEmp || employees).filter(e => !e.isAdmin);
                const [activeTab, setActiveTab] = useState('list');
                const [editingVehicle, setEditingVehicle] = useState(null);
                const [saving, setSaving] = useState(false);
                const emptyForm = { plateNumber: '', mark: '', model: '', mileage: '', motExpiry: '', roadTaxExpiry: '', insuranceExpiry: '', assignedDriverId: '', lastServiceDate: '', nextServiceDate: '', notes: '' };
                const [form, setForm] = useState(emptyForm);
                const today = new Date();
                const getExpiryStatus = (dateStr) => {
                  if (!dateStr) return 'unknown';
                  const daysUntil = Math.floor((new Date(dateStr) - today) / (1000*60*60*24));
                  if (daysUntil < 0) return 'expired';
                  if (daysUntil <= 30) return 'warning';
                  return 'ok';
                };
                const statusBadge = (dateStr) => {
                  if (!dateStr) return <span className="text-gray-400 text-xs">—</span>;
                  const status = getExpiryStatus(dateStr);
                  const formatted = new Date(dateStr).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
                  const colors = { ok: 'bg-green-100 text-green-700', warning: 'bg-amber-100 text-amber-700', expired: 'bg-red-100 text-red-700' };
                  return <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${colors[status]}`}>{formatted}</span>;
                };
                const startEdit = (v) => {
                  setForm({ plateNumber: v.plateNumber, mark: v.mark, model: v.model, mileage: v.mileage||'', motExpiry: v.motExpiry||'', roadTaxExpiry: v.roadTaxExpiry||'', insuranceExpiry: v.insuranceExpiry||'', assignedDriverId: v.assignedDriverId||'', lastServiceDate: v.lastServiceDate||'', nextServiceDate: v.nextServiceDate||'', notes: v.notes||'' });
                  setEditingVehicle(v); setActiveTab('form');
                };
                const handleSave = async () => {
                  if (!form.plateNumber.trim()) { alert('Plate number is required'); return; }
                  setSaving(true);
                  try {
                   const payload = { ...form, mileage: parseInt(form.mileage)||0, assignedDriverId: form.assignedDriverId ? parseInt(form.assignedDriverId) : null, motExpiry: form.motExpiry||null, roadTaxExpiry: form.roadTaxExpiry||null, insuranceExpiry: form.insuranceExpiry||null, lastServiceDate: form.lastServiceDate||null, nextServiceDate: form.nextServiceDate||null };
                   const data = editingVehicle
                  ? await apiCall(`${API_ENDPOINTS.vehicles}/${editingVehicle.id}`, { method: 'PUT', body: JSON.stringify(payload) })
                  : await apiCall(API_ENDPOINTS.vehicles, { method: 'POST', body: JSON.stringify(payload) });
                   if (data.success) { await loadVehiclesFromAPI(); setActiveTab('list'); setForm(emptyForm); setEditingVehicle(null); alert(editingVehicle ? '✓ Vehicle updated' : '✓ Vehicle added'); }
                   else alert('Error: ' + (data.error || 'Unknown error'));
                  } catch(e) { alert('Failed: ' + e.message); }
                  setSaving(false);
                };
                const handleDelete = async (v) => {
                  if (!confirm(`Remove vehicle ${v.plateNumber}?`)) return;
                  try {
                   const data = await apiCall(`${API_ENDPOINTS.vehicles}/${v.id}`, { method: 'DELETE' });
                   if (data.success) { await loadVehiclesFromAPI(); } else alert('Error: ' + data.error);
                  } catch(e) { alert('Failed: ' + e.message); }
                };
                const fc = "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm";
                return (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-50 p-4 overflow-y-auto">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl my-4">
                  <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-700 to-blue-900 rounded-t-2xl">
                   <div className="flex items-center gap-3"><Car className="w-7 h-7 text-white" /><h2 className="text-xl font-bold text-white">Vehicle Management</h2></div>
                   <button onClick={onClose} className="text-blue-200 hover:text-white text-2xl font-bold">✕</button>
                  </div>
                  <div className="flex border-b border-gray-200 px-6 pt-4 gap-4">
                   <button onClick={() => { setActiveTab('list'); setForm(emptyForm); setEditingVehicle(null); }} className={`pb-3 text-sm font-semibold border-b-2 transition ${activeTab==='list'?'border-blue-600 text-blue-700':'border-transparent text-gray-500 hover:text-gray-700'}`}>Fleet Overview ({vehicles.length})</button>
                   <button onClick={() => { setForm(emptyForm); setEditingVehicle(null); setActiveTab('form'); }} className={`pb-3 text-sm font-semibold border-b-2 transition ${activeTab==='form'&&!editingVehicle?'border-blue-600 text-blue-700':'border-transparent text-gray-500 hover:text-gray-700'}`}>+ Add Vehicle</button>
                  </div>
                  <div className="p-6">
                   {activeTab==='list' && (vehicles.length===0 ? (
                  <div className="text-center py-16"><Car className="w-16 h-16 text-gray-300 mx-auto mb-4" /><p className="text-gray-500">No vehicles added yet</p><button onClick={()=>setActiveTab('form')} className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 text-sm">Add First Vehicle</button></div>
                   ) : (
                  <div className="overflow-x-auto"><table className="w-full text-sm">
                   <thead className="bg-gray-50"><tr>{['Plate','Make / Model','Mileage','MOT Expiry','Road Tax','Insurance','Driver','Next Service','Actions'].map(h=><th key={h} className="px-3 py-3 text-left text-xs font-semibold text-gray-600 whitespace-nowrap">{h}</th>)}</tr></thead>
                   <tbody className="divide-y divide-gray-100">{vehicles.map(v=>(
                  <tr key={v.id} className="hover:bg-blue-50">
                   <td className="px-3 py-3 font-bold text-blue-800">{v.plateNumber}</td>
                   <td className="px-3 py-3"><div className="font-medium">{v.mark}</div><div className="text-xs text-gray-500">{v.model}</div></td>
                   <td className="px-3 py-3">{v.mileage?v.mileage.toLocaleString()+' mi':'—'}</td>
                   <td className="px-3 py-3">{statusBadge(v.motExpiry)}</td>
                   <td className="px-3 py-3">{statusBadge(v.roadTaxExpiry)}</td>
                   <td className="px-3 py-3">{statusBadge(v.insuranceExpiry)}</td>
                   <td className="px-3 py-3">{v.driverName?<div><div className="font-medium">{v.driverName}</div><div className="text-xs text-gray-500">{v.driverCode}</div></div>:<span className="text-gray-400 text-xs">Unassigned</span>}</td>
                   <td className="px-3 py-3">{statusBadge(v.nextServiceDate)}</td>
                   <td className="px-3 py-3"><div className="flex gap-2"><button onClick={()=>startEdit(v)} className="text-blue-600 text-xs font-semibold px-2 py-1 rounded bg-blue-50 hover:bg-blue-100">Edit</button><button onClick={()=>handleDelete(v)} className="text-red-600 text-xs font-semibold px-2 py-1 rounded bg-red-50 hover:bg-red-100">Remove</button></div></td>
                  </tr>
                   ))}</tbody>
                  </table></div>
                   ))}
                   {activeTab==='form' && (
                  <div>
                   <h3 className="text-lg font-bold text-gray-800 mb-5">{editingVehicle?`Edit — ${editingVehicle.plateNumber}`:'Register New Vehicle'}</h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">Plate Number *</label><input value={form.plateNumber} onChange={e=>setForm({...form,plateNumber:e.target.value.toUpperCase()})} className={fc} placeholder="e.g. AB12 CDE" /></div>
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">Make (Brand)</label><input value={form.mark} onChange={e=>setForm({...form,mark:e.target.value})} className={fc} placeholder="e.g. Ford" /></div>
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">Model</label><input value={form.model} onChange={e=>setForm({...form,model:e.target.value})} className={fc} placeholder="e.g. Transit" /></div>
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">Current Mileage</label><input type="number" value={form.mileage} onChange={e=>setForm({...form,mileage:e.target.value})} className={fc} /></div>
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">Assigned Driver</label><select value={form.assignedDriverId} onChange={e=>setForm({...form,assignedDriverId:e.target.value})} className={fc}><option value="">— Unassigned —</option>{drivers.map(d=><option key={d.id} value={d.id}>{d.firstName} {d.lastName} ({d.employeeId})</option>)}</select></div>
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">MOT Expiry</label><input type="date" value={form.motExpiry} onChange={e=>setForm({...form,motExpiry:e.target.value})} className={fc} /></div>
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">Road Tax Expiry</label><input type="date" value={form.roadTaxExpiry} onChange={e=>setForm({...form,roadTaxExpiry:e.target.value})} className={fc} /></div>
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">Insurance Expiry</label><input type="date" value={form.insuranceExpiry} onChange={e=>setForm({...form,insuranceExpiry:e.target.value})} className={fc} /></div>
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">Last Service</label><input type="date" value={form.lastServiceDate} onChange={e=>setForm({...form,lastServiceDate:e.target.value})} className={fc} /></div>
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">Next Service</label><input type="date" value={form.nextServiceDate} onChange={e=>setForm({...form,nextServiceDate:e.target.value})} className={fc} /></div>
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">Notes</label><input value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} className={fc} /></div>
                   </div>
                   <div className="flex gap-3 mt-6">
                  <button onClick={handleSave} disabled={saving} className="bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-800 transition text-sm disabled:opacity-50">{saving?'Saving...':(editingVehicle?'Update Vehicle':'Register Vehicle')}</button>
                  <button onClick={()=>{setActiveTab('list');setForm(emptyForm);setEditingVehicle(null);}} className="bg-gray-200 text-gray-700 px-6 py-2.5 rounded-lg font-semibold hover:bg-gray-300 transition text-sm">Cancel</button>
                   </div>
                  </div>
                   )}
                  </div>
                   </div>
                  </div>
                );
            };

            const ManualTimesheetEntry = ({ onClose, visibleEmployees: visEmp }) => {
                const filteredByCountry = (visEmp || employees).filter(e => !e.isAdmin);
                const [manualEntry, setManualEntry] = useState({
                  employeeId: '',
                  date: new Date().toISOString().split('T')[0],
                  startTime: '',
                  finishTime: '',
                  locationId: '',
                  notes: '',
                  autoApprove: true
                });

                const handleSubmitManualEntry = async () => {
                  if (!manualEntry.employeeId || !manualEntry.date || !manualEntry.startTime || !manualEntry.finishTime) {
                   alert('Please fill in all required fields');
                   return;
                  }

                  const employee = employees.find(e => e.id === parseInt(manualEntry.employeeId));
                  if (!employee) {
                   alert('Employee not found');
                   return;
                  }

                  try {
                   await handleManualTimesheetEntry(manualEntry.employeeId, manualEntry);
                   alert(`✓ Timesheet added successfully for ${employee?.firstName || ""} ${employee?.lastName || ""}`);
                   setManualEntry({
                  employeeId: '',
                  date: new Date().toISOString().split('T')[0],
                  startTime: '',
                  finishTime: '',
                  locationId: '',
                  notes: '',
                  autoApprove: true
                   });
                  } catch (error) {
                   alert('Failed to save timesheet: ' + error.message);
                  }
                };

                const selectedEmployee = manualEntry.employeeId
                  ? employees.find(e => e.id === parseInt(manualEntry.employeeId))
                  : null;

                const calculatedHours = manualEntry.startTime && manualEntry.finishTime
                  ? calculateHours(manualEntry.startTime, manualEntry.finishTime)
                  : { regular: 0, overtime: 0 };

                return (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl my-8">
                  <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                   <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                  <ClipboardList className="w-7 h-7 text-indigo-600" />
                  Manual Timesheet Entry
                   </h2>
                   <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                  <X className="w-6 h-6" />
                   </button>
                  </div>

                  <div className="p-6">
                   <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg mb-6">
                  <p className="text-sm text-amber-900">
                   <strong>Administrator Override:</strong> You are manually adding hours for an employee. This entry will be marked as admin-added and does not require GPS verification.
                  </p>
                   </div>

                   <div className="space-y-6">
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Select Employee *</label>
                   <SearchableSelect value={manualEntry.employeeId} onChange={function(v){ setManualEntry({...manualEntry, employeeId: String(v)}); }} className="w-full" placeholder="-- Select Employee --" searchPlaceholder="Search name or employee code…"
                   options={[{value:'',label:'-- Select Employee --'}].concat(filteredByCountry.map(function(emp){ var lb=(emp.employeeId||'')+' - '+(emp?.firstName||'')+' '+(emp?.lastName||'')+' ('+(emp.department||'')+')'; return {value:String(emp.id), label:lb, search:lb}; }))} />
                   {selectedEmployee && (
                  <div className="mt-2 text-sm text-gray-600">
                   <p><strong>Position:</strong> {selectedEmployee.position}</p>
                   <p><strong>Hourly Rate:</strong> {getCurrencySymbol(selectedEmployee.currency || 'GBP')}{fmt2((parseFloat(selectedEmployee.hourlyRate)||0))}</p>
                  </div>
                   )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date *</label>
                  <input
                   type="date"
                   value={manualEntry.date}
                   onChange={(e) => setManualEntry({...manualEntry, date: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                   </div>
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Location (Optional)</label>
                  <select
                   value={manualEntry.locationId}
                   onChange={(e) => setManualEntry({...manualEntry, locationId: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                   <option value="">-- Not Specified --</option>
                   {workLocations.filter(loc => loc.active).map(loc => (
                  <option key={loc.id} value={loc.id}>{loc.name}</option>
                   ))}
                  </select>
                   </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Start Time *</label>
                  <input
                   type="time"
                   value={manualEntry.startTime}
                   onChange={(e) => setManualEntry({...manualEntry, startTime: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                   </div>
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Finish Time *</label>
                  <input
                   type="time"
                   value={manualEntry.finishTime}
                   onChange={(e) => setManualEntry({...manualEntry, finishTime: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                   </div>
                  </div>

                  {calculatedHours.regular > 0 && (
                   <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                  <div className="grid grid-cols-3 gap-4 text-center">
                   <div>
                  <p className="text-sm text-gray-600">Regular Hours</p>
                  <p className="text-2xl font-bold text-blue-900">{calculatedHours.regular}</p>
                   </div>
                   <div>
                  <p className="text-sm text-gray-600">Overtime Hours</p>
                  <p className="text-2xl font-bold text-amber-900">{calculatedHours.overtime}</p>
                   </div>
                   <div>
                  <p className="text-sm text-gray-600">Total Hours</p>
                  <p className="text-2xl font-bold text-indigo-900">
                   {fmt2((calculatedHours.regular + calculatedHours.overtime))}
                  </p>
                   </div>
                  </div>
                  {selectedEmployee && (
                   <div className="mt-3 pt-3 border-t border-blue-300 text-center">
                  <p className="text-sm text-gray-600">Estimated Pay</p>
                  <p className="text-xl font-bold text-green-700">
                   {getCurrencySymbol(selectedEmployee.currency || 'GBP')}{(
                  (calculatedHours.regular * selectedEmployee.hourlyRate) +
                  (calculatedHours.overtime * selectedEmployee.hourlyRate * payrollSettings.overtimeMultiplier)
                   ).toFixed(2)}
                  </p>
                   </div>
                  )}
                   </div>
                  )}

                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Notes</label>
                   <textarea
                  value={manualEntry.notes}
                  onChange={(e) => setManualEntry({...manualEntry, notes: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  rows="3"
                  placeholder="Reason for manual entry (e.g., System error, Forgot to clock in, etc.)"
                   />
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                   <label className="flex items-start gap-3 cursor-pointer">
                  <input
                   type="checkbox"
                   checked={manualEntry.autoApprove}
                   onChange={(e) => setManualEntry({...manualEntry, autoApprove: e.target.checked})}
                   className="w-5 h-5 text-indigo-600 rounded mt-0.5"
                  />
                  <div>
                   <span className="font-semibold text-gray-800 block">Auto-Approve Timesheet</span>
                   <span className="text-sm text-gray-600">
                  Automatically approve this entry instead of requiring manual approval
                   </span>
                  </div>
                   </label>
                  </div>

                  <div className="flex gap-4 pt-4">
                   <button
                  onClick={handleSubmitManualEntry}
                  className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                   >
                  <CheckCircle className="w-5 h-5" />
                  Add Timesheet Entry
                   </button>
                   <button
                  onClick={onClose}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
                   >
                  Cancel
                   </button>
                  </div>
                   </div>
                  </div>
                   </div>
                  </div>
                );
            };

            const AdminManager = ({ onClose }) => {
                const [activeTab, setActiveTab] = useState('list');
                const [newAdminData, setNewAdminData] = useState({
                  firstName: '',
                  lastName: '',
                  email: '',
                  department: 'Administration',
                  position: '',
                  password: '',
                  hourlyRate: '0'
                });
                const [newAdminPermissions, setNewAdminPermissions] = useState({
                  canManageEmployees: false,
                  canApproveTimesheets: false,
                  canManageLocations: false,
                  canSetRates: false,
                  canCreateAdmins: false,
                  canManageAdminPermissions: false,
                  canViewPayroll: false,
                  canDeleteEmployees: false,
                  canAddEmployeeHours: false,
                  canManageAgentCollections: false,
                  canManageAgents: false,
                  canViewCompanyAccounting: false,
                  canDeleteAgentCollections: false,
                  canViewCountryOnly: false,
                  canViewBranchOnly: false,
                  restrictedBranches: []
                });
                const [editingPermissions, setEditingPermissions] = useState(null);
                const [tempPermissions, setTempPermissions] = useState(null);

                const adminList = employees.filter(emp => emp.isAdmin);

                const handleCreateNewAdmin = async () => {
                  if (!newAdminData.firstName || !newAdminData.lastName || !newAdminData.email || !newAdminData.password) {
                   alert('Please fill in all required fields');
                   return;
                  }
                  if (employees.find(e => e.email === newAdminData.email)) {
                   alert('An account with this email already exists');
                   return;
                  }
                  await handleCreateAdmin(newAdminData, newAdminPermissions);
                  setNewAdminData({ firstName: '', lastName: '', email: '', department: 'Administration', position: '', password: '', hourlyRate: '0' });
                  setNewAdminPermissions({ canManageEmployees: false, canApproveTimesheets: false, canManageLocations: false, canSetRates: false, canCreateAdmins: false, canManageAdminPermissions: false, canViewPayroll: false, canDeleteEmployees: false, canAddEmployeeHours: false, canViewCountryOnly: false, canViewBranchOnly: false, canDeleteAgentCollections: false, canViewIraqPay: false, canEditIraqPay: false });
                  alert('Admin account created successfully!');
                  setActiveTab('list');
                };

                const startEditPermissions = (admin) => {
                  setEditingPermissions(admin.id);
                  setTempPermissions({...admin.adminPermissions});
                };

                const savePermissions = async (adminId) => {
                  if (tempPermissions.canViewCountryOnly && !tempPermissions.restrictedCountry) {
                   alert('Please select a country for the "Restrict to Own Country Only" permission before saving.');
                   return;
                  }
                  await handleUpdateAdminPermissions(adminId, tempPermissions);
                  setEditingPermissions(null);
                  setTempPermissions(null);
                  alert('Permissions updated successfully!');
                };

                const cancelEditPermissions = () => {
                  setEditingPermissions(null);
                  setTempPermissions(null);
                };

                const handleRemoveAdminStatus = async (adminId) => {
                  if (adminId === currentUser.id) {
                   alert('You cannot remove your own admin status');
                   return;
                  }
                  if (window.confirm('Are you sure you want to remove admin privileges from this user?')) {
                   await handleRemoveAdmin(adminId);
                   alert('Admin privileges removed');
                  }
                };

                const agentCountryList = [...new Set(agents.filter(a => a.country && a.country.trim()).map(a => a.country.trim()))].sort();
                const currentUserCountryHint = currentUser && currentUser.country ? ' (' + currentUser.country + ')' : '';

                const permissionLabels = {
                  canManageEmployees: 'Manage Employees',
                  canApproveTimesheets: 'Approve Timesheets',
                  canManageLocations: 'Manage Locations',
                  canSetRates: 'Set Hourly Rates',
                  canCreateAdmins: 'Create Admin Accounts',
                  canManageAdminPermissions: 'Manage Admin Permissions',
                  canViewPayroll: 'View Payroll Data',
                  canDeleteEmployees: 'Delete Employees',
                  canDeleteAgentCollections: 'Delete Agent Collections',
                  canViewIraqPay: 'View Pay in Iraq',
                  canEditIraqPay: 'Edit Pay in Iraq Collections',
                  canAddEmployeeHours: 'Manually Add Employee Hours',
                  canManageAgentCollections: 'Edit Agent Collection Records',
                  canManageAgents: 'Manage Agents',
                  viewAllAgentCountries: 'View Agents in ALL Countries',
                  canViewCompanyAccounting: 'View Company Accounting',
                  canViewCountryOnly: 'Restrict to Own Country Only',
                  canViewBranchOnly: 'Restrict to Specific Branches'
                };

                return (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl my-8">
                  <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                   <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                  <Shield className="w-7 h-7 text-indigo-600" />
                  Administrator Management
                   </h2>
                   <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                  <X className="w-6 h-6" />
                   </button>
                  </div>

                  <div className="p-6">
                   <div className="flex gap-4 mb-6">
                  <button
                   onClick={() => setActiveTab('list')}
                   className={`px-6 py-2 rounded-lg font-semibold transition ${
                  activeTab === 'list'
                   ? 'bg-indigo-600 text-white'
                   : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                   }`}
                  >
                   Admin List
                  </button>
                  {hasPermission('canCreateAdmins') && (
                   <button
                  onClick={() => setActiveTab('create')}
                  className={`px-6 py-2 rounded-lg font-semibold transition ${
                   activeTab === 'create'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                   >
                  Create New Admin
                   </button>
                  )}
                   </div>

                   {activeTab === 'list' && (
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                   {adminList.map(admin => (
                  <div key={admin.id} className="border border-gray-200 rounded-xl p-6">
                   <div className="flex justify-between items-start mb-4">
                  <div>
                   <div className="flex items-center gap-3 mb-2">
                  <Shield className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-lg font-bold text-gray-800">
                   {admin.firstName} {admin.lastName}
                  </h3>
                  {admin.id === currentUser.id && (
                   <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                  YOU
                   </span>
                  )}
                   </div>
                   <p className="text-sm text-gray-600">{admin.email}</p>
                   <p className="text-sm text-gray-600">{admin.position} - {admin.department}</p>
                   <p className="text-sm text-gray-600 mt-1">ID: {admin.employeeId}</p>
                  </div>
                  {hasPermission('canManageAdminPermissions') && admin.id !== currentUser.id && (
                   <button
                  onClick={() => handleRemoveAdminStatus(admin.id)}
                  className="px-3 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition text-sm font-semibold"
                   >
                  Remove Admin
                   </button>
                  )}
                   </div>

                   <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center mb-3">
                   <h4 className="font-semibold text-gray-800">Permissions</h4>
                   {hasPermission('canManageAdminPermissions') && editingPermissions !== admin.id && (
                  <button
                   onClick={() => startEditPermissions(admin)}
                   className="text-indigo-600 hover:text-indigo-700 text-sm font-medium flex items-center gap-1"
                  >
                   <Edit2 className="w-4 h-4" />
                   Edit Permissions
                  </button>
                   )}
                  </div>

                  {editingPermissions === admin.id ? (
                   <div>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                   {Object.keys(permissionLabels).map(key => (
                  <label key={key} className="flex items-center gap-2 text-sm">
                   <input
                  type="checkbox"
                  checked={tempPermissions[key] || false}
                  onChange={(e) => setTempPermissions({
                   ...tempPermissions,
                   [key]: e.target.checked
                  })}
                  className="w-4 h-4 text-indigo-600 rounded"
                   />
                   <span className="text-gray-700">{permissionLabels[key]}</span>
                  </label>
                   ))}
                  </div>
                  {tempPermissions.canViewCountryOnly && (
                   <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <label className="block text-sm font-semibold text-amber-800 mb-2">🌍 Restricted Country</label>
                  <p className="text-xs text-amber-700 mb-2">This admin will only see employees assigned to this country.</p>
                  <select
                   value={tempPermissions.restrictedCountry || ''}
                   onChange={e => setTempPermissions({...tempPermissions, restrictedCountry: e.target.value})}
                   className="w-full px-3 py-2 border border-amber-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-400"
                  >
                   <option value="">-- Select Country --</option>
                   {[...new Set(employees.filter(e => e.country).map(e => e.country))].sort().map(c => (
                  <option key={c} value={c}>{c}</option>
                   ))}
                  </select>
                  {!tempPermissions.restrictedCountry && (
                   <p className="text-xs text-red-600 mt-1">⚠️ You must select a country for this restriction to work.</p>
                  )}
                   </div>
                  )}
                  {tempPermissions.canViewBranchOnly && (
                   <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <label className="block text-sm font-semibold text-blue-800 mb-2">🏢 Restricted Branches</label>
                  <p className="text-xs text-blue-700 mb-2">This admin will only see employees assigned to the selected branches.</p>
                  {branchList.length === 0 ? (
                   <p className="text-xs text-red-600">No branches defined yet. Use the "Branches" button in the top nav to create branches first.</p>
                  ) : (
                   <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                  {branchList.map(b => (
                   <label key={b} className="flex items-center gap-2 text-sm text-blue-900">
                  <input type="checkbox"
                   checked={(tempPermissions.restrictedBranches || []).includes(b)}
                   onChange={e => {
                  const current = tempPermissions.restrictedBranches || [];
                  const updated = e.target.checked ? [...current, b] : current.filter(x => x !== b);
                  setTempPermissions({...tempPermissions, restrictedBranches: updated});
                   }}
                   className="w-4 h-4" />
                  {b}
                   </label>
                  ))}
                   </div>
                  )}
                  {(!tempPermissions.restrictedBranches || tempPermissions.restrictedBranches.length === 0) && branchList.length > 0 && (
                   <p className="text-xs text-red-600 mt-2">⚠️ Select at least one branch for this restriction to work.</p>
                  )}
                   </div>
                  )}
                  {!tempPermissions.viewAllAgentCountries && (
                   <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <label className="block text-sm font-semibold text-orange-800 mb-2">🚚 Agent Countries (extra access)</label>
                  <p className="text-xs text-orange-700 mb-2">This admin always sees agents in their own country of operation{currentUserCountryHint}. Tick any ADDITIONAL countries whose agents they should also see. (Enable "View Agents in ALL Countries" above to see every country.)</p>
                  {agentCountryList.length === 0 ? (
                   <p className="text-xs text-gray-500">No agent countries found yet.</p>
                  ) : (
                   <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                  {agentCountryList.map(c => (
                   <label key={c} className="flex items-center gap-2 text-sm text-orange-900">
                  <input type="checkbox"
                   checked={(tempPermissions.agentCountries || []).map(x => (x||'').toLowerCase()).includes((c||'').toLowerCase())}
                   onChange={e => {
                  const current = tempPermissions.agentCountries || [];
                  const updated = e.target.checked ? [...current, c] : current.filter(x => (x||'').toLowerCase() !== (c||'').toLowerCase());
                  setTempPermissions({...tempPermissions, agentCountries: updated});
                   }}
                   className="w-4 h-4" />
                  {c}
                   </label>
                  ))}
                   </div>
                  )}
                   </div>
                  )}
                  <div className="flex gap-2">
                   <button
                  onClick={() => savePermissions(admin.id)}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm font-semibold"
                   >
                  Save Changes
                   </button>
                   <button
                  onClick={cancelEditPermissions}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-sm font-semibold"
                   >
                  Cancel
                   </button>
                  </div>
                   </div>
                  ) : (
                   <div>
                  <div className="grid grid-cols-2 gap-2">
                   {Object.keys(permissionLabels).map(key => (
                  <div key={key} className="flex items-center gap-2 text-sm">
                   {admin.adminPermissions && admin.adminPermissions[key] ? (
                  <CheckCircle className="w-4 h-4 text-green-600" />
                   ) : (
                  <XCircle className="w-4 h-4 text-gray-300" />
                   )}
                   <span className={admin.adminPermissions && admin.adminPermissions[key] ? 'text-gray-800' : 'text-gray-400'}>
                  {permissionLabels[key]}
                   </span>
                  </div>
                   ))}
                  </div>
                  {admin.adminPermissions?.canViewCountryOnly && (
                   <div className="mt-2 flex items-center gap-2">
                  {admin.adminPermissions.restrictedCountry ? (
                   <span className="px-3 py-1 bg-amber-100 text-amber-800 border border-amber-300 rounded-lg text-xs font-semibold">
                  🌍 Restricted to: {admin.adminPermissions.restrictedCountry}
                   </span>
                  ) : (
                   <span className="px-3 py-1 bg-red-100 text-red-700 border border-red-300 rounded-lg text-xs font-semibold">
                  ⚠️ No country set — restriction inactive
                   </span>
                  )}
                   </div>
                  )}
                  {admin.adminPermissions?.canViewBranchOnly && (
                   <div className="mt-2 flex items-center gap-2 flex-wrap">
                  {(admin.adminPermissions.restrictedBranches || []).length > 0 ? (
                   (admin.adminPermissions.restrictedBranches || []).map(b => (
                  <span key={b} className="px-3 py-1 bg-blue-100 text-blue-800 border border-blue-300 rounded-lg text-xs font-semibold">
                   🏢 {b}
                  </span>
                   ))
                  ) : (
                   <span className="px-3 py-1 bg-red-100 text-red-700 border border-red-300 rounded-lg text-xs font-semibold">
                  ⚠️ No branches set — restriction inactive
                   </span>
                  )}
                   </div>
                  )}
                   </div>
                  )}
                   </div>
                  </div>
                   ))}
                  </div>
                   )}

                   {activeTab === 'create' && (
                  <div className="space-y-6">
                   <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                  <p className="text-sm text-blue-900">
                   <strong>Create Administrator Account:</strong> New admin will have login access and permissions based on your configuration below.
                  </p>
                   </div>

                   <div className="space-y-4">
                  <h3 className="text-lg font-bold text-gray-800">Account Information</h3>

                  <div className="grid grid-cols-2 gap-4">
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">First Name *</label>
                  <input
                   type="text"
                   value={newAdminData.firstName}
                   onChange={(e) => setNewAdminData({...newAdminData, firstName: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   placeholder="John"
                  />
                   </div>
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name *</label>
                  <input
                   type="text"
                   value={newAdminData.lastName}
                   onChange={(e) => setNewAdminData({...newAdminData, lastName: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   placeholder="Doe"
                  />
                   </div>
                  </div>

                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                   <input
                  type="email"
                  value={newAdminData.email}
                  onChange={(e) => setNewAdminData({...newAdminData, email: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  placeholder="admin@company.com"
                   />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Position *</label>
                  <input
                   type="text"
                   value={newAdminData.position}
                   onChange={(e) => setNewAdminData({...newAdminData, position: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   placeholder="HR Manager"
                  />
                   </div>
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Department</label>
                  <select
                   value={newAdminData.department}
                   onChange={(e) => setNewAdminData({...newAdminData, department: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                   <option value="Administration">Administration</option>
                   <option value="Human Resources">Human Resources</option>
                   <option value="Operations">Operations</option>
                   <option value="Finance">Finance</option>
                   <option value="Management">Management</option>
                  </select>
                   </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Password *</label>
                  <input
                   type="password"
                   value={newAdminData.password}
                   onChange={(e) => setNewAdminData({...newAdminData, password: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   placeholder="Minimum 6 characters"
                   minLength={6}
                  />
                   </div>
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Hourly Rate (£)</label>
                  <input
                   type="number"
                   step="0.01"
                   value={newAdminData.hourlyRate}
                   onChange={(e) => setNewAdminData({...newAdminData, hourlyRate: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   placeholder="0.00"
                  />
                   </div>
                  </div>
                   </div>

                   <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Administrator Permissions</h3>
                  <div className="grid grid-cols-2 gap-4">
                   {Object.keys(permissionLabels).map(key => (
                  <label key={key} className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                   <input
                  type="checkbox"
                  checked={newAdminPermissions[key] || false}
                  onChange={(e) => setNewAdminPermissions({
                   ...newAdminPermissions,
                   [key]: e.target.checked
                  })}
                  className="w-5 h-5 text-indigo-600 rounded mt-0.5"
                   />
                   <div>
                  <span className="font-semibold text-gray-800 block">{permissionLabels[key]}</span>
                   </div>
                  </label>
                   ))}
                  </div>
                  {!newAdminPermissions.viewAllAgentCountries && agentCountryList.length > 0 && (
                   <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <label className="block text-sm font-semibold text-orange-800 mb-2">🚚 Agent Countries (extra access)</label>
                  <p className="text-xs text-orange-700 mb-2">The new admin always sees agents in their own country of operation. Tick any ADDITIONAL countries they should also see.</p>
                  <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                   {agentCountryList.map(c => (
                  <label key={c} className="flex items-center gap-2 text-sm text-orange-900">
                   <input type="checkbox"
                  checked={(newAdminPermissions.agentCountries || []).map(x => (x||'').toLowerCase()).includes((c||'').toLowerCase())}
                  onChange={e => {
                   const current = newAdminPermissions.agentCountries || [];
                   const updated = e.target.checked ? [...current, c] : current.filter(x => (x||'').toLowerCase() !== (c||'').toLowerCase());
                   setNewAdminPermissions({...newAdminPermissions, agentCountries: updated});
                  }}
                  className="w-4 h-4" />
                   {c}
                  </label>
                   ))}
                  </div>
                   </div>
                  )}
                   </div>

                   <div className="flex gap-4 pt-4">
                  <button
                   onClick={handleCreateNewAdmin}
                   className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center gap-2"
                  >
                   <Shield className="w-5 h-5" />
                   Create Administrator Account
                  </button>
                  <button
                   onClick={() => setActiveTab('list')}
                   className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
                  >
                   Cancel
                  </button>
                   </div>
                  </div>
                   )}
                  </div>
                   </div>
                  </div>
                );
            };

            const ManualHoursEntry = ({ onClose }) => {
                const regularEmployees = employees.filter(emp => !emp.isAdmin);
                const selectedEmployee = manualEntryData.employeeId
                  ? employees.find(emp => emp.id === parseInt(manualEntryData.employeeId))
                  : null;

                const hoursCalculation = manualEntryData.startTime && manualEntryData.finishTime
                  ? calculateHours(manualEntryData.startTime, manualEntryData.finishTime)
                  : { regular: 0, overtime: 0 };

                return (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl my-8">
                  <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                   <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                  <ClipboardEdit className="w-7 h-7 text-indigo-600" />
                  Manual Timesheet Entry
                   </h2>
                   <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                  <X className="w-6 h-6" />
                   </button>
                  </div>

                  <div className="p-6">
                   <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg mb-6">
                  <p className="text-sm text-amber-900">
                   <strong>Administrator Override:</strong> Manually add timesheet entries for employees. This bypasses GPS verification requirements.
                  </p>
                   </div>

                   <div className="space-y-6">
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Select Employee *</label>
                   <SearchableSelect value={manualEntryData.employeeId} onChange={function(v){ setManualEntryData({...manualEntryData, employeeId: String(v)}); }} className="w-full" placeholder="Choose an employee..." searchPlaceholder="Search name or employee code…"
                   options={[{value:'',label:'Choose an employee...'}].concat(regularEmployees.map(function(emp){ var lb=(emp?.firstName||'')+' '+(emp?.lastName||'')+' ('+(emp.employeeId||'')+') - '+(emp.department||''); return {value:String(emp.id), label:lb, search:lb}; }))} />
                   {selectedEmployee && (
                  <p className="text-sm text-gray-600 mt-2">
                   Position: {selectedEmployee.position} | Rate: {getCurrencySymbol(selectedEmployee.currency || 'GBP')}{fmt2((parseFloat(selectedEmployee.hourlyRate)||0))}/hr
                  </p>
                   )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date *</label>
                  <input
                   type="date"
                   value={manualEntryData.date}
                   onChange={(e) => setManualEntryData({...manualEntryData, date: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   required
                  />
                   </div>
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                  <select
                   value={manualEntryData.locationId}
                   onChange={(e) => setManualEntryData({...manualEntryData, locationId: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                   <option value="">Not specified</option>
                   {workLocations.filter(loc => loc.active).map(loc => (
                  <option key={loc.id} value={loc.id}>{loc.name}</option>
                   ))}
                  </select>
                   </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Start Time *</label>
                  <input
                   type="time"
                   value={manualEntryData.startTime}
                   onChange={(e) => setManualEntryData({...manualEntryData, startTime: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   required
                  />
                   </div>
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Finish Time *</label>
                  <input
                   type="time"
                   value={manualEntryData.finishTime}
                   onChange={(e) => setManualEntryData({...manualEntryData, finishTime: e.target.value})}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   required
                  />
                   </div>
                  </div>

                  {manualEntryData.startTime && manualEntryData.finishTime && (
                   <div className="bg-indigo-50 border border-indigo-200 p-4 rounded-lg">
                  <div className="grid grid-cols-3 gap-4 text-center">
                   <div>
                  <p className="text-sm text-indigo-700 font-semibold">Regular Hours</p>
                  <p className="text-2xl font-bold text-indigo-900">{hoursCalculation.regular}</p>
                   </div>
                   <div>
                  <p className="text-sm text-indigo-700 font-semibold">Overtime Hours</p>
                  <p className="text-2xl font-bold text-indigo-900">{hoursCalculation.overtime}</p>
                   </div>
                   <div>
                  <p className="text-sm text-indigo-700 font-semibold">Total Hours</p>
                  <p className="text-2xl font-bold text-indigo-900">
                   {fmt2((hoursCalculation.regular + hoursCalculation.overtime))}
                  </p>
                   </div>
                  </div>
                  {selectedEmployee && (
                   <div className="mt-3 pt-3 border-t border-indigo-200">
                  <p className="text-sm text-indigo-900 text-center">
                   <strong>Estimated Pay:</strong> {getCurrencySymbol(selectedEmployee.currency || 'GBP')}{(
                  (hoursCalculation.regular * selectedEmployee.hourlyRate) +
                  (hoursCalculation.overtime * selectedEmployee.hourlyRate * payrollSettings.overtimeMultiplier)
                   ).toFixed(2)}
                  </p>
                   </div>
                  )}
                   </div>
                  )}

                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                   <select
                  value={manualEntryData.status}
                  onChange={(e) => setManualEntryData({...manualEntryData, status: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                   >
                  <option value="approved">Approved (Pre-approved)</option>
                  <option value="pending">Pending (Requires approval)</option>
                   </select>
                  </div>

                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Notes</label>
                   <textarea
                  value={manualEntryData.notes}
                  onChange={(e) => setManualEntryData({...manualEntryData, notes: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  rows="3"
                  placeholder="Reason for manual entry, special circumstances, etc."
                   />
                  </div>

                  <div className="flex gap-4 pt-4">
                   <button
                  onClick={handleSubmitManualEntry}
                  className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                   >
                  <CheckCircle className="w-5 h-5" />
                  Add Timesheet Entry
                   </button>
                   <button
                  onClick={onClose}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                   >
                  Cancel
                   </button>
                  </div>
                   </div>
                  </div>
                   </div>
                  </div>
                );
            };

            const LocationManager = ({ onClose, visibleEmployees: visEmp }) => {
                const filteredLocations = workLocations;
                const [activeTab, setActiveTab] = useState('list');
                const [newLocation, setNewLocation] = useState({
                  name: '',
                  address: '',
                  latitude: '',
                  longitude: '',
                  radius: 100
                });
                const [map, setMap] = useState(null);
                const [marker, setMarker] = useState(null);
                const [circle, setCircle] = useState(null);

                useEffect(() => {
                  if (activeTab === 'add' && !map) {

                   setTimeout(() => {
                  const mapContainer = document.getElementById('location-map');
                  if (mapContainer && !mapContainer._leaflet_id) {

                   const defaultLat = newLocation.latitude || 51.5074;
                   const defaultLng = newLocation.longitude || -0.1278;

                   const newMap = window.L.map('location-map').setView([defaultLat, defaultLng], 13);

                   window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                  attribution: '© OpenStreetMap contributors',
                  maxZoom: 19
                   }).addTo(newMap);

                   newMap.on('click', (e) => {
                  const { lat, lng } = e.latlng;
                  setNewLocation(prevLocation => ({
                   ...prevLocation,
                   latitude: lat.toFixed(6),
                   longitude: lng.toFixed(6)
                  }));
                   });

                   setMap(newMap);
                  }
                   }, 100);
                  }

                  return () => {
                   if (map && activeTab !== 'add') {
                  map.remove();
                  setMap(null);
                  setMarker(null);
                  setCircle(null);
                   }
                  };
                }, [activeTab]);

                useEffect(() => {
                  if (map && newLocation.latitude && newLocation.longitude) {
                   const lat = parseFloat(newLocation.latitude);
                   const lng = parseFloat(newLocation.longitude);
                   const radius = parseInt(newLocation.radius) || 100;

                   if (marker) marker.remove();
                   if (circle) circle.remove();

                   const newMarker = window.L.marker([lat, lng], {
                  draggable: true
                   }).addTo(map);

                   newMarker.bindPopup(`<b>${newLocation.name || 'New Location'}</b><br>Lat: ${lat}<br>Lng: ${lng}`).openPopup();

                   newMarker.on('dragend', (e) => {
                  const position = e.target.getLatLng();
                  setNewLocation({
                   ...newLocation,
                   latitude: position.lat.toFixed(6),
                   longitude: position.lng.toFixed(6)
                  });
                   });

                   const newCircle = window.L.circle([lat, lng], {
                  color: '#6366f1',
                  fillColor: '#818cf8',
                  fillOpacity: 0.2,
                  radius: radius
                   }).addTo(map);

                   setMarker(newMarker);
                   setCircle(newCircle);

                   map.setView([lat, lng], 15);
                  }
                }, [newLocation.latitude, newLocation.longitude, newLocation.radius, newLocation.name, map]);

                const handleAddLocationLocal = async () => {
                  if (!newLocation.name || !newLocation.latitude || !newLocation.longitude) {
                   alert('Please provide all required location details');
                   return;
                  }

                  const qrCode = `LOC-${newLocation.name.substring(0, 4).toUpperCase()}-${String(workLocations.length + 1).padStart(3, '0')}`;

                  try {
                   const data = await apiCall(API_ENDPOINTS.locations, {
                  method: 'POST',
                  body: JSON.stringify({
                   name: newLocation.name,
                   address: newLocation.address || '',
                   latitude: parseFloat(newLocation.latitude),
                   longitude: parseFloat(newLocation.longitude),
                   qrCode: qrCode,
                   radius: parseInt(newLocation.radius) || 100
                  }),
                   });

                   if (data.success) {
                  await loadLocationsFromAPI();
                  setNewLocation({ name: '', address: '', latitude: '', longitude: '', radius: 100 });
                  alert(`Location "${newLocation.name}" added successfully!\nQR Code: ${qrCode}`);

                  if (marker) marker.remove();
                  if (circle) circle.remove();
                  setMarker(null);
                  setCircle(null);
                   }
                  } catch (error) {
                   console.error('Failed to add location:', error);
                   alert('Failed to add location: ' + error.message);
                  }
                };

                const useMyLocation = () => {
                  if (!navigator.geolocation) {
                   alert('Geolocation is not supported by your browser');
                   return;
                  }

                  navigator.geolocation.getCurrentPosition(
                   (position) => {
                  setNewLocation(prev => ({
                   ...prev,
                   latitude: position.coords.latitude.toFixed(6),
                   longitude: position.coords.longitude.toFixed(6)
                  }));
                   },
                   (error) => {
                  alert('Unable to retrieve your location. Please enable location services.');
                   }
                  );
                };

                const searchAddress = async () => {
                  if (!newLocation.address) {
                   alert('Please enter an address to search');
                   return;
                  }

                  try {

                   const response = await fetch(
                  `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(newLocation.address)}`
                   );
                   const data = await response.json();

                   if (data && data.length > 0) {
                  const result = data[0];
                  setNewLocation({
                   ...newLocation,
                   latitude: parseFloat(result.lat).toFixed(6),
                   longitude: parseFloat(result.lon).toFixed(6)
                  });
                   } else {
                  alert('Address not found. Please try a different search or click on the map.');
                   }
                  } catch (error) {
                   alert('Error searching for address. Please try again.');
                  }
                };

                return (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl my-8">
                  <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                   <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                  <MapPin className="w-7 h-7 text-indigo-600" />
                  Work Location Management
                   </h2>
                   <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                  <X className="w-6 h-6" />
                   </button>
                  </div>

                  <div className="p-6">
                   <div className="flex gap-4 mb-6">
                  <button
                   onClick={() => setActiveTab('list')}
                   className={`px-6 py-2 rounded-lg font-semibold transition ${
                  activeTab === 'list'
                   ? 'bg-indigo-600 text-white'
                   : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                   }`}
                  >
                   Location List
                  </button>
                  <button
                   onClick={() => setActiveTab('add')}
                   className={`px-6 py-2 rounded-lg font-semibold transition ${
                  activeTab === 'add'
                   ? 'bg-indigo-600 text-white'
                   : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                   }`}
                  >
                   Add New Location
                  </button>
                   </div>

                   {activeTab === 'list' && (
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                   {filteredLocations.map(location => (
                  <div key={location.id} className="border border-gray-200 rounded-xl p-6">
                   <div className="flex justify-between items-start">
                  <div className="flex-1">
                   <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-bold text-gray-800">{location.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                   location.active
                  ? 'bg-green-100 text-green-800'
                  : 'bg-gray-100 text-gray-800'
                  }`}>
                   {location.active ? 'ACTIVE' : 'INACTIVE'}
                  </span>
                   </div>
                   <p className="text-sm text-gray-600 mb-3">{location.address}</p>
                   <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                   <span className="text-gray-600">QR Code:</span>
                   <span className="font-mono font-semibold ml-2">{location.qrCode}</span>
                  </div>
                  <div>
                   <span className="text-gray-600">Radius:</span>
                   <span className="font-semibold ml-2">{location.radius}m</span>
                  </div>
                  <div>
                   <span className="text-gray-600">Coordinates:</span>
                   <span className="font-mono text-xs ml-2">{location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}</span>
                  </div>
                   </div>
                  </div>
                  <div className="flex flex-col gap-2 ml-4">
                   <img
                  src={generateQRCode(location.qrCode)}
                  alt={`QR Code for ${location.name}`}
                  className="w-32 h-32 border-2 border-gray-200 rounded-lg"
                   />
                   <button
                  onClick={() => printLocationQR(location)}
                  className="text-xs px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition font-semibold"
                   >
                  🖨️ Print QR
                   </button>
                   <button
                  onClick={() => toggleLocationStatus(location.id)}
                  className="text-xs px-3 py-1 bg-indigo-100 text-indigo-700 rounded hover:bg-indigo-200 transition"
                   >
                  {location.active ? 'Deactivate' : 'Activate'}
                   </button>
                   <button
                  onClick={() => deleteLocation(location.id)}
                  className="text-xs px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 transition"
                   >
                  Delete
                   </button>
                  </div>
                   </div>
                  </div>
                   ))}
                  </div>
                   )}

                   {activeTab === 'add' && (
                  <div className="space-y-6">
                   <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                  <p className="text-sm text-blue-900">
                   <strong>Interactive Map:</strong> Click anywhere on the map to set the location, or drag the marker to adjust. You can also search by address or use your current location.
                  </p>
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Location Name *</label>
                   <input
                  type="text"
                  value={newLocation.name}
                  onChange={(e) => setNewLocation(prev => ({...prev, name: e.target.value}))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  placeholder="Main Office"
                   />
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Radius (meters)</label>
                   <input
                  type="number"
                  value={newLocation.radius}
                  onChange={(e) => setNewLocation(prev => ({...prev, radius: e.target.value}))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  placeholder="100"
                   />
                  </div>
                   </div>

                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Address (Optional)</label>
                  <div className="flex gap-2">
                   <input
                  type="text"
                  value={newLocation.address}
                  onChange={(e) => setNewLocation(prev => ({...prev, address: e.target.value}))}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  placeholder="123 Business Park, Downtown or City Name"
                   />
                   <button
                  onClick={searchAddress}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                   >
                  Search
                   </button>
                   <button
                  onClick={useMyLocation}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition flex items-center gap-2"
                   >
                  <Navigation className="w-4 h-4" />
                  My Location
                   </button>
                  </div>
                   </div>

                   <div className="border-2 border-gray-300 rounded-xl overflow-hidden">
                  <div id="location-map"></div>
                   </div>

                   <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Latitude</label>
                   <input
                  type="number"
                  step="0.000001"
                  value={newLocation.latitude}
                  onChange={(e) => setNewLocation(prev => ({...prev, latitude: e.target.value}))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white"
                  placeholder="Click map or enter manually"
                   />
                  </div>
                  <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Longitude</label>
                   <input
                  type="number"
                  step="0.000001"
                  value={newLocation.longitude}
                  onChange={(e) => setNewLocation(prev => ({...prev, longitude: e.target.value}))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white"
                  placeholder="Click map or enter manually"
                   />
                  </div>
                   </div>

                   {newLocation.latitude && newLocation.longitude && (
                  <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                   <p className="text-sm text-green-900">
                  <strong>✓ Location Set:</strong> {newLocation.name || 'Unnamed location'} at coordinates {newLocation.latitude}, {newLocation.longitude} with {newLocation.radius}m radius
                   </p>
                  </div>
                   )}

                   <div className="flex gap-4 pt-4">
                  <button
                   onClick={handleAddLocationLocal}
                   className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                  >
                   <Plus className="w-5 h-5" />
                   Add Location
                  </button>
                  <button
                   onClick={() => {
                  setNewLocation({ name: '', address: '', latitude: '', longitude: '', radius: 100 });
                  if (marker) marker.remove();
                  if (circle) circle.remove();
                   }}
                   className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
                  >
                   Clear
                  </button>
                   </div>
                  </div>
                   )}
                  </div>
                   </div>
                  </div>
                );
            };

            const TimesheetQueue = ({ visibleEmployees, persistedState, onStateChange }) => {
                const mk = (k) => (v) => onStateChange && onStateChange(function(s){return{...s,[k]:typeof v==='function'?v(s[k]):v};});
                const tsTab = persistedState ? persistedState.tab : 'pending';
                const setTsTab = mk('tab');

                const BreakEditor = ({ ts, effectiveBreak, autoBreak, employee }) => {
                  const [editing, setEditing] = useState(false);
                  const [val, setVal] = useState(String(ts.breakMinutes||''));
                  const [saving, setSaving] = useState(false);
                  const sym = getCurrencySymbol(employee?.currency||'GBP');
                  const rate = employee?.hourlyRate||0;
                  const saveBreak = async () => {
                   setSaving(true);
                   try {
                  const data = await apiCall(`${API_ENDPOINTS.timesheets}/${ts.id}`,{method:'PUT',body:JSON.stringify({breakMinutes:parseInt(val)||0})});
                  if (data.success){await loadTimesheetsFromAPI();setEditing(false);}
                  else alert('Failed: '+data.error);
                   } catch(e){alert('Error: '+e.message);}
                   setSaving(false);
                  };
                  if (editing) return (
                   <div className="flex items-center gap-1">
                  <input type="number" min="0" max="480" value={val} onChange={e=>setVal(e.target.value)}
                   className="w-16 px-2 py-1 border border-amber-400 rounded text-sm text-center font-semibold focus:outline-none" autoFocus />
                  <span className="text-xs text-gray-500">min</span>
                  <button onClick={saveBreak} disabled={saving} className="text-green-600 hover:text-green-700 font-bold text-lg">✓</button>
                  <button onClick={()=>{setEditing(false);setVal(String(ts.breakMinutes||''));}} className="text-red-400 hover:text-red-600 font-bold text-lg">✕</button>
                   </div>
                  );
                  return (
                   <button onClick={()=>setEditing(true)} className="group flex items-center gap-1 hover:text-amber-700">
                  <span className={effectiveBreak>0?'text-amber-600 font-semibold':'text-gray-400'}>{effectiveBreak>0?`${effectiveBreak}m`:'—'}</span>
                  {autoBreak>0&&ts.breakMinutes===0&&<span className="text-xs text-gray-400">(auto)</span>}
                  {effectiveBreak>0&&<span className="text-xs text-amber-600">-{sym}{fmt2(((effectiveBreak/60)*rate))}</span>}
                  <span className="text-gray-300 group-hover:text-amber-500 text-xs">✎</span>
                   </button>
                  );
                };
                const tsFrom = persistedState ? persistedState.from : (function() {
                  const d = new Date();
                  d.setDate(d.getDate() - d.getDay() + (d.getDay() === 0 ? -6 : 1));
                  return d.toISOString().split('T')[0];
                })();
                const setTsFrom = mk('from');
                const tsTo = persistedState ? persistedState.to : new Date().toISOString().split('T')[0];
                const setTsTo = mk('to');
                const tsBranchFilter = persistedState ? persistedState.branchFilter : '';
                const setTsBranchFilter = mk('branchFilter');
                const tsFiltered = timesheets
                  .filter(ts => visibleEmployees.some(e => e.id === ts.employeeId))
                  .filter(ts => {
                   if (!tsBranchFilter) return true;
                   const emp = employees.find(e => e.id === ts.employeeId);
                   return emp && (emp.branches || []).includes(tsBranchFilter);
                  })
                  .filter(ts => tsTab === 'pending' ? (ts.status === 'pending' || ts.status === 'checkedout') : ts.status === tsTab)
                  .filter(ts => { const d = ts.date; return d >= tsFrom && d <= tsTo; })
                  .sort((a, b) => new Date(b.date) - new Date(a.date));
                return (
                  <div className="bg-white rounded-xl shadow">
                   <div className="p-4 border-b border-gray-200 flex flex-wrap gap-3 items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-800">Timesheet Queue</h2>
                  <div className="flex flex-wrap gap-2 items-center">
                   <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
                  {['pending','approved','rejected'].map(tab => (
                   <button key={tab} onClick={() => setTsTab(tab)}
                  className={`px-3 py-1.5 rounded-md text-sm font-semibold transition capitalize ${tsTab === tab
                   ? tab === 'pending' ? 'bg-yellow-500 text-white'
                   : tab === 'approved' ? 'bg-green-600 text-white'
                   : 'bg-red-500 text-white'
                   : 'text-gray-600 hover:bg-gray-200'}`}>
                  {tab.charAt(0).toUpperCase()+tab.slice(1)}&nbsp;
                  <span className="opacity-80">
                   ({timesheets.filter(ts => {
                  if (!visibleEmployees.some(e=>e.id===ts.employeeId)) return false;
                  if (tsBranchFilter) {
                   const emp = employees.find(e => e.id === ts.employeeId);
                   if (!emp || !(emp.branches || []).includes(tsBranchFilter)) return false;
                  }
                  const matchTab = tab === 'pending' ? (ts.status === 'pending' || ts.status === 'checkedout') : ts.status === tab;
                  return matchTab && ts.date>=tsFrom && ts.date<=tsTo;
                   }).length})
                  </span>
                   </button>
                  ))}
                   </div>
                   {branchList.length > 0 && (
                  <div className="relative">
                   <Building className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                   <select value={tsBranchFilter} onChange={e => setTsBranchFilter(e.target.value)}
                  className="pl-9 pr-4 py-1.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-400">
                  <option value="">All Branches</option>
                  {branchList.map(b => <option key={b} value={b}>{b}</option>)}
                   </select>
                  </div>
                   )}
                   <div className="flex items-center gap-2 text-sm">
                  <input type="date" value={tsFrom} onChange={e=>setTsFrom(e.target.value)}
                   className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm" />
                  <span className="text-gray-400">–</span>
                  <input type="date" value={tsTo} onChange={e=>setTsTo(e.target.value)}
                   className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm" />
                   </div>
                  </div>
                   </div>
                   <div className="overflow-x-auto">
                  <table className="w-full">
                   <thead className="bg-gray-50">
                  <tr>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Employee</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Location</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Start</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Finish</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Regular</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Overtime</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Break</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">GPS</th>
                   <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-200">
                  {tsFiltered.length === 0 && (
                   <tr><td colSpan="10" className="px-4 py-10 text-center text-gray-400">No {tsTab} timesheets for this period</td></tr>
                  )}
                  {tsFiltered.map(ts => {
                   const employee = employees.find(e => e.id === ts.employeeId);
                   const location = workLocations.find(loc => loc.id === ts.locationId);
                   const totalHours = (ts.regularHours||0)+(ts.overtimeHours||0);
                   const autoBreak = getAutoBreakMinutes(totalHours);
                   const effectiveBreak = ts.breakMinutes>0?ts.breakMinutes:autoBreak;
                   return (
                  <tr key={ts.id} className="hover:bg-gray-50">
                   <td className="px-4 py-3 text-sm font-medium">
                  <div className="flex items-center gap-2">
                   <span>{employee?.firstName || ""} {employee?.lastName || ""}</span>
                   {ts.manualEntry && (
                  <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs font-semibold rounded">MANUAL</span>
                   )}
                  </div>
                   </td>
                   <td className="px-4 py-3 text-sm">{new Date(ts.date).toLocaleDateString()}</td>
                   <td className="px-4 py-3 text-sm">
                  <div className="flex items-center gap-1">
                   <MapPin className="w-3 h-3 text-gray-500" />
                   {location?.name || 'N/A'}
                  </div>
                   </td>
                   <td className="px-4 py-3 text-sm">{ts.startTime}</td>
                   <td className="px-4 py-3 text-sm">{ts.finishTime}</td>
                   <td className="px-4 py-3 text-sm">{formatHrsMin(ts.regularHours)}</td>
                   <td className="px-4 py-3 text-sm">{formatHrsMin(ts.overtimeHours)}</td>
                   <td className="px-4 py-3 text-sm">
                  {(ts.status==='pending'||ts.status==='checkedout')&&hasPermission('canApproveTimesheets') ? (
                   <BreakEditor ts={ts} effectiveBreak={effectiveBreak} autoBreak={autoBreak} employee={employee} />
                  ) : (
                   <span className={effectiveBreak>0?'text-amber-600 font-semibold':'text-gray-400'}>
                  {effectiveBreak>0?`${effectiveBreak}m`:'—'}{autoBreak>0&&ts.breakMinutes===0&&<span className="text-xs text-gray-400 ml-1">(auto)</span>}
                   </span>
                  )}
                   </td>
                   <td className="px-4 py-3 text-sm">
                  {ts.manualEntry ? (
                   <span className="text-purple-600 text-sm flex items-center gap-1"><ClipboardList className="w-4 h-4" />Manual</span>
                  ) : (!ts.checkInLocation && !ts.checkOutLocation) ? (
                   <span className="text-gray-400 text-sm">-</span>
                  ) : (
                   <div className="space-y-1 min-w-[140px]">
                  {[['In', ts.checkInLocation], ['Out', ts.checkOutLocation]].map(function(pair) {
                   const label = pair[0], raw = pair[1];
                   if (!raw) return <div key={label} className="text-xs text-gray-300">{label}: —</div>;
                   // Stored as "LocationName (lat, lng)" — parse out coords for a Maps link,
                   // fall back to showing the raw string if it doesn't match that shape.
                   const m = /^(.*)\s\(([-\d.]+),\s*([-\d.]+)\)$/.exec(raw);
                   const name = m ? m[1] : raw;
                   const mapsUrl = m ? 'https://www.google.com/maps?q=' + m[2] + ',' + m[3] : null;
                   return (
                  <div key={label} className="flex items-center gap-1 text-xs">
                   <span className="text-gray-400 font-semibold w-6 flex-shrink-0">{label}:</span>
                   {mapsUrl ? (
                  <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-0.5 truncate" title={raw}>
                   <MapPin className="w-3 h-3 flex-shrink-0" />{name}
                  </a>
                   ) : (
                  <span className="text-gray-600 truncate" title={raw}>{name}</span>
                   )}
                  </div>
                   );
                  })}
                   </div>
                  )}
                   </td>
                   <td className="px-4 py-3">
                  <div className="flex gap-2 items-center">
                   {(ts.status === 'pending' || ts.status === 'checkedout') && hasPermission('canApproveTimesheets') && (
                  <>
                   <button onClick={() => handleTimesheetStatus(ts.id, 'approved')} className="text-green-600 hover:text-green-700" title="Approve"><CheckCircle className="w-5 h-5" /></button>
                   <button onClick={() => handleTimesheetStatus(ts.id, 'rejected')} className="text-red-600 hover:text-red-700" title="Reject"><XCircle className="w-5 h-5" /></button>
                  </>
                   )}
                   {(ts.status === 'approved' || ts.status === 'rejected') && hasPermission('canApproveTimesheets') && (
                  <button onClick={() => handleDeleteTimesheet(ts.id)} className="text-red-400 hover:text-red-600 transition" title="Delete"><Trash2 className="w-4 h-4" /></button>
                   )}
                  </div>
                   </td>
                  </tr>
                   );
                  })}
                   </tbody>
                  </table>
                   </div>
                  </div>
                );
            };

            const AdminDashboard = () => {
                const [editingRate, setEditingRate] = useState(null);
                const [rateValue, setRateValue] = useState('');
                const [employeeSearchQuery, setEmployeeSearchQuery] = useState('');
                const [employeeBranchFilter, setEmployeeBranchFilter] = useState('');

                const visibleEmployees = (() => {
                  if (!currentUser.adminPermissions) return employees;
                  const perms = currentUser.adminPermissions;
                  let filtered = employees;
                  if (perms.canViewCountryOnly) {
                   const country = (perms.restrictedCountry || currentUser.country || '').toLowerCase().trim();
                   if (country) {
                  filtered = filtered.filter(emp =>
                   emp.isAdmin ||
                   (emp.country && emp.country.toLowerCase().trim() === country)
                  );
                   }
                  }
                  if (perms.canViewBranchOnly) {
                   const allowedBranches = perms.restrictedBranches || [];
                   if (allowedBranches.length > 0) {
                  filtered = filtered.filter(emp =>
                   emp.isAdmin ||
                   ((emp.branches || []).some(b => allowedBranches.includes(b)))
                  );
                   }
                  }
                  return filtered;
                })();

                const startEditRate = (emp) => {
                  setEditingRate(emp.id);
                  setRateValue(String(emp.hourlyRate == null ? '' : emp.hourlyRate));
                };

                const saveRate = (empId) => {
                  handleUpdateRate(empId, rateValue);
                  setEditingRate(null);
                };

                return (
                  <div className="min-h-screen bg-gray-50">

                {showAnnualLeave && (() => {
                  const AnnualLeaveModal = () => {
                   const [selectedEmpId, setSelectedEmpId] = React.useState('');
                   const [payoutMinutes, setPayoutMinutes] = React.useState('');
                   const [payoutError, setPayoutError] = React.useState('');
                   const [successMsg, setSuccessMsg] = React.useState('');

                   const nonAdminEmployees = visibleEmployees.filter(e => !e.isAdmin && e.id);
                   const selectedEmp = nonAdminEmployees.find(e => e.id === parseInt(selectedEmpId));
                   const leave = selectedEmp ? calculateLeaveBalance(selectedEmp.id) : null;

                   const minutesToDisplay = (mins) => {
                  if (mins < 60) return `${mins.toFixed(1)} mins`;
                  const h = Math.floor(mins / 60);
                  const m = (mins % 60).toFixed(0);
                  return `${h}h ${m}m`;
                   };

                   const handlePayout = async () => {
                  setPayoutError('');
                  setSuccessMsg('');
                  const mins = parseFloat(payoutMinutes);
                  if (!selectedEmp) return setPayoutError('Please select an employee');
                  if (isNaN(mins) || mins <= 0) return setPayoutError('Enter a valid number of minutes');
                  if (mins > leave.remainingMinutes) return setPayoutError(`Only ${leave.remainingMinutes.toFixed(1)} minutes available`);

                  const hoursEquivalent = mins / 60;
                  const payAmount = hoursEquivalent * (selectedEmp.hourlyRate || 0);
                  const currSym = getCurrencySymbol(selectedEmp.currency || 'GBP');

                  const confirmed = window.confirm(
                   `Pay out ${minutesToDisplay(mins)} of annual leave for ${selectedEmp.firstName} ${selectedEmp.lastName}?\n\n` +
                   `= ${currSym}${fmt2(payAmount)} (${fmt2(hoursEquivalent)}h × ${currSym}${selectedEmp.hourlyRate}/hr)\n\nThis will be added as a bonus payment.`
                  );
                  if (!confirmed) return;

                  try {
                   const data = await apiCall(API_ENDPOINTS.adjustments, {
                  method: 'POST',
                  body: JSON.stringify({
                   employeeId: selectedEmp.id,
                   type: 'annual_leave',
                   amount: parseFloat(payAmount.toFixed(2)),
                   reason: `Annual leave payout: ${minutesToDisplay(mins)} (${fmt2(hoursEquivalent)} hrs)`,
                   date: new Date().toISOString().split('T')[0],
                   hours: mins,
                  })
                   });
                   if (data.success) {
                  await loadAdjustmentsFromAPI();
                  setSuccessMsg(`✓ Paid out ${minutesToDisplay(mins)} = ${currSym}${fmt2(payAmount)} for ${selectedEmp.firstName}`);
                  setPayoutMinutes('');
                   } else {
                  setPayoutError(data.error || 'Failed to process payout');
                   }
                  } catch (err) {
                   setPayoutError(err.message);
                  }
                   };

                   return (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-screen overflow-y-auto">
                  <div className="flex items-center justify-between p-6 border-b border-gray-200">
                   <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-emerald-600" />
                  Annual Leave Manager
                   </h2>
                   <button onClick={() => setShowAnnualLeave(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                   </button>
                  </div>

                  <div className="p-6 space-y-6">
                   <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-sm text-emerald-800">
                  <strong>Accrual Rule:</strong> Every approved hour worked earns 1 minute of annual leave, which can be paid out as a bonus at the employee's hourly rate.
                   </div>

                   {/* All employees leave summary */}
                   <div>
                  <h3 className="font-semibold text-gray-700 mb-3">Leave Balances — All Employees</h3>
                  <div className="overflow-x-auto rounded-lg border border-gray-200">
                   <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                   <tr>
                  <th className="px-4 py-3 text-left text-gray-600 font-semibold">Employee</th>
                  <th className="px-4 py-3 text-right text-gray-600 font-semibold">Hours Worked</th>
                  <th className="px-4 py-3 text-right text-gray-600 font-semibold">Accrued</th>
                  <th className="px-4 py-3 text-right text-gray-600 font-semibold">Used</th>
                  <th className="px-4 py-3 text-right text-emerald-700 font-semibold">Balance</th>
                  <th className="px-4 py-3 text-right text-gray-600 font-semibold">Pay Value</th>
                   </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                   {nonAdminEmployees.map(emp => {
                  const lb = calculateLeaveBalance(emp.id);
                  const payVal = (lb.remainingMinutes / 60) * (emp.hourlyRate || 0);
                  const sym = getCurrencySymbol(emp.currency || 'GBP');
                  return (
                   <tr key={emp.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                   <p className="font-medium text-gray-900">{emp.firstName} {emp.lastName}</p>
                   <p className="text-xs text-gray-500">{emp.employeeId}</p>
                  </td>
                  <td className="px-4 py-3 text-right text-gray-700">{lb.totalHours.toFixed(1)}h</td>
                  <td className="px-4 py-3 text-right text-blue-700">{minutesToDisplay(lb.accruedMinutes)}</td>
                  <td className="px-4 py-3 text-right text-red-600">{lb.paidOut > 0 ? minutesToDisplay(lb.paidOut) : '—'}</td>
                  <td className="px-4 py-3 text-right font-bold text-emerald-700">{minutesToDisplay(lb.remainingMinutes)}</td>
                  <td className="px-4 py-3 text-right font-semibold text-gray-800">{sym}{fmt2(payVal)}</td>
                   </tr>
                  );
                   })}
                  </tbody>
                   </table>
                  </div>
                   </div>

                   {/* Payout section */}
                   <div className="border-t border-gray-200 pt-6">
                  <h3 className="font-semibold text-gray-700 mb-4">Process Leave Payout</h3>
                  <div className="space-y-4">
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Select Employee</label>
                  <select
                   value={selectedEmpId}
                   onChange={e => { setSelectedEmpId(e.target.value); setPayoutError(''); setSuccessMsg(''); }}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  >
                   <option value="">-- Select Employee --</option>
                   {nonAdminEmployees.map(emp => (
                  <option key={emp.id} value={emp.id}>
                   {emp.firstName} {emp.lastName} ({emp.employeeId})
                  </option>
                   ))}
                  </select>
                   </div>

                   {leave && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 grid grid-cols-3 gap-4 text-center">
                   <div>
                  <p className="text-xs text-gray-500 mb-1">Accrued</p>
                  <p className="font-bold text-blue-700">{minutesToDisplay(leave.accruedMinutes)}</p>
                   </div>
                   <div>
                  <p className="text-xs text-gray-500 mb-1">Used</p>
                  <p className="font-bold text-red-600">{minutesToDisplay(leave.paidOut)}</p>
                   </div>
                   <div>
                  <p className="text-xs text-gray-500 mb-1">Available Balance</p>
                  <p className="font-bold text-emerald-700 text-lg">{minutesToDisplay(leave.remainingMinutes)}</p>
                   </div>
                  </div>
                   )}

                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Minutes to Pay Out</label>
                  <input
                   type="number"
                   min="1"
                   step="0.5"
                   value={payoutMinutes}
                   onChange={e => setPayoutMinutes(e.target.value)}
                   placeholder={leave ? `Max ${leave.remainingMinutes.toFixed(1)} mins` : "Select employee first"}
                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  />
                  {selectedEmp && payoutMinutes > 0 && (
                   <p className="mt-2 text-sm text-gray-600">
                  = {getCurrencySymbol(selectedEmp.currency || 'GBP')}{fmt2(((parseFloat(payoutMinutes) / 60) * (selectedEmp.hourlyRate || 0)))} bonus payment
                  &nbsp;({fmt2((parseFloat(payoutMinutes)/60))}h × {getCurrencySymbol(selectedEmp.currency || 'GBP')}{selectedEmp.hourlyRate}/hr)
                   </p>
                  )}
                   </div>

                   {payoutError && <p className="text-red-600 text-sm bg-red-50 border border-red-200 p-3 rounded-lg">{payoutError}</p>}
                   {successMsg && <p className="text-emerald-700 text-sm bg-emerald-50 border border-emerald-200 p-3 rounded-lg">{successMsg}</p>}

                   <button
                  onClick={handlePayout}
                  className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition"
                   >
                  💳 Process Leave Payout as Bonus
                   </button>
                  </div>
                   </div>
                  </div>
                   </div>
                  </div>
                   );
                  };
                  return <AnnualLeaveModal />;
                })()}

                   {showChangePassword && (
                  <ChangePasswordModal onClose={() => setShowChangePassword(false)} />
                   )}
                   {showPayrollSettings && (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                   <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
                  <div className="flex items-center justify-between p-6 border-b border-gray-200">
                   <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <ClipboardEdit className="w-5 h-5 text-indigo-600" />
                  Payroll Settings
                   </h2>
                   <button onClick={() => setShowPayrollSettings(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                   </button>
                  </div>
                  <div className="p-6 space-y-6">
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                   Standard Working Hours (per day)
                  </label>
                  <p className="text-xs text-gray-500 mb-3">Hours worked beyond this threshold count as overtime.</p>
                  <div className="flex items-center gap-3">
                   <input
                  type="number"
                  min="1"
                  max="24"
                  step="0.5"
                  value={payrollSettings.regularHoursThreshold}
                  onChange={(e) => setPayrollSettings(prev => ({...prev, regularHoursThreshold: parseFloat(e.target.value) || 8}))}
                  className="w-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-lg font-semibold"
                   />
                   <span className="text-gray-600 font-medium">hours / day</span>
                  </div>
                   </div>
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                   Overtime Pay Multiplier
                  </label>
                  <p className="text-xs text-gray-500 mb-3">Overtime hours are paid at this multiple of the hourly rate. (e.g. 1.5 = time and a half)</p>
                  <div className="flex items-center gap-3">
                   <input
                  type="number"
                  min="1"
                  max="5"
                  step="0.25"
                  value={payrollSettings.overtimeMultiplier}
                  onChange={(e) => setPayrollSettings(prev => ({...prev, overtimeMultiplier: parseFloat(e.target.value) || 1.5}))}
                  className="w-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-lg font-semibold"
                   />
                   <span className="text-gray-600 font-medium">× hourly rate</span>
                  </div>
                   </div>
                   <div className="bg-indigo-50 rounded-lg p-4">
                  <p className="text-sm text-indigo-800 font-semibold mb-1">Current Settings</p>
                  <p className="text-sm text-indigo-700">Regular hours: up to <strong>{payrollSettings.regularHoursThreshold}h/day</strong></p>
                  <p className="text-sm text-indigo-700">Overtime rate: <strong>{payrollSettings.overtimeMultiplier}× hourly rate</strong></p>
                   </div>
                   <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Automatic Break Rules</label>
                  <p className="text-xs text-gray-500 mb-3">Break minutes are automatically deducted when hours exceed the threshold. Only applies when no manual break is entered.</p>
                  <div className="space-y-2 mb-3">
                   {(payrollSettings.breakRules||[]).map((rule,idx)=>(
                  <div key={idx} className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                   <span className="text-sm text-amber-800">After</span>
                   <input type="number" min="1" max="24" step="0.5" value={rule.afterHours}
                  onChange={e=>{const u=[...payrollSettings.breakRules];u[idx]={...u[idx],afterHours:parseFloat(e.target.value)||0};setPayrollSettings(p=>({...p,breakRules:u}));}}
                  className="w-16 px-2 py-1 border border-amber-300 rounded text-sm text-center font-semibold focus:outline-none" />
                   <span className="text-sm text-amber-800">hrs → deduct</span>
                   <input type="number" min="1" max="480" value={rule.breakMinutes}
                  onChange={e=>{const u=[...payrollSettings.breakRules];u[idx]={...u[idx],breakMinutes:parseInt(e.target.value)||0};setPayrollSettings(p=>({...p,breakRules:u}));}}
                  className="w-16 px-2 py-1 border border-amber-300 rounded text-sm text-center font-semibold focus:outline-none" />
                   <span className="text-sm text-amber-800">min</span>
                   <button onClick={()=>{const u=(payrollSettings.breakRules||[]).filter((_,i)=>i!==idx);setPayrollSettings(p=>({...p,breakRules:u}));}} className="ml-auto text-red-400 hover:text-red-600 font-bold text-lg leading-none">✕</button>
                  </div>
                   ))}
                   {(payrollSettings.breakRules||[]).length===0&&<p className="text-xs text-gray-400 italic text-center py-2">No automatic rules. Breaks deducted only when manually entered.</p>}
                  </div>
                  <button onClick={()=>setPayrollSettings(p=>({...p,breakRules:[...(p.breakRules||[]),{afterHours:5,breakMinutes:30}]}))}
                   className="w-full border-2 border-dashed border-amber-300 text-amber-600 py-2 rounded-lg text-sm font-semibold hover:border-amber-500 hover:bg-amber-50 transition">
                   + Add Break Rule
                  </button>
                   </div>
                   <button
                  onClick={() => { setShowPayrollSettings(false); alert('Payroll settings saved!'); }}
                  className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
                   >
                  Save Settings
                   </button>
                  </div>
                   </div>
                  </div>
                )}

                {showLocationManager && (
                  <LocationManager onClose={() => setShowLocationManager(false)} visibleEmployees={visibleEmployees} />
                   )}

                   {showAdminManager && (
                  <AdminManager onClose={() => setShowAdminManager(false)} />
                   )}

                   {showManualEntry && (
                  <ManualTimesheetEntry onClose={() => setShowManualEntry(false)} visibleEmployees={visibleEmployees} />
                   )}

                   {showReportGenerator && (
                  <ReportGenerator onClose={() => setShowReportGenerator(false)} visibleEmployees={visibleEmployees} persistedState={reportGenState} onStateChange={setReportGenState} />
                   )}

                   {showFinancialManager && (
                  <FinancialManager onClose={() => setShowFinancialManager(false)} visibleEmployees={visibleEmployees} persistedState={financialMgrState} onStateChange={setFinancialMgrState} />
                   )}

                   {showExpenseManager && (
                  <ExpenseManager onClose={() => setShowExpenseManager(false)} visibleEmployees={visibleEmployees} persistedState={expenseMgrState} onStateChange={setExpenseMgrState} editStore={expenseEditStoreRef.current} />
                   )}

                   {showExpenseReport && (
                  <ExpenseReport onClose={() => setShowExpenseReport(false)} visibleEmployees={visibleEmployees} persistedState={expReportState} onStateChange={setExpReportState} />
                   )}

                   {showEmployeeAccounting && (
                  <EmployeeAccounting onClose={() => setShowEmployeeAccounting(false)} visibleEmployees={visibleEmployees} persistedState={empAccountingState} onStateChange={setEmpAccountingState} />
                   )}

                   {showCompanyAccounting && (
                  <CompanyAccounting onClose={() => setShowCompanyAccounting(false)} visibleEmployees={visibleEmployees} persistedState={companyAcctState} onStateChange={setCompanyAcctState} />
                   )}

                   {showVehicleManager && (
                  <VehicleManager onClose={() => setShowVehicleManager(false)} visibleEmployees={visibleEmployees} />
                   )}

                   {showBranchManager && (
                  <BranchManager onClose={() => setShowBranchManager(false)} />
                   )}

                   {showAgentManager && (
                  <AgentManager onClose={() => setShowAgentManager(false)} visibleEmployees={visibleEmployees} employees={employees} currentUser={currentUser} apiCall={apiCall} API_ENDPOINTS={API_ENDPOINTS} agents={agents} loadAgentsFromAPI={loadAgentsFromAPI} isAgentVisible={isAgentVisible} persistedState={agentManagerState} onStateChange={setAgentManagerState} />
                   )}

                   {showIraqPay && (
                  <IraqPayManager
                   onClose={() => setShowIraqPay(false)}
                   visibleEmployees={visibleEmployees}
                   iraqPayments={iraqPayments}
                   iraqDeletedPayments={iraqDeletedPayments}
                   loadIraqPaymentsFromAPI={loadIraqPaymentsFromAPI}
                   apiCall={apiCall}
                   API_ENDPOINTS={API_ENDPOINTS}
                   persistedState={iraqPayState}
                   onStateChange={setIraqPayState}
                   uploadStore={iraqUploadStoreRef.current}
                  />
                   )}

                   {showAgentReport && (
                  <AgentReport onClose={() => setShowAgentReport(false)} visibleEmployees={visibleEmployees} onRefresh={loadAgentCollectionsFromAPI} persistedState={agentReportState} onStateChange={setAgentReportState} agentCollections={agentCollections} agents={agents} apiCall={apiCall} API_ENDPOINTS={API_ENDPOINTS} hasPermission={hasPermission} getCurrencySymbol={getCurrencySymbol} resolveEmployeeCurrency={resolveEmployeeCurrency} loadAgentCollectionsFromAPI={loadAgentCollectionsFromAPI} branchList={branchList} />
                   )}

                   <div className="bg-indigo-600 text-white p-6 shadow-lg">
                  <div className="max-w-7xl mx-auto">
                   <div className="flex items-center gap-4 mb-4">
                  <img
                   src="logo.png"
                   alt="B-Post Logo"
                   className="h-12 bg-white px-2 py-1 rounded"
                   style={{objectFit: 'contain'}}
                  />
                  <div>
                   <h1 className="text-2xl font-bold">Administrative Dashboard</h1>
                   <p className="text-indigo-100">Welcome, {currentUser?.firstName || ""} {currentUser?.lastName || ""}</p>
                  </div>
                   </div>
                   <div className="flex flex-wrap gap-2 items-center">

                  {/* Finance & Accounting */}
                  {hasPermission('canViewPayroll') && (
                  <div className="relative">
                  <button onClick={() => setNavOpen(navOpen === 'finance' ? '' : 'finance')} className="bg-teal-600 text-white px-3 py-2 rounded-lg font-semibold hover:bg-teal-700 transition flex items-center gap-2 text-sm whitespace-nowrap">
                  <DollarSign className="w-4 h-4" />Finance & Accounting
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                  </button>
                  {navOpen === 'finance' && (
                  <div className="absolute left-0 top-full mt-1 bg-white rounded-xl shadow-xl border border-gray-100 z-50 min-w-52 overflow-hidden">
                  <div className="px-3 py-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50">Finance & Accounting</div>
                  <button onClick={() => { setShowExpenseManager(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-teal-50 flex items-center gap-3 text-gray-700"><Receipt className="w-4 h-4 text-teal-600" />Expenses</button>
                  <button onClick={() => { setShowEmployeeAccounting(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-teal-50 flex items-center gap-3 text-gray-700"><FileText className="w-4 h-4 text-indigo-600" />Employee Accounting</button>
                  {hasPermission('canViewCompanyAccounting') && <button onClick={() => { setShowCompanyAccounting(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-teal-50 flex items-center gap-3 text-gray-700"><BarChart3 className="w-4 h-4 text-purple-600" />Company Accounting</button>}
                  <button onClick={() => { setShowFinancialManager(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-teal-50 flex items-center gap-3 text-gray-700"><DollarSign className="w-4 h-4 text-green-600" />Financial Manager</button>
                  </div>
                  )}
                  </div>
                  )}

                  {/* Reports */}
                  {hasPermission('canViewPayroll') && (
                  <div className="relative">
                  <button onClick={() => setNavOpen(navOpen === 'reports' ? '' : 'reports')} className="bg-amber-600 text-white px-3 py-2 rounded-lg font-semibold hover:bg-amber-700 transition flex items-center gap-2 text-sm whitespace-nowrap">
                  <FileText className="w-4 h-4" />Reports
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                  </button>
                  {navOpen === 'reports' && (
                  <div className="absolute left-0 top-full mt-1 bg-white rounded-xl shadow-xl border border-gray-100 z-50 min-w-52 overflow-hidden">
                  <div className="px-3 py-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50">Reports</div>
                  <button onClick={() => { setShowReportGenerator(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-amber-50 flex items-center gap-3 text-gray-700"><FileText className="w-4 h-4 text-amber-600" />Payroll Report</button>
                  <button onClick={() => { setShowExpenseReport(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-amber-50 flex items-center gap-3 text-gray-700"><Receipt className="w-4 h-4 text-teal-600" />Expense Report</button>
                  {hasPermission('canViewIraqPay') && <button onClick={() => { setShowIraqPay(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-blue-50 flex items-center gap-3 text-gray-700"><span className="text-base">🇮🇶</span>Pay in Iraq</button>}
                  <button onClick={() => { loadAgentsFromAPI(); setShowAgentReport(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-amber-50 flex items-center gap-3 text-gray-700"><Truck className="w-4 h-4 text-orange-600" />Collection Report</button>
                  </div>
                  )}
                  </div>
                  )}

                  {/* HR */}
                  <div className="relative">
                  <button onClick={() => setNavOpen(navOpen === 'hr' ? '' : 'hr')} className="bg-indigo-500 text-white px-3 py-2 rounded-lg font-semibold hover:bg-indigo-600 transition flex items-center gap-2 text-sm whitespace-nowrap">
                  <UserCog className="w-4 h-4" />HR
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                  </button>
                  {navOpen === 'hr' && (
                  <div className="absolute left-0 top-full mt-1 bg-white rounded-xl shadow-xl border border-gray-100 z-50 min-w-52 overflow-hidden">
                  <div className="px-3 py-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50">HR</div>
                  {hasPermission('canManageEmployees') && <button onClick={() => { setShowEmployeeManager(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-indigo-50 flex items-center gap-3 text-gray-700"><UserCog className="w-4 h-4 text-indigo-600" />Employees</button>}
                  {hasPermission('canAddEmployeeHours') && <button onClick={() => { setShowManualEntry(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-indigo-50 flex items-center gap-3 text-gray-700"><ClipboardList className="w-4 h-4 text-green-600" />Add Hours</button>}
                  <button onClick={() => { setShowAnnualLeave(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-indigo-50 flex items-center gap-3 text-gray-700"><Calendar className="w-4 h-4 text-emerald-600" />Annual Leave</button>
                  {hasPermission('canManageAdminPermissions') && <button onClick={() => { setShowBranchManager(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-indigo-50 flex items-center gap-3 text-gray-700"><Building className="w-4 h-4 text-blue-600" />Branches</button>}
                  </div>
                  )}
                  </div>

                  {/* Operations */}
                  <div className="relative">
                  <button onClick={() => setNavOpen(navOpen === 'ops' ? '' : 'ops')} className="bg-orange-600 text-white px-3 py-2 rounded-lg font-semibold hover:bg-orange-700 transition flex items-center gap-2 text-sm whitespace-nowrap">
                  <Truck className="w-4 h-4" />Operations
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                  </button>
                  {navOpen === 'ops' && (
                  <div className="absolute left-0 top-full mt-1 bg-white rounded-xl shadow-xl border border-gray-100 z-50 min-w-52 overflow-hidden">
                  <div className="px-3 py-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50">Operations</div>
                  {hasPermission('canManageAgents') && <button onClick={() => { setShowAgentManager(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-orange-50 flex items-center gap-3 text-gray-700"><Truck className="w-4 h-4 text-orange-600" />Agents</button>}
                  <button onClick={() => { setShowVehicleManager(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-orange-50 flex items-center gap-3 text-gray-700"><Car className="w-4 h-4 text-blue-600" />Vehicles</button>
                  {hasPermission('canManageLocations') && <button onClick={() => { setShowLocationManager(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-orange-50 flex items-center gap-3 text-gray-700"><MapPin className="w-4 h-4 text-red-500" />Manage Locations</button>}
                  </div>
                  )}
                  </div>

                  {/* Settings */}
                  <div className="relative">
                  <button onClick={() => setNavOpen(navOpen === 'settings' ? '' : 'settings')} className="bg-gray-600 text-white px-3 py-2 rounded-lg font-semibold hover:bg-gray-700 transition flex items-center gap-2 text-sm whitespace-nowrap">
                  <Shield className="w-4 h-4" />Settings
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                  </button>
                  {navOpen === 'settings' && (
                  <div className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-xl border border-gray-100 z-50 min-w-52 overflow-hidden">
                  <div className="px-3 py-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50">Settings</div>
                  {hasPermission('canCreateAdmins') && <button onClick={() => { setShowAdminManager(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-3 text-gray-700"><Shield className="w-4 h-4 text-indigo-600" />Manage Admins</button>}
                  <button onClick={() => { setShowPayrollSettings(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-3 text-gray-700"><ClipboardEdit className="w-4 h-4 text-indigo-600" />Pay Settings</button>
                  <button onClick={() => { setShowChangePassword(true); setNavOpen(''); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-3 text-gray-700"><Shield className="w-4 h-4 text-gray-500" />Change Password</button>
                  </div>
                  )}
                  </div>

                  <button onClick={handleLogout} className="bg-red-500 text-white px-3 py-2 rounded-lg font-semibold hover:bg-red-600 transition flex items-center gap-2 text-sm whitespace-nowrap">
                  <LogOut className="w-4 h-4" />Logout
                  </button>
                   </div>
                  </div>
                   </div>

                   <div className="max-w-7xl mx-auto p-6">
                  {currentUser.adminPermissions?.canViewCountryOnly && (
                   <div className="mb-4 bg-amber-50 border border-amber-300 rounded-xl px-5 py-3 flex items-center gap-3 text-amber-800 text-sm">
                  <span className="text-lg">🌍</span>
                  {(currentUser.adminPermissions.restrictedCountry || currentUser.country) ? (
                   <span>You are viewing employees in <strong>{currentUser.adminPermissions.restrictedCountry || currentUser.country}</strong> only.</span>
                  ) : (
                   <span className="text-red-700">⚠️ Country restriction is enabled but no country is set. Contact your super-admin to assign a country.</span>
                  )}
                   </div>
                  )}
                  {currentUser.adminPermissions?.canViewBranchOnly && (
                   <div className="mb-4 bg-blue-50 border border-blue-300 rounded-xl px-5 py-3 flex items-center gap-3 text-blue-800 text-sm">
                  <span className="text-lg">🏢</span>
                  {(currentUser.adminPermissions.restrictedBranches || []).length > 0 ? (
                   <span>You are viewing employees assigned to: <strong>{(currentUser.adminPermissions.restrictedBranches || []).join(', ')}</strong>.</span>
                  ) : (
                   <span className="text-red-700">⚠️ Branch restriction is enabled but no branches are assigned. Contact your super-admin.</span>
                  )}
                   </div>
                  )}
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                   <div className="bg-white p-6 rounded-xl shadow">
                  <div className="flex items-center gap-4">
                   <div className="bg-purple-100 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-purple-600" />
                   </div>
                   <div>
                  <p className="text-sm text-gray-600">Total Employees</p>
                  <p className="text-2xl font-bold">{visibleEmployees.filter(e => !e.isAdmin).length}</p>
                   </div>
                  </div>
                   </div>

                   <div className="bg-white p-6 rounded-xl shadow">
                  <div className="flex items-center gap-4">
                   <div className="bg-blue-100 p-3 rounded-lg">
                  <Calendar className="w-6 h-6 text-blue-600" />
                   </div>
                   <div>
                  <p className="text-sm text-gray-600">Pending Timesheets</p>
                  <p className="text-2xl font-bold">
                   {timesheets.filter(ts => ts.status === 'pending' && visibleEmployees.some(e => e.id === ts.employeeId)).length}
                  </p>
                   </div>
                  </div>
                   </div>

                   {/* Currently Working card */}
                   {(() => {
                  const todayStr = new Date().toISOString().split('T')[0];
                  const today = new Date().toLocaleDateString('en-CA');
                  const activeNow = visibleEmployees.filter(function(emp) {
                   if (emp.isAdmin) return false;
                   const todayTs = timesheets.find(function(ts) {
                  return ts.employeeId === emp.id && (ts.date === todayStr || ts.date === today) && ts.startTime && ts.startTime !== '' && ts.status === 'checkedin'
                   && (!ts.finishTime || ts.finishTime === '');
                   });
                   if (!todayTs) return false;
                   // Guard: if a completed (pending/approved) record also exists for today,
                   // the checkedin stub is an orphan — employee has already clocked out.
                   const hasCompletedTs = timesheets.some(function(ts) {
                  return ts.employeeId === emp.id && (ts.date === todayStr || ts.date === today) && (ts.status === 'pending' || ts.status === 'approved');
                   });
                   return !hasCompletedTs;
                  });
                  return (
                   <div className="bg-green-50 border-2 border-green-200 rounded-xl shadow p-4" style={{alignSelf:'start', overflow:'hidden'}}>
                  <div className="flex items-center gap-3 mb-2">
                   <div className="bg-green-500 p-2 rounded-lg relative flex-shrink-0">
                  <Clock className="w-4 h-4 text-white" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                   </div>
                   <div>
                  <p className="text-xs text-gray-600 font-medium">Currently Working</p>
                  <p className="text-xl font-bold text-green-700">{activeNow.length}</p>
                   </div>
                  </div>
                  {activeNow.length > 0 ? (
                   <div style={{maxHeight:'160px', overflowY:'auto'}}>
                  {activeNow.map(function(emp) {
                   const ts = timesheets.find(function(t) { return t.employeeId === emp.id && (t.date === todayStr || t.date === today) && t.startTime && t.status === 'checkedin' && (!t.finishTime || t.finishTime === ''); });
                   const startTime = ts ? ts.startTime : '';
                   const startParts = startTime ? startTime.split(':') : [];
                   let elapsed = '';
                   if (startParts.length >= 2) {
                  const now = new Date();
                  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), parseInt(startParts[0]), parseInt(startParts[1]));
                  const mins = Math.floor((now - start) / 60000);
                  const hrs = Math.floor(mins / 60);
                  const rem = mins % 60;
                  elapsed = hrs > 0 ? hrs + 'h ' + rem + 'm' : rem + 'm';
                   }
                   return (
                  <div key={emp.id} style={{display:'flex', justifyContent:'space-between', alignItems:'center', background:'white', borderRadius:'6px', padding:'3px 8px', marginBottom:'3px'}}>
                   <div style={{display:'flex', alignItems:'center', gap:'6px', minWidth:0}}>
                  <span style={{width:'6px', height:'6px', background:'#22c55e', borderRadius:'50%', flexShrink:0}}></span>
                  <span style={{fontSize:'11px', fontWeight:600, color:'#1f2937', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{emp.firstName} {emp.lastName}</span>
                   </div>
                   <div style={{display:'flex', alignItems:'center', gap:'6px', flexShrink:0, marginLeft:'6px'}}>
                  <span style={{fontSize:'11px', fontWeight:700, color:'#15803d'}}>{startTime}{elapsed ? ' ('+elapsed+')' : ''}</span>
                  {ts && <button onClick={function(){ handleForceCheckout(ts.id, emp.firstName + ' ' + emp.lastName); }} title="Clock out (mark as checked out)" style={{fontSize:'10px', fontWeight:700, color:'#b91c1c', background:'#fee2e2', border:'none', borderRadius:'4px', padding:'2px 6px', cursor:'pointer', lineHeight:1}}>Clock out</button>}
                   </div>
                  </div>
                   );
                  })}
                   </div>
                  ) : (
                   <p className="text-xs text-gray-400">No employees currently clocked in</p>
                  )}
                   </div>
                  );
                   })()}

                   <div className="bg-white p-6 rounded-xl shadow cursor-pointer hover:shadow-md transition" onClick={() => setShowExpenseManager(true)}>
                  <div className="flex items-center gap-4">
                   <div className="bg-teal-100 p-3 rounded-lg">
                  <Receipt className="w-6 h-6 text-teal-600" />
                   </div>
                   <div>
                  <p className="text-sm text-gray-600">Pending Expenses</p>
                  <p className="text-2xl font-bold text-teal-700">
                   {expenses.filter(e => e.status === 'pending' && visibleEmployees.some(v => v.id === e.employeeId)).length}
                  </p>
                  <p className="text-xs text-teal-600 font-semibold">
                   £{fmt2(expenses.filter(e => e.status === 'pending' && visibleEmployees.some(v => v.id === e.employeeId)).reduce((s,e)=>s+e.amount,0))} awaiting
                  </p>
                   </div>
                  </div>
                   </div>

                   <div className="bg-white p-6 rounded-xl shadow">
                  <div className="flex items-center gap-4">
                   <div className="bg-green-100 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-green-600" />
                   </div>
                   <div>
                  <p className="text-sm text-gray-600">Active Locations</p>
                  <p className="text-2xl font-bold">
                   {workLocations.filter(loc => loc.active).length}
                  </p>
                   </div>
                  </div>
                   </div>

                   <div className="bg-white p-6 rounded-xl shadow">
                  <div className="flex items-center gap-4">
                   <div className="bg-amber-100 p-3 rounded-lg">
                  <DollarSign className="w-6 h-6 text-amber-600" />
                   </div>
                   <div>
                  <p className="text-sm text-gray-600">Total Payroll</p>
                  <div className="text-lg font-bold leading-tight">
                   {(() => {
                  const byCurrency = {};
                  visibleEmployees.filter(e => !e.isAdmin).forEach(emp => {
                   const sym = getCurrencySymbol(emp.currency || 'GBP');
                   const bal = calculatePayroll(emp.id).balance;
                   byCurrency[sym] = (byCurrency[sym] || 0) + bal;
                  });
                  return Object.entries(byCurrency).map(([sym, total]) => (
                   <div key={sym}>{sym}{fmt2(total)}</div>
                  ));
                   })()}
                  </div>
                   </div>
                  </div>
                   </div>
                  </div>

                  {showEmployeeManager && (
                   <EmployeeManager onClose={() => setShowEmployeeManager(false)} visibleEmployees={visibleEmployees} store={empMgrStoreRef.current} />
                  )}

                  <div className="bg-white rounded-xl shadow mb-8">
                   <div className="p-6 border-b border-gray-200 flex justify-between items-center gap-4 flex-wrap">
                  <h2 className="text-xl font-bold text-gray-800">Employee Management & Payroll</h2>
                  <div className="flex items-center gap-3 flex-wrap">
                   <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                   type="text"
                   placeholder="Search by name, ID or department..."
                   value={employeeSearchQuery}
                   onChange={(e) => setEmployeeSearchQuery(e.target.value)}
                   className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 w-64"
                  />
                   </div>
                   {branchList.length > 0 && (
                  <div className="relative">
                   <Building className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                   <select
                  value={employeeBranchFilter}
                  onChange={(e) => setEmployeeBranchFilter(e.target.value)}
                  className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
                   >
                  <option value="">All Branches</option>
                  {branchList.map(b => (
                   <option key={b} value={b}>{b}</option>
                  ))}
                   </select>
                  </div>
                   )}
                   {hasPermission('canAddEmployeeHours') && (
                  <button
                   onClick={() => setShowManualEntry(true)}
                   className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center gap-2"
                  >
                   <ClipboardEdit className="w-4 h-4" />
                   Add Manual Hours
                  </button>
                   )}
                  </div>
                   </div>
                   <div className="overflow-x-auto">
                  {(() => {
                   const filteredEmps = visibleEmployees.filter(emp => {
                  if (!emp || !emp.id || !emp.firstName || emp.isAdmin) return false;
                  if (employeeBranchFilter && !(emp.branches || []).includes(employeeBranchFilter)) return false;
                  if (!employeeSearchQuery.trim()) return true;
                  const q = employeeSearchQuery.toLowerCase();
                  return (
                   `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(q) ||
                   (emp.employeeId || '').toLowerCase().includes(q) ||
                   (emp.department || '').toLowerCase().includes(q)
                  );
                   });
                   const maxHours = Math.max(...filteredEmps.map(emp => {
                  const p = calculatePayroll(emp.id);
                  return (p.regularHours + p.overtimeHours) || 0;
                   }), 1);
                   return (
                  <table className="w-full">
                   <thead>
                  <tr className="bg-gradient-to-r from-indigo-50 to-purple-50 border-b-2 border-indigo-100">
                   <th className="px-5 py-4 text-left text-xs font-bold text-indigo-700 uppercase tracking-wider">Employee</th>
                   <th className="px-5 py-4 text-left text-xs font-bold text-indigo-700 uppercase tracking-wider">Department</th>
                   <th className="px-5 py-4 text-left text-xs font-bold text-indigo-700 uppercase tracking-wider">Rate</th>
                   <th className="px-5 py-4 text-left text-xs font-bold text-indigo-700 uppercase tracking-wider w-48">Hours Worked</th>
                   <th className="px-5 py-4 text-left text-xs font-bold text-indigo-700 uppercase tracking-wider">Overtime</th>
                   <th className="px-5 py-4 text-left text-xs font-bold text-indigo-700 uppercase tracking-wider">Balance Owed</th>
                  </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100">
                  {filteredEmps.map(emp => {
                   const payroll = calculatePayroll(emp.id);
                   const totalHours = payroll.regularHours + payroll.overtimeHours;
                   const hoursPercent = maxHours > 0 ? Math.round((totalHours / maxHours) * 100) : 0;
                   const hasBalance = payroll.balance > 0;
                   const sym = getCurrencySymbol(emp.currency);
                   return (
                  <tr key={emp.id} className="hover:bg-indigo-50 transition-colors group">
                   <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                   <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {(emp.firstName||'')[0]}{(emp.lastName||'')[0]}
                   </div>
                   <div>
                  <div className="font-semibold text-gray-900">{emp.firstName} {emp.lastName}</div>
                  <div className="text-xs text-gray-400">{emp.employeeId}</div>
                   </div>
                  </div>
                   </td>
                   <td className="px-5 py-4">
                  <span className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">{emp.department || 'N/A'}</span>
                   </td>
                   <td className="px-5 py-4">
                  {editingRate === emp.id ? (
                   <div className="flex items-center gap-2">
                  <input type="number" value={rateValue} onChange={(e) => setRateValue(e.target.value)} className="w-20 px-2 py-1 border border-gray-300 rounded text-sm" step="0.01" />
                  <button onClick={() => saveRate(emp.id)} className="text-green-600 hover:text-green-700"><Save className="w-4 h-4" /></button>
                   </div>
                  ) : (
                   <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold text-gray-800">{sym}{fmt2((emp.hourlyRate || 0))}</span>
                  <span className="text-xs text-gray-400">/hr</span>
                  {hasPermission('canSetRates') && (
                   <button onClick={() => startEditRate(emp)} className="text-indigo-400 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity ml-1">
                  <Edit2 className="w-3.5 h-3.5" />
                   </button>
                  )}
                   </div>
                  )}
                   </td>
                   <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                   <div className="flex-1 bg-gray-100 rounded-full h-2 w-24">
                  <div className="bg-indigo-500 h-2 rounded-full transition-all" style={{width: hoursPercent + '%'}}></div>
                   </div>
                   <span className="text-sm font-semibold text-gray-700 whitespace-nowrap">{totalHours.toFixed(1)}h</span>
                  </div>
                  {payroll.minimumHoursBonus > 0 && (
                   <div className="text-xs text-amber-600 font-medium mt-0.5">+{payroll.minimumHoursBonus.toFixed(1)}h guarantee</div>
                  )}
                   </td>
                   <td className="px-5 py-4">
                  {payroll.overtimeHours > 0 ? (
                   <span className="px-2.5 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold">{payroll.overtimeHours.toFixed(1)}h OT</span>
                  ) : (
                   <span className="text-gray-300 text-sm">—</span>
                  )}
                   </td>
                   <td className="px-5 py-4">
                  <div className={'text-base font-bold ' + (hasBalance ? 'text-green-600' : 'text-gray-400')}>
                   {sym}{fmt2(payroll.balance)}
                  </div>
                  {payroll.payments > 0 && (
                   <div className="text-xs text-gray-500 mt-0.5">
                  Earned: {sym}{fmt2(payroll.totalPay)} | Paid: {sym}{fmt2(payroll.payments)}
                   </div>
                  )}
                   </td>
                  </tr>
                   );
                  })}
                   </tbody>
                   <tfoot>
                  <tr className="bg-gradient-to-r from-indigo-50 to-purple-50 border-t-2 border-indigo-100">
                   <td colSpan="3" className="px-5 py-3 text-xs font-bold text-indigo-700 uppercase tracking-wider">
                  {filteredEmps.length} Employee{filteredEmps.length !== 1 ? 's' : ''}
                   </td>
                   <td className="px-5 py-3 text-sm font-bold text-indigo-700">
                  {filteredEmps.reduce((s, emp) => {
                   const p = calculatePayroll(emp.id);
                   return s + p.regularHours + p.overtimeHours;
                  }, 0).toFixed(1)}h total
                   </td>
                   <td className="px-5 py-3 text-sm font-bold text-amber-600">
                  {filteredEmps.reduce((s, emp) => s + calculatePayroll(emp.id).overtimeHours, 0).toFixed(1)}h OT
                   </td>
                   <td className="px-5 py-3 text-sm font-bold text-green-700">
                  {(() => {
                   const byCurrency = {};
                   filteredEmps.forEach(emp => {
                  const sym = getCurrencySymbol(emp.currency);
                  byCurrency[sym] = (byCurrency[sym] || 0) + calculatePayroll(emp.id).balance;
                   });
                   return Object.entries(byCurrency).map(([sym, total]) => (
                  <span key={sym} className="block">{sym}{fmt2(total)}</span>
                   ));
                  })()}
                   </td>
                  </tr>
                   </tfoot>
                  </table>
                   );
                  })()}
                   </div>
                  </div>

                  <TimesheetQueue visibleEmployees={visibleEmployees} persistedState={timesheetQueueState} onStateChange={setTimesheetQueueState} />

                  {(() => {
                   const pendingExp = expenses.filter(e => e.status === 'pending' && visibleEmployees.some(v => v.id === e.employeeId));
                   if (pendingExp.length === 0) return null;
                   return (
                  <div className="bg-white rounded-xl shadow mb-8 mt-8">
                   <div className="p-5 border-b border-gray-200 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                   <Receipt className="w-6 h-6 text-teal-600" />
                   Pending Expense Claims
                   <span className="ml-2 px-2.5 py-0.5 bg-teal-100 text-teal-700 rounded-full text-sm font-semibold">{pendingExp.length}</span>
                  </h2>
                  <button onClick={() => setShowExpenseManager(true)} className="text-teal-600 hover:text-teal-800 text-sm font-semibold">View All →</button>
                   </div>
                   <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                   <thead className="bg-gray-50">
                  <tr>{['Employee','Date','Category','Description','Amount','Receipt Ref','Actions'].map(h=><th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600">{h}</th>)}</tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100">
                  {pendingExp.map(exp => (
                   <tr key={exp.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                   <div className="font-medium text-gray-800">{exp.employeeName}</div>
                   <div className="text-xs text-gray-500">{exp.employeeCode}</div>
                  </td>
                  <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{new Date(exp.date).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 bg-teal-100 text-teal-700 rounded-full text-xs font-semibold">{exp.category}</span></td>
                  <td className="px-4 py-3 text-gray-600">{exp.description|| ''}</td>
                  <td className="px-4 py-3 font-bold text-gray-800">{getCurrencySymbol(exp.currency)}{fmt2(exp.amount)}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{exp.receiptNote|| ''}</td>
                  <td className="px-4 py-3">
                   <div className="flex gap-2">
                  <button onClick={() => handleQuickExpenseAction(exp.id, 'approved')} className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-semibold hover:bg-green-200">Approve</button>
                  <button onClick={() => handleQuickExpenseAction(exp.id, 'rejected')} className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-xs font-semibold hover:bg-red-200">Reject</button>
                   </div>
                  </td>
                   </tr>
                  ))}
                   </tbody>
                  </table>
                   </div>
                  </div>
                   );
                  })()}
                   </div>
                  </div>
                );
            };

            return (
                <div className="font-sans">
                  {currentView === 'login' && <LoginScreen />}
                  {currentView === 'register' && <RegistrationScreen />}
                  {currentView === 'employee-dashboard' && <EmployeeDashboard />}
                  {currentView === 'admin-dashboard' && <AdminDashboard />}
                </div>
            );
        }