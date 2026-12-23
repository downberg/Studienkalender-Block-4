/* ===========================================================
   Trainingsplan: 4 Tage Oberkörper, Montag bis Donnerstag.
   Jeder Muskel wird zweimal pro Woche trainiert.
   Übung anpassen: name, sets (Anzahl), reps, rest (Pause), tip (Technik),
   hit = { Muskel: Anteil } für die Wochenübersicht (1 = voll, 0.5 = mit).
   =========================================================== */
const PLAN = [
  { dow: 1, short: "Push", title: "Brust & Schultern", focus: ["Brust", "Schultern", "Trizeps"], exercises: [
    { name: "Bankdrücken (Langhantel)", sets: 4, reps: "6–8", rest: "2:30", hit: { Brust: 1, Trizeps: 0.5 },
      tip: "Schulterblätter zusammen und nach unten, Füße fest am Boden. Stange zur unteren Brust führen." },
    { name: "Schrägbankdrücken (Kurzhantel)", sets: 3, reps: "8–10", rest: "2:00", hit: { Brust: 1, Schultern: 0.5 },
      tip: "Bank auf 30°. Unten tief dehnen, oben die Hanteln nicht zusammenschlagen." },
    { name: "Schulterdrücken sitzend (Kurzhantel)", sets: 3, reps: "8–10", rest: "2:00", hit: { Schultern: 1, Trizeps: 0.5 },
      tip: "Rücken an der Lehne, Ellbogen leicht vor dem Körper. Kein Hohlkreuz." },
    { name: "Seitheben (Kurzhantel)", sets: 4, reps: "12–15", rest: "1:00", hit: { Schultern: 1 },
      tip: "Leicht vorgebeugt, Ellbogen führen. Nur bis Schulterhöhe, langsam ablassen." },
    { name: "Cable Flys (Kabelzug)", sets: 3, reps: "12–15", rest: "1:00", hit: { Brust: 1 },
      tip: "Kabel auf Brusthöhe, leicht gebeugte Arme. In der Mitte 1 Sekunde zusammendrücken." },
    { name: "Trizepsdrücken am Seil", sets: 3, reps: "10–12", rest: "1:00", hit: { Trizeps: 1 },
      tip: "Ellbogen fest am Körper, unten das Seil auseinanderziehen." },
  ] },
  { dow: 2, short: "Pull", title: "Rücken & Bizeps", focus: ["Rücken", "Bizeps", "hintere Schulter"], exercises: [
    { name: "Klimmzüge (oder Latzug)", sets: 4, reps: "6–10", rest: "2:30", hit: { Rücken: 1, Bizeps: 0.5 },
      tip: "Brust zur Stange, Schulterblätter zuerst nach unten ziehen. Schaffst du keine 6, nimm den Latzug." },
    { name: "Langhantelrudern", sets: 4, reps: "8–10", rest: "2:00", hit: { Rücken: 1, Bizeps: 0.5 },
      tip: "Oberkörper ca. 45° vorgebeugt, Rücken gerade. Stange zum Bauchnabel ziehen." },
    { name: "Latzug eng (neutraler Griff)", sets: 3, reps: "10–12", rest: "1:30", hit: { Rücken: 1 },
      tip: "Leicht zurücklehnen, Ellbogen zur Hüfte ziehen. Oben voll strecken." },
    { name: "Face Pulls", sets: 3, reps: "15", rest: "1:00", hit: { Schultern: 1 },
      tip: "Seil auf Augenhöhe, Richtung Stirn ziehen und Hände nach außen drehen. Gut für gesunde Schultern." },
    { name: "SZ-Curls", sets: 3, reps: "8–10", rest: "1:30", hit: { Bizeps: 1 },
      tip: "Ellbogen bleiben ruhig neben dem Körper, kein Schwung aus dem Rücken." },
    { name: "Hammer-Curls", sets: 3, reps: "10–12", rest: "1:00", hit: { Bizeps: 1 },
      tip: "Daumen zeigt nach oben. Trainiert auch den Unterarm." },
    { name: "Hanging Leg Raises", sets: 3, reps: "10–15", rest: "1:00", hit: { Bauch: 1 },
      tip: "Becken nach oben einrollen, nicht nur die Beine schwingen." },
  ] },
  { dow: 3, short: "Arme", title: "Schultern & Arme", focus: ["Schultern", "Bizeps", "Trizeps"], exercises: [
    { name: "Arnold Press", sets: 3, reps: "8–10", rest: "2:00", hit: { Schultern: 1, Trizeps: 0.5 },
      tip: "Handflächen starten zu dir, beim Drücken nach vorne drehen. Kontrolliert ablassen." },
    { name: "Seitheben am Kabel", sets: 4, reps: "12–15", rest: "1:00", hit: { Schultern: 1 },
      tip: "Einarmig, Kabel hinter dem Körper. Konstante Spannung über die ganze Bewegung." },
    { name: "Reverse Flys (Maschine)", sets: 3, reps: "12–15", rest: "1:00", hit: { Schultern: 1, Rücken: 0.5 },
      tip: "Arme fast gestreckt, Bewegung kommt aus der hinteren Schulter, nicht aus dem Nacken." },
    { name: "Dips (oder enges Bankdrücken)", sets: 3, reps: "8–10", rest: "2:00", hit: { Trizeps: 1, Brust: 0.5 },
      tip: "Oberkörper aufrecht für mehr Trizeps. Nur so tief, wie die Schulter es angenehm erlaubt." },
    { name: "Schrägbank-Curls (Kurzhantel)", sets: 3, reps: "10–12", rest: "1:00", hit: { Bizeps: 1 },
      tip: "Bank auf 45°, Arme hängen hinter dem Körper. Starke Dehnung unten." },
    { name: "Trizeps über Kopf am Kabel", sets: 3, reps: "10–12", rest: "1:00", hit: { Trizeps: 1 },
      tip: "Ellbogen zeigen nach vorne und bleiben eng. Unten tief dehnen." },
    { name: "Shrugs (Kurzhantel)", sets: 3, reps: "12–15", rest: "1:00", hit: { Nacken: 1 },
      tip: "Schultern gerade nach oben zu den Ohren ziehen, oben 1 Sekunde halten. Nicht kreisen." },
  ] },
  { dow: 4, short: "Upper", title: "Brust & Rücken", focus: ["Brust", "Rücken", "Schultern"], exercises: [
    { name: "Schrägbankdrücken (Langhantel)", sets: 4, reps: "6–8", rest: "2:30", hit: { Brust: 1, Schultern: 0.5, Trizeps: 0.5 },
      tip: "Bank auf 30°. Stange zum oberen Brustbereich, Ellbogen ca. 45° vom Körper." },
    { name: "Rudern am Kabel (sitzend)", sets: 4, reps: "10–12", rest: "2:00", hit: { Rücken: 1, Bizeps: 0.5 },
      tip: "Brust raus, Griff zum Bauch ziehen und Schulterblätter zusammendrücken." },
    { name: "Brustpresse (Maschine)", sets: 3, reps: "10–12", rest: "1:30", hit: { Brust: 1, Trizeps: 0.5 },
      tip: "Griffe auf Brusthöhe, oben nicht ganz durchstrecken, damit die Spannung bleibt." },
    { name: "Latzug breit", sets: 3, reps: "10–12", rest: "1:30", hit: { Rücken: 1, Bizeps: 0.5 },
      tip: "Stange zur oberen Brust, nicht in den Nacken. Ellbogen nach unten führen." },
    { name: "Butterfly (Maschine)", sets: 3, reps: "12–15", rest: "1:00", hit: { Brust: 1 },
      tip: "Langsam öffnen und in der Mitte kurz halten." },
    { name: "Überzüge am Kabel", sets: 3, reps: "12–15", rest: "1:00", hit: { Rücken: 1 },
      tip: "Arme fast gestreckt, Stange im Bogen bis zu den Oberschenkeln drücken. Isoliert den Latissimus." },
    { name: "Kabel-Crunches", sets: 3, reps: "12–15", rest: "1:00", hit: { Bauch: 1 },
      tip: "Kniend, Seil am Kopf. Wirbelsäule einrollen, nicht aus der Hüfte ziehen." },
  ] },
];
const todayDow = () => new Date().getDay();
const planFor = (dow) => PLAN.find((p) => p.dow === dow) || null;

const totalSets = (p) => p.exercises.reduce((a, x) => a + x.sets, 0);
const restSec = (r) => { const [m, s] = r.split(":").map(Number); return m * 60 + s; };
/* Grobe Dauer: Sätze à ~45 s plus Pausen plus 10 Min. Aufwärmen */
const duration = (p) => Math.round((p.exercises.reduce((a, x) => a + x.sets * (45 + restSec(x.rest)), 0) / 60 + 10) / 5) * 5;

/* ---- Erledigt-Status: pro Datum die Namen der abgehakten Übungen ---- */
const DONE_KEY = "training_done_v2";
let done = (() => { try { return JSON.parse(localStorage.getItem(DONE_KEY)) || {}; } catch (e) { return {}; } })();
for (const k of Object.keys(done)) if (daysUntil(k) < -7) delete done[k];
const saveDone = () => { try { localStorage.setItem(DONE_KEY, JSON.stringify(done)); } catch (e) {} };
/* Datum des gewählten Wochentags in der aktuellen Woche (Mo–So) */
function dateForDow(dow) {
  const d = new Date();
  const mon = (d.getDay() + 6) % 7;
  return toKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - mon + (dow + 6) % 7));
}
const doneSet = (p) => new Set(done[dateForDow(p.dow)] || []);
const doneCount = (p) => { const s = doneSet(p); return p.exercises.filter((x) => s.has(x.name)).length; };
