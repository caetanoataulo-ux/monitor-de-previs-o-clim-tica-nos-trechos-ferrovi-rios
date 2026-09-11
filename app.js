// ═══════════════════════════════════════════════════════════════
// DATA — TRECHOS DA MALHA PAULISTA
// ═══════════════════════════════════════════════════════════════
const TRECHOS = [
  { linha:"Santos - Serra",   patioA:"Perequê (ZPG)",           patioB:"Vila Natal (ZZV)",        kmA:125.025, kmB:122.000, km:3.025,  lat:-23.887, lon:-46.429 },
  { linha:"Santos - Serra",   patioA:"Vila Natal (ZZV)",         patioB:"Gladson Moraes (ZGM)",    kmA:122.000, kmB:115.000, km:7.000,  lat:-23.875, lon:-46.360 },
  { linha:"Santos - Serra",   patioA:"Gladson Moraes (ZGM)",     patioB:"Paratinga (ZPT)",         kmA:115.000, kmB:106.504, km:8.496,  lat:-23.910, lon:-46.370 },
  { linha:"Santos - Serra",   patioA:"Paratinga (ZPT)",          patioB:"Acaraú (ZWU)",            kmA:106.504, kmB:102.100, km:4.404,  lat:-23.930, lon:-46.380 },
  { linha:"Santos - Serra",   patioA:"Acaraú (ZWU)",             patioB:"Pai Matias (ZXW)",        kmA:102.100, kmB:83.657,  km:18.443, lat:-23.940, lon:-46.400 },
  { linha:"Santos - Serra",   patioA:"Pai Matias (ZXW)",         patioB:"Eng. Ferraz (ZEZ)",       kmA:83.657,  kmB:75.220,  km:8.437,  lat:-23.760, lon:-46.530 },
  { linha:"Santos - Serra",   patioA:"Eng. Ferraz (ZEZ)",        patioB:"Evangelista de Souza (ZEV)", kmA:75.220, kmB:65.860, km:9.360, lat:-23.690, lon:-46.610 },
  { linha:"Mairinque - Santos", patioA:"Evangelista de Souza (ZEV)", patioB:"Represa Billings (ZRB)", kmA:158.997, kmB:149.600, km:9.397, lat:-23.700, lon:-46.630 },
  { linha:"Mairinque - Santos", patioA:"Represa Billings (ZRB)",  patioB:"Eng. Marsilac (ZEJ)",    kmA:149.600, kmB:146.779, km:2.821,  lat:-23.810, lon:-46.680 },
  { linha:"Mairinque - Santos", patioA:"Eng. Marsilac (ZEJ)",     patioB:"Embu-Guaçu (ZEM)",       kmA:146.779, kmB:133.571, km:13.208, lat:-23.830, lon:-46.750 },
  { linha:"Mairinque - Santos", patioA:"Embu-Guaçu (ZEM)",        patioB:"Itaquaciara (ZYQ)",      kmA:133.571, kmB:123.910, km:9.661,  lat:-23.820, lon:-46.830 },
  { linha:"Mairinque - Santos", patioA:"Itaquaciara (ZYQ)",       patioB:"Aldeinha (ZWI)",          kmA:123.910, kmB:119.521, km:4.389,  lat:-23.790, lon:-46.870 },
  { linha:"Mairinque - Santos", patioA:"Aldeinha (ZWI)",          patioB:"Parada de Linfa (ZLU)",   kmA:119.521, kmB:108.764, km:10.757, lat:-23.720, lon:-46.970 },
  { linha:"Mairinque - Santos", patioA:"Parada de Linfa (ZLU)",   patioB:"Caucaia do Alto (ZKW)",   kmA:108.764, kmB:100.369, km:8.395,  lat:-23.620, lon:-47.060 },
  { linha:"Mairinque - Santos", patioA:"Caucaia do Alto (ZKW)",   patioB:"Parada do Carmo (ZWW)",   kmA:100.369, kmB:87.951,  km:12.418, lat:-23.540, lon:-47.110 },
  { linha:"Mairinque - Santos", patioA:"Parada do Carmo (ZWW)",   patioB:"Canguera (ZKE)",          kmA:87.951,  kmB:76.200,  km:11.751, lat:-23.530, lon:-47.190 },
  { linha:"Mairinque - Campinas", patioA:"Canguera (ZKE)",        patioB:"Guaianã (ZGA)",           kmA:146.833, kmB:148.434, km:1.601,  lat:-23.530, lon:-47.200 },
  { linha:"Mairinque - Campinas", patioA:"Guaianã (ZGA)",         patioB:"Pantojo Santista (ZPS)",  kmA:148.434, kmB:157.790, km:9.356,  lat:-23.530, lon:-47.230 },
  { linha:"Mairinque - Campinas", patioA:"Pantojo Santista (ZPS)",patioB:"Capricórnio (ZCX)",       kmA:157.790, kmB:161.233, km:3.443,  lat:-23.520, lon:-47.290 },
  { linha:"Mairinque - Campinas", patioA:"Capricórnio (ZCX)",     patioB:"Eng. Acrisio (ZER)",      kmA:161.233, kmB:166.755, km:5.522,  lat:-23.510, lon:-47.330 },
  { linha:"Mairinque - Campinas", patioA:"Eng. Acrisio (ZER)",    patioB:"Dona Catarina (ZDI)",     kmA:166.755, kmB:174.062, km:7.307,  lat:-23.480, lon:-47.380 },
  { linha:"Mairinque - Campinas", patioA:"Dona Catarina (ZDI)",   patioB:"Botuxim (ZDY)",           kmA:174.062, kmB:180.738, km:6.676,  lat:-23.400, lon:-47.390 },
  { linha:"Mairinque - Campinas", patioA:"Botuxim (ZDY)",         patioB:"Pirapitingui (ZXP)",      kmA:180.738, kmB:186.143, km:5.405,  lat:-23.310, lon:-47.380 },
  { linha:"Mairinque - Campinas", patioA:"Pirapitingui (ZXP)",    patioB:"Convenção (ZFY)",         kmA:186.143, kmB:194.386, km:8.243,  lat:-23.280, lon:-47.340 },
  { linha:"Mairinque - Campinas", patioA:"Convenção (ZFY)",       patioB:"Itu (ZYU)",               kmA:194.386, kmB:202.484, km:8.098,  lat:-23.270, lon:-47.300 },
  { linha:"Mairinque - Campinas", patioA:"Itu (ZYU)",             patioB:"Salto (ZST)",             kmA:202.484, kmB:211.168, km:8.684,  lat:-23.260, lon:-47.240 },
  { linha:"Mairinque - Campinas", patioA:"Salto (ZST)",           patioB:"Pimenta (ZXI)",           kmA:211.168, kmB:217.000, km:5.831,  lat:-23.230, lon:-47.160 },
  { linha:"Mairinque - Campinas", patioA:"Pimenta (ZXI)",         patioB:"Itaici (ZIC)",            kmA:217.000, kmB:224.000, km:7.000,  lat:-23.170, lon:-47.090 },
  { linha:"Mairinque - Campinas", patioA:"Itaici (ZIC)",          patioB:"Viracopos (ZVK)",         kmA:224.000, kmB:235.331, km:11.331, lat:-23.050, lon:-47.050 },
  { linha:"Mairinque - Campinas", patioA:"Viracopos (ZVK)",       patioB:"Descampado (ZDS)",        kmA:235.331, kmB:242.270, km:6.939,  lat:-22.980, lon:-47.030 },
  { linha:"Mairinque - Campinas", patioA:"Descampado (ZDS)",      patioB:"Boa Vista Nova (ZBL)",    kmA:242.270, kmB:256.650, km:14.380, lat:-22.910, lon:-47.010 },
  { linha:"Tronco Paulista",  patioA:"Boa Vista Nova (ZBL)",      patioB:"Limeira (ZLI)",           kmA:95.000,  kmB:105.459, km:10.459, lat:-22.820, lon:-47.300 },
  { linha:"Tronco Paulista",  patioA:"Limeira (ZLI)",             patioB:"Cordeirópolis (ZCD)",     kmA:105.459, kmB:116.965, km:11.506, lat:-22.530, lon:-47.440 },
  { linha:"Tronco Paulista",  patioA:"Cordeirópolis (ZCD)",       patioB:"Santa Gertrudes (ZSQ)",   kmA:116.965, kmB:125.992, km:9.027,  lat:-22.470, lon:-47.540 },
  { linha:"Tronco Paulista",  patioA:"Santa Gertrudes (ZSQ)",     patioB:"Rio Claro Novo (ZRX)",    kmA:125.992, kmB:131.888, km:5.896,  lat:-22.430, lon:-47.560 },
  { linha:"Tronco Paulista",  patioA:"Rio Claro Novo (ZRX)",      patioB:"Itirapina (ZIQ)",         kmA:131.888, kmB:174.370, km:42.482, lat:-22.300, lon:-47.690 },
  { linha:"Tronco Norte",     patioA:"Itirapina (ZIQ)",           patioB:"São Carlos (ZSK)",        kmA:174.370, kmB:206.308, km:31.938, lat:-21.990, lon:-47.880 },
  { linha:"Tronco Norte",     patioA:"São Carlos (ZSK)",          patioB:"Araraquara (ZAR)",        kmA:206.308, kmB:253.764, km:47.456, lat:-21.790, lon:-48.170 },
];

const BAR_COLORS = {
  "Santos - Serra":       "#e05252",
  "Mairinque - Santos":   "#F78344",
  "Mairinque - Campinas": "#32A6E6",
  "Tronco Paulista":      "#1E9F7F",
  "Tronco Norte":         "#7FE06C",
};

const RISCO_COR = { critico:'#e05252', alto:'#F78344', medio:'#e8b800', baixo:'#1E9F7F' };

// ═══════════════════════════════════════════════════════════════
// ESTADO GLOBAL
// ═══════════════════════════════════════════════════════════════
let DATA = [];
let filtroAtivo = 'todos';
let ultimaAtualizacao = null;
let mapInstance = null;
let mapFullInstance = null;
let mapLayers = [];
let mapFullLayers = [];

// ═══════════════════════════════════════════════════════════════
// FALLBACK
// ═══════════════════════════════════════════════════════════════
const FALLBACK = [
  {chuva:52.0,vento:35,umidade:96},{chuva:48.0,vento:33,umidade:95},
  {chuva:44.0,vento:30,umidade:93},{chuva:40.0,vento:28,umidade:92},
  {chuva:36.0,vento:26,umidade:90},{chuva:22.0,vento:20,umidade:84},
  {chuva:18.0,vento:18,umidade:82},
  {chuva:14.0,vento:16,umidade:80},{chuva:10.0,vento:14,umidade:78},
  {chuva:12.0,vento:15,umidade:79},{chuva:9.0, vento:13,umidade:76},
  {chuva:8.0, vento:12,umidade:74},{chuva:7.0, vento:12,umidade:72},
  {chuva:6.0, vento:11,umidade:70},{chuva:5.0, vento:10,umidade:68},
  {chuva:4.0, vento:10,umidade:66},
  {chuva:4.0, vento:10,umidade:65},{chuva:5.0, vento:11,umidade:66},
  {chuva:4.0, vento:10,umidade:64},{chuva:3.5, vento:10,umidade:63},
  {chuva:3.0, vento:9, umidade:62},{chuva:3.0, vento:9, umidade:61},
  {chuva:2.5, vento:9, umidade:60},{chuva:2.5, vento:8, umidade:59},
  {chuva:2.0, vento:8, umidade:58},{chuva:2.0, vento:8, umidade:57},
  {chuva:2.0, vento:8, umidade:56},{chuva:1.5, vento:7, umidade:55},
  {chuva:1.5, vento:7, umidade:54},{chuva:1.0, vento:7, umidade:53},
  {chuva:1.0, vento:6, umidade:52},
  {chuva:3.0, vento:9, umidade:60},{chuva:2.5, vento:8, umidade:58},
  {chuva:2.0, vento:8, umidade:56},{chuva:2.0, vento:7, umidade:55},
  {chuva:4.0, vento:10,umidade:62},
  {chuva:3.5, vento:9, umidade:60},{chuva:3.0, vento:9, umidade:58},
];

// ═══════════════════════════════════════════════════════════════
// LÓGICA DE RISCO
// ═══════════════════════════════════════════════════════════════
function calcularRisco(chuva, vento, umidade) {
  const ameacas = [];
  if (chuva >= 50)      ameacas.push("Chuva torrencial");
  else if (chuva >= 25) ameacas.push("Chuva forte");
  else if (chuva >= 10) ameacas.push("Chuva moderada");
  if (vento >= 60)      ameacas.push("Vento forte");
  else if (vento >= 40) ameacas.push("Vento moderado");
  if (umidade >= 90)    ameacas.push("Solo saturado");
  else if (umidade >= 75) ameacas.push("Solo úmido");

  let score = 0;
  if (chuva >= 50) score += 3; else if (chuva >= 25) score += 2; else if (chuva >= 10) score += 1;
  if (vento >= 60) score += 2; else if (vento >= 40) score += 1;
  if (umidade >= 90) score += 2; else if (umidade >= 75) score += 1;

  const nivel = score >= 5 ? "critico" : score >= 3 ? "alto" : score >= 1 ? "medio" : "baixo";
  return { nivel, ameaca: ameacas.length ? ameacas.join(" + ") : "Condições normais", score };
}

// ═══════════════════════════════════════════════════════════════
// API
// ═══════════════════════════════════════════════════════════════
async function comLimiteDeConcorrencia(items, worker, limite = 5) {
  const resultados = new Array(items.length);
  let indice = 0;
  async function proximo() {
    while (indice < items.length) {
      const i = indice++;
      try {
        resultados[i] = { status: 'fulfilled', value: await worker(items[i]) };
      } catch (err) {
        resultados[i] = { status: 'rejected', reason: err };
      }
    }
  }
  await Promise.all(Array.from({ length: limite }, proximo));
  return resultados;
}
async function buscarDadosClimaticos(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=precipitation,windspeed_10m,relativehumidity_2m,temperature_2m,weathercode&timezone=America%2FSao_Paulo&forecast_days=1`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const resp = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const json = await resp.json();
    return {
      chuva:       json.current.precipitation       ?? 0,
      vento:       json.current.windspeed_10m       ?? 0,
      umidade:     json.current.relativehumidity_2m ?? 0,
      temperatura: json.current.temperature_2m      ?? null,
      weathercode: json.current.weathercode         ?? 0,
      aoVivo: true,
    };
  } catch (err) {
    clearTimeout(timeout);
    throw err;
  }
}

function weatherCodeToDesc(code) {
  if (code === 0) return { desc: "Céu limpo", icon: "☀️" };
  if (code <= 3)  return { desc: "Parcialmente nublado", icon: "⛅" };
  if (code <= 49) return { desc: "Neblina", icon: "🌫️" };
  if (code <= 59) return { desc: "Garoa", icon: "🌦️" };
  if (code <= 69) return { desc: "Chuva moderada", icon: "🌧️" };
  if (code <= 79) return { desc: "Neve", icon: "❄️" };
  if (code <= 84) return { desc: "Chuva forte", icon: "🌧️" };
  return { desc: "Tempestade", icon: "⛈️" };
}

async function carregarDados() {
  document.getElementById('loading').classList.remove('hidden');
  const btn = document.getElementById('btn-refresh');
  btn.disabled = true;
  btn.textContent = '↻ Atualizando...';

  const resultados = await comLimiteDeConcorrencia(
  TRECHOS,
  t => buscarDadosClimaticos(t.lat, t.lon),
  5
);

  const sucessos = resultados.filter(r => r.status === 'fulfilled').length;
  const usandoFallback = sucessos === 0;

  DATA = TRECHOS.map((t, i) => {
    const res = resultados[i];
    const dados = res.status === 'fulfilled'
      ? { ...res.value, aoVivo: true }
      : { ...FALLBACK[i], aoVivo: false };
    const { chuva, vento, umidade, aoVivo, temperatura, weathercode } = dados;
    const { nivel, ameaca } = calcularRisco(chuva, vento, umidade);
    return { ...t, risco: nivel, ameaca, chuva: Math.round(chuva*10)/10, vento: Math.round(vento), umidade, temperatura: temperatura ?? null, weathercode: weathercode ?? 0, fontes: aoVivo ? ["Open-Meteo"] : ["Fallback"], aoVivo };
  });

  ultimaAtualizacao = new Date();
  document.getElementById('loading').classList.add('hidden');
  btn.disabled = false;
  btn.textContent = '↻ Atualizar dados';
  document.getElementById('sidebar-update').textContent =
    ultimaAtualizacao.toLocaleString('pt-BR', { hour:'2-digit', minute:'2-digit', day:'2-digit', month:'2-digit', year:'numeric' }).replace(',','');
  document.getElementById('sidebar-status').textContent = usandoFallback ? 'Modo offline' : 'Sistema operacional';

  renderTudo();
}

// ═══════════════════════════════════════════════════════════════
// RENDER
// ═══════════════════════════════════════════════════════════════
function renderTudo() {
  renderMetrics();
  renderGauge();
  renderWeather();
  renderDashAlertas();
  renderAllAlertas();
  renderTabela();
  renderBars();
  renderMapa();
}

function renderMetrics() {
  const critico = DATA.filter(d => d.risco === 'critico').length;
  const alertas = DATA.filter(d => d.risco === 'critico' || d.risco === 'alto').length;
  document.getElementById('m-critico').textContent = critico;
  document.getElementById('m-alertas').textContent = alertas;

}

function renderGauge() {
  const scores = DATA.map(d => {
    const { score } = calcularRisco(d.chuva, d.vento, d.umidade);
    return score;
  });
  const maxPossivel = 7;
  const avgScore = scores.reduce((a,b) => a+b, 0) / scores.length;
  const pct = Math.round((avgScore / maxPossivel) * 100);

  const nivel = pct >= 70 ? 'CRÍTICO' : pct >= 45 ? 'ALTO' : pct >= 20 ? 'MÉDIO' : 'BAIXO';
  const cor   = pct >= 70 ? '#e05252' : pct >= 45 ? '#F78344' : pct >= 20 ? '#e8b800' : '#1E9F7F';

  document.getElementById('gauge-pct').textContent   = pct + '%';
  document.getElementById('gauge-level').textContent = nivel;
  document.getElementById('gauge-level').style.color = cor;

  // Semicircle arc: total length ~251.2 for r=80 half-circle
  const totalLen = 251.2;
  const offset = totalLen - (pct / 100) * totalLen;
  const arc = document.getElementById('gauge-arc');
  arc.style.stroke = cor;
  arc.style.strokeDashoffset = offset;
  arc.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1), stroke .4s';

  document.getElementById('gauge-delta').innerHTML =
    `↑ ${Math.round(avgScore * 10) / 10} pts de risco médio nos 37 trechos`;
}

function renderWeather() {
  // Usa os dados do trecho de São Paulo (índice 7 - Evangelista de Souza, próximo da capital)
  const ref = DATA[7];
  if (!ref) return;
  const { desc, icon } = weatherCodeToDesc(ref.weathercode);
  if (ref.temperatura !== null) document.getElementById('w-temp').textContent = Math.round(ref.temperatura);
  document.getElementById('w-desc').textContent   = desc;
  document.getElementById('weather-icon').textContent = icon;
  document.getElementById('w-rain').textContent   = ref.chuva;
  document.getElementById('w-wind').textContent   = ref.vento;
  document.getElementById('w-hum').textContent    = ref.umidade;
}

function renderDashAlertas() {
  const ativos = DATA.filter(d => d.risco === 'critico' || d.risco === 'alto').slice(0, 4);
  const el = document.getElementById('dash-alertas');
  if (ativos.length === 0) {
    el.innerHTML = `<div style="padding:16px;text-align:center;color:var(--green);font-size:13px;">✅ Nenhum alerta ativo. Todos os trechos em condições normais.</div>`;
    return;
  }
  const now = new Date();
  el.innerHTML = ativos.map(d => `
    <div class="alert-item">
      <div class="alert-dot ${d.risco}">${d.risco === 'critico' ? '🚨' : '⚠️'}</div>
      <div class="alert-body-text">
        <div class="alert-name">${d.ameaca}</div>
        <div class="alert-meta">KM ${d.kmA.toFixed(0)} · ${d.patioA.replace(/ \(Z.+\)/,'')} → ${d.patioB.replace(/ \(Z.+\)/,'')}</div>
      </div>
      <div class="alert-time">${now.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</div>
    </div>
  `).join('');
}

function renderAllAlertas() {
  const ativos = DATA.filter(d => d.risco === 'critico' || d.risco === 'alto' || d.risco === 'medio');
  const el = document.getElementById('all-alertas');
  if (ativos.length === 0) {
    el.innerHTML = `<div style="padding:16px;color:var(--green);">✅ Nenhum alerta ativo.</div>`;
    return;
  }
  const now = new Date();
  el.innerHTML = ativos.map(d => `
    <div class="alert-item">
      <div class="alert-dot ${d.risco}">${d.risco === 'critico' ? '🚨' : d.risco === 'alto' ? '⚠️' : '⚡'}</div>
      <div class="alert-body-text">
        <div class="alert-name">${d.linha} — ${d.patioA.replace(/ \(Z.+\)/,'')} → ${d.patioB.replace(/ \(Z.+\)/,'')}</div>
        <div class="alert-meta">
          <span class="pill ${d.risco}" style="font-size:9px;padding:1px 7px;margin-right:6px;">${d.risco.toUpperCase()}</span>
          ${d.ameaca} · 🌧 ${d.chuva} mm/h · 💨 ${d.vento} km/h · 💧 ${d.umidade}%
        </div>
      </div>
      <div class="alert-time">${now.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</div>
    </div>
  `).join('');
}

function renderTabela() {
  const lista = filtroAtivo === 'todos' ? DATA : DATA.filter(d => d.risco === filtroAtivo);
  document.getElementById('filter-count').textContent = `${lista.length} trecho${lista.length !== 1 ? 's' : ''}`;
  document.getElementById('tabela').innerHTML = lista.map(d => {
    const cor = BAR_COLORS[d.linha] || '#888';
    return `<tr>
      <td><span class="linha-tag" style="background:${cor}22;color:${cor};border:1px solid ${cor}44;">${d.linha}</span></td>
      <td style="font-size:12px;color:var(--text2);">${d.patioA}</td>
      <td style="font-size:12px;color:var(--text2);">${d.patioB}</td>
      <td class="km-val">${d.kmA.toFixed(3)}</td>
      <td class="km-val">${d.kmB.toFixed(3)}</td>
      <td class="km-val">${d.km.toFixed(1)} km</td>
      <td><span class="pill ${d.risco}">${d.risco.toUpperCase()}</span></td>
      <td style="font-size:12px;">${d.ameaca}</td>
      <td style="font-family:var(--mono);font-size:12px;">${d.chuva > 0 ? d.chuva + ' mm/h' : '—'}</td>
      <td style="font-family:var(--mono);font-size:12px;">${d.vento > 0 ? d.vento + ' km/h' : '—'}</td>
      <td style="font-family:var(--mono);font-size:12px;">${d.umidade}%</td>
      <td>${d.fontes.map(f => `<span class="tag">${f}</span>`).join('')}
        ${d.aoVivo ? '<span class="tag" style="color:var(--green);border-color:var(--green-border);">ao vivo</span>' : ''}
      </td>
    </tr>`;
  }).join('');
}

function filtrar(tipo, el) {
  filtroAtivo = tipo;
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.className = 'filter-btn';
  });
  el.classList.add('active');
  if (tipo !== 'todos') el.classList.add('f-' + tipo);
  renderTabela();
}

function renderBars() {
  const porLinha = {};
  DATA.forEach(d => {
    if (!porLinha[d.linha]) porLinha[d.linha] = { km: 0, riscos: [], n: 0 };
    porLinha[d.linha].km += d.km;
    porLinha[d.linha].riscos.push(d.risco);
    porLinha[d.linha].n++;
  });
  const maxTotal = Math.max(...Object.values(porLinha).map(v => v.km));
  const prioridade = { critico:4, alto:3, medio:2, baixo:1 };
  document.getElementById('bars').innerHTML = Object.entries(porLinha).map(([linha, v]) => {
    const piorRisco = v.riscos.reduce((a,b) => prioridade[a]>=prioridade[b]?a:b);
    const cor = BAR_COLORS[linha] || '#888';
    return `<div class="bar-item">
      <div class="bar-label">${linha}<span class="bar-sub">${v.n} trechos</span></div>
      <div class="bar-track">
        <div class="bar-fill" data-w="${Math.round(v.km/maxTotal*100)}" style="background:${cor};"></div>
      </div>
      <div class="bar-km">${v.km.toFixed(0)} km</div>
      <div class="bar-risk ${piorRisco}">${piorRisco.charAt(0).toUpperCase()+piorRisco.slice(1)}</div>
    </div>`;
  }).join('');
  setTimeout(() => {
    document.querySelectorAll('.bar-fill').forEach(el => { el.style.width = el.dataset.w + '%'; });
  }, 100);
}

// ═══════════════════════════════════════════════════════════════
// LEAFLET MAP
// ═══════════════════════════════════════════════════════════════
// Chave gratuita pra tiles do mapa (CARTO passou a exigir a partir de ago/2026)
// Pegue a sua em: https://carto.com/basemaps/apikey/
const CARTO_API_KEY = 'cb1_3hhs_1_42002ea0ddb4ad1ceae9df2b';

function buildMap(containerId) {
  const map = L.map(containerId, {
    center: [-23.2, -47.2],
    zoom: 8,
    zoomControl: true,
    attributionControl: false,
  });

  L.tileLayer(`https://{s}.basemaps.cartocdn.com/rastertiles/light_all/{z}/{x}/{y}{r}.png?key=${CARTO_API_KEY}`, {
    maxZoom: 18,
    subdomains: 'abcd',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, &copy; <a href="https://carto.com/attributions">CARTO</a>',
}).addTo(map);

  return map;
}

function addLayersToMap(map, layersArr) {
  // Limpa layers anteriores
  layersArr.forEach(l => map.removeLayer(l));
  layersArr.length = 0;

  DATA.forEach(d => {
    const cor = RISCO_COR[d.risco] || '#888';
    const linCor = BAR_COLORS[d.linha] || '#888';

    // Polilinha do trecho (simplificada: ponto A → ponto B usando lat/lon direta)
    // Como temos só o centróide, vamos desenhar um círculo no ponto e uma linha curta
    const circle = L.circleMarker([d.lat, d.lon], {
      radius: d.risco === 'critico' ? 11 : d.risco === 'alto' ? 8 : 6,
      fillColor: cor,
      color: '#fff',
      weight: 2,
      opacity: 1,
      fillOpacity: 0.9,
    }).addTo(map);

    const popupContent = `
      <div style="font-family:'Barlow',sans-serif;min-width:200px;">
        <div style="font-family:'DM Mono',monospace;font-size:10px;color:#888;text-transform:uppercase;margin-bottom:4px;">${d.linha}</div>
        <div style="font-size:14px;font-weight:700;margin-bottom:6px;">${d.patioA.replace(/ \(Z.+\)/,'')} → ${d.patioB.replace(/ \(Z.+\)/,'')}</div>
        <div style="display:inline-block;font-family:'DM Mono',monospace;font-size:11px;font-weight:700;padding:2px 10px;border-radius:12px;background:${cor};color:#fff;margin-bottom:8px;">${d.risco.toUpperCase()}</div>
        <div style="font-size:12px;color:#555;margin-bottom:6px;">${d.ameaca}</div>
        <div style="display:flex;gap:12px;font-size:12px;color:#333;">
          <span>🌧 ${d.chuva} mm/h</span>
          <span>💨 ${d.vento} km/h</span>
          <span>💧 ${d.umidade}%</span>
        </div>
        <div style="font-family:'DM Mono',monospace;font-size:10px;color:#aaa;margin-top:6px;">KM ${d.kmA.toFixed(3)} → ${d.kmB.toFixed(3)} · ${d.km.toFixed(1)} km</div>
      </div>
    `;
    circle.bindPopup(popupContent, { maxWidth: 280 });
    layersArr.push(circle);
  });

  // Desenha polylines conectando os pátios por linha
  const porLinha = {};
  DATA.forEach(d => {
    if (!porLinha[d.linha]) porLinha[d.linha] = [];
    porLinha[d.linha].push(d);
  });

  Object.entries(porLinha).forEach(([linha, trechos]) => {
    const cor = BAR_COLORS[linha] || '#888';
    const pts = [];
    trechos.forEach(d => { pts.push([d.lat, d.lon]); });
    const poly = L.polyline(pts, {
      color: cor,
      weight: 4,
      opacity: 0.7,
    }).addTo(map);
    layersArr.push(poly);
  });
}

function renderMapa() {
  // Dashboard map
  if (!mapInstance) {
    mapInstance = buildMap('risk-map');
  }
  if (DATA.length > 0) addLayersToMap(mapInstance, mapLayers);

  // Full map
  if (!mapFullInstance) {
    const el = document.getElementById('risk-map-full');
    if (el) {
      mapFullInstance = buildMap('risk-map-full');
    }
  }
  if (mapFullInstance && DATA.length > 0) addLayersToMap(mapFullInstance, mapFullLayers);
}

// ═══════════════════════════════════════════════════════════════
// CONSULTAS — busca sob demanda por trecho + variáveis
// ═══════════════════════════════════════════════════════════════
const VAR_META = {
  chuva:       { label: 'Chuva',       unit: 'mm',   campo: 'precipitation',       color: '#32A6E6' },
  vento:       { label: 'Vento',       unit: 'km/h', campo: 'windspeed_10m',       color: '#F78344' },
  temperatura: { label: 'Temperatura', unit: '°C',   campo: 'temperature_2m',      color: '#e8b800' },
  umidade:     { label: 'Umidade',     unit: '%',    campo: 'relativehumidity_2m', color: '#1E9F7F' },
};

function popularSelectConsulta() {
  const sel = document.getElementById('consulta-trecho');
  if (!sel) return;
  const porLinha = {};
  TRECHOS.forEach((t, i) => {
    if (!porLinha[t.linha]) porLinha[t.linha] = [];
    porLinha[t.linha].push(i);
  });
  sel.innerHTML = Object.entries(porLinha).map(([linha, idxs]) => `
    <optgroup label="${linha}">
      ${idxs.map(i => {
        const t = TRECHOS[i];
        return `<option value="${i}">${t.patioA} → ${t.patioB}</option>`;
      }).join('')}
    </optgroup>
  `).join('');
}

async function buscarConsultaClimatica(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=precipitation,windspeed_10m,relativehumidity_2m,temperature_2m&forecast_days=4&timezone=America%2FSao_Paulo`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const resp = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.json();
  } catch (err) {
    clearTimeout(timeout);
    throw err;
  }
}

async function executarConsulta() {
  const sel = document.getElementById('consulta-trecho');
  const idx = parseInt(sel.value, 10);
  const trecho = TRECHOS[idx];
  const varsMarcadas = Array.from(document.querySelectorAll('#consulta-vars input:checked')).map(el => el.value);

  const resultCard = document.getElementById('consulta-resultado');
  const vazioCard = document.getElementById('consulta-vazio');
  const btn = document.getElementById('btn-consultar');

  if (varsMarcadas.length === 0) {
    alert('Selecione ao menos uma variável climática.');
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Consultando...';

  try {
    const json = await buscarConsultaClimatica(trecho.lat, trecho.lon);
    document.getElementById('consulta-resultado-titulo').textContent =
      `${trecho.patioA} → ${trecho.patioB} · ${trecho.linha}`;
    renderGraficoConsulta(json.hourly, varsMarcadas);
    vazioCard.style.display = 'none';
    resultCard.style.display = 'block';
  } catch (err) {
    alert('Não foi possível consultar a Open-Meteo agora. Tente novamente em instantes.');
  } finally {
    btn.disabled = false;
    btn.textContent = '🔍 Buscar';
  }
}

function renderGraficoConsulta(hourly, varsMarcadas) {
  const wrap = document.getElementById('consulta-chart-wrap');
  const legendaEl = document.getElementById('consulta-legenda');
  const tempos = hourly.time; // array ISO, ex: 2026-08-06T00:00

  // Legenda
  legendaEl.innerHTML = varsMarcadas.map(v => {
    const m = VAR_META[v];
    return `<div class="consulta-legenda-item"><span class="consulta-legenda-dot" style="background:${m.color}"></span>${m.label} (${m.unit})</div>`;
  }).join('');

  // Dimensões
  const W = Math.max(900, tempos.length * 8);
  const H = 340;
  const padL = 20, padR = 20, padT = 20, padB = 40;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;
  const n = tempos.length;

  // Série normalizada por variável (cada uma na sua própria escala 0-1)
  const series = {};
  varsMarcadas.forEach(v => {
    const campo = VAR_META[v].campo;
    const valores = hourly[campo].map(x => x ?? 0);
    const min = Math.min(...valores);
    const max = Math.max(...valores);
    const range = (max - min) || 1;
    series[v] = { valores, min, max, norm: valores.map(x => (x - min) / range) };
  });

  const xAt = i => padL + (n <= 1 ? 0 : (i / (n - 1)) * chartW);
  const yAt = norm => padT + (1 - norm) * chartH;

  // Grades verticais nas trocas de dia (00:00) + labels
  let gridLines = '';
  let dayLabels = '';
  const vistos = new Set();
  tempos.forEach((t, i) => {
    const dt = new Date(t);
    const dia = dt.toISOString().slice(0, 10);
    if (dt.getHours() === 0 || i === 0) {
      const x = xAt(i);
      gridLines += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + chartH}" stroke="var(--border)" stroke-width="1"/>`;
    }
    if (!vistos.has(dia) && dt.getHours() === 12) {
      vistos.add(dia);
      const label = dt.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' });
      dayLabels += `<text x="${xAt(i)}" y="${H - 14}" text-anchor="middle" font-family="var(--mono)" font-size="10" fill="var(--text3)">${label}</text>`;
    }
  });

  // Linhas horizontais de grade (referência visual, sem números por causa das escalas diferentes)
  let hGrid = '';
  [0, 0.25, 0.5, 0.75, 1].forEach(f => {
    const y = padT + (1 - f) * chartH;
    hGrid += `<line x1="${padL}" y1="${y}" x2="${padL + chartW}" y2="${y}" stroke="var(--border)" stroke-width="1" stroke-dasharray="3,4"/>`;
  });

  // Polylines
  let paths = '';
  varsMarcadas.forEach(v => {
    const pts = series[v].norm.map((norm, i) => `${xAt(i).toFixed(1)},${yAt(norm).toFixed(1)}`).join(' ');
    paths += `<polyline points="${pts}" fill="none" stroke="${VAR_META[v].color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  });

  // Overlay invisível para capturar hover + linha guia + dots
  let hoverDots = '';
  varsMarcadas.forEach(v => {
    hoverDots += `<circle class="hover-dot" data-var="${v}" r="4" fill="${VAR_META[v].color}" stroke="#fff" stroke-width="1.5" style="opacity:0;"/>`;
  });

  const svg = `
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" id="consulta-svg" style="position:relative;width:100%;height:${H}px;display:block;">
      ${hGrid}
      ${gridLines}
      ${paths}
      <line id="hover-guide" x1="0" y1="${padT}" x2="0" y2="${padT + chartH}" stroke="var(--text3)" stroke-width="1" style="opacity:0;"/>
      ${hoverDots}
      <rect id="hover-catcher" x="${padL}" y="${padT}" width="${chartW}" height="${chartH}" fill="transparent"/>
      ${dayLabels}
    </svg>
    <div class="consulta-tooltip" id="consulta-tooltip"></div>
  `;

  wrap.style.position = 'relative';
  wrap.innerHTML = svg;

  // Interação de hover
  const svgEl = document.getElementById('consulta-svg');
  const catcher = document.getElementById('hover-catcher');
  const guide = document.getElementById('hover-guide');
  const tooltip = document.getElementById('consulta-tooltip');

  catcher.addEventListener('mousemove', (e) => {
    const rect = svgEl.getBoundingClientRect();
    const scaleX = W / rect.width;
    const xPix = (e.clientX - rect.left) * scaleX;
    let i = Math.round(((xPix - padL) / chartW) * (n - 1));
    i = Math.max(0, Math.min(n - 1, i));
    const x = xAt(i);

    guide.setAttribute('x1', x);
    guide.setAttribute('x2', x);
    guide.style.opacity = '1';

    let linhas = tempos[i] ? new Date(tempos[i]).toLocaleString('pt-BR', { weekday:'short', day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' }) + '<br>' : '';
    document.querySelectorAll('.hover-dot').forEach(dot => {
      const v = dot.getAttribute('data-var');
      const norm = series[v].norm[i];
      const val = series[v].valores[i];
      dot.setAttribute('cx', x);
      dot.setAttribute('cy', yAt(norm));
      dot.style.opacity = '1';
      linhas += `<span style="color:${VAR_META[v].color}">●</span> ${VAR_META[v].label}: ${val}${VAR_META[v].unit}<br>`;
    });

    tooltip.innerHTML = linhas;
    tooltip.style.left = (x / W) * rect.width + 'px';
    tooltip.style.top = yAt(0.5) / H * rect.height + 'px';
    tooltip.classList.add('visible');
  });

  catcher.addEventListener('mouseleave', () => {
    guide.style.opacity = '0';
    document.querySelectorAll('.hover-dot').forEach(dot => dot.style.opacity = '0');
    tooltip.classList.remove('visible');
  });
}

// ═══════════════════════════════════════════════════════════════
// NAVEGAÇÃO
// ═══════════════════════════════════════════════════════════════
const PANEL_TITLES = {
  dashboard: 'Dashboard',
  mapa: 'Mapa de Riscos',
  trechos: 'Trechos',
  alertas: 'Alertas',
  consultas: 'Consultas',
  fontes: 'Fontes de Dados',
  config: 'Configurações',
};

function toggleSidebar() {
  document.querySelector('.sidebar').classList.toggle('open');
  document.getElementById('sidebar-overlay').classList.toggle('open');
}

function showPanel(id, el) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  document.getElementById('panel-' + id).classList.add('active');
  if (el) el.classList.add('active');
  document.getElementById('topbar-title').textContent = PANEL_TITLES[id] || id;
  document.querySelector('.sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('open');
  // Invalida mapa full ao abrir (precisa de resize)
  if (id === 'mapa' && mapFullInstance) {
    setTimeout(() => mapFullInstance.invalidateSize(), 100);
  }
  if (id === 'dashboard' && mapInstance) {
    setTimeout(() => mapInstance.invalidateSize(), 100);
  }
}

// ═══════════════════════════════════════════════════════════════
// RELÓGIO
// ═══════════════════════════════════════════════════════════════
function tick() {
  document.getElementById('clock').textContent =
    new Date().toLocaleTimeString('pt-BR', { hour:'2-digit', minute:'2-digit', second:'2-digit' });
}
tick(); setInterval(tick, 1000);

// ═══════════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════════
popularSelectConsulta();
carregarDados();
setInterval(carregarDados, 30 * 60 * 1000);
