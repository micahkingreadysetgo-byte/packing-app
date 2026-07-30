import { useRef, useState } from "react";
import { Plus, X } from "lucide-react";

type Props = { onCreate: (input: { title: string; destination: string; startDate: string; endDate: string }) => void };

export default function NewTripForm({ onCreate }: Props) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const destinationRef = useRef<HTMLInputElement>(null);
  const startRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLInputElement>(null);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim()) return;
    onCreate({ title: title.trim(), destination: destination.trim(), startDate, endDate });
    setTitle(""); setDestination(""); setStartDate(""); setEndDate(""); setOpen(false);
  }

  return <>
    <button className="new-list-button" type="button" onClick={() => setOpen(true)}><Plus size={18} /> New packing list</button>
    {open && <div className="modal-backdrop" onMouseDown={() => setOpen(false)}>
      <form className="new-trip-modal" onMouseDown={(event) => event.stopPropagation()} onSubmit={submit}>
        <div className="modal-title"><div><span>NEW LIST</span><h2>Where are you headed?</h2></div><button className="ghost-icon" type="button" onClick={() => setOpen(false)}><X size={18}/></button></div>
        <label>List name<input autoFocus placeholder="Summer in Lisbon" value={title} onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();destinationRef.current?.focus();}}} onChange={e => setTitle(e.target.value)} /></label>
        <label>Destination<input ref={destinationRef} placeholder="Lisbon, Portugal" value={destination} onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();startRef.current?.focus();}}} onChange={e => setDestination(e.target.value)} /></label>
        <div className="form-row"><label>Start<input ref={startRef} type="date" value={startDate} onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();endRef.current?.focus();}}} onChange={e => { setStartDate(e.target.value); if (endDate && endDate < e.target.value) setEndDate(e.target.value); }} /></label><label>End<input ref={endRef} min={startDate} type="date" value={endDate} onChange={e => setEndDate(e.target.value)} /></label></div>
        <button type="submit">Create list</button>
      </form>
    </div>}
  </>;
}
