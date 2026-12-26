import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, FileText, Mic, MicOff, RotateCcw, Square, Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Conversation, ConversationContent, ConversationScrollButton } from '@/components/ai-elements/conversation'
import { Message, MessageContent, MessageResponse } from '@/components/ai-elements/message'
import { PromptInput, PromptInputTextarea, PromptInputFooter, PromptInputSubmit } from '@/components/ai-elements/prompt-input'
import { Reasoning, ReasoningTrigger, ReasoningContent } from '@/components/ai-elements/reasoning'
import { Shimmer } from '@/components/ai-elements/shimmer'
import { T } from '@/lib/mode'

/** Questions a recruiter is likely to ask first. */
export const recruiterPrompts = ['Which project should I look at first?', 'Summarise his internship at Bluemind Solutions', 'Which ML tools has he used in projects?', 'Is Akshay available for an internship?', 'How can I see his résumé?']

type Recognition = { lang: string; interimResults: boolean; continuous: boolean; start(): void; stop(): void; abort(): void; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onend: (() => void) | null; onerror: ((e: { error: string }) => void) | null }
function recognitionCtor(): (new () => Recognition) | null {
  if (typeof window === 'undefined') return null
  const w = window as unknown as Record<string, unknown>
  return ((w['SpeechRecognition'] ?? w['webkitSpeechRecognition']) as (new () => Recognition) | undefined) ?? null
}
/** Plain words for the speech engine: no markdown marks, no raw link addresses. */
export function speakable(text: string) { return text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/https?:\/\/\S+/g, 'link').replace(/[*_#`>|]/g, '').replace(/\s+/g, ' ').trim() }

export function JarvisChat() {
  const [input, setInput] = useState('')
  const [failure, setFailure] = useState('')
  const [voice, setVoice] = useState<{ listen: boolean; speak: boolean } | null>(null)
  const [listening, setListening] = useState(false)
  const [speakOn, setSpeakOn] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [voiceNote, setVoiceNote] = useState('')
  const field = useRef<HTMLTextAreaElement>(null)
  const recognition = useRef<Recognition | null>(null)
  const spoken = useRef('')
  const transport = useMemo(() => new DefaultChatTransport({ api: '/api/public/jarvis' }), [])
  const { messages, status, sendMessage, stop, setMessages } = useChat({ transport, onError: e => setFailure(e.message) })
  const busy = status === 'submitted' || status === 'streaming'
  useEffect(() => { setVoice({ listen: !!recognitionCtor(), speak: 'speechSynthesis' in window }); return () => { recognition.current?.abort(); if ('speechSynthesis' in window) window.speechSynthesis.cancel() } }, [])
  useEffect(() => { if (!busy && (!document.activeElement || document.activeElement === document.body || document.activeElement.closest('.jarvis-tool'))) field.current?.focus({ preventScroll: true }) }, [busy])
  // Read a finished reply aloud once, only when the visitor turned speech on.
  useEffect(() => {
    if (!speakOn || busy || !voice?.speak) return
    const last = messages.at(-1)
    if (!last || last.role !== 'assistant' || spoken.current === last.id) return
    const text = speakable(last.parts.flatMap(p => p.type === 'text' ? [p.text] : []).join(' '))
    if (!text) return
    spoken.current = last.id
    const u = new SpeechSynthesisUtterance(text)
    u.onstart = () => setSpeaking(true)
    u.onend = u.onerror = () => setSpeaking(false)
    window.speechSynthesis.cancel(); window.speechSynthesis.speak(u)
  }, [messages, busy, speakOn, voice])
  function stopSpeaking() { if (voice?.speak) window.speechSynthesis.cancel(); setSpeaking(false) }
  function toggleSpeak() { if (speakOn) stopSpeaking(); else spoken.current = messages.at(-1)?.id ?? ''; setSpeakOn(!speakOn) }
  function toggleListen() {
    if (listening) { recognition.current?.stop(); return }
    const Ctor = recognitionCtor()
    if (!Ctor) return
    const r = new Ctor(); recognition.current = r
    r.lang = 'en-IN'; r.interimResults = true; r.continuous = false
    r.onresult = e => setInput(Array.from(e.results).map(x => x[0]?.transcript ?? '').join(' ').trim())
    r.onerror = e => { setListening(false); setVoiceNote(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Microphone access was blocked. Type your question instead.' : e.error === 'no-speech' ? 'No speech was heard. Try again, or type your question.' : 'Voice input stopped. Type your question instead.') }
    r.onend = () => { setListening(false); field.current?.focus({ preventScroll: true }) }
    setVoiceNote(''); stopSpeaking()
    try { r.start(); setListening(true) } catch { setVoiceNote('Voice input could not start. Type your question instead.') }
  }
  function send(text: string) { if (!text.trim() || busy) return; if (listening) recognition.current?.stop(); stopSpeaking(); setFailure(''); setInput(''); void sendMessage({ text }); field.current?.focus({ preventScroll: true }) }
  const indicator = listening ? 'Listening… speak now' : speaking ? 'Speaking the reply' : voiceNote || (voice && !voice.listen ? 'Voice input isn’t available in this browser. Type your question instead.' : '')
  return <div className="jarvis-tool">
    <div className="tool-title"><span><span className="mini-reactor only-p" aria-hidden="true"/> <T p="J.A.R.V.I.S. // ASK AKSHAY" r="Portfolio assistant"/></span>
      <div className="chat-tools">
        <Button asChild size="sm" variant="ghost"><Link to="/resume"><FileText size={15} aria-hidden="true"/> Résumé</Link></Button>
        <Button size="icon-sm" variant="ghost" aria-label={speakOn ? 'Turn off reading replies aloud' : 'Read replies aloud'} title={voice && !voice.speak ? 'Speech isn’t available in this browser' : speakOn ? 'Turn off reading replies aloud' : 'Read replies aloud'} aria-pressed={speakOn} disabled={!voice?.speak} onClick={toggleSpeak}>{speakOn ? <Volume2 size={15}/> : <VolumeX size={15}/>}</Button>
        <Button size="icon-sm" variant="ghost" aria-label="Reset conversation" title="Reset conversation" disabled={busy} onClick={() => { stopSpeaking(); setMessages([]); setFailure(''); field.current?.focus({ preventScroll: true }) }}><RotateCcw size={15}/></Button>
      </div></div>
    <Conversation className="jarvis-conversation"><ConversationContent>{messages.length === 0
      ? <div className="jarvis-empty"><div className="jarvis-emblem only-p" aria-hidden="true"><span/></div><span className="eyebrow"><T p="PERSONAL INTELLIGENCE INTERFACE" r="Answers from his verified profile"/></span><h2><T p="At your service." r="What would you like to know?"/></h2><p>Ask about Akshay’s projects, skills, internship or résumé.</p><div className="suggestions">{recruiterPrompts.map(q => <Button variant="outline" key={q} onClick={() => send(q)}>{q}<ArrowUpRight size={14} aria-hidden="true"/></Button>)}</div></div>
      : messages.map(m => <Message key={m.id} from={m.role}><span className="message-label">{m.role === 'user' ? 'YOU' : <T p="J.A.R.V.I.S." r="ASSISTANT"/>}</span><MessageContent>{m.parts.map((p, i) => p.type === 'text' ? <MessageResponse key={i}>{p.text}</MessageResponse> : p.type === 'reasoning' ? <Reasoning key={i} defaultOpen={false} isStreaming={busy && m.id === messages.at(-1)?.id}><ReasoningTrigger/><ReasoningContent>{p.text}</ReasoningContent></Reasoning> : null)}</MessageContent></Message>)}{status === 'submitted' && <Shimmer>Checking Akshay’s profile…</Shimmer>}</ConversationContent><ConversationScrollButton/></Conversation>
    {failure && <p role="alert" className="chat-error">{failure} You can still reach Akshay from the <Link to="/contact">Contact page</Link>.</p>}
    <p className={listening || speaking ? 'voice-status is-live' : 'voice-status'} role="status">{(listening || speaking) && <i aria-hidden="true"/>}{indicator}{speaking && <Button size="sm" variant="ghost" onClick={stopSpeaking}><Square size={12} aria-hidden="true"/> Stop</Button>}</p>
    <div className="jarvis-composer"><PromptInput onSubmit={({ text }) => send(text)}><PromptInputTextarea ref={field} aria-label="Ask the assistant" placeholder="Ask about skills, projects, internship or résumé…" value={input} onChange={e => setInput(e.target.value)}/><PromptInputFooter><Button type="button" size="sm" variant={listening ? 'default' : 'outline'} className="mic" aria-pressed={listening} disabled={!voice?.listen || busy} title={voice && !voice.listen ? 'Voice input isn’t available in this browser' : listening ? 'Stop listening' : 'Speak your question'} onClick={toggleListen}>{listening ? <MicOff size={15} aria-hidden="true"/> : <Mic size={15} aria-hidden="true"/>}{listening ? 'Stop' : 'Voice input'}</Button><span className="composer-status">{busy ? 'Answering…' : 'Session only · nothing is saved'}</span><PromptInputSubmit status={status} onStop={() => void stop()} disabled={!busy && !input.trim()}/></PromptInputFooter></PromptInput></div>
  </div>
}
