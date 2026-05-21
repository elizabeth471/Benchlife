// ╔══════════════════════════════════════════════════════════════════════════╗
// ║  BENCHLIFE — Firebase + CodeSandbox Edition                             ║
// ║                                                                         ║
// ║  HOW TO CUSTOMIZE:                                                      ║
// ║  Everything you'll ever want to change lives in the CONFIG section      ║
// ║  below. Ask Claude: "update my Benchlife CONFIG to ..." and paste       ║
// ║  the new CONFIG block in place of the old one. That's it.               ║
// ╚══════════════════════════════════════════════════════════════════════════╝

import { useState, useEffect, useRef } from "react";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, get, onValue } from "firebase/database";

// ════════════════════════════════════════════════════════════════════════════
// 🔥 FIREBASE — paste your config values here
// ════════════════════════════════════════════════════════════════════════════
const firebaseConfig = {
  apiKey: "AIzaSyA1NTH-LkF5RS_ZuCOs81iP-UuR-ZLrbdE",
  authDomain: "benchlife-b42f4.firebaseapp.com",
  databaseURL: "https://benchlife-b42f4-default-rtdb.firebaseio.com",
  projectId: "benchlife-b42f4",
  storageBucket: "benchlife-b42f4.firebasestorage.app",
  messagingSenderId: "900483288782",
  appId: "1:900483288782:web:ed87ac1ae92aab3ff6ca9f",
};

// ════════════════════════════════════════════════════════════════════════════
// ⚙️  CONFIG — everything you'll ever want to change lives here
//     Ask Claude: "update my Benchlife CONFIG to [what you want]"
//     and paste the new CONFIG block in place of this one.
// ════════════════════════════════════════════════════════════════════════════
const CONFIG = {
  // ── App identity ──────────────────────────────────────────────────────────
  appName: "Benchlife",
  appTagline: "a story generator",
  appFooter: "Ian & Eli, always on a bench somewhere.",

  // ── The shareable URL of your CodeSandbox app ─────────────────────────────
  // Update this if your URL ever changes
  appURL: "https://txzjgx.csb.app/",

  // ── Invite messages ───────────────────────────────────────────────────────
  // {name} = the other person's name, {code} = the passcode, {url} = appURL
  inviteText:
    "Hey {name}! I'm waiting for you on Benchlife 🪑 Open this link and use passcode {code} to join me: {url}",
  inviteEmail: {
    subject: "Join me on Benchlife 🪑",
    body: "Hey {name},\n\nI'm waiting for you on Benchlife!\n\nOpen this link: {url}\nUse passcode: {code}\n\nSee you on the bench.",
  },

  // ── Characters ────────────────────────────────────────────────────────────
  characters: {
    ian: {
      name: "Ian",
      label: "ian",
      tagline: "the one who listens",
      seatColor: "#3D2B1F",
      seatLabel: "I",
    },
    eli: {
      name: "Eli",
      label: "eli",
      tagline: "the one who wonders",
      seatColor: "#7A4020",
      seatLabel: "E",
    },
  },

  // ── Interaction styles ────────────────────────────────────────────────────
  interactionStyles: [
    {
      id: "banter",
      label: "Playful Banter",
      icon: "⚡",
      desc: "Sharp wit, quick comebacks",
    },
    {
      id: "shy",
      label: "Shy Glances",
      icon: "🌸",
      desc: "Stolen looks, soft blushes",
    },
    {
      id: "debate",
      label: "Deep Debate",
      icon: "🌀",
      desc: "Philosophy meets feeling",
    },
    {
      id: "accidental",
      label: "Happy Accident",
      icon: "🎲",
      desc: "Clumsy, unplanned collision",
    },
    {
      id: "silent",
      label: "Comfortable Silence",
      icon: "🌙",
      desc: "Words aren't needed",
    },
    {
      id: "nostalgic",
      label: "Shared Memory",
      icon: "📷",
      desc: "Past meets present",
    },
  ],

  // ── Random story sparks ───────────────────────────────────────────────────
  randomTopics: [
    "a pigeon stealing someone's croissant",
    "a child's lost red balloon drifting overhead",
    "a stranger's dog who refuses to leave",
    "an old book left open on the bench",
    "a sudden unexpected rainstorm",
    "a street musician playing something heartbreaking",
    "a tiny ant carrying something enormous",
    "a phone buzzing nonstop with notifications",
    "a pair of forgotten gloves",
    "a chess game on the next bench over",
    "a perfect cloud shaped like a rabbit",
    "a cat that sits between them without asking",
    "a leaf falling at exactly the wrong moment",
    "an ice cream cart that's just out of reach",
  ],

  // ── Assignment reveal messages ─────────────────────────────────────────────
  revealMessages: {
    ownCharacter: [
      "Speak for yourself.",
      "Your voice. Your move.",
      "The moment is yours.",
      "You set the tone.",
    ],
    otherCharacter: [
      "Surprise — you're speaking for them.",
      "You decide for the other one.",
      "Their fate is in your hands.",
      "You're in their seat now.",
    ],
  },

  // ── Story generation prompt ───────────────────────────────────────────────
  storyPrompt: `Write a short, beautiful love story (3–4 paragraphs) about two people named Ian and Eli (short for Elizabeth) sitting together on a park bench.
The central spark: {topic}.
Their dynamic: {styleLabel} — {styleDesc}.
The moment is initiated by {initiatorName}.
- Warm, literary, poetic third-person voice
- No clichés ("eyes met", "butterflies")
- Rich sensory detail of the bench and the world around them
- End on a quietly hopeful, emotionally resonant note — not a grand declaration
- Under 220 words. Output the story text only, no title or labels.`,

  // ── Theme ─────────────────────────────────────────────────────────────────
  theme: {
    backgroundGradient:
      "linear-gradient(155deg, #F5EFE6 0%, #EDE3D5 55%, #E4D5C0 100%)",
    cardBackground: "rgba(255,255,255,0.58)",
    primaryColor: "#3D2B1F",
    titleColor: "#3D2B1F",
    textColor: "#7A5C42",
    accentColor: "#9C7B5A",
    fontTitle: "'Playfair Display', Georgia, serif",
    fontBody: "'Lora', Georgia, serif",
  },
};
// ════════════════════════════════════════════════════════════════════════════
// End of CONFIG
// ════════════════════════════════════════════════════════════════════════════

// ─── Firebase init ────────────────────────────────────────────────────────────
const firebaseApp = initializeApp(firebaseConfig);
const db = getDatabase(firebaseApp);

// ─── Helpers ──────────────────────────────────────────────────────────────────
const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const roomPath = (code) => `benchlife/rooms/${code}`;
const EMPTY_ROOM = {
  ian: false,
  eli: false,
  decider: null,
  decidingFor: null,
  selectedStyle: null,
  topic: null,
  story: null,
  generating: false,
  ts: 0,
};
const charKeys = Object.keys(CONFIG.characters);
const charA = CONFIG.characters[charKeys[0]];
const charB = CONFIG.characters[charKeys[1]];
const getChar = (key) => CONFIG.characters[key] || charA;
const charName = (key) => getChar(key).name;

function fillTemplate(template, vars) {
  return template.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
}

async function getRoom(code) {
  try {
    const s = await get(ref(db, roomPath(code)));
    return s.exists() ? s.val() : { ...EMPTY_ROOM };
  } catch {
    return { ...EMPTY_ROOM };
  }
}
async function setRoom(code, data) {
  try {
    await set(ref(db, roomPath(code)), { ...data, ts: Date.now() });
  } catch {}
}

// ─── Bench SVG ────────────────────────────────────────────────────────────────
function BenchSVG({ p1Here, p2Here, p1Deciding, p2Deciding, decidingFor }) {
  return (
    <svg
      width="240"
      height="86"
      viewBox="0 0 240 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {[20, 96, 140, 216].map((x, i) => (
        <rect
          key={i}
          x={x}
          y="40"
          width="7"
          height="34"
          rx="3"
          fill="#8B6E4E"
          opacity="0.5"
        />
      ))}
      <rect
        x="10"
        y="33"
        width="220"
        height="9"
        rx="3"
        fill="#A07850"
        opacity="0.72"
      />
      <rect
        x="10"
        y="24"
        width="220"
        height="8"
        rx="3"
        fill="#B5926A"
        opacity="0.62"
      />
      <rect
        x="10"
        y="9"
        width="220"
        height="8"
        rx="3"
        fill="#C4A07A"
        opacity="0.5"
      />
      {[26, 118, 212].map((x, i) => (
        <rect
          key={i}
          x={x}
          y="10"
          width="5"
          height="22"
          rx="2"
          fill="#8B6E4E"
          opacity="0.38"
        />
      ))}

      {p1Deciding && (
        <circle cx="60" cy="19" r="15" fill="#F0C060" opacity="0.25" />
      )}
      {p1Here ? (
        <>
          <circle
            cx="60"
            cy="19"
            r="11"
            fill={charA.seatColor}
            opacity="0.88"
          />
          <text
            x="60"
            y="23"
            textAnchor="middle"
            fontSize="11"
            fill="#F5EFE6"
            fontFamily="serif"
            fontWeight="bold"
          >
            {charA.seatLabel}
          </text>
        </>
      ) : (
        <circle
          cx="60"
          cy="19"
          r="11"
          fill="none"
          stroke="#C4A07A"
          strokeWidth="1.5"
          opacity="0.5"
          strokeDasharray="3 2"
        />
      )}
      {p1Deciding && (
        <text x="60" y="8" textAnchor="middle" fontSize="10">
          {decidingFor === charKeys[1] ? "👑" : "✦"}
        </text>
      )}

      {p2Deciding && (
        <circle cx="180" cy="19" r="15" fill="#F0C060" opacity="0.25" />
      )}
      {p2Here ? (
        <>
          <circle
            cx="180"
            cy="19"
            r="11"
            fill={charB.seatColor}
            opacity="0.78"
          />
          <text
            x="180"
            y="23"
            textAnchor="middle"
            fontSize="11"
            fill="#F5EFE6"
            fontFamily="serif"
            fontWeight="bold"
          >
            {charB.seatLabel}
          </text>
        </>
      ) : (
        <circle
          cx="180"
          cy="19"
          r="11"
          fill="none"
          stroke="#C4A07A"
          strokeWidth="1.5"
          opacity="0.5"
          strokeDasharray="3 2"
        />
      )}
      {p2Deciding && (
        <text x="180" y="8" textAnchor="middle" fontSize="10">
          {decidingFor === charKeys[0] ? "👑" : "✦"}
        </text>
      )}
    </svg>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function Benchlife() {
  const {
    theme,
    appName,
    appTagline,
    appFooter,
    appURL,
    inviteText,
    inviteEmail,
    interactionStyles,
    randomTopics,
    revealMessages,
    storyPrompt,
    characters,
  } = CONFIG;

  const [screen, setScreen] = useState("join");
  const [passcode, setPasscode] = useState("");
  const [character, setCharacter] = useState(null);
  const [room, setRoomState] = useState({ ...EMPTY_ROOM });
  const [joinError, setJoinError] = useState("");
  const [revealMsg, setRevealMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const codeRef = useRef("");
  const charRef = useRef("");
  const genRef = useRef(false);
  const screenRef = useRef("join");
  const unsubRef = useRef(null);

  useEffect(() => {
    screenRef.current = screen;
  }, [screen]);

  const buildRevealMsg = (r, char) => {
    if (r.decider !== char) return;
    setRevealMsg(
      pickRandom(
        r.decidingFor === char
          ? revealMessages.ownCharacter
          : revealMessages.otherCharacter
      )
    );
  };

  const startListening = (code, char) => {
    if (unsubRef.current) unsubRef.current();
    unsubRef.current = onValue(ref(db, roomPath(code)), (snap) => {
      const r = snap.val() || { ...EMPTY_ROOM };
      const cur = screenRef.current;
      setRoomState(r);
      const both = r[charKeys[0]] && r[charKeys[1]];
      if (cur === "waiting" && both && r.decider) {
        buildRevealMsg(r, char);
        setScreen("reveal");
      }
      if (cur === "reveal" && r.selectedStyle && r.generating)
        setScreen("loading");
      if (cur === "choose" && r.selectedStyle && r.generating)
        setScreen("loading");
      if (cur === "loading" && r.story && !r.generating) setScreen("story");
      if ((cur === "choose" || cur === "reveal") && !both) setScreen("waiting");
    });
  };

  // ── Join: claim seat, then go to invite screen ─────────────────────────────
  const handleJoin = async () => {
    setJoinError("");
    const code = passcode.toUpperCase().replace(/\s/g, "");
    if (code.length < 3) {
      setJoinError("Passcode must be at least 3 characters.");
      return;
    }
    if (!character) {
      setJoinError("Choose who you are first.");
      return;
    }
    const r = await getRoom(code);
    if (r[character]) {
      setJoinError(`${charName(character)}'s seat is already taken.`);
      return;
    }
    const updated = { ...r, [character]: true };
    if (updated[charKeys[0]] && updated[charKeys[1]] && !updated.decider) {
      updated.decider = pickRandom(charKeys);
      updated.decidingFor = pickRandom(charKeys);
    }
    await setRoom(code, updated);
    codeRef.current = code;
    charRef.current = character;
    startListening(code, character);

    // If both players already seated (partner joined first), skip invite
    if (updated[charKeys[0]] && updated[charKeys[1]] && updated.decider) {
      buildRevealMsg(updated, character);
      setScreen("reveal");
    } else {
      setScreen("invite"); // ← new invite screen
    }
  };

  // ── Invite helpers ─────────────────────────────────────────────────────────
  const otherCharKey = () => charKeys.find((k) => k !== charRef.current);
  const otherCharName = () => charName(otherCharKey());

  const inviteVars = () => ({
    name: otherCharName(),
    code: codeRef.current,
    url: appURL,
  });

  const handleInviteText = () => {
    const body = fillTemplate(inviteText, inviteVars());
    window.open(`sms:?body=${encodeURIComponent(body)}`);
  };

  const handleInviteEmail = () => {
    const subject = fillTemplate(inviteEmail.subject, inviteVars());
    const body = fillTemplate(inviteEmail.body, inviteVars());
    window.open(
      `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        body
      )}`
    );
  };

  const handleCopyLink = () => {
    const msg = fillTemplate(inviteText, inviteVars());
    navigator.clipboard.writeText(msg).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleStylePick = async (style) => {
    if (genRef.current) return;
    genRef.current = true;
    setScreen("loading");
    const topic = pickRandom(randomTopics);
    const r = await getRoom(codeRef.current);
    await setRoom(codeRef.current, {
      ...r,
      selectedStyle: style,
      topic,
      generating: true,
      story: null,
    });
    const initiatorName = charName(r.decidingFor);
    const prompt = storyPrompt
      .replace("{topic}", topic)
      .replace("{styleLabel}", style.label)
      .replace("{styleDesc}", style.desc)
      .replace("{initiatorName}", initiatorName);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const story =
        data.content?.find((b) => b.type === "text")?.text?.trim() ||
        "Something went wrong.";
      const fresh = await getRoom(codeRef.current);
      await setRoom(codeRef.current, { ...fresh, story, generating: false });
    } catch {
      genRef.current = false;
    }
  };

  const handleReset = async () => {
    genRef.current = false;
    const r = await getRoom(codeRef.current);
    const decider = pickRandom(charKeys);
    const decidingFor = pickRandom(charKeys);
    await setRoom(codeRef.current, {
      ...r,
      selectedStyle: null,
      topic: null,
      story: null,
      generating: false,
      decider,
      decidingFor,
    });
    buildRevealMsg({ decider, decidingFor }, charRef.current);
    setScreen("reveal");
  };

  const handleLeave = async () => {
    if (unsubRef.current) unsubRef.current();
    if (codeRef.current && charRef.current) {
      const r = await getRoom(codeRef.current);
      await setRoom(codeRef.current, {
        ...r,
        [charRef.current]: false,
        decider: null,
        decidingFor: null,
      });
    }
    codeRef.current = "";
    charRef.current = "";
    setPasscode("");
    setCharacter(null);
    setScreen("join");
    setRoomState({ ...EMPTY_ROOM });
    genRef.current = false;
  };

  const myChar = charRef.current;
  const isDecider = room.decider === myChar;
  const charForMe = room.decidingFor;
  const charForName = charName(charForMe);
  const isCross = isDecider && charForMe !== myChar;
  const p1Here = room[charKeys[0]];
  const p2Here = room[charKeys[1]];

  const s = buildStyles(theme);

  return (
    <div style={s.root}>
      <style>{buildCSS(theme)}</style>

      <header style={s.header}>
        <p style={s.tagline}>{appTagline}</p>
        <h1 style={s.title}>{appName}</h1>
        {screen !== "join" && (
          <div style={s.roomBadge}>
            <span style={s.roomCode}>Room · {codeRef.current}</span>
            <button style={s.leaveBtn} onClick={handleLeave}>
              Leave
            </button>
          </div>
        )}
      </header>

      {/* ── JOIN ── */}
      {screen === "join" && (
        <div style={s.card} className="bl-fadeIn">
          <BenchSVG p1Here={false} p2Here={false} />
          <p style={s.cardTitle}>Find your bench</p>
          <p style={s.cardSub}>
            Enter a passcode to create or join a room, then choose your seat.
          </p>
          <div style={s.fieldGroup}>
            <label style={s.label}>Passcode</label>
            <input
              style={s.input}
              placeholder="e.g. SUNNYPARK"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === "Enter" && handleJoin()}
              maxLength={20}
            />
          </div>
          <div style={s.fieldGroup}>
            <label style={s.label}>Who are you?</label>
            <div style={s.charRow}>
              {charKeys.map((key) => {
                const ch = characters[key];
                const active = character === key;
                return (
                  <button
                    key={key}
                    style={{ ...s.charBtn, ...(active ? s.charActive : {}) }}
                    onClick={() => setCharacter(key)}
                  >
                    <span
                      style={{
                        ...s.charName,
                        ...(active ? { color: "#F5EFE6" } : {}),
                      }}
                    >
                      {ch.name}
                    </span>
                    <span
                      style={{
                        ...s.charSub,
                        ...(active ? { color: "#C4A07A" } : {}),
                      }}
                    >
                      {ch.tagline}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          {joinError && <p style={s.error}>{joinError}</p>}
          <button style={s.primaryBtn} onClick={handleJoin}>
            Take a seat →
          </button>
        </div>
      )}

      {/* ── INVITE ── */}
      {screen === "invite" && (
        <div style={s.card} className="bl-fadeIn">
          <BenchSVG p1Here={p1Here} p2Here={p2Here} />
          <p style={s.cardTitle}>Invite {otherCharName()}</p>
          <p style={s.cardSub}>
            Your seat is saved. Now invite <strong>{otherCharName()}</strong> to
            join you on the bench.
          </p>

          <div style={s.inviteBox}>
            <p style={s.invitePreview}>
              "{fillTemplate(inviteText, inviteVars())}"
            </p>
          </div>

          <div style={s.inviteBtns}>
            <button style={s.inviteBtn} onClick={handleInviteText}>
              <span style={s.inviteBtnIcon}>💬</span>
              <span>Send as Text</span>
            </button>
            <button style={s.inviteBtn} onClick={handleInviteEmail}>
              <span style={s.inviteBtnIcon}>✉️</span>
              <span>Send as Email</span>
            </button>
          </div>

          <button style={s.copyBtn} onClick={handleCopyLink}>
            {copied ? "✓ Copied!" : "Copy message"}
          </button>

          <button style={s.skipBtn} onClick={() => setScreen("waiting")}>
            Already told them — go to waiting room →
          </button>
        </div>
      )}

      {/* ── WAITING ── */}
      {screen === "waiting" && (
        <div style={s.card} className="bl-fadeIn">
          <BenchSVG p1Here={p1Here} p2Here={p2Here} />
          <p style={s.cardTitle}>Waiting for {otherCharName()}…</p>
          <p style={s.cardSub}>
            Your seat is saved as <strong>{charName(myChar)}</strong>.<br />
            The bench will come alive when they arrive.
          </p>
          <div style={s.dots}>
            <span className="bl-dot" />
            <span className="bl-dot" />
            <span className="bl-dot" />
          </div>
          <button style={s.outlineBtn} onClick={() => setScreen("invite")}>
            ← Send invite again
          </button>
        </div>
      )}

      {/* ── REVEAL ── */}
      {screen === "reveal" && (
        <div style={s.card} className="bl-fadeIn">
          <BenchSVG
            p1Here={p1Here}
            p2Here={p2Here}
            p1Deciding={room.decider === charKeys[0]}
            p2Deciding={room.decider === charKeys[1]}
            decidingFor={room.decidingFor}
          />
          {isDecider ? (
            <>
              <div style={s.assignBadge}>
                <span style={s.assignLabel}>
                  {isCross
                    ? `You're speaking for ${charForName} 👑`
                    : `You're speaking for yourself ✦`}
                </span>
              </div>
              <p style={s.revealLine}>{revealMsg}</p>
              <p style={s.cardSub}>
                {isCross
                  ? `You play as ${charName(
                      myChar
                    )} — but right now you decide how ${charForName} connects.`
                  : `You decide how ${charForName} starts things off.`}
              </p>
              <button style={s.primaryBtn} onClick={() => setScreen("choose")}>
                Choose the vibe →
              </button>
            </>
          ) : (
            <>
              <div style={s.assignBadge}>
                <span style={s.assignLabel}>
                  {charName(room.decider)} is deciding
                  {room.decidingFor !== room.decider
                    ? ` for ${charForName} 👑`
                    : ` for themselves ✦`}
                </span>
              </div>
              <p style={s.cardSub}>Sit tight — they're setting the scene.</p>
              <div style={s.dots}>
                <span className="bl-dot" />
                <span className="bl-dot" />
                <span className="bl-dot" />
              </div>
              <p style={s.hint}>Your turn may come next round.</p>
            </>
          )}
        </div>
      )}

      {/* ── CHOOSE ── */}
      {screen === "choose" && (
        <div style={{ ...s.card, maxWidth: 560 }} className="bl-fadeIn">
          <BenchSVG
            p1Here={p1Here}
            p2Here={p2Here}
            p1Deciding={room.decider === charKeys[0]}
            p2Deciding={room.decider === charKeys[1]}
            decidingFor={room.decidingFor}
          />
          <p style={s.cardTitle}>
            How does <strong>{charForName}</strong> connect?
          </p>
          {isCross && (
            <div style={s.crossNote}>
              You play as {charName(myChar)} — but you're calling this for{" "}
              {charForName}.
            </div>
          )}
          <div style={s.grid}>
            {interactionStyles.map((style) => (
              <button
                key={style.id}
                style={s.styleCard}
                onClick={() => handleStylePick(style)}
              >
                <span style={s.styleIcon}>{style.icon}</span>
                <span style={s.styleLabel}>{style.label}</span>
                <span style={s.styleDesc}>{style.desc}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── LOADING ── */}
      {screen === "loading" && (
        <div style={s.card} className="bl-fadeIn">
          <BenchSVG p1Here={p1Here} p2Here={p2Here} />
          <p style={s.cardTitle}>Writing your story…</p>
          {room.selectedStyle && (
            <p style={s.cardSub}>
              <em>
                {room.selectedStyle.icon} {room.selectedStyle.label}
              </em>{" "}
              — setting the scene
            </p>
          )}
          <div style={s.dots}>
            <span className="bl-dot" />
            <span className="bl-dot" />
            <span className="bl-dot" />
          </div>
          <p style={s.hint}>The story is being written for both of you.</p>
        </div>
      )}

      {/* ── STORY ── */}
      {screen === "story" && (
        <div style={{ ...s.card, maxWidth: 620 }} className="bl-fadeIn">
          <BenchSVG p1Here={p1Here} p2Here={p2Here} />
          <div style={s.metaRow}>
            {room.selectedStyle && (
              <span style={s.metaBadge}>
                {room.selectedStyle.icon} {room.selectedStyle.label}
              </span>
            )}
            {room.decidingFor && (
              <span style={s.metaFor}>
                {room.decider === room.decidingFor
                  ? `${charName(room.decider)} spoke for themselves`
                  : `${charName(room.decider)} spoke for ${charName(
                      room.decidingFor
                    )}`}
              </span>
            )}
            {room.topic && (
              <span style={s.metaTopic}>
                sparked by: <em>{room.topic}</em>
              </span>
            )}
          </div>
          <article style={s.storyBox}>
            {(room.story || "").split("\n\n").map((p, i) => (
              <p key={i} style={{ ...s.para, ...(i === 0 ? s.paraFirst : {}) }}>
                {p}
              </p>
            ))}
          </article>
          <div style={s.actionRow}>
            <button style={s.outlineBtn} onClick={handleLeave}>
              ← Leave bench
            </button>
            <button style={s.primaryBtn} onClick={handleReset}>
              ↺ New story
            </button>
          </div>
          <p style={s.hint}>A new story re-rolls who decides for whom.</p>
        </div>
      )}

      <footer style={s.footer}>{appFooter}</footer>
    </div>
  );
}

// ─── Style builders ───────────────────────────────────────────────────────────
function buildCSS(t) {
  return `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Lora:ital,wght@0,400;0,500;1,400&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #F5EFE6; }
    @keyframes bl-fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
    .bl-fadeIn { animation: bl-fadeUp 0.48s ease both; }
    @keyframes bl-pulse { 0%,100% { opacity:0.2; transform:scale(0.72); } 50% { opacity:1; transform:scale(1.1); } }
    .bl-dot { display:inline-block; width:9px; height:9px; border-radius:50%; background:${t.accentColor}; animation:bl-pulse 1s ease-in-out infinite; }
    .bl-dot:nth-child(2){animation-delay:.22s} .bl-dot:nth-child(3){animation-delay:.44s}
    input:focus { outline:none; border-color:${t.primaryColor} !important; box-shadow:0 0 0 3px rgba(61,43,31,0.1); }
    button:active { opacity:0.75; }
  `;
}

function buildStyles(t) {
  return {
    root: {
      minHeight: "100vh",
      background: t.backgroundGradient,
      fontFamily: t.fontBody,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "28px 16px 56px",
    },
    header: { textAlign: "center", marginBottom: "26px" },
    tagline: {
      fontFamily: t.fontBody,
      fontStyle: "italic",
      fontSize: "11px",
      letterSpacing: "0.2em",
      color: t.accentColor,
      textTransform: "uppercase",
      marginBottom: "4px",
    },
    title: {
      fontFamily: t.fontTitle,
      fontSize: "clamp(44px,9vw,70px)",
      fontWeight: 600,
      color: t.titleColor,
      letterSpacing: "-0.02em",
      lineHeight: 1,
      marginBottom: "10px",
    },
    roomBadge: {
      display: "inline-flex",
      alignItems: "center",
      gap: "10px",
      background: "rgba(61,43,31,0.08)",
      borderRadius: "20px",
      padding: "4px 14px",
      marginTop: "4px",
    },
    roomCode: {
      fontFamily: t.fontBody,
      fontSize: "12px",
      color: "#5C3D25",
      letterSpacing: "0.07em",
    },
    leaveBtn: {
      background: "none",
      border: "none",
      fontFamily: t.fontBody,
      fontSize: "11px",
      color: t.accentColor,
      cursor: "pointer",
      textDecoration: "underline",
    },
    card: {
      width: "100%",
      maxWidth: 470,
      background: t.cardBackground,
      backdropFilter: "blur(14px)",
      border: "1.5px solid rgba(160,120,80,0.22)",
      borderRadius: "22px",
      padding: "28px 26px 24px",
      boxShadow:
        "0 12px 48px rgba(100,70,40,0.11),0 2px 8px rgba(100,70,40,0.05)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "15px",
    },
    cardTitle: {
      fontFamily: t.fontTitle,
      fontSize: "21px",
      color: t.titleColor,
      textAlign: "center",
    },
    cardSub: {
      fontFamily: t.fontBody,
      fontSize: "14px",
      color: t.textColor,
      textAlign: "center",
      lineHeight: 1.65,
    },
    hint: {
      fontFamily: t.fontBody,
      fontStyle: "italic",
      fontSize: "12px",
      color: t.accentColor,
      textAlign: "center",
    },
    inviteBox: {
      width: "100%",
      background: "rgba(61,43,31,0.05)",
      border: "1px solid rgba(160,120,80,0.25)",
      borderRadius: "12px",
      padding: "14px 16px",
    },
    invitePreview: {
      fontFamily: t.fontBody,
      fontStyle: "italic",
      fontSize: "13px",
      color: "#5C3D25",
      lineHeight: 1.6,
      textAlign: "center",
    },
    inviteBtns: { display: "flex", gap: "10px", width: "100%" },
    inviteBtn: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "6px",
      padding: "14px 10px",
      background: t.primaryColor,
      border: "none",
      borderRadius: "12px",
      cursor: "pointer",
      transition: "opacity .18s",
    },
    inviteBtnIcon: { fontSize: "22px" },
    copyBtn: {
      width: "100%",
      padding: "10px",
      background: "transparent",
      border: `1.5px solid rgba(61,43,31,0.28)`,
      borderRadius: "10px",
      fontFamily: t.fontBody,
      fontSize: "13px",
      color: t.titleColor,
      cursor: "pointer",
      transition: "all .18s",
    },
    skipBtn: {
      background: "none",
      border: "none",
      fontFamily: t.fontBody,
      fontStyle: "italic",
      fontSize: "12px",
      color: t.accentColor,
      cursor: "pointer",
      textDecoration: "underline",
      marginTop: "-4px",
    },
    assignBadge: {
      background: t.primaryColor,
      borderRadius: "14px",
      padding: "8px 18px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    assignLabel: {
      fontFamily: t.fontTitle,
      fontSize: "15px",
      color: "#F5EFE6",
      letterSpacing: "0.02em",
    },
    revealLine: {
      fontFamily: t.fontBody,
      fontStyle: "italic",
      fontSize: "16px",
      color: "#5C3820",
      textAlign: "center",
      letterSpacing: "0.02em",
    },
    crossNote: {
      background: "rgba(160,100,50,0.1)",
      border: "1px solid rgba(160,100,50,0.22)",
      borderRadius: "10px",
      padding: "8px 14px",
      fontFamily: t.fontBody,
      fontStyle: "italic",
      fontSize: "12.5px",
      color: "#7A4A2A",
      textAlign: "center",
      lineHeight: 1.55,
    },
    fieldGroup: {
      width: "100%",
      display: "flex",
      flexDirection: "column",
      gap: "7px",
    },
    label: {
      fontFamily: t.fontBody,
      fontSize: "11px",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: t.accentColor,
    },
    input: {
      width: "100%",
      padding: "11px 14px",
      background: "rgba(255,255,255,0.7)",
      border: "1.5px solid rgba(160,120,80,0.3)",
      borderRadius: "10px",
      fontFamily: t.fontBody,
      fontSize: "15px",
      color: t.titleColor,
      letterSpacing: "0.1em",
      transition: "border-color .2s,box-shadow .2s",
    },
    charRow: { display: "flex", gap: "10px", width: "100%" },
    charBtn: {
      flex: 1,
      padding: "12px 10px",
      background: "rgba(255,255,255,0.5)",
      border: "1.5px solid rgba(160,120,80,0.25)",
      borderRadius: "12px",
      cursor: "pointer",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "3px",
      transition: "all .18s ease",
    },
    charActive: {
      background: t.primaryColor,
      borderColor: t.primaryColor,
      boxShadow: "0 6px 20px rgba(61,43,31,0.22)",
    },
    charName: {
      fontFamily: t.fontTitle,
      fontSize: "17px",
      color: t.titleColor,
      fontWeight: 600,
    },
    charSub: {
      fontFamily: t.fontBody,
      fontStyle: "italic",
      fontSize: "11px",
      color: "#8B6E52",
    },
    primaryBtn: {
      width: "100%",
      padding: "13px",
      background: t.primaryColor,
      border: "none",
      borderRadius: "12px",
      fontFamily: t.fontTitle,
      fontSize: "15px",
      color: "#F5EFE6",
      cursor: "pointer",
      letterSpacing: "0.03em",
      transition: "opacity .18s",
      marginTop: "2px",
    },
    error: {
      fontFamily: t.fontBody,
      fontStyle: "italic",
      fontSize: "13px",
      color: "#9C4A2A",
      textAlign: "center",
    },
    dots: { display: "flex", gap: "9px", margin: "6px 0" },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill,minmax(148px,1fr))",
      gap: "10px",
      width: "100%",
      marginTop: "4px",
    },
    styleCard: {
      background: "rgba(255,255,255,0.52)",
      border: "1.5px solid rgba(160,120,80,0.2)",
      borderRadius: "13px",
      padding: "15px 12px",
      cursor: "pointer",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: "4px",
      transition: "all .18s ease",
      boxShadow: "0 2px 10px rgba(100,70,40,0.05)",
    },
    styleIcon: { fontSize: "20px", marginBottom: "2px" },
    styleLabel: {
      fontFamily: t.fontTitle,
      fontSize: "13px",
      fontWeight: 600,
      color: t.titleColor,
      lineHeight: 1.2,
    },
    styleDesc: {
      fontFamily: t.fontBody,
      fontStyle: "italic",
      fontSize: "11px",
      color: "#8B6E52",
      lineHeight: 1.4,
    },
    metaRow: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      gap: "8px",
      width: "100%",
      paddingBottom: "14px",
      borderBottom: "1px solid rgba(160,120,80,0.2)",
    },
    metaBadge: {
      background: t.primaryColor,
      color: "#F5EFE6",
      borderRadius: "20px",
      padding: "3px 12px",
      fontSize: "11px",
      fontFamily: t.fontBody,
      letterSpacing: "0.04em",
    },
    metaFor: {
      background: "rgba(120,70,30,0.12)",
      color: "#6A3A18",
      borderRadius: "20px",
      padding: "3px 12px",
      fontSize: "11px",
      fontFamily: t.fontBody,
      fontStyle: "italic",
    },
    metaTopic: { fontFamily: t.fontBody, fontSize: "12px", color: "#8B6E52" },
    storyBox: { width: "100%" },
    para: {
      fontFamily: t.fontBody,
      fontSize: "15px",
      lineHeight: 1.85,
      color: "#2C1F14",
      marginBottom: "14px",
    },
    paraFirst: { fontSize: "15.5px", fontWeight: 500 },
    actionRow: {
      display: "flex",
      gap: "10px",
      width: "100%",
      marginTop: "4px",
    },
    outlineBtn: {
      flex: 1,
      padding: "10px 14px",
      background: "transparent",
      border: "1.5px solid rgba(61,43,31,0.28)",
      borderRadius: "10px",
      fontFamily: t.fontBody,
      fontSize: "13px",
      color: t.titleColor,
      cursor: "pointer",
      transition: "opacity .18s",
    },
    footer: {
      marginTop: "44px",
      fontFamily: t.fontBody,
      fontStyle: "italic",
      fontSize: "12px",
      color: "#B09070",
      letterSpacing: "0.04em",
    },
  };
}
