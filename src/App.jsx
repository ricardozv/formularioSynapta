import { useEffect, useMemo, useState } from 'react'
import { QUESTIONARIOS, rotulo, detalheDe } from './questionarios.js'

// ---------- armazenamento local (tudo fica só neste navegador) ----------
const ler = (k, padrao) => {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : padrao } catch { return padrao }
}
const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* sem armazenamento */ } }
const K_RASCUNHO = (id) => `synapta.rascunho.${id}`
const K_RESPOSTAS = 'synapta.respostas'

// ---------- utilidades ----------
const respondida = (p, r) => {
  if (!r) return false
  if (p.tipo === 'aberta') return !!(r.txt && r.txt.trim())
  if (p.tipo === 'unica') return !!r.sel
  return Array.isArray(r.sel) && r.sel.length > 0
}

const textoResposta = (p, r) => {
  if (!respondida(p, r)) return ''
  if (p.tipo === 'aberta') return r.txt.trim()
  const sels = p.tipo === 'unica' ? [r.sel] : r.sel
  return sels.map((s) => (r.det?.[s]?.trim() ? `${s}: ${r.det[s].trim()}` : s)).join('; ')
}

const baixar = (nome, conteudo, tipo) => {
  const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }))
  const a = Object.assign(document.createElement('a'), { href: url, download: nome })
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

const csvDe = (q, lista) => {
  const perguntas = q.blocos.flatMap((b) => b.perguntas)
  const esc = (s) => `"${String(s).replace(/"/g, '""')}"`
  const cab = ['enviado_em', ...perguntas.map((p) => `${p.id}. ${p.t}`)]
  const linhas = lista.map((e) => [e.enviadoEm, ...perguntas.map((p) => textoResposta(p, e.respostas[p.id]))])
  return '﻿' + [cab, ...linhas].map((l) => l.map(esc).join(';')).join('\r\n')
}

// ---------- componentes de pergunta ----------
function Opcoes({ p, r, onChange }) {
  const multipla = p.tipo === 'multipla'
  const sel = multipla ? r?.sel || [] : r?.sel || ''
  const det = r?.det || {}
  const cheio = multipla && p.max && sel.length >= p.max

  const alternar = (op) => {
    if (!multipla) return onChange({ ...r, sel: sel === op ? '' : op })
    let novo = sel.includes(op) ? sel.filter((s) => s !== op) : [...sel, op]
    if (p.exclusiva) {
      if (op === p.exclusiva && novo.includes(op)) novo = [op]
      else novo = novo.filter((s) => s !== p.exclusiva || op === p.exclusiva)
    }
    if (p.max && novo.length > p.max) return
    onChange({ ...r, sel: novo })
  }

  return (
    <div className={`opcoes ${p.escala ? 'escala' : ''}`} role={multipla ? 'group' : 'radiogroup'}>
      {p.opcoes.map((o) => {
        const op = rotulo(o)
        const marcado = multipla ? sel.includes(op) : sel === op
        const bloqueado = !marcado && cheio
        const d = detalheDe(o)
        return (
          <div key={op} className="opcao-wrap">
            <button
              type="button"
              className={`opcao ${marcado ? 'on' : ''}`}
              aria-pressed={marcado}
              disabled={bloqueado}
              onClick={() => alternar(op)}
            >
              <span className={`marca ${multipla ? 'quadrado' : 'circulo'}`} aria-hidden>
                {marcado && (multipla ? '✓' : '')}
              </span>
              <span>{op}</span>
            </button>
            {marcado && d && (
              <input
                className="detalhe"
                autoFocus
                placeholder={d}
                aria-label={`${op} — ${d}`}
                value={det[op] || ''}
                onChange={(e) => onChange({ ...r, sel, det: { ...det, [op]: e.target.value } })}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

function Pergunta({ p, numero, r, onChange }) {
  const sel = r?.sel || []
  return (
    <fieldset className="pergunta" id={`p-${p.id}`}>
      <legend>
        <span className="num">{numero}</span>
        <span>{p.t}</span>
      </legend>
      {p.tipo === 'multipla' && (
        <p className="dica">
          {p.max ? `Escolha até ${p.max} · ${sel.length}/${p.max}` : 'Pode marcar mais de uma opção'}
        </p>
      )}
      {p.tipo === 'aberta' ? (
        <textarea
          rows={4}
          placeholder={p.dica || 'Escreva sua resposta…'}
          value={r?.txt || ''}
          onChange={(e) => onChange({ txt: e.target.value })}
        />
      ) : (
        <Opcoes p={p} r={r} onChange={onChange} />
      )}
      {p.nota && <p className="nota">Observação: {p.nota}</p>}
    </fieldset>
  )
}

// ---------- telas ----------
function Inicio({ abrir, verRespostas, totais }) {
  return (
    <main className="tela">
      <header className="topo">
        <div className="logo"><span className="ponto" />Synapta</div>
        <button className="link" onClick={verRespostas}>Respostas coletadas</button>
      </header>
      <section className="hero">
        <p className="sobre">Pesquisa · versão 1</p>
        <h1>Como é a rotina de quem cuida do desenvolvimento terapêutico?</h1>
        <p className="lead">Escolha o questionário que corresponde à sua função. Leva cerca de 10 minutos e nenhum dado de paciente é solicitado.</p>
      </section>
      <div className="cards">
        {QUESTIONARIOS.map((q) => {
          const n = q.blocos.reduce((s, b) => s + b.perguntas.length, 0)
          const rasc = ler(K_RASCUNHO(q.id), null)
          return (
            <button key={q.id} className="card" onClick={() => abrir(q.id)}>
              <span className="letra">{q.id}</span>
              <span className="card-txt">
                <strong>{q.publico}</strong>
                <span>{n} perguntas · {q.blocos.length} blocos</span>
                {rasc && Object.keys(rasc).length > 0 && <span className="tag">Rascunho salvo</span>}
                {totais[q.id] > 0 && <span className="tag neutra">{totais[q.id]} enviada(s)</span>}
              </span>
              <span className="seta" aria-hidden>→</span>
            </button>
          )
        })}
      </div>
    </main>
  )
}

function Questionario({ q, voltar, enviar }) {
  const [passo, setPasso] = useState(-1) // -1 = apresentação; blocos.length = revisão
  const [resp, setResp] = useState(() => ler(K_RASCUNHO(q.id), {}))

  useEffect(() => { gravar(K_RASCUNHO(q.id), resp) }, [q.id, resp])
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [passo])

  const todas = q.blocos.flatMap((b) => b.perguntas)
  const feitas = todas.filter((p) => respondida(p, resp[p.id])).length
  const numeroDe = (id) => todas.findIndex((p) => p.id === id) + 1
  const revisao = passo === q.blocos.length

  return (
    <main className="tela">
      <header className="topo">
        <button className="link" onClick={voltar}>← Questionários</button>
        <span className="contador">{feitas}/{todas.length} respondidas</span>
      </header>
      <div className="barra" aria-hidden><div style={{ width: `${(feitas / todas.length) * 100}%` }} /></div>

      {passo >= 0 && (
        <nav className="passos" aria-label="Blocos">
          {q.blocos.map((b, i) => (
            <button key={b.titulo} className={i === passo ? 'on' : ''} onClick={() => setPasso(i)}>
              <span>{i + 1}</span>{b.titulo}
            </button>
          ))}
          <button className={revisao ? 'on' : ''} onClick={() => setPasso(q.blocos.length)}>
            <span>✓</span>Revisão
          </button>
        </nav>
      )}

      {passo === -1 && (
        <section className="intro">
          <p className="sobre">Questionário {q.id}</p>
          <h1>{q.publico}</h1>
          <p className="lead">{q.apresentacao}</p>
          <div className="caixa">
            <p><strong>Objetivo:</strong> {q.objetivo}</p>
            <p className="aviso">{q.aviso}</p>
          </div>
          <button className="primario" onClick={() => setPasso(0)}>
            {feitas > 0 ? 'Continuar de onde parei' : 'Começar'}
          </button>
        </section>
      )}

      {passo >= 0 && !revisao && (
        <section>
          <h2 className="bloco-titulo"><span>Bloco {passo + 1}</span>{q.blocos[passo].titulo}</h2>
          {q.blocos[passo].perguntas.map((p) => (
            <Pergunta key={p.id} p={p} numero={numeroDe(p.id)} r={resp[p.id]}
              onChange={(v) => setResp((s) => ({ ...s, [p.id]: v }))} />
          ))}
          <div className="nav">
            <button className="secundario" onClick={() => setPasso(passo - 1)}>Voltar</button>
            <button className="primario" onClick={() => setPasso(passo + 1)}>
              {passo === q.blocos.length - 1 ? 'Revisar respostas' : 'Próximo bloco'}
            </button>
          </div>
        </section>
      )}

      {revisao && (
        <section>
          <h2 className="bloco-titulo"><span>Revisão</span>Confira antes de enviar</h2>
          {q.blocos.map((b, i) => (
            <div key={b.titulo} className="rev-bloco">
              <div className="rev-cab">
                <h3>{b.titulo}</h3>
                <button className="link" onClick={() => setPasso(i)}>Editar</button>
              </div>
              <dl>
                {b.perguntas.map((p) => {
                  const t = textoResposta(p, resp[p.id])
                  return (
                    <div key={p.id} className="rev-item">
                      <dt>{numeroDe(p.id)}. {p.t}</dt>
                      <dd className={t ? '' : 'vazio'}>{t || 'Não respondida'}</dd>
                    </div>
                  )
                })}
              </dl>
            </div>
          ))}
          <p className="aviso">A participação é voluntária: perguntas sem resposta podem ficar em branco.</p>
          <div className="nav">
            <button className="secundario" onClick={() => setPasso(q.blocos.length - 1)}>Voltar</button>
            <button className="primario" disabled={feitas === 0}
              onClick={() => { enviar(q.id, resp); gravar(K_RASCUNHO(q.id), {}) }}>
              Enviar respostas
            </button>
          </div>
        </section>
      )}
    </main>
  )
}

function Obrigado({ voltar }) {
  return (
    <main className="tela centro">
      <div className="ok" aria-hidden>✓</div>
      <h1>Obrigado pela participação!</h1>
      <p className="lead">Suas respostas foram registradas.</p>
      <button className="primario" onClick={voltar}>Voltar ao início</button>
    </main>
  )
}

function Respostas({ lista, voltar, limpar }) {
  return (
    <main className="tela">
      <header className="topo">
        <button className="link" onClick={voltar}>← Questionários</button>
      </header>
      <h1>Respostas coletadas</h1>
      <p className="lead">Ficam salvas só neste navegador. Exporte em CSV (abre no Excel/Sheets) ou JSON.</p>
      {QUESTIONARIOS.map((q) => {
        const daqui = lista.filter((e) => e.questionario === q.id)
        return (
          <div key={q.id} className="resp-linha">
            <span className="letra">{q.id}</span>
            <div className="card-txt">
              <strong>{q.publico}</strong>
              <span>{daqui.length} resposta(s)</span>
            </div>
            <div className="acoes">
              <button className="secundario" disabled={!daqui.length}
                onClick={() => baixar(`questionario_${q.id}.csv`, csvDe(q, daqui), 'text/csv;charset=utf-8')}>CSV</button>
              <button className="secundario" disabled={!daqui.length}
                onClick={() => baixar(`questionario_${q.id}.json`, JSON.stringify(daqui, null, 2), 'application/json')}>JSON</button>
            </div>
          </div>
        )
      })}
      {lista.length > 0 && (
        <button className="perigo" onClick={() => { if (confirm('Apagar todas as respostas deste navegador?')) limpar() }}>
          Apagar todas as respostas
        </button>
      )}
    </main>
  )
}

export default function App() {
  const [tela, setTela] = useState({ nome: 'inicio' })
  const [lista, setLista] = useState(() => ler(K_RESPOSTAS, []))
  useEffect(() => { gravar(K_RESPOSTAS, lista) }, [lista])

  const totais = useMemo(() => lista.reduce((t, e) => ({ ...t, [e.questionario]: (t[e.questionario] || 0) + 1 }), {}), [lista])
  const inicio = () => setTela({ nome: 'inicio' })

  if (tela.nome === 'q') {
    const q = QUESTIONARIOS.find((x) => x.id === tela.id)
    return <Questionario key={q.id} q={q} voltar={inicio}
      enviar={(id, respostas) => {
        setLista((l) => [...l, { questionario: id, enviadoEm: new Date().toISOString(), respostas }])
        setTela({ nome: 'obrigado' })
      }} />
  }
  if (tela.nome === 'obrigado') return <Obrigado voltar={inicio} />
  if (tela.nome === 'respostas') return <Respostas lista={lista} voltar={inicio} limpar={() => setLista([])} />
  return <Inicio totais={totais} abrir={(id) => setTela({ nome: 'q', id })} verRespostas={() => setTela({ nome: 'respostas' })} />
}
