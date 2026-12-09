"use client";
import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  LoaderCircle,
  MessageCircle,
} from "lucide-react";
import { SERVICES, WHATSAPP_NUMBER } from "@/lib/booking-config";
type Slot = { time: string; available: boolean };
export default function Booking() {
  const [service, setService] = useState<string>(SERVICES[0].id);
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState<Slot[]>([]);
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(false);
  const [message, setMessage] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const selected = useMemo(
    () => SERVICES.find((s) => s.id === service)!,
    [service],
  );
  const minDate = new Date().toLocaleDateString("en-CA");
  useEffect(() => {
    if (!date) {
      setSlots([]);
      setTime("");
      return;
    }
    let live = true;
    setChecking(true);
    setTime("");
    fetch(`/api/availability?date=${date}&service=${service}`)
      .then((r) => r.json())
      .then((d) => {
        if (live) {
          setSlots(d.slots || []);
          if (d.error) setMessage(d.error);
        }
      })
      .catch(
        () =>
          live &&
          setMessage(
            "Não foi possível consultar os horários. Tente novamente.",
          ),
      )
      .finally(() => live && setChecking(false));
    return () => {
      live = false;
    };
  }, [date, service]);
  async function submit(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    if (!time) {
      setMessage("Selecione um horário disponível.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service, date, time, name, phone, notes }),
      });
      const data = await res.json();
      if (!res.ok)
        throw new Error(
          data.error || "Não foi possível concluir o agendamento.",
        );
      setConfirmed(true);
      setMessage("Seu pedido de agendamento foi registrado!");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Ocorreu um erro.");
    } finally {
      setLoading(false);
    }
  }
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Olá, Diana! Acabei de solicitar um agendamento.\nNome: ${name}\nServiço: ${selected.name}\nData: ${date}\nHorário: ${time}\nTelefone: ${phone}\nObservações: ${notes || "Nenhuma"}`)}`;
  if (confirmed)
    return (
      <div className="booking-card success-card">
        <CheckCircle2 size={48} />
        <h3>Solicitação registrada!</h3>
        <p>
          Seu pedido foi enviado. Para combinar a confirmação diretamente com
          Diana, envie os detalhes pelo WhatsApp.
        </p>
        <a
          className="button button-primary"
          href={waLink}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={17} /> Enviar pelo WhatsApp
        </a>
        <button
          className="reset-button"
          onClick={() => {
            setConfirmed(false);
            setDate("");
            setTime("");
            setName("");
            setPhone("");
            setNotes("");
          }}
        >
          Fazer outro agendamento
        </button>
      </div>
    );
  return (
    <form className="booking-card" onSubmit={submit}>
      <div className="booking-top">
        <div>
          <span>01 / ESCOLHA SEU CUIDADO</span>
          <h3>Vamos encontrar seu horário</h3>
        </div>
        <CalendarDays size={27} />
      </div>
      <label className="field-label">
        Serviço desejado
        <select value={service} onChange={(e) => setService(e.target.value)}>
          {SERVICES.map((s) => (
            <option value={s.id} key={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </label>
      <div className="field-row">
        <label className="field-label">
          Data
          <input
            type="date"
            min={minDate}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </label>
        <div className="field-label">
          <span>Tempo estimado</span>
          <div className="duration">
            <Clock3 size={16} />
            {selected.duration} minutos
          </div>
        </div>
      </div>
      <div className="field-label">
        <span>Horários disponíveis</span>
        {!date ? (
          <p className="field-hint">
            Selecione uma data para consultar os horários.
          </p>
        ) : checking ? (
          <p className="field-hint">
            <LoaderCircle className="spin" size={16} /> Consultando
            disponibilidade...
          </p>
        ) : slots.length === 0 ? (
          <p className="field-hint">
            Não há horários disponíveis nesta data. Escolha outro dia.
          </p>
        ) : (
          <div className="time-grid">
            {slots.map((s) => (
              <button
                type="button"
                key={s.time}
                disabled={!s.available}
                onClick={() => setTime(s.time)}
                className={`time-option ${time === s.time ? "selected" : ""}`}
              >
                {s.time}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="form-divider">
        <span>02 / SEUS DADOS</span>
      </div>
      <div className="field-row">
        <label className="field-label">
          Seu nome
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nome completo"
            required
            minLength={2}
          />
        </label>
        <label className="field-label">
          Telefone / WhatsApp
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(00) 00000-0000"
            required
          />
        </label>
      </div>
      <label className="field-label">
        Observações <small>(opcional)</small>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Conte se há algum detalhe importante..."
          rows={3}
        />
      </label>
      {message && (
        <p className="form-message" role="status">
          {message}
        </p>
      )}
      <button
        className="button button-primary confirm-button"
        disabled={loading || checking || !date || !time}
      >
        {loading ? (
          <>
            <LoaderCircle className="spin" size={18} /> Enviando...
          </>
        ) : (
          <>
            Confirmar agendamento <span>→</span>
          </>
        )}
      </button>
      <p className="booking-legal">
        O envio registra sua solicitação. O horário só estará confirmado após o
        retorno da Diana.
      </p>
    </form>
  );
}
