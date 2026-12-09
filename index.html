<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#2563eb" />
  <link rel="manifest" href="manifest.json" />
  <title>FineGLASS — Control Patrimonial</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'Plus Jakarta Sans', 'Inter', 'sans-serif'],
          },
          boxShadow: {
            'apple-glass': '0 10px 34px -8px rgba(15, 23, 42, 0.08), inset 0 1px 0 0 rgba(255, 255, 255, 0.9)',
            'apple-glass-dark': '0 14px 40px -10px rgba(0, 0, 0, 0.55), inset 0 1px 0 0 rgba(255, 255, 255, 0.14)',
            'apple-glow': '0 10px 28px -6px rgba(10, 132, 255, 0.45), inset 0 1px 0 0 rgba(255, 255, 255, 0.35)',
          }
        },
      },
    };
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    :root {
      --spotlight-color: rgba(255, 255, 255, 0.72);
      --border-glow: rgba(10, 132, 255, 0.35);
    }
    .dark {
      --spotlight-color: rgba(125, 211, 252, 0.16);
      --border-glow: rgba(129, 140, 248, 0.38);
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Plus Jakarta Sans', 'Inter', sans-serif;
      -webkit-tap-highlight-color: transparent;
    }

    .apple-surface {
      position: relative;
      background: linear-gradient(155deg, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.54) 100%);
      backdrop-filter: blur(28px) saturate(180%);
      -webkit-backdrop-filter: blur(28px) saturate(180%);
      border: 1px solid rgba(255, 255, 255, 0.78);
      box-shadow: 0 10px 34px -8px rgba(15, 23, 42, 0.08), inset 0 1px 0 0 rgba(255, 255, 255, 0.92);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease, border-color 0.25s ease;
    }

    .apple-surface::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: radial-gradient(
        340px circle at var(--mx, 50%) var(--my, 50%),
        var(--spotlight-color),
        transparent 68%
      );
      opacity: 0;
      transition: opacity 0.28s ease;
      pointer-events: none;
      z-index: 0;
    }

    .apple-surface:hover::before {
      opacity: 1;
    }

    .apple-surface:hover {
      border-color: var(--border-glow);
      box-shadow: 0 16px 40px -10px rgba(15, 23, 42, 0.13), inset 0 1px 0 0 rgba(255, 255, 255, 1);
    }

    .dark .apple-surface {
      background: linear-gradient(155deg, rgba(30, 41, 59, 0.64) 0%, rgba(15, 23, 42, 0.56) 100%);
      border: 1px solid rgba(255, 255, 255, 0.12);
      box-shadow: 0 14px 40px -10px rgba(0, 0, 0, 0.55), inset 0 1px 0 0 rgba(255, 255, 255, 0.15);
    }

    .dark .apple-surface:hover {
      border-color: var(--border-glow);
      box-shadow: 0 18px 46px -10px rgba(0, 0, 0, 0.68), 0 0 24px -6px rgba(99, 102, 241, 0.25), inset 0 1px 0 0 rgba(255, 255, 255, 0.24);
    }

    .apple-surface > * {
      position: relative;
      z-index: 1;
    }

    .apple-pill {
      position: relative;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.56);
      backdrop-filter: blur(18px) saturate(165%);
      -webkit-backdrop-filter: blur(18px) saturate(165%);
      border: 1px solid rgba(255, 255, 255, 0.72);
      box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.85);
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), background 0.2s ease, border-color 0.2s ease, box-shadow 0.25s ease;
    }

    .apple-pill::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(
        180px circle at var(--mx, 50%) var(--my, 50%),
        var(--spotlight-color),
        transparent 72%
      );
      opacity: 0;
      transition: opacity 0.22s ease;
      pointer-events: none;
    }

    .apple-pill:hover::before {
      opacity: 1;
    }

    .apple-pill:hover {
      background: rgba(255, 255, 255, 0.86);
      border-color: rgba(10, 132, 255, 0.45);
      box-shadow: 0 8px 22px -6px rgba(10, 132, 255, 0.25), inset 0 1px 0 0 rgba(255, 255, 255, 1);
      transform: translateY(-1px);
    }

    .apple-pill:active {
      transform: scale(0.97);
    }

    .dark .apple-pill {
      background: rgba(30, 41, 59, 0.52);
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.12);
    }

    .dark .apple-pill:hover {
      background: rgba(51, 65, 85, 0.68);
      border-color: rgba(129, 140, 248, 0.48);
      box-shadow: 0 8px 26px -6px rgba(99, 102, 241, 0.35), inset 0 1px 0 0 rgba(255, 255, 255, 0.22);
    }

    .apple-btn-primary {
      position: relative;
      overflow: hidden;
      background: linear-gradient(180deg, #3b82f6 0%, #2563eb 55%, #4f46e5 100%);
      border: 1px solid rgba(255, 255, 255, 0.35);
      box-shadow: 0 8px 24px -4px rgba(37, 99, 235, 0.48), inset 0 1px 0 0 rgba(255, 255, 255, 0.45);
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease, filter 0.2s ease;
    }

    .apple-btn-primary::after {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(150px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.42), transparent 70%);
      opacity: 0;
      transition: opacity 0.2s ease;
      pointer-events: none;
    }

    .apple-btn-primary:hover::after {
      opacity: 1;
    }

    .apple-btn-primary:hover {
      filter: brightness(1.06);
      box-shadow: 0 12px 30px -4px rgba(59, 130, 246, 0.62), inset 0 1px 0 0 rgba(255, 255, 255, 0.6);
      transform: translateY(-1px);
    }

    .apple-btn-primary:active {
      transform: scale(0.97);
    }

    .glass-input {
      background: rgba(255, 255, 255, 0.62);
      border: 1px solid rgba(203, 213, 225, 0.75);
      backdrop-filter: blur(12px);
      transition: all 0.2s ease;
    }

    .glass-input:hover {
      border-color: rgba(59, 130, 246, 0.45);
    }

    .glass-input:focus {
      background: rgba(255, 255, 255, 0.92);
      border-color: #3b82f6;
      box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.16);
    }

    .dark .glass-input {
      background: rgba(15, 23, 42, 0.58);
      border: 1px solid rgba(255, 255, 255, 0.11);
    }

    .dark .glass-input:hover {
      border-color: rgba(129, 140, 248, 0.45);
    }

    .dark .glass-input:focus {
      background: rgba(15, 23, 42, 0.92);
      border-color: #818cf8;
      box-shadow: 0 0 0 4px rgba(129, 140, 248, 0.2);
    }

    .edit-ring {
      outline: 2px dashed rgba(59, 130, 246, 0.55);
      outline-offset: 2px;
    }

    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: rgba(148, 163, 184, 0.35); border-radius: 9999px; }

    @keyframes driftOrb {
      0%, 100% { transform: translate(0, 0) scale(1); }
      50% { transform: translate(22px, -16px) scale(1.06); }
    }
    .liquid-orb { animation: driftOrb 15s ease-in-out infinite; }
  </style>
  <script>
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch((err) => {
          console.warn('Error registrando Service Worker:', err);
        });
      });
    }
  </script>
</head>
<body class="bg-[#f2f4f8] text-slate-900 dark:bg-[#050811] dark:text-slate-100 transition-colors duration-300 selection:bg-blue-500 selection:text-white overflow-x-hidden">
  <div id="root"></div>

  <script type="text/babel">
    const { useState, useEffect, useMemo, useRef } = React;

    // =========================================================================
    // 1. CONSTANTES, CONFIGURACIÓN Y UTILIDADES DE NEGOCIO
    // =========================================================================
    const STORAGE_KEY = 'finanzas_claras_v1';

    const DEFAULT_DASHBOARD_SECTIONS = ['kpis', 'charts', 'bottom'];
    const DEFAULT_KPI_ORDER = ['balance', 'income', 'expense', 'budget'];

    const SECTION_LABELS = {
      kpis: 'Tarjetas de Resumen (KPI)',
      charts: 'Gráficos de Categoría y Flujo',
      bottom: 'Metas y Últimos Movimientos',
    };

    const CURRENCIES = {
      CLP: { code: 'CLP', locale: 'es-CL', decimals: 0, label: 'Peso Chileno ($ CLP)' },
      USD: { code: 'USD', locale: 'en-US', decimals: 2, label: 'Dólar ($ USD)' },
      EUR: { code: 'EUR', locale: 'es-ES', decimals: 2, label: 'Euro (€ EUR)' },
      MXN: { code: 'MXN', locale: 'es-MX', decimals: 2, label: 'Peso Mexicano ($ MXN)' },
      ARS: { code: 'ARS', locale: 'es-AR', decimals: 2, label: 'Peso Argentino ($ ARS)' },
    };

    const PAYMENT_METHODS = [
      'Cuenta Corriente',
      'Tarjeta Débito',
      'Tarjeta Crédito',
      'Efectivo',
      'Transferencia',
      'Cuenta Ahorro',
    ];

    const CATEGORY_COLORS = [
      '#10b981', '#3b82f6', '#f59e0b', '#f43f5e', '#8b5cf6',
      '#ec4899', '#06b6d4', '#f97316', '#6366f1', '#64748b'
    ];

    const DEFAULT_CATEGORIES = [
      { id: 'cat-food', name: 'Alimentación', type: 'expense', color: '#f59e0b', icon: '🛒', budget: 250000, active: true },
      { id: 'cat-home', name: 'Vivienda y Cuentas', type: 'expense', color: '#3b82f6', icon: '🏠', budget: 450000, active: true },
      { id: 'cat-trans', name: 'Transporte', type: 'expense', color: '#06b6d4', icon: '🚌', budget: 90000, active: true },
      { id: 'cat-health', name: 'Salud', type: 'expense', color: '#f43f5e', icon: '🩺', budget: 80000, active: true },
      { id: 'cat-leisure', name: 'Ocio y Salidas', type: 'expense', color: '#ec4899', icon: '🎉', budget: 120000, active: true },
      { id: 'cat-subs', name: 'Suscripciones', type: 'expense', color: '#8b5cf6', icon: '📺', budget: 45000, active: true },
      { id: 'cat-edu', name: 'Educación', type: 'expense', color: '#6366f1', icon: '📚', budget: 70000, active: true },
      { id: 'cat-salary', name: 'Sueldo', type: 'income', color: '#10b981', icon: '💼', budget: 0, active: true },
      { id: 'cat-extra', name: 'Ingresos Extra', type: 'income', color: '#14b8a6', icon: '✨', budget: 0, active: true },
      { id: 'cat-other', name: 'Otros', type: 'both', color: '#64748b', icon: '📦', budget: 50000, active: true },
    ];

    const getTodayLocal = () => {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, '0');
      const d = String(now.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    };

    const getCurrentMonthKey = () => getTodayLocal().slice(0, 7);

    const formatDateHuman = (isoDate) => {
      if (!isoDate) return '';
      const [y, m, d] = isoDate.split('-').map(Number);
      const date = new Date(y, m - 1, d);
      return date.toLocaleDateString('es-CL', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    const formatMoney = (amount, currencyKey = 'CLP', showSign = false) => {
      const cfg = CURRENCIES[currencyKey] || CURRENCIES.CLP;
      const absVal = Math.abs(Number(amount) || 0);
      const formatted = new Intl.NumberFormat(cfg.locale, {
        style: 'currency',
        currency: cfg.code,
        minimumFractionDigits: cfg.decimals,
        maximumFractionDigits: cfg.decimals,
      }).format(absVal);

      if (showSign) {
        return amount >= 0 ? `+${formatted}` : `-${formatted}`;
      }
      return amount < 0 ? `-${formatted}` : formatted;
    };

    const reorderList = (list, fromIndex, toIndex) => {
      if (toIndex < 0 || toIndex >= list.length || fromIndex === toIndex) return list;
      const copy = [...list];
      const [moved] = copy.splice(fromIndex, 1);
      copy.splice(toIndex, 0, moved);
      return copy;
    };

    const generateDemoData = () => {
      const ym = getCurrentMonthKey();
      const prevDate = new Date();
      prevDate.setMonth(prevDate.getMonth() - 1);
      const prevYm = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}`;

      return {
        transactions: [
          { id: 'tx-1', type: 'income', amount: 1450000, categoryId: 'cat-salary', date: `${ym}-01`, paymentMethod: 'Cuenta Corriente', description: 'Sueldo mensual', tags: ['fijo', 'trabajo'] },
          { id: 'tx-2', type: 'expense', amount: 380000, categoryId: 'cat-home', date: `${ym}-03`, paymentMethod: 'Transferencia', description: 'Arriendo departamento', tags: ['fijo', 'hogar'] },
          { id: 'tx-3', type: 'expense', amount: 68500, categoryId: 'cat-food', date: `${ym}-04`, paymentMethod: 'Tarjeta Débito', description: 'Supermercado compra semanal', tags: ['despensa'] },
          { id: 'tx-4', type: 'expense', amount: 24990, categoryId: 'cat-subs', date: `${ym}-05`, paymentMethod: 'Tarjeta Crédito', description: 'Internet fibra + streaming', tags: ['mensual'] },
          { id: 'tx-5', type: 'expense', amount: 32000, categoryId: 'cat-trans', date: `${ym}-06`, paymentMethod: 'Tarjeta Débito', description: 'Carga tarjeta transporte', tags: ['movilidad'] },
          { id: 'tx-6', type: 'expense', amount: 42000, categoryId: 'cat-leisure', date: `${ym}-07`, paymentMethod: 'Tarjeta Crédito', description: 'Cena con amigos', tags: ['fin-de-semana'] },
          { id: 'tx-7', type: 'income', amount: 120000, categoryId: 'cat-extra', date: `${ym}-08`, paymentMethod: 'Transferencia', description: 'Asesoría puntual', tags: ['freelance'] },
          { id: 'tx-8', type: 'expense', amount: 145000, categoryId: 'cat-food', date: `${ym}-08`, paymentMethod: 'Tarjeta Débito', description: 'Supermercado y feria', tags: ['despensa'] },
          { id: 'tx-9', type: 'income', amount: 1450000, categoryId: 'cat-salary', date: `${prevYm}-01`, paymentMethod: 'Cuenta Corriente', description: 'Sueldo mes anterior', tags: ['fijo'] },
          { id: 'tx-10', type: 'expense', amount: 520000, categoryId: 'cat-home', date: `${prevYm}-05`, paymentMethod: 'Transferencia', description: 'Arriendo y gastos comunes', tags: ['fijo'] },
        ],
        recurring: [
          { id: 'rec-1', type: 'income', amount: 1450000, categoryId: 'cat-salary', paymentMethod: 'Cuenta Corriente', description: 'Sueldo mensual', frequency: 'Mensual', dayOfMonth: 1 },
          { id: 'rec-2', type: 'expense', amount: 380000, categoryId: 'cat-home', paymentMethod: 'Transferencia', description: 'Arriendo departamento', frequency: 'Mensual', dayOfMonth: 3 },
          { id: 'rec-3', type: 'expense', amount: 24990, categoryId: 'cat-subs', paymentMethod: 'Tarjeta Crédito', description: 'Internet + Streaming', frequency: 'Mensual', dayOfMonth: 5 },
        ],
        rules: [
          { id: 'rule-1', keyword: 'supermercado', categoryId: 'cat-food', tag: 'despensa', active: true },
          { id: 'rule-2', keyword: 'metro', categoryId: 'cat-trans', tag: 'movilidad', active: true },
          { id: 'rule-3', keyword: 'sueldo', categoryId: 'cat-salary', tag: 'fijo', active: true },
        ],
        goals: [
          { id: 'goal-1', name: 'Fondo de Emergencia', targetAmount: 2000000, savedAmount: 650000 },
          { id: 'goal-2', name: 'Equipamiento y Viaje', targetAmount: 900000, savedAmount: 240000 },
        ],
      };
    };

    // =========================================================================
    // 2. FUNCIONES AVANZADAS (REGLAS, DUPLICADOS, PROYECCIÓN Y ATÍPICOS)
    // =========================================================================
    function matchAutoRule(description, rules) {
      if (!description || !Array.isArray(rules)) return null;
      const cleanDesc = description.toLowerCase().trim();
      return (
        rules.find(
          (rule) =>
            rule.active &&
            rule.keyword.trim() !== '' &&
            cleanDesc.includes(rule.keyword.toLowerCase().trim())
        ) || null
      );
    }

    function findPotentialDuplicate(newTx, existingTransactions) {
      return existingTransactions.find(
        (tx) =>
          tx.id !== newTx.id &&
          tx.type === newTx.type &&
          Number(tx.amount) === Number(newTx.amount) &&
          tx.date === newTx.date
      );
    }

    function calculateRecurringProjection(recurringList) {
      let monthlyIncome = 0;
      let monthlyExpense = 0;

      recurringList.forEach((item) => {
        const amt = Number(item.amount) || 0;
        const factor = item.frequency === 'Semanal' ? 4 : 1;
        if (item.type === 'income') monthlyIncome += amt * factor;
        else monthlyExpense += amt * factor;
      });

      return {
        monthlyIncome,
        monthlyExpense,
        monthlyNet: monthlyIncome - monthlyExpense,
        annualExpense: monthlyExpense * 12,
      };
    }

    function findOutlierExpenses(monthExpenses) {
      if (!monthExpenses.length) return { avg: 0, threshold: 0, outliers: [] };
      const total = monthExpenses.reduce((acc, tx) => acc + tx.amount, 0);
      const avg = total / monthExpenses.length;
      const threshold = avg * 1.8;
      const outliers = monthExpenses.filter((tx) => tx.amount > threshold && tx.amount > avg);
      return { avg, threshold, outliers };
    }

    // =========================================================================
    // 3. HOOK DE BRILLO REACTIVO AL CURSOR (SPOTLIGHT APPLE)
    // =========================================================================
    function useCursorGlow() {
      useEffect(() => {
        const updateGlow = (e) => {
          const point = e.touches?.[0] || e;
          if (!point) return;
          const target = document.elementFromPoint(point.clientX, point.clientY);
          const el = target?.closest('.apple-surface, .apple-pill, .apple-btn-primary');
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const x = point.clientX - rect.left;
          const y = point.clientY - rect.top;
          el.style.setProperty('--mx', `${x}px`);
          el.style.setProperty('--my', `${y}px`);
        };

        window.addEventListener('pointermove', updateGlow, { passive: true });
        return () => window.removeEventListener('pointermove', updateGlow);
      }, []);
    }

    // =========================================================================
    // 4. COMPONENTES DE VISUALIZACIÓN (GRÁFICOS SVG)
    // =========================================================================
    function DonutChart({ items, total, currency }) {
      const [hovered, setHovered] = useState(null);

      if (!items.length || total <= 0) {
        return (
          <div className="h-56 flex flex-col items-center justify-center text-slate-400 text-sm">
            <div className="w-12 h-12 rounded-2xl apple-pill flex items-center justify-center text-2xl mb-2.5">📊</div>
            <span>Sin gastos registrados en este período</span>
          </div>
        );
      }

      const size = 198;
      const stroke = 26;
      const radius = (size - stroke) / 2;
      const circumference = 2 * Math.PI * radius;
      let cumulative = 0;

      const activeItem = hovered ? items.find((i) => i.id === hovered) : null;

      return (
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative flex-shrink-0">
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
              {items.map((item) => {
                const pct = item.amount / total;
                const dash = pct * circumference;
                const offset = -cumulative * circumference;
                cumulative += pct;
                const isActive = hovered === item.id;
                return (
                  <circle
                    key={item.id}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="transparent"
                    stroke={item.color}
                    strokeWidth={isActive ? stroke + 5 : stroke}
                    strokeLinecap="round"
                    strokeDasharray={`${Math.max(dash - 5, 2)} ${circumference}`}
                    strokeDashoffset={offset}
                    style={{
                      filter: isActive ? `drop-shadow(0 0 10px ${item.color}aa)` : 'none',
                    }}
                    className="transition-all duration-300 cursor-pointer"
                    onMouseEnter={() => setHovered(item.id)}
                    onMouseLeave={() => setHovered(null)}
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-5">
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold truncate max-w-[115px]">
                {activeItem ? activeItem.name : 'Total Gastos'}
              </span>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
                {formatMoney(activeItem ? activeItem.amount : total, currency)}
              </span>
              {activeItem && (
                <span className="text-[10px] font-bold text-blue-500 mt-0.5">
                  {((activeItem.amount / total) * 100).toFixed(1)}%
                </span>
              )}
            </div>
          </div>

          <div className="w-full space-y-1.5 max-h-56 overflow-y-auto pr-1">
            {items.map((item) => {
              const pct = ((item.amount / total) * 100).toFixed(1);
              const isActive = hovered === item.id;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHovered(item.id)}
                  onMouseLeave={() => setHovered(null)}
                  className={`apple-pill flex items-center justify-between text-xs px-3 py-2 rounded-2xl cursor-pointer ${
                    isActive ? 'ring-1 ring-blue-500/50 scale-[1.01]' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: item.color, boxShadow: `0 0 10px ${item.color}` }}
                    />
                    <span className="truncate font-semibold">{item.icon} {item.name}</span>
                  </div>
                  <div className="flex items-center gap-2.5 flex-shrink-0 ml-2">
                    <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded-md bg-slate-900/5 dark:bg-white/10 text-slate-500 dark:text-slate-300">
                      {pct}%
                    </span>
                    <span className="font-bold">{formatMoney(item.amount, currency)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    function EvolutionBarChart({ transactions, monthKey, currency }) {
      const dailyData = useMemo(() => {
        const [y, m] = monthKey.split('-').map(Number);
        const daysInMonth = new Date(y, m, 0).getDate();
        const buckets = Array.from({ length: daysInMonth }, (_, idx) => ({
          day: idx + 1,
          income: 0,
          expense: 0,
        }));

        transactions.forEach((tx) => {
          if (tx.date.startsWith(monthKey)) {
            const d = Number(tx.date.split('-')[2]);
            if (buckets[d - 1]) {
              buckets[d - 1][tx.type] += tx.amount;
            }
          }
        });
        return buckets;
      }, [transactions, monthKey]);

      const maxVal = useMemo(() => {
        return Math.max(...dailyData.map((d) => Math.max(d.income, d.expense)), 1);
      }, [dailyData]);

      return (
        <div>
          <div className="flex items-center justify-end gap-4 text-xs mb-3">
            <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-t from-emerald-600 to-emerald-400 inline-block shadow-sm" /> Ingresos
            </span>
            <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-t from-rose-600 to-rose-400 inline-block shadow-sm" /> Gastos
            </span>
          </div>
          <div className="h-44 flex items-end gap-1 pt-4 border-b border-slate-300/50 dark:border-white/10 relative">
            <div className="absolute inset-x-0 top-1/4 border-b border-dashed border-slate-300/40 dark:border-white/5 pointer-events-none" />
            <div className="absolute inset-x-0 top-2/4 border-b border-dashed border-slate-300/40 dark:border-white/5 pointer-events-none" />
            <div className="absolute inset-x-0 top-3/4 border-b border-dashed border-slate-300/40 dark:border-white/5 pointer-events-none" />

            {dailyData.map((d) => {
              const incH = Math.round((d.income / maxVal) * 100);
              const expH = Math.round((d.expense / maxVal) * 100);
              return (
                <div key={d.day} className="flex-1 flex flex-col items-center group relative h-full justify-end">
                  {(d.income > 0 || d.expense > 0) && (
                    <div className="opacity-0 group-hover:opacity-100 pointer-events-none absolute -top-14 z-20 apple-surface text-[11px] rounded-2xl px-2.5 py-1.5 whitespace-nowrap shadow-xl transition-all">
                      <div className="font-bold text-slate-700 dark:text-slate-200">Día {d.day}</div>
                      {d.income > 0 && <div className="text-emerald-600 dark:text-emerald-400 font-semibold">+{formatMoney(d.income, currency)}</div>}
                      {d.expense > 0 && <div className="text-rose-600 dark:text-rose-400 font-semibold">−{formatMoney(d.expense, currency)}</div>}
                    </div>
                  )}
                  <div className="w-full flex items-end justify-center gap-[2px] h-full z-10">
                    {d.income > 0 && (
                      <div
                        style={{ height: `${Math.max(incH, 5)}%` }}
                        className="w-1.5 sm:w-2 bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-full transition-all group-hover:brightness-125 group-hover:shadow-[0_0_10px_#10b981]"
                      />
                    )}
                    {d.expense > 0 && (
                      <div
                        style={{ height: `${Math.max(expH, 5)}%` }}
                        className="w-1.5 sm:w-2 bg-gradient-to-t from-rose-600 to-rose-400 rounded-t-full transition-all group-hover:brightness-125 group-hover:shadow-[0_0_10px_#f43f5e]"
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between text-[10px] font-medium text-slate-400 mt-2">
            <span>Día 1</span>
            <span>Día 10</span>
            <span>Día 20</span>
            <span>Fin de mes</span>
          </div>
        </div>
      );
    }

    // =========================================================================
    // 5. MODAL APPLE GLASS CON REGLAS AUTOMÁTICAS Y DETECTOR DE DUPLICADOS
    // =========================================================================
    function TransactionModal({
      isOpen,
      onClose,
      onSave,
      categories,
      rules,
      existingTransactions,
      initialData,
      currency,
    }) {
      const [type, setType] = useState('expense');
      const [amount, setAmount] = useState('');
      const [categoryId, setCategoryId] = useState('');
      const [date, setDate] = useState(getTodayLocal());
      const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[1]);
      const [description, setDescription] = useState('');
      const [tagsInput, setTagsInput] = useState('');
      const [autoAppliedRule, setAutoAppliedRule] = useState(null);
      const [error, setError] = useState('');
      const [submitting, setSubmitting] = useState(false);

      const availableCategories = useMemo(
        () => categories.filter((c) => c.active && (c.type === type || c.type === 'both')),
        [categories, type]
      );

      useEffect(() => {
        if (!isOpen) return;
        setError('');
        setSubmitting(false);
        setAutoAppliedRule(null);
        if (initialData) {
          setType(initialData.type);
          setAmount(String(initialData.amount));
          setCategoryId(initialData.categoryId);
          setDate(initialData.date);
          setPaymentMethod(initialData.paymentMethod || PAYMENT_METHODS[0]);
          setDescription(initialData.description || '');
          setTagsInput((initialData.tags || []).join(', '));
        } else {
          setType('expense');
          setAmount('');
          const firstCat = categories.find((c) => c.active && (c.type === 'expense' || c.type === 'both'));
          setCategoryId(firstCat ? firstCat.id : '');
          setDate(getTodayLocal());
          setPaymentMethod(PAYMENT_METHODS[1]);
          setDescription('');
          setTagsInput('');
        }
      }, [isOpen, initialData, categories]);

      useEffect(() => {
        if (!availableCategories.some((c) => c.id === categoryId)) {
          setCategoryId(availableCategories[0]?.id || '');
        }
      }, [type, availableCategories, categoryId]);

      const handleDescriptionChange = (val) => {
        setDescription(val);
        const matched = matchAutoRule(val, rules);
        if (matched) {
          const matchedCat = categories.find((c) => c.id === matched.categoryId && c.active);
          if (matchedCat) {
            if (matchedCat.type === 'income' || matchedCat.type === 'expense') {
              setType(matchedCat.type);
            }
            setCategoryId(matchedCat.id);
          }
          if (matched.tag) {
            const currentTags = tagsInput.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean);
            if (!currentTags.includes(matched.tag.toLowerCase())) {
              setTagsInput([...currentTags, matched.tag.toLowerCase()].join(', '));
            }
          }
          setAutoAppliedRule(matched);
        } else {
          setAutoAppliedRule(null);
        }
      };

      if (!isOpen) return null;

      const handleSubmit = (e) => {
        e.preventDefault();
        if (submitting) return;
        const parsedAmount = Number(String(amount).replace(',', '.'));
        if (!parsedAmount || parsedAmount <= 0 || isNaN(parsedAmount)) {
          setError('Ingresa un monto válido mayor a 0.');
          return;
        }
        if (!categoryId) {
          setError('Selecciona una categoría.');
          return;
        }
        if (!date) {
          setError('Selecciona una fecha válida.');
          return;
        }

        const tags = tagsInput
          .split(',')
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean);

        const candidateTx = {
          id: initialData?.id || `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          type,
          amount: parsedAmount,
          categoryId,
          date,
          paymentMethod,
          description: description.trim() || categories.find((c) => c.id === categoryId)?.name || 'Movimiento',
          tags,
        };

        const duplicate = findPotentialDuplicate(candidateTx, existingTransactions);
        if (duplicate) {
          const proceed = window.confirm(
            `Posible duplicado detectado: ya existe "${duplicate.description}" por ${formatMoney(duplicate.amount, currency)} en la fecha ${duplicate.date}. ¿Deseas guardarlo de todas formas?`
          );
          if (!proceed) return;
        }

        setSubmitting(true);
        onSave(candidateTx);
        onClose();
      };

      return (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 backdrop-blur-md p-0 sm:p-4">
          <div className="apple-surface rounded-t-3xl sm:rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/50 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <span className={`w-2.5 h-2.5 rounded-full ${type === 'expense' ? 'bg-rose-500 shadow-[0_0_10px_#f43f5e]' : 'bg-emerald-500 shadow-[0_0_10px_#10b981]'}`} />
                <h2 className="text-base font-extrabold tracking-tight">
                  {initialData ? 'Editar movimiento' : 'Nuevo movimiento'}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="apple-pill w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl apple-pill">
                <button
                  type="button"
                  onClick={() => setType('expense')}
                  className={`py-2.5 text-xs font-bold rounded-xl transition-all ${
                    type === 'expense'
                      ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-md shadow-rose-500/30'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  − Gasto
                </button>
                <button
                  type="button"
                  onClick={() => setType('income')}
                  className={`py-2.5 text-xs font-bold rounded-xl transition-all ${
                    type === 'income'
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/30'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  + Ingreso
                </button>
              </div>

              <div className="p-3.5 rounded-2xl apple-pill">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                  Monto ({currency}) *
                </label>
                <div className="flex items-center gap-2">
                  <span className={`text-xl font-extrabold ${type === 'expense' ? 'text-rose-500' : 'text-emerald-500'}`}>
                    {type === 'expense' ? '−$' : '+$'}
                  </span>
                  <input
                    type="number"
                    step="any"
                    min="0.01"
                    autoFocus
                    placeholder="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-transparent text-2xl font-extrabold outline-none placeholder:text-slate-300 dark:placeholder:text-slate-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Descripción o nota</label>
                <input
                  type="text"
                  placeholder="Ej: Supermercado, Metro, Sueldo..."
                  value={description}
                  onChange={(e) => handleDescriptionChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl glass-input outline-none"
                />
                {autoAppliedRule && (
                  <div className="mt-1.5 text-[11px] font-semibold text-blue-600 dark:text-sky-300 flex items-center gap-1">
                    <span>✦ Regla aplicada por palabra clave "{autoAppliedRule.keyword}"</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Categoría *</label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm font-medium rounded-xl glass-input outline-none"
                  >
                    {availableCategories.map((c) => (
                      <option key={c.id} value={c.id} className="bg-white dark:bg-slate-900">
                        {c.icon} {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Fecha *</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm font-medium rounded-xl glass-input outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Cuenta / Medio</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm font-medium rounded-xl glass-input outline-none"
                  >
                    {PAYMENT_METHODS.map((pm) => (
                      <option key={pm} value={pm} className="bg-white dark:bg-slate-900">{pm}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Etiquetas</label>
                  <input
                    type="text"
                    placeholder="fijo, trabajo, viaje"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl glass-input outline-none"
                  />
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-semibold">
                  ⚠️ {error}
                </div>
              )}

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="apple-pill px-4 py-2.5 text-xs font-bold rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="apple-btn-primary px-6 py-2.5 text-xs font-bold rounded-xl text-white disabled:opacity-50"
                >
                  {initialData ? 'Guardar cambios' : 'Registrar movimiento'}
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    // =========================================================================
    // 6. PANEL DE FUNCIONES AVANZADAS (METAS, REGLAS, PROYECCIÓN Y ATÍPICOS)
    // =========================================================================
    function ProFeaturesPanel({
      currency,
      rules,
      setRules,
      goals,
      setGoals,
      recurring,
      categories,
      currentBalance,
      monthExpenses,
      onToast,
    }) {
      const [keyword, setKeyword] = useState('');
      const [ruleCategoryId, setRuleCategoryId] = useState(categories[0]?.id || '');
      const [ruleTag, setRuleTag] = useState('');

      const [goalName, setGoalName] = useState('');
      const [goalTarget, setGoalTarget] = useState('');
      const [goalSaved, setGoalSaved] = useState('');
      const [depositAmount, setDepositAmount] = useState({});

      const projection = useMemo(() => calculateRecurringProjection(recurring), [recurring]);
      const projectedEndBalance = currentBalance + projection.monthlyNet;
      const outliersInfo = useMemo(() => findOutlierExpenses(monthExpenses), [monthExpenses]);

      const handleAddRule = (e) => {
        e.preventDefault();
        if (!keyword.trim() || !ruleCategoryId) return;
        setRules((prev) => [
          ...prev,
          {
            id: `rule-${Date.now()}`,
            keyword: keyword.trim().toLowerCase(),
            categoryId: ruleCategoryId,
            tag: ruleTag.trim().toLowerCase(),
            active: true,
          },
        ]);
        setKeyword('');
        setRuleTag('');
        onToast('Regla automática agregada');
      };

      const handleAddGoal = (e) => {
        e.preventDefault();
        const target = Number(goalTarget);
        const saved = Math.max(0, Number(goalSaved) || 0);
        if (!goalName.trim() || !target || target <= 0) return;
        setGoals((prev) => [
          ...prev,
          {
            id: `goal-${Date.now()}`,
            name: goalName.trim(),
            targetAmount: target,
            savedAmount: saved,
          },
        ]);
        setGoalName('');
        setGoalTarget('');
        setGoalSaved('');
        onToast('Meta de ahorro creada');
      };

      const handleAddDeposit = (goalId) => {
        const addVal = Number(depositAmount[goalId]);
        if (!addVal || addVal <= 0) return;
        setGoals((prev) =>
          prev.map((g) =>
            g.id === goalId ? { ...g, savedAmount: g.savedAmount + addVal } : g
          )
        );
        setDepositAmount((prev) => ({ ...prev, [goalId]: '' }));
        onToast('Aporte sumado a la meta');
      };

      return (
        <div className="space-y-6">
          <div className="apple-surface p-6 rounded-3xl space-y-4">
            <div>
              <h2 className="text-lg font-extrabold">Proyección de Recurrentes y Cierre</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Calcula el impacto de tus plantillas fijas y estima el balance proyectado.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="apple-pill p-4 rounded-2xl">
                <div className="text-[11px] font-semibold text-slate-400">Gasto Fijo Mensual</div>
                <div className="text-xl font-extrabold text-rose-500 mt-1">
                  −{formatMoney(projection.monthlyExpense, currency)}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  Anualizado: {formatMoney(projection.annualExpense, currency)}
                </div>
              </div>

              <div className="apple-pill p-4 rounded-2xl">
                <div className="text-[11px] font-semibold text-slate-400">Ingreso Fijo Mensual</div>
                <div className="text-xl font-extrabold text-emerald-500 mt-1">
                  +{formatMoney(projection.monthlyIncome, currency)}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  Neto fijo: {formatMoney(projection.monthlyNet, currency, true)}
                </div>
              </div>

              <div className="apple-pill p-4 rounded-2xl">
                <div className="text-[11px] font-semibold text-slate-400">Balance Actual + Neto Fijo</div>
                <div className={`text-xl font-extrabold mt-1 ${projectedEndBalance >= 0 ? 'text-blue-600 dark:text-sky-400' : 'text-rose-500'}`}>
                  {formatMoney(projectedEndBalance, currency, true)}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">Referencia sobre saldo actual</div>
              </div>
            </div>
          </div>

          <div className="apple-surface p-6 rounded-3xl space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold">Detector de Gastos Atípicos</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Promedio de gasto en el mes: <strong>{formatMoney(outliersInfo.avg, currency)}</strong> · Umbral de alerta (1.8x): <strong>{formatMoney(outliersInfo.threshold, currency)}</strong>
                </p>
              </div>
              <span className="apple-pill px-3 py-1 rounded-full text-xs font-bold text-amber-600 dark:text-amber-300 self-start">
                {outliersInfo.outliers.length} detectados
              </span>
            </div>

            {outliersInfo.outliers.length === 0 ? (
              <p className="text-xs text-slate-400 py-2">No se detectaron gastos atípicos por encima del umbral en este mes.</p>
            ) : (
              <div className="space-y-2">
                {outliersInfo.outliers.map((tx) => {
                  const cat = categories.find((c) => c.id === tx.categoryId);
                  return (
                    <div key={tx.id} className="apple-pill px-4 py-2.5 rounded-2xl flex items-center justify-between gap-3 text-xs">
                      <div>
                        <span className="font-bold">{tx.description}</span>
                        <span className="text-slate-400 ml-2">
                          {cat ? `${cat.icon} ${cat.name}` : 'Gasto'} · {formatDateHuman(tx.date)}
                        </span>
                      </div>
                      <span className="font-extrabold text-amber-600 dark:text-amber-400">
                        −{formatMoney(tx.amount, currency)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="apple-surface p-6 rounded-3xl space-y-4">
            <div>
              <h3 className="text-base font-extrabold">Metas de Ahorro</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Sigue objetivos específicos y registra aportes incrementales.
              </p>
            </div>

            <form onSubmit={handleAddGoal} className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              <input
                type="text"
                placeholder="Meta (ej. Fondo emergencia)"
                value={goalName}
                onChange={(e) => setGoalName(e.target.value)}
                className="px-3.5 py-2.5 text-xs font-medium rounded-xl glass-input outline-none"
              />
              <input
                type="number"
                min="1"
                placeholder="Monto objetivo"
                value={goalTarget}
                onChange={(e) => setGoalTarget(e.target.value)}
                className="px-3.5 py-2.5 text-xs font-bold rounded-xl glass-input outline-none"
              />
              <input
                type="number"
                min="0"
                placeholder="Ahorrado inicial (opcional)"
                value={goalSaved}
                onChange={(e) => setGoalSaved(e.target.value)}
                className="px-3.5 py-2.5 text-xs rounded-xl glass-input outline-none"
              />
              <button
                type="submit"
                className="apple-btn-primary px-4 py-2.5 text-xs font-bold rounded-xl text-white"
              >
                + Crear meta
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {goals.map((goal) => {
                const pct = goal.targetAmount > 0 ? Math.min(100, Math.round((goal.savedAmount / goal.targetAmount) * 100)) : 0;
                return (
                  <div key={goal.id} className="apple-pill p-4 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-sm">{goal.name}</span>
                      <span className="text-xs font-bold text-blue-600 dark:text-sky-400">{pct}%</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>Acumulado: <strong className="text-slate-800 dark:text-slate-200">{formatMoney(goal.savedAmount, currency)}</strong></span>
                      <span>Meta: {formatMoney(goal.targetAmount, currency)}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-900/10 dark:bg-white/10 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${pct}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-600 transition-all duration-500"
                      />
                    </div>
                    <div className="flex gap-2 pt-1">
                      <input
                        type="number"
                        min="1"
                        placeholder="Sumar aporte"
                        value={depositAmount[goal.id] || ''}
                        onChange={(e) => setDepositAmount((prev) => ({ ...prev, [goal.id]: e.target.value }))}
                        className="flex-1 px-3 py-1.5 text-xs rounded-xl glass-input outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddDeposit(goal.id)}
                        className="apple-pill px-3 py-1.5 text-xs font-bold rounded-xl text-emerald-600 dark:text-emerald-400"
                      >
                        + Aportar
                      </button>
                      <button
                        type="button"
                        onClick={() => setGoals((prev) => prev.filter((g) => g.id !== goal.id))}
                        className="apple-pill px-2.5 py-1.5 text-xs font-bold rounded-xl text-rose-500"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="apple-surface p-6 rounded-3xl space-y-4">
            <div>
              <h3 className="text-base font-extrabold">Reglas Automáticas por Palabra Clave</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Al escribir la descripción de un movimiento nuevo, se asignan categoría y etiqueta automáticamente.
              </p>
            </div>

            <form onSubmit={handleAddRule} className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              <input
                type="text"
                placeholder="Palabra clave (ej. uber, feria)"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="px-3.5 py-2.5 text-xs font-medium rounded-xl glass-input outline-none"
              />
              <select
                value={ruleCategoryId}
                onChange={(e) => setRuleCategoryId(e.target.value)}
                className="px-3.5 py-2.5 text-xs font-semibold rounded-xl glass-input outline-none"
              >
                {categories.filter((c) => c.active).map((c) => (
                  <option key={c.id} value={c.id} className="bg-white dark:bg-slate-900">
                    {c.icon} {c.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Etiqueta auto (opcional)"
                value={ruleTag}
                onChange={(e) => setRuleTag(e.target.value)}
                className="px-3.5 py-2.5 text-xs rounded-xl glass-input outline-none"
              />
              <button
                type="submit"
                className="apple-btn-primary px-4 py-2.5 text-xs font-bold rounded-xl text-white"
              >
                + Guardar regla
              </button>
            </form>

            <div className="space-y-2">
              {rules.length === 0 ? (
                <p className="text-xs text-slate-400 py-2">No hay reglas configuradas todavía.</p>
              ) : (
                rules.map((r) => {
                  const cat = categories.find((c) => c.id === r.categoryId);
                  return (
                    <div key={r.id} className="apple-pill px-4 py-2.5 rounded-2xl flex items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold">Si contiene "{r.keyword}"</span>
                        <span className="text-slate-400">→</span>
                        <span className="font-semibold">{cat ? `${cat.icon} ${cat.name}` : 'Categoría'}</span>
                        {r.tag && <span className="px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-600 dark:text-sky-300 font-bold">#{r.tag}</span>}
                      </div>
                      <button
                        type="button"
                        onClick={() => setRules((prev) => prev.filter((item) => item.id !== r.id))}
                        className="text-rose-500 font-bold hover:underline"
                      >
                        Eliminar
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      );
    }

    // =========================================================================
    // 7. APLICACIÓN PRINCIPAL (FineGLASS)
    // =========================================================================
    function App() {
      useCursorGlow();

      const [state, setState] = useState(() => {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            return {
              transactions: parsed.transactions || [],
              categories: parsed.categories?.length ? parsed.categories : DEFAULT_CATEGORIES,
              recurring: parsed.recurring || [],
              rules: parsed.rules || [],
              goals: parsed.goals || [],
              globalBudget: parsed.globalBudget ?? 1000000,
              currency: parsed.currency || 'CLP',
              darkMode: parsed.darkMode ?? true,
              dashboardSections: parsed.dashboardSections?.length ? parsed.dashboardSections : DEFAULT_DASHBOARD_SECTIONS,
              hiddenSections: parsed.hiddenSections || [],
              kpiOrder: parsed.kpiOrder?.length ? parsed.kpiOrder : DEFAULT_KPI_ORDER,
            };
          }
        } catch (e) {
          console.error('Error leyendo localStorage:', e);
        }
        const demo = generateDemoData();
        return {
          transactions: demo.transactions,
          categories: DEFAULT_CATEGORIES,
          recurring: demo.recurring,
          rules: demo.rules,
          goals: demo.goals,
          globalBudget: 1100000,
          currency: 'CLP',
          darkMode: true,
          dashboardSections: DEFAULT_DASHBOARD_SECTIONS,
          hiddenSections: [],
          kpiOrder: DEFAULT_KPI_ORDER,
        };
      });

      const [activeTab, setActiveTab] = useState('dashboard');
      const [selectedMonth, setSelectedMonth] = useState(getCurrentMonthKey());
      const [modalOpen, setModalOpen] = useState(false);
      const [editingTx, setEditingTx] = useState(null);
      const [toast, setToast] = useState(null);

      // Modos de personalización de diseño (Drag & Drop + Botones)
      const [editDashboardLayout, setEditDashboardLayout] = useState(false);
      const [editBudgetsLayout, setEditBudgetsLayout] = useState(false);
      const [dragInfo, setDragInfo] = useState(null);

      // Filtros de vista Movimientos
      const [filterType, setFilterType] = useState('all');
      const [filterCategory, setFilterCategory] = useState('all');
      const [filterPayment, setFilterPayment] = useState('all');
      const [filterDateFrom, setFilterDateFrom] = useState('');
      const [filterDateTo, setFilterDateTo] = useState('');
      const [searchQuery, setSearchQuery] = useState('');

      // Nueva categoría
      const [newCatName, setNewCatName] = useState('');
      const [newCatIcon, setNewCatIcon] = useState('🏷️');
      const [newCatColor, setNewCatColor] = useState(CATEGORY_COLORS[0]);
      const [newCatType, setNewCatType] = useState('expense');
      const [newCatBudget, setNewCatBudget] = useState('');

      // Nuevo recurrente
      const [recType, setRecType] = useState('expense');
      const [recAmount, setRecAmount] = useState('');
      const [recCat, setRecCat] = useState('cat-home');
      const [recPayment, setRecPayment] = useState(PAYMENT_METHODS[0]);
      const [recDesc, setRecDesc] = useState('');
      const [recFreq, setRecFreq] = useState('Mensual');

      const fileInputRef = useRef(null);

      useEffect(() => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {
          console.error('Error guardando en localStorage:', e);
        }
        if (state.darkMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }, [state]);

      const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(null), 3000);
      };

      const categoryMap = useMemo(() => {
        const map = {};
        state.categories.forEach((c) => { map[c.id] = c; });
        return map;
      }, [state.categories]);

      const monthTransactions = useMemo(() => {
        return state.transactions
          .filter((tx) => tx.date.startsWith(selectedMonth))
          .sort((a, b) => b.date.localeCompare(a.date));
      }, [state.transactions, selectedMonth]);

      const monthExpenses = useMemo(() => {
        return monthTransactions.filter((tx) => tx.type === 'expense');
      }, [monthTransactions]);

      const dashboardStats = useMemo(() => {
        let income = 0;
        let expense = 0;
        const byCategory = {};

        monthTransactions.forEach((tx) => {
          if (tx.type === 'income') {
            income += tx.amount;
          } else {
            expense += tx.amount;
            byCategory[tx.categoryId] = (byCategory[tx.categoryId] || 0) + tx.amount;
          }
        });

        const balance = income - expense;
        const savingsRate = income > 0 ? ((balance / income) * 100).toFixed(1) : '0.0';
        const budgetUsedPct = state.globalBudget > 0 ? ((expense / state.globalBudget) * 100).toFixed(1) : '0.0';

        const categoryBreakdown = Object.entries(byCategory)
          .map(([catId, amount]) => {
            const cat = categoryMap[catId] || { id: catId, name: 'Sin categoría', color: '#94a3b8', icon: '📌' };
            return { ...cat, amount };
          })
          .sort((a, b) => b.amount - a.amount);

        return { income, expense, balance, savingsRate, budgetUsedPct, categoryBreakdown, byCategory };
      }, [monthTransactions, state.globalBudget, categoryMap]);

      const filteredTransactions = useMemo(() => {
        return state.transactions
          .filter((tx) => {
            if (filterType !== 'all' && tx.type !== filterType) return false;
            if (filterCategory !== 'all' && tx.categoryId !== filterCategory) return false;
            if (filterPayment !== 'all' && tx.paymentMethod !== filterPayment) return false;
            if (filterDateFrom && tx.date < filterDateFrom) return false;
            if (filterDateTo && tx.date > filterDateTo) return false;
            if (searchQuery.trim()) {
              const q = searchQuery.toLowerCase();
              const inDesc = tx.description?.toLowerCase().includes(q);
              const inTags = tx.tags?.some((t) => t.includes(q));
              if (!inDesc && !inTags) return false;
            }
            return true;
          })
          .sort((a, b) => b.date.localeCompare(a.date));
      }, [state.transactions, filterType, filterCategory, filterPayment, filterDateFrom, filterDateTo, searchQuery]);

      const filteredTotals = useMemo(() => {
        let income = 0;
        let expense = 0;
        filteredTransactions.forEach((tx) => {
          if (tx.type === 'income') income += tx.amount;
          else expense += tx.amount;
        });
        return { income, expense, net: income - expense };
      }, [filteredTransactions]);

      const handleSaveTransaction = (tx) => {
        setState((prev) => {
          const exists = prev.transactions.some((item) => item.id === tx.id);
          const updated = exists
            ? prev.transactions.map((item) => (item.id === tx.id ? tx : item))
            : [tx, ...prev.transactions];
          return { ...prev, transactions: updated };
        });
        showToast(editingTx ? 'Movimiento actualizado' : 'Movimiento registrado');
        setEditingTx(null);
      };

      const handleDeleteTransaction = (id) => {
        if (!window.confirm('¿Seguro que deseas eliminar este movimiento? Esta acción no se puede deshacer.')) return;
        setState((prev) => ({
          ...prev,
          transactions: prev.transactions.filter((tx) => tx.id !== id),
        }));
        showToast('Movimiento eliminado');
      };

      const handleAddCategory = (e) => {
        e.preventDefault();
        if (!newCatName.trim()) return;
        const newCat = {
          id: `cat-${Date.now()}`,
          name: newCatName.trim(),
          icon: newCatIcon || '🏷️',
          color: newCatColor,
          type: newCatType,
          budget: Number(newCatBudget) || 0,
          active: true,
        };
        setState((prev) => ({ ...prev, categories: [...prev.categories, newCat] }));
        setNewCatName('');
        setNewCatBudget('');
        showToast('Categoría creada');
      };

      const handleUpdateCategoryBudget = (catId, value) => {
        const num = Math.max(0, Number(value) || 0);
        setState((prev) => ({
          ...prev,
          categories: prev.categories.map((c) => (c.id === catId ? { ...c, budget: num } : c)),
        }));
      };

      const handleToggleCategoryActive = (catId) => {
        setState((prev) => ({
          ...prev,
          categories: prev.categories.map((c) => (c.id === catId ? { ...c, active: !c.active } : c)),
        }));
      };

      const moveDashboardSection = (index, direction) => {
        setState((prev) => ({
          ...prev,
          dashboardSections: reorderList(prev.dashboardSections, index, index + direction),
        }));
      };

      const toggleSectionVisibility = (sectionId) => {
        setState((prev) => {
          const isHidden = prev.hiddenSections.includes(sectionId);
          return {
            ...prev,
            hiddenSections: isHidden
              ? prev.hiddenSections.filter((s) => s !== sectionId)
              : [...prev.hiddenSections, sectionId],
          };
        });
      };

      const moveKpiCard = (index, direction) => {
        setState((prev) => ({
          ...prev,
          kpiOrder: reorderList(prev.kpiOrder, index, index + direction),
        }));
      };

      const moveCategoryCard = (index, direction) => {
        setState((prev) => ({
          ...prev,
          categories: reorderList(prev.categories, index, index + direction),
        }));
      };

      const resetLayoutDefaults = () => {
        setState((prev) => ({
          ...prev,
          dashboardSections: DEFAULT_DASHBOARD_SECTIONS,
          hiddenSections: [],
          kpiOrder: DEFAULT_KPI_ORDER,
        }));
        showToast('Diseño restaurado al orden original');
      };

      const handleAddRecurring = (e) => {
        e.preventDefault();
        const amt = Number(recAmount);
        if (!amt || amt <= 0 || !recDesc.trim()) return;
        const item = {
          id: `rec-${Date.now()}`,
          type: recType,
          amount: amt,
          categoryId: recCat,
          paymentMethod: recPayment,
          description: recDesc.trim(),
          frequency: recFreq,
        };
        setState((prev) => ({ ...prev, recurring: [...prev.recurring, item] }));
        setRecAmount('');
        setRecDesc('');
        showToast('Plantilla recurrente guardada');
      };

      const handleApplyRecurring = (rec) => {
        const tx = {
          id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          type: rec.type,
          amount: rec.amount,
          categoryId: rec.categoryId,
          date: getTodayLocal(),
          paymentMethod: rec.paymentMethod,
          description: rec.description,
          tags: ['recurrente'],
        };
        setState((prev) => ({ ...prev, transactions: [tx, ...prev.transactions] }));
        showToast(`Registrado: ${rec.description}`);
      };

      const exportJSON = () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `respaldo-fineglass-${getTodayLocal()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Respaldo JSON descargado');
      };

      const exportCSV = () => {
        const headers = ['Fecha', 'Tipo', 'Categoria', 'Monto', 'MedioPago', 'Descripcion', 'Etiquetas'];
        const rows = state.transactions.map((tx) => [
          tx.date,
          tx.type === 'income' ? 'Ingreso' : 'Gasto',
          `"${(categoryMap[tx.categoryId]?.name || 'Otros').replace(/"/g, '""')}"`,
          tx.type === 'income' ? tx.amount : -tx.amount,
          `"${tx.paymentMethod}"`,
          `"${(tx.description || '').replace(/"/g, '""')}"`,
          `"${(tx.tags || []).join(';')}"`,
        ]);
        const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
        const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `movimientos-fineglass-${getTodayLocal()}.csv`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Archivo CSV exportado');
      };

      const handleImportJSON = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const data = JSON.parse(ev.target.result);
            if (!Array.isArray(data.transactions)) throw new Error('Formato inválido');
            setState((prev) => ({
              ...prev,
              transactions: data.transactions,
              categories: data.categories?.length ? data.categories : prev.categories,
              recurring: data.recurring || prev.recurring,
              rules: data.rules || prev.rules,
              goals: data.goals || prev.goals,
              globalBudget: data.globalBudget ?? prev.globalBudget,
              dashboardSections: data.dashboardSections?.length ? data.dashboardSections : prev.dashboardSections,
              hiddenSections: data.hiddenSections || prev.hiddenSections,
              kpiOrder: data.kpiOrder?.length ? data.kpiOrder : prev.kpiOrder,
            }));
            showToast('Datos importados correctamente');
          } catch (err) {
            alert('No se pudo importar el archivo. Verifica que sea un JSON válido generado por FineGLASS.');
          }
        };
        reader.readAsText(file);
        e.target.value = '';
      };

      const handleLoadDemo = () => {
        if (!window.confirm('¿Cargar datos de ejemplo? Se reemplazarán los movimientos actuales.')) return;
        const demo = generateDemoData();
        setState((prev) => ({
          ...prev,
          transactions: demo.transactions,
          recurring: demo.recurring,
          rules: demo.rules,
          goals: demo.goals,
          categories: DEFAULT_CATEGORIES,
        }));
        setSelectedMonth(getCurrentMonthKey());
        showToast('Datos de ejemplo cargados');
      };

      const handleResetAll = () => {
        if (!window.confirm('¿Borrar TODOS los movimientos y dejar la app en cero?')) return;
        if (!window.confirm('Confirmación final: ¿Estás completamente seguro?')) return;
        setState((prev) => ({
          ...prev,
          transactions: [],
          recurring: [],
          rules: [],
          goals: [],
        }));
        showToast('Todos los datos han sido eliminados');
      };

      const navItems = [
        { id: 'dashboard', label: 'Panel', icon: '◈' },
        { id: 'transactions', label: 'Movimientos', icon: '⇄' },
        { id: 'budgets', label: 'Presupuestos', icon: '◎' },
        { id: 'pro', label: 'Metas y Reglas', icon: '✦' },
        { id: 'settings', label: 'Datos', icon: '⚙' },
      ];

      const renderKpiCard = (kpiKey, idx) => {
        const reorderControls = editDashboardLayout && (
          <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-white/25 text-[10px] font-bold">
            <span className="opacity-80">⠿ Mover tarjeta</span>
            <div className="flex gap-1">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => moveKpiCard(idx, -1)}
                className="px-2 py-0.5 rounded bg-black/20 hover:bg-black/35 disabled:opacity-30"
              >
                ←
              </button>
              <button
                type="button"
                disabled={idx === state.kpiOrder.length - 1}
                onClick={() => moveKpiCard(idx, 1)}
                className="px-2 py-0.5 rounded bg-black/20 hover:bg-black/35 disabled:opacity-30"
              >
                →
              </button>
            </div>
          </div>
        );

        const dragProps = editDashboardLayout
          ? {
              draggable: true,
              onDragStart: (e) => {
                e.stopPropagation();
                setDragInfo({ type: 'kpi', index: idx });
              },
              onDragOver: (e) => e.preventDefault(),
              onDrop: (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (dragInfo?.type === 'kpi' && dragInfo.index !== idx) {
                  setState((prev) => ({
                    ...prev,
                    kpiOrder: reorderList(prev.kpiOrder, dragInfo.index, idx),
                  }));
                }
                setDragInfo(null);
              },
            }
          : {};

        if (kpiKey === 'balance') {
          return (
            <div
              key="balance"
              {...dragProps}
              className={`apple-btn-primary relative overflow-hidden rounded-3xl p-5 text-white ${editDashboardLayout ? 'edit-ring cursor-grab' : ''}`}
            >
              {reorderControls}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-sky-100">Balance Neto del Mes</span>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/25">
                  Ahorro {dashboardStats.savingsRate}%
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold mt-2 tracking-tight">
                {formatMoney(dashboardStats.balance, state.currency, true)}
              </div>
              <div className="text-[11px] text-sky-100/85 mt-2.5">
                Ingresos menos gastos del período
              </div>
            </div>
          );
        }

        if (kpiKey === 'income') {
          return (
            <div
              key="income"
              {...dragProps}
              className={`apple-surface p-5 rounded-3xl ${editDashboardLayout ? 'edit-ring cursor-grab' : ''}`}
            >
              {reorderControls}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Ingresos</span>
                <span className="w-7 h-7 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xs font-bold border border-emerald-500/20">
                  ↗
                </span>
              </div>
              <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-2 tracking-tight">
                +{formatMoney(dashboardStats.income, state.currency)}
              </div>
              <div className="text-[11px] text-slate-400 mt-2.5">
                {monthTransactions.filter((t) => t.type === 'income').length} entradas registradas
              </div>
            </div>
          );
        }

        if (kpiKey === 'expense') {
          return (
            <div
              key="expense"
              {...dragProps}
              className={`apple-surface p-5 rounded-3xl ${editDashboardLayout ? 'edit-ring cursor-grab' : ''}`}
            >
              {reorderControls}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Gastos</span>
                <span className="w-7 h-7 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center text-xs font-bold border border-rose-500/20">
                  ↘
                </span>
              </div>
              <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 mt-2 tracking-tight">
                −{formatMoney(dashboardStats.expense, state.currency)}
              </div>
              <div className="text-[11px] text-slate-400 mt-2.5">
                {monthTransactions.filter((t) => t.type === 'expense').length} salidas registradas
              </div>
            </div>
          );
        }

        return (
          <div
            key="budget"
            {...dragProps}
            className={`apple-surface p-5 rounded-3xl ${editDashboardLayout ? 'edit-ring cursor-grab' : ''}`}
          >
            {reorderControls}
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Presupuesto Global</span>
              <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                Number(dashboardStats.budgetUsedPct) >= 100
                  ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/25'
                  : Number(dashboardStats.budgetUsedPct) >= 80
                  ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/25'
                  : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25'
              }`}>
                {dashboardStats.budgetUsedPct}%
              </span>
            </div>
            <div className="text-xl font-extrabold mt-2 tracking-tight">
              {formatMoney(state.globalBudget, state.currency)}
            </div>
            <div className="w-full h-2.5 bg-slate-900/10 dark:bg-white/10 rounded-full mt-3 overflow-hidden p-0.5">
              <div
                style={{ width: `${Math.min(Number(dashboardStats.budgetUsedPct), 100)}%` }}
                className={`h-full rounded-full transition-all duration-500 ${
                  Number(dashboardStats.budgetUsedPct) >= 100
                    ? 'bg-gradient-to-r from-rose-500 to-pink-500'
                    : Number(dashboardStats.budgetUsedPct) >= 80
                    ? 'bg-gradient-to-r from-amber-500 to-orange-400'
                    : 'bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500'
                }`}
              />
            </div>
          </div>
        );
      };

      const renderDashboardSection = (sectionId, idx) => {
        const isHidden = state.hiddenSections.includes(sectionId);
        if (isHidden && !editDashboardLayout) return null;

        const sectionHeader = editDashboardLayout && (
          <div className="apple-pill px-4 py-2 rounded-2xl mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 font-bold text-blue-600 dark:text-sky-300">
              <span>⠿</span>
              <span>Bloque: {SECTION_LABELS[sectionId]}</span>
              {isHidden && <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-500">Oculto</span>}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => toggleSectionVisibility(sectionId)}
                className="apple-pill px-2.5 py-1 rounded-lg text-[11px] font-bold"
              >
                {isHidden ? '👁 Mostrar' : '🙈 Ocultar'}
              </button>
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => moveDashboardSection(idx, -1)}
                className="apple-pill px-2.5 py-1 rounded-lg font-bold disabled:opacity-35"
              >
                ↑
              </button>
              <button
                type="button"
                disabled={idx === state.dashboardSections.length - 1}
                onClick={() => moveDashboardSection(idx, 1)}
                className="apple-pill px-2.5 py-1 rounded-lg font-bold disabled:opacity-35"
              >
                ↓
              </button>
            </div>
          </div>
        );

        const sectionDragProps = editDashboardLayout
          ? {
              draggable: true,
              onDragStart: () => setDragInfo({ type: 'section', index: idx }),
              onDragOver: (e) => e.preventDefault(),
              onDrop: (e) => {
                e.preventDefault();
                if (dragInfo?.type === 'section' && dragInfo.index !== idx) {
                  setState((prev) => ({
                    ...prev,
                    dashboardSections: reorderList(prev.dashboardSections, dragInfo.index, idx),
                  }));
                }
                setDragInfo(null);
              },
            }
          : {};

        if (sectionId === 'kpis') {
          return (
            <section
              key="kpis"
              {...sectionDragProps}
              className={`${isHidden ? 'opacity-45' : ''} ${editDashboardLayout ? 'p-3 rounded-3xl border border-dashed border-blue-500/40' : ''}`}
            >
              {sectionHeader}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {state.kpiOrder.map((kpiKey, kIdx) => renderKpiCard(kpiKey, kIdx))}
              </div>
            </section>
          );
        }

        if (sectionId === 'charts') {
          return (
            <section
              key="charts"
              {...sectionDragProps}
              className={`${isHidden ? 'opacity-45' : ''} ${editDashboardLayout ? 'p-3 rounded-3xl border border-dashed border-blue-500/40' : ''}`}
            >
              {sectionHeader}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="apple-surface p-6 rounded-3xl">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-extrabold">Distribución por Categoría</h3>
                      <p className="text-xs text-slate-400">Pasa el cursor sobre una opción para iluminarla</p>
                    </div>
                  </div>
                  <DonutChart
                    items={dashboardStats.categoryBreakdown}
                    total={dashboardStats.expense}
                    currency={state.currency}
                  />
                </div>

                <div className="apple-surface p-6 rounded-3xl">
                  <h3 className="text-sm font-extrabold">Flujo Diario del Mes</h3>
                  <p className="text-xs text-slate-400 mb-3">Comparativa diaria de entradas vs salidas</p>
                  <EvolutionBarChart
                    transactions={state.transactions}
                    monthKey={selectedMonth}
                    currency={state.currency}
                  />
                </div>
              </div>
            </section>
          );
        }

        return (
          <section
            key="bottom"
            {...sectionDragProps}
            className={`${isHidden ? 'opacity-45' : ''} ${editDashboardLayout ? 'p-3 rounded-3xl border border-dashed border-blue-500/40' : ''}`}
          >
            {sectionHeader}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="apple-surface p-6 rounded-3xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-extrabold">Metas y Límites</h3>
                  <button
                    onClick={() => setActiveTab('budgets')}
                    className="apple-pill px-2.5 py-1 rounded-xl text-xs font-bold text-blue-600 dark:text-sky-400"
                  >
                    Ajustar →
                  </button>
                </div>
                <div className="space-y-3">
                  {state.categories
                    .filter((c) => c.active && c.type !== 'income' && c.budget > 0)
                    .slice(0, 5)
                    .map((cat) => {
                      const spent = dashboardStats.byCategory[cat.id] || 0;
                      const pct = Math.round((spent / cat.budget) * 100);
                      return (
                        <div key={cat.id} className="apple-pill p-3 rounded-2xl">
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="font-bold">{cat.icon} {cat.name}</span>
                            <span className={pct >= 100 ? 'text-rose-500 font-extrabold' : pct >= 80 ? 'text-amber-500 font-bold' : 'text-slate-500 dark:text-slate-400 font-medium'}>
                              {formatMoney(spent, state.currency)} / {formatMoney(cat.budget, state.currency)}
                            </span>
                          </div>
                          <div className="w-full h-2 bg-slate-900/10 dark:bg-white/10 rounded-full overflow-hidden">
                            <div
                              style={{ width: `${Math.min(pct, 100)}%` }}
                              className={`h-full rounded-full transition-all duration-500 ${
                                pct >= 100
                                  ? 'bg-gradient-to-r from-rose-500 to-pink-500'
                                  : pct >= 80
                                  ? 'bg-gradient-to-r from-amber-500 to-orange-400'
                                  : 'bg-gradient-to-r from-emerald-500 to-teal-400'
                              }`}
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>

              <div className="lg:col-span-2 apple-surface p-6 rounded-3xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-extrabold">Últimos Movimientos del Mes</h3>
                  <button
                    onClick={() => setActiveTab('transactions')}
                    className="apple-pill px-3 py-1 rounded-xl text-xs font-bold text-blue-600 dark:text-sky-400"
                  >
                    Ver todos ({state.transactions.length}) →
                  </button>
                </div>

                {monthTransactions.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 text-sm">
                    No hay movimientos en {selectedMonth}. Toca <strong>+ Nuevo</strong> para comenzar.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {monthTransactions.slice(0, 6).map((tx) => {
                      const cat = categoryMap[tx.categoryId] || { icon: '📌', name: 'Otros', color: '#64748b' };
                      return (
                        <div
                          key={tx.id}
                          className="apple-pill p-3 rounded-2xl flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className="w-10 h-10 rounded-2xl flex items-center justify-center text-base flex-shrink-0 border border-white/40 dark:border-white/10"
                              style={{ backgroundColor: `${cat.color}24` }}
                            >
                              {cat.icon}
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-bold truncate">{tx.description}</div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                {cat.name} · {formatDateHuman(tx.date)} · {tx.paymentMethod}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2.5 flex-shrink-0">
                            <span className={`text-sm font-extrabold ${
                              tx.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                            }`}>
                              {tx.type === 'income' ? '+' : '−'}{formatMoney(tx.amount, state.currency)}
                            </span>
                            <button
                              onClick={() => { setEditingTx(tx); setModalOpen(true); }}
                              className="apple-pill w-8 h-8 rounded-xl flex items-center justify-center text-xs"
                              title="Editar"
                            >
                              ✏️
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      };

      return (
        <div className="min-h-screen flex flex-col relative pb-24 md:pb-10">
          {/* Luces líquidas de fondo tipo Apple */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
            <div className="liquid-orb absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-sky-400/25 dark:bg-blue-600/20 blur-3xl" />
            <div className="liquid-orb absolute top-1/4 -right-24 w-[30rem] h-[30rem] rounded-full bg-indigo-400/20 dark:bg-indigo-600/20 blur-3xl" style={{ animationDelay: '-5s' }} />
            <div className="liquid-orb absolute -bottom-28 left-1/3 w-[26rem] h-[26rem] rounded-full bg-teal-300/25 dark:bg-cyan-600/15 blur-3xl" style={{ animationDelay: '-10s' }} />
          </div>

          {/* Header Flotante FineGLASS */}
          <header className="sticky top-0 z-30 px-3 sm:px-4 pt-3">
            <div className="max-w-6xl mx-auto apple-surface rounded-2xl px-4 h-16 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-600 text-white flex items-center justify-center font-extrabold text-lg shadow-apple-glow border border-white/40">
                  $
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h1 className="font-extrabold text-base tracking-tight">FineGLASS</h1>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-600 dark:text-sky-300 border border-blue-500/25">
                      Pro
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">Control patrimonial personalizable</p>
                </div>
              </div>

              {/* Navegación Desktop */}
              <nav className="hidden md:flex items-center gap-1 p-1 rounded-2xl bg-slate-900/5 dark:bg-white/5 border border-white/40 dark:border-white/10">
                {navItems.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`apple-pill px-3.5 py-1.5 text-xs font-bold rounded-xl flex items-center gap-1.5 ${
                      activeTab === tab.id
                        ? '!bg-white dark:!bg-slate-800/95 text-blue-600 dark:text-sky-300 shadow-sm !border-blue-500/30'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span className="opacity-80">{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>

              {/* Controles rápidos */}
              <div className="flex items-center gap-2">
                <select
                  aria-label="Moneda"
                  value={state.currency}
                  onChange={(e) => setState((prev) => ({ ...prev, currency: e.target.value }))}
                  className="apple-pill text-xs font-bold px-2.5 py-2 rounded-xl outline-none cursor-pointer"
                >
                  {Object.keys(CURRENCIES).map((c) => (
                    <option key={c} value={c} className="bg-white dark:bg-slate-900">{c}</option>
                  ))}
                </select>

                <button
                  onClick={() => setState((prev) => ({ ...prev, darkMode: !prev.darkMode }))}
                  title="Cambiar tema claro/oscuro"
                  className="apple-pill w-9 h-9 rounded-xl flex items-center justify-center text-sm"
                >
                  {state.darkMode ? '☀️' : '🌙'}
                </button>

                <button
                  onClick={() => { setEditingTx(null); setModalOpen(true); }}
                  className="apple-btn-primary px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-bold flex items-center gap-1.5"
                >
                  <span className="text-base leading-none">+</span>
                  <span>Nuevo</span>
                </button>
              </div>
            </div>
          </header>

          {/* Barra inferior flotante Móvil */}
          <nav className="md:hidden fixed bottom-3 inset-x-3 z-30 apple-surface rounded-2xl p-1 flex items-center justify-around shadow-2xl overflow-x-auto">
            {navItems.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`apple-pill flex-1 py-2 px-1 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-bold whitespace-nowrap ${
                  activeTab === tab.id
                    ? '!bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-apple-glow !border-white/30'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <span className="text-xs leading-none">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>

          {/* Contenido Principal */}
          <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-4 py-6 space-y-6">
            {activeTab === 'dashboard' && (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-extrabold tracking-tight">Resumen Financiero</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Panorama en tiempo real para <span className="font-bold text-blue-600 dark:text-sky-400">{selectedMonth}</span>
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditDashboardLayout((v) => !v)}
                      className={`apple-pill px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center gap-1.5 ${
                        editDashboardLayout ? '!bg-blue-600 text-white shadow-apple-glow' : 'text-blue-600 dark:text-sky-300'
                      }`}
                    >
                      <span>{editDashboardLayout ? '✓ Listo' : '✎ Personalizar'}</span>
                    </button>

                    {editDashboardLayout && (
                      <button
                        type="button"
                        onClick={resetLayoutDefaults}
                        className="apple-pill px-3 py-2 rounded-2xl text-xs font-bold text-slate-500"
                      >
                        Restaurar orden
                      </button>
                    )}

                    <div className="apple-pill flex items-center gap-2 px-3.5 py-2 rounded-2xl">
                      <span className="text-xs font-bold text-slate-400">Período:</span>
                      <input
                        type="month"
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                        className="text-xs font-bold bg-transparent outline-none cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {editDashboardLayout && (
                  <div className="apple-surface px-4 py-3 rounded-2xl text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between gap-2">
                    <span>
                      <strong>Modo edición activo:</strong> Arrastra los bloques o usa las flechas <strong>↑ ↓ ← →</strong> para cambiar la posición de los cuadros y tarjetas.
                    </span>
                  </div>
                )}

                {state.dashboardSections.map((sectionId, idx) => renderDashboardSection(sectionId, idx))}
              </>
            )}

            {activeTab === 'transactions' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-extrabold tracking-tight">Historial de Movimientos</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Totales calculados sobre los {filteredTransactions.length} resultados filtrados
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <span className="apple-pill px-3.5 py-2 rounded-2xl text-emerald-600 dark:text-emerald-400">
                      Ingresos: +{formatMoney(filteredTotals.income, state.currency)}
                    </span>
                    <span className="apple-pill px-3.5 py-2 rounded-2xl text-rose-600 dark:text-rose-400">
                      Gastos: −{formatMoney(filteredTotals.expense, state.currency)}
                    </span>
                    <span className="apple-pill px-3.5 py-2 rounded-2xl">
                      Neto: {formatMoney(filteredTotals.net, state.currency, true)}
                    </span>
                  </div>
                </div>

                <div className="apple-surface p-4 rounded-3xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                  <input
                    type="text"
                    placeholder="🔍 Buscar descripción o etiqueta..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="lg:col-span-2 px-3.5 py-2.5 text-xs font-medium rounded-xl glass-input outline-none"
                  />

                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="px-3 py-2.5 text-xs font-semibold rounded-xl glass-input outline-none"
                  >
                    <option value="all" className="bg-white dark:bg-slate-900">Todos los tipos</option>
                    <option value="income" className="bg-white dark:bg-slate-900">Solo Ingresos (+)</option>
                    <option value="expense" className="bg-white dark:bg-slate-900">Solo Gastos (−)</option>
                  </select>

                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="px-3 py-2.5 text-xs font-semibold rounded-xl glass-input outline-none"
                  >
                    <option value="all" className="bg-white dark:bg-slate-900">Todas las categorías</option>
                    {state.categories.map((c) => (
                      <option key={c.id} value={c.id} className="bg-white dark:bg-slate-900">{c.icon} {c.name}</option>
                    ))}
                  </select>

                  <select
                    value={filterPayment}
                    onChange={(e) => setFilterPayment(e.target.value)}
                    className="px-3 py-2.5 text-xs font-semibold rounded-xl glass-input outline-none"
                  >
                    <option value="all" className="bg-white dark:bg-slate-900">Todos los medios</option>
                    {PAYMENT_METHODS.map((pm) => (
                      <option key={pm} value={pm} className="bg-white dark:bg-slate-900">{pm}</option>
                    ))}
                  </select>

                  <button
                    onClick={() => {
                      setFilterType('all');
                      setFilterCategory('all');
                      setFilterPayment('all');
                      setFilterDateFrom('');
                      setFilterDateTo('');
                      setSearchQuery('');
                    }}
                    className="apple-pill px-3 py-2.5 text-xs font-bold rounded-xl"
                  >
                    Limpiar filtros
                  </button>

                  <div className="sm:col-span-2 lg:col-span-3 flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-slate-400 font-semibold">Desde:</span>
                    <input
                      type="date"
                      value={filterDateFrom}
                      onChange={(e) => setFilterDateFrom(e.target.value)}
                      className="px-3 py-1.5 rounded-xl glass-input outline-none"
                    />
                    <span className="text-slate-400 font-semibold">Hasta:</span>
                    <input
                      type="date"
                      value={filterDateTo}
                      onChange={(e) => setFilterDateTo(e.target.value)}
                      className="px-3 py-1.5 rounded-xl glass-input outline-none"
                    />
                  </div>
                </div>

                <div className="apple-surface rounded-3xl overflow-hidden">
                  {filteredTransactions.length === 0 ? (
                    <div className="p-14 text-center text-slate-400 text-sm">
                      No se encontraron movimientos con los filtros aplicados.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200/50 dark:border-white/10 text-[11px] uppercase tracking-wider text-slate-400 bg-white/30 dark:bg-slate-950/30">
                            <th className="py-3.5 px-4">Fecha</th>
                            <th className="py-3.5 px-4">Descripción</th>
                            <th className="py-3.5 px-4">Categoría</th>
                            <th className="py-3.5 px-4">Medio</th>
                            <th className="py-3.5 px-4 text-right">Monto</th>
                            <th className="py-3.5 px-4 text-right">Acciones</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/40 dark:divide-white/5 text-sm">
                          {filteredTransactions.map((tx) => {
                            const cat = categoryMap[tx.categoryId] || { icon: '📌', name: 'Otros', color: '#64748b' };
                            return (
                              <tr key={tx.id} className="hover:bg-white/60 dark:hover:bg-white/5 transition-colors">
                                <td className="py-3.5 px-4 whitespace-nowrap text-xs font-medium text-slate-500 dark:text-slate-400">
                                  {formatDateHuman(tx.date)}
                                </td>
                                <td className="py-3.5 px-4">
                                  <div className="font-bold">{tx.description}</div>
                                  {tx.tags?.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mt-1">
                                      {tx.tags.map((tag) => (
                                        <span key={tag} className="apple-pill text-[10px] font-semibold px-2 py-0.5 rounded-full text-slate-500 dark:text-slate-300">
                                          #{tag}
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                </td>
                                <td className="py-3.5 px-4 whitespace-nowrap">
                                  <span
                                    className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border"
                                    style={{
                                      backgroundColor: `${cat.color}18`,
                                      color: cat.color,
                                      borderColor: `${cat.color}35`,
                                    }}
                                  >
                                    {cat.icon} {cat.name}
                                  </span>
                                </td>
                                <td className="py-3.5 px-4 whitespace-nowrap text-xs text-slate-500 dark:text-slate-400">
                                  {tx.paymentMethod}
                                </td>
                                <td className={`py-3.5 px-4 whitespace-nowrap text-right font-extrabold ${
                                  tx.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                                }`}>
                                  {tx.type === 'income' ? '+' : '−'}{formatMoney(tx.amount, state.currency)}
                                </td>
                                <td className="py-3.5 px-4 whitespace-nowrap text-right space-x-2">
                                  <button
                                    onClick={() => { setEditingTx(tx); setModalOpen(true); }}
                                    className="apple-pill px-2.5 py-1 rounded-lg text-xs font-bold text-blue-600 dark:text-sky-400"
                                  >
                                    Editar
                                  </button>
                                  <button
                                    onClick={() => handleDeleteTransaction(tx.id)}
                                    className="apple-pill px-2.5 py-1 rounded-lg text-xs font-bold text-rose-500"
                                  >
                                    Eliminar
                                  </button>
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
            )}

            {activeTab === 'budgets' && (
              <div className="space-y-6">
                <div className="apple-surface p-6 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-extrabold">Presupuesto Mensual Global</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Define tu techo total de gastos mensuales para recibir alertas visuales en el panel.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setEditBudgetsLayout((v) => !v)}
                      className={`apple-pill px-3.5 py-2 rounded-2xl text-xs font-bold ${
                        editBudgetsLayout ? '!bg-blue-600 text-white shadow-apple-glow' : 'text-blue-600 dark:text-sky-300'
                      }`}
                    >
                      {editBudgetsLayout ? '✓ Listo' : '✎ Ordenar tarjetas'}
                    </button>

                    <div className="apple-pill flex items-center gap-2 px-3.5 py-2 rounded-2xl">
                      <span className="text-xs font-extrabold text-blue-500">{state.currency}</span>
                      <input
                        type="number"
                        min="0"
                        value={state.globalBudget}
                        onChange={(e) => setState((prev) => ({ ...prev, globalBudget: Math.max(0, Number(e.target.value) || 0) }))}
                        className="w-36 bg-transparent text-base font-extrabold text-right outline-none"
                      />
                    </div>
                  </div>
                </div>

                <form
                  onSubmit={handleAddCategory}
                  className="apple-surface p-6 rounded-3xl space-y-4"
                >
                  <h3 className="text-sm font-extrabold">Crear Nueva Categoría</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                    <input
                      type="text"
                      placeholder="Nombre (ej. Mascotas)"
                      value={newCatName}
                      onChange={(e) => setNewCatName(e.target.value)}
                      className="lg:col-span-2 px-3.5 py-2.5 text-xs font-medium rounded-xl glass-input outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Ícono (ej. 🐾)"
                      value={newCatIcon}
                      onChange={(e) => setNewCatIcon(e.target.value)}
                      className="px-3.5 py-2.5 text-xs rounded-xl glass-input outline-none"
                    />
                    <select
                      value={newCatType}
                      onChange={(e) => setNewCatType(e.target.value)}
                      className="px-3.5 py-2.5 text-xs font-semibold rounded-xl glass-input outline-none"
                    >
                      <option value="expense" className="bg-white dark:bg-slate-900">Gasto</option>
                      <option value="income" className="bg-white dark:bg-slate-900">Ingreso</option>
                      <option value="both" className="bg-white dark:bg-slate-900">Ambos</option>
                    </select>
                    <input
                      type="number"
                      min="0"
                      placeholder="Presupuesto mensual"
                      value={newCatBudget}
                      onChange={(e) => setNewCatBudget(e.target.value)}
                      className="px-3.5 py-2.5 text-xs rounded-xl glass-input outline-none"
                    />
                    <button
                      type="submit"
                      className="apple-btn-primary px-4 py-2.5 text-xs font-bold rounded-xl text-white"
                    >
                      + Agregar
                    </button>
                  </div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="text-xs font-semibold text-slate-400">Color distintivo:</span>
                    {CATEGORY_COLORS.map((col) => (
                      <button
                        type="button"
                        key={col}
                        onClick={() => setNewCatColor(col)}
                        style={{ backgroundColor: col, boxShadow: newCatColor === col ? `0 0 12px ${col}` : 'none' }}
                        className={`w-6 h-6 rounded-full transition-transform ${newCatColor === col ? 'scale-125 ring-2 ring-white dark:ring-slate-900' : 'opacity-80 hover:opacity-100 hover:scale-110'}`}
                      />
                    ))}
                  </div>
                </form>

                {editBudgetsLayout && (
                  <div className="apple-surface px-4 py-3 rounded-2xl text-xs text-slate-600 dark:text-slate-300">
                    <strong>Modo ordenamiento activo:</strong> Arrastra las tarjetas o usa los botones <strong>← →</strong> para cambiar su posición.
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {state.categories.map((cat, idx) => {
                    const spent = dashboardStats.byCategory[cat.id] || 0;
                    const pct = cat.budget > 0 ? Math.round((spent / cat.budget) * 100) : 0;
                    return (
                      <div
                        key={cat.id}
                        draggable={editBudgetsLayout}
                        onDragStart={() => setDragInfo({ type: 'category', index: idx })}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          if (dragInfo?.type === 'category' && dragInfo.index !== idx) {
                            setState((prev) => ({
                              ...prev,
                              categories: reorderList(prev.categories, dragInfo.index, idx),
                            }));
                          }
                          setDragInfo(null);
                        }}
                        className={`apple-surface p-5 rounded-3xl space-y-3 ${
                          !cat.active ? 'opacity-50 grayscale' : ''
                        } ${editBudgetsLayout ? 'edit-ring cursor-grab' : ''}`}
                      >
                        {editBudgetsLayout && (
                          <div className="flex items-center justify-between pb-2 border-b border-slate-200/40 dark:border-white/10 text-[11px] font-bold text-blue-600 dark:text-sky-300">
                            <span>⠿ Posición #{idx + 1}</span>
                            <div className="flex gap-1">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => moveCategoryCard(idx, -1)}
                                className="apple-pill px-2.5 py-0.5 rounded-lg disabled:opacity-35"
                              >
                                ←
                              </button>
                              <button
                                type="button"
                                disabled={idx === state.categories.length - 1}
                                onClick={() => moveCategoryCard(idx, 1)}
                                className="apple-pill px-2.5 py-0.5 rounded-lg disabled:opacity-35"
                              >
                                →
                              </button>
                            </div>
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span
                              className="w-10 h-10 rounded-2xl flex items-center justify-center text-lg border border-white/30"
                              style={{ backgroundColor: `${cat.color}25` }}
                            >
                              {cat.icon}
                            </span>
                            <div>
                              <div className="font-extrabold text-sm">{cat.name}</div>
                              <div className="text-[11px] text-slate-400">
                                {cat.type === 'income' ? 'Categoría de Ingreso' : 'Categoría de Gasto'}
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() => handleToggleCategoryActive(cat.id)}
                            className={`apple-pill text-xs font-bold px-3 py-1.5 rounded-xl ${
                              cat.active
                                ? 'text-emerald-600 dark:text-emerald-300'
                                : 'text-slate-500'
                            }`}
                          >
                            {cat.active ? 'Activa' : 'Inactiva'}
                          </button>
                        </div>

                        {cat.type !== 'income' && (
                          <>
                            <div className="flex items-center justify-between text-xs gap-2">
                              <span className="text-slate-500 dark:text-slate-400 font-medium">Límite ({selectedMonth}):</span>
                              <input
                                type="number"
                                min="0"
                                value={cat.budget}
                                onChange={(e) => handleUpdateCategoryBudget(cat.id, e.target.value)}
                                className="w-32 px-3 py-1.5 text-right font-bold rounded-xl glass-input outline-none"
                              />
                            </div>
                            {cat.budget > 0 && (
                              <div>
                                <div className="flex justify-between text-[11px] mb-1.5">
                                  <span className="font-medium">Gastado: {formatMoney(spent, state.currency)}</span>
                                  <span className={pct >= 100 ? 'text-rose-500 font-extrabold' : pct >= 80 ? 'text-amber-500 font-bold' : 'text-slate-400'}>
                                    {pct}% {pct >= 100 ? '(Excedido)' : pct >= 80 ? '(Alerta)' : ''}
                                  </span>
                                </div>
                                <div className="w-full h-2 bg-slate-900/10 dark:bg-white/10 rounded-full overflow-hidden">
                                  <div
                                    style={{ width: `${Math.min(pct, 100)}%` }}
                                    className={`h-full rounded-full transition-all duration-500 ${
                                      pct >= 100
                                        ? 'bg-gradient-to-r from-rose-500 to-pink-500'
                                        : pct >= 80
                                        ? 'bg-gradient-to-r from-amber-500 to-orange-400'
                                        : 'bg-gradient-to-r from-emerald-500 to-teal-400'
                                    }`}
                                  />
                                </div>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'pro' && (
              <ProFeaturesPanel
                currency={state.currency}
                rules={state.rules}
                setRules={(fn) => setState((prev) => ({ ...prev, rules: typeof fn === 'function' ? fn(prev.rules) : fn }))}
                goals={state.goals}
                setGoals={(fn) => setState((prev) => ({ ...prev, goals: typeof fn === 'function' ? fn(prev.goals) : fn }))}
                recurring={state.recurring}
                categories={state.categories}
                currentBalance={dashboardStats.balance}
                monthExpenses={monthExpenses}
                onToast={showToast}
              />
            )}

            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div className="apple-surface p-6 rounded-3xl space-y-4">
                  <div>
                    <h2 className="text-lg font-extrabold">Movimientos Fijos / Recurrentes</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Guarda tus ingresos o gastos habituales y regístralos en un clic con la fecha de hoy.
                    </p>
                  </div>

                  <form onSubmit={handleAddRecurring} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
                    <select
                      value={recType}
                      onChange={(e) => setRecType(e.target.value)}
                      className="px-3 py-2.5 text-xs font-semibold rounded-xl glass-input outline-none"
                    >
                      <option value="expense" className="bg-white dark:bg-slate-900">Gasto (−)</option>
                      <option value="income" className="bg-white dark:bg-slate-900">Ingreso (+)</option>
                    </select>
                    <input
                      type="number"
                      min="1"
                      placeholder="Monto"
                      value={recAmount}
                      onChange={(e) => setRecAmount(e.target.value)}
                      className="px-3 py-2.5 text-xs font-bold rounded-xl glass-input outline-none"
                    />
                    <select
                      value={recCat}
                      onChange={(e) => setRecCat(e.target.value)}
                      className="px-3 py-2.5 text-xs font-semibold rounded-xl glass-input outline-none"
                    >
                      {state.categories.filter((c) => c.active).map((c) => (
                        <option key={c.id} value={c.id} className="bg-white dark:bg-slate-900">{c.icon} {c.name}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      placeholder="Descripción (ej. Gimnasio)"
                      value={recDesc}
                      onChange={(e) => setRecDesc(e.target.value)}
                      className="lg:col-span-2 px-3.5 py-2.5 text-xs rounded-xl glass-input outline-none"
                    />
                    <button
                      type="submit"
                      className="apple-btn-primary px-4 py-2.5 text-xs font-bold rounded-xl text-white"
                    >
                      Guardar plantilla
                    </button>
                  </form>

                  <div className="space-y-2.5">
                    {state.recurring.length === 0 ? (
                      <p className="text-xs text-slate-400 py-4">Aún no tienes plantillas recurrentes.</p>
                    ) : (
                      state.recurring.map((rec) => {
                        const cat = categoryMap[rec.categoryId] || { icon: '📌', name: 'Otros', color: '#64748b' };
                        return (
                          <div key={rec.id} className="apple-pill p-3.5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span
                                className="w-10 h-10 rounded-2xl flex items-center justify-center text-lg"
                                style={{ backgroundColor: `${cat.color}22` }}
                              >
                                {cat.icon}
                              </span>
                              <div>
                                <div className="text-sm font-bold">{rec.description}</div>
                                <div className="text-xs text-slate-400">{cat.name} · {rec.frequency}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className={`text-sm font-extrabold ${rec.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                                {rec.type === 'income' ? '+' : '−'}{formatMoney(rec.amount, state.currency)}
                              </span>
                              <button
                                onClick={() => handleApplyRecurring(rec)}
                                className="apple-pill px-3.5 py-1.5 text-xs font-bold rounded-xl !bg-gradient-to-r from-emerald-500 to-teal-600 text-white !border-white/30"
                              >
                                Registrar hoy
                              </button>
                              <button
                                onClick={() => setState((prev) => ({ ...prev, recurring: prev.recurring.filter((r) => r.id !== rec.id) }))}
                                className="apple-pill px-2.5 py-1 text-xs font-bold rounded-xl text-rose-500"
                              >
                                Quitar
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                <div className="apple-surface p-6 rounded-3xl space-y-4">
                  <div>
                    <h2 className="text-lg font-extrabold">Respaldo y Portabilidad</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Tus datos y la configuración personalizada de <strong>FineGLASS</strong> viven en tu navegador (<code>localStorage</code>). Usa JSON para transferir tus registros entre PC y Android.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={exportCSV}
                      className="apple-pill px-4 py-2.5 text-xs font-bold rounded-xl !bg-slate-900 dark:!bg-white text-white dark:text-slate-900"
                    >
                      📥 Exportar CSV (Excel)
                    </button>
                    <button
                      onClick={exportJSON}
                      className="apple-pill px-4 py-2.5 text-xs font-bold rounded-xl"
                    >
                      💾 Descargar respaldo JSON
                    </button>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="apple-pill px-4 py-2.5 text-xs font-bold rounded-xl"
                    >
                      📤 Restaurar desde JSON
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".json"
                      onChange={handleImportJSON}
                      className="hidden"
                    />
                  </div>

                  <div className="pt-4 border-t border-slate-200/50 dark:border-white/10 flex flex-wrap gap-3">
                    <button
                      onClick={handleLoadDemo}
                      className="apple-pill px-4 py-2 text-xs font-bold rounded-xl text-blue-600 dark:text-sky-300"
                    >
                      🔄 Cargar datos de ejemplo
                    </button>
                    <button
                      onClick={handleResetAll}
                      className="apple-pill px-4 py-2 text-xs font-bold rounded-xl text-rose-600 dark:text-rose-300"
                    >
                      🗑️ Borrar todos los datos
                    </button>
                  </div>
                </div>
              </div>
            )}
          </main>

          <TransactionModal
            isOpen={modalOpen}
            onClose={() => { setModalOpen(false); setEditingTx(null); }}
            onSave={handleSaveTransaction}
            categories={state.categories}
            rules={state.rules}
            existingTransactions={state.transactions}
            initialData={editingTx}
            currency={state.currency}
          />

          {toast && (
            <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 apple-surface px-4 py-3 rounded-2xl shadow-2xl border border-emerald-500/35 flex items-center gap-2 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
              <span>{toast}</span>
            </div>
          )}
        </div>
      );
    }

    ReactDOM.createRoot(document.getElementById('root')).render(<App />);
  </script>
</body>
</html>
