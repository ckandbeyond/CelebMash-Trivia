# mash — concept rethink

**Status:** proposal, superseding the current CelebMash build
**Audience:** 13–22, played with the 8–30 people you actually talk to
**One line:** A trivia game where the answers are your friends.

---

## 1. What's wrong with the current concept

CelebMash works as a toy. It doesn't work as a social product, for three reasons:

1. **There's nothing at stake.** Guessing that a face is Brad Pitt + Zendaya is a party trick. It produces no information about you or anyone you know, so there's no reason to tell anyone about it.
2. **The content bank is finite and centrally authored.** 24 celebrities is 276 pairs. Once a user has seen a dozen, the novelty is spent and there's no mechanism that refills it.
3. **It's single-player.** Nothing in the loop requires or rewards a second person. A game about socialising can't have "playable alone" as its default state.

The asset worth keeping is narrower than it looks: not celebrities, and not even face-mashing. It's the observation that **an AI-generated image is a shareable artifact people screenshot without being asked.** Hold that; rebuild everything around it.

---

## 2. The playbook we're borrowing

Nikita Bier's apps (tbh, Gas, Locket) share a structure worth copying precisely:

| Principle | What it looked like | What we do |
| --- | --- | --- |
| Time-to-first-laugh under 60s | tbh: no profile, no bio, straight into polls | Phone OTP → name → 5 questions → playing. No profile, ever. |
| The growth loop *is* the gameplay | Gas: your friends are the answer options, so you must invite them | Same. An empty friend list means an empty question bank. |
| Structurally positive-sum | tbh polls were all compliments; no free text | Every answer is a self-declaration. See §6. |
| Notifications are the retention engine | "Someone said you're…" | "Priya guessed 8/10 on you." |
| Mystery as monetization | Gas's God Mode: pay for a hint about who voted | Pay (or invite) to see who guessed what. |
| Bounded graph = instant density | School-scoped | Circle-scoped, capped at 30. |

And one thing to *not* copy: **Gas died in about six months.** Opinion polls have no ground truth, so they can't score, can't improve, and can't be argued with. Once you've been voted "best smile" three times, the app has told you everything it knows. Our fix is the whole idea in §3.

---

## 3. The core mechanic

**Trivia works because there's a right answer. So make your friends the answer key.**

Two sides, both under 15 seconds:

**Side A — Confess.** You get 5 questions a day about yourself. Four options, tap one, done. Feels like a personality quiz, which is to say it feels like self-expression, not labour.

> *Your instant ick?* → bad texters · vapes indoors · says "no offence but" · owns a fedora

**Side B — Guess.** Your friends get your answers back as trivia, without the answer.

> *What did Ck say is his instant ick?* → four options, one is true

Right answer: points, and your **Bond %** with that person goes up. Wrong: they see what you thought.

**The reveal is the product.** Both people get pushed:

> **Priya knows you 80%.** She got 4/5 — but she thought your ick was "owns a fedora."

That last clause is the whole thing. The misses are funnier than the hits, and they arrive pre-written as a conversation opener. Every round ends with a card and a **Send to Priya** button that drops it into iMessage or Snap.

The app doesn't help you socialise. It writes your opening line and hands you the send button.

---

## 4. Why this doesn't run out

- **Content is user-generated but zero-effort.** Every answered question about yourself becomes a playable round for everyone who knows you. n friends × the question bank, refilled by other people's confessions.
- **Two scores, two identities.** *Knowing* (how well you read your friends) and *Being known* — reframed as **Open Book** vs. **Mystery**. Two axes means two badges, two flexes, two screenshots.
- **Bond % is the retention object.** It's mutual, visible, and it decays weekly. It's a streak that another person can see you dropping.
- **Weekly Circle reset.** Sunday 7pm push, leaderboard for who reads the group best. The BeReal/Gas ritual cadence.

Daily questions are **capped at 5**. Scarcity is deliberate — you cannot exhaust the bank in a sitting, and tomorrow has a reason to exist.

---

## 5. Solving cold start (the thing that actually kills these apps)

A social app's first session is, by definition, empty. Three answers:

1. **Celebrity mode becomes the tutorial.** The existing build ships as the 20-second warm-up: mash two famous faces, guess the parents, learn the shape of the game while contacts sync in the background. It reuses the current code almost verbatim and it earns its keep — it just isn't the game any more.
2. **Guess-in-escrow.** You can answer questions about a friend *before they've joined*. The guesses are held, and delivered the moment they sign up. Inviting stops being a chore with a delayed payoff and becomes a round of the game.
3. **The invite hook writes itself.** The invitee's first screen: **"Ck already made 6 guesses about you. See how well he knows you."** Curiosity plus a small social debt.

**Activation metric:** 5 mutual friends within 48 hours. Everything in onboarding is subordinate to that number.

---

## 6. The safety firewall (design, not moderation)

Every app in this genre — Sarahah, YikYak, Gas at points — has been nearly or actually killed by harassment. The defence has to be structural, because a small team cannot moderate its way out:

- **You can only be described by your own answers.** There is no mechanism to rank, rate, or label another person. "Who's the worst dressed" cannot be expressed in this app's data model. This single rule removes the entire harassment surface.
- **No free text in v1.** All questions and all options come from a curated bank. Nothing a user types is ever shown to another user.
- **Age-separated graphs.** 13–17 and 18+ never mix. Non-negotiable, and now effectively table stakes for App Store review.
- **Mutual-only graph.** Block is symmetric and total: you disappear from each other's game entirely, retroactively.
- **Reporting is on bank items, not people** — because people can't author content.

### On the AI face-mash

This is where the original concept carries real risk, and it should be said plainly: **generating photorealistic blended faces from photos of minors is the kind of feature that gets an app pulled.** It's a consent problem, a deepfake problem, and a bullying vector. Note that Gas — the most successful app in this exact category — used no imagery at all. That wasn't an oversight.

The recommendation:

- Face-mash is a **reward**, not the core loop. Unlocked when two people finish a round together, so it's mutual by construction.
- **Both parties tap to approve** before an image exists. Either can delete it, and deletion is absolute.
- **Under-18 accounts get stylized output only** — illustrated or avatar-style, never photorealistic. Keeps the joke, removes the deepfake.
- Watermarked, and never downloadable by the other person without approval.

If that trade feels expensive: the mash isn't load-bearing. The trivia loop stands entirely on its own, and the mash can ship in v1.2 once the graph is real.

---

## 7. Business model, in order of realism for this market

1. **Invites as currency.** 3 invites = 1 reveal. Costs nothing, drives k-factor, and works for the large share of teens with no card on file.
2. **mash+, ~$3/week.** See exactly who guessed what about you. Unlimited reveals, no cooldown. This is Gas's God Mode and it is the proven line item.
3. **Reveal packs**, one-off, for non-subscribers.
4. **Mash cards** as a cosmetic unlock — stylised result artwork. Never randomised, never loot-box-shaped.

---

## 8. Build plan

The current stack can't deliver this, for one decisive reason: **push notifications are the retention engine, and mobile web push is too weak to build a company on.** This has to become a native app.

**Phase 0 — the school test (1 week).**
Keep Vite/React. Add a shared room code, no accounts, no backend beyond a Supabase table. Ten people in one group chat, one afternoon. The only question being tested: *does the miss card make people laugh and screenshot it?* If it doesn't, nothing after this matters.

**Phase 1 — real backend.**
Supabase: phone OTP auth, question bank, answers, guesses, bond scores, circles. Move the Gemini call into an Edge Function — note that the current build inlines `GEMINI_API_KEY` into the client bundle via `vite.config.ts`, which has to be fixed before anything ships publicly regardless.

**Phase 2 — Expo / React Native.**
Push, contacts, share sheet. The web app survives as the landing page and the public result-card viewer, which is where shared screenshots point.

**Phase 3 — the mash unlock,** under the constraints in §6.

---

## 9. What we watch

| Metric | Target | Why |
| --- | --- | --- |
| Time to first laugh | < 60s | If the tutorial round doesn't land, retention is unfixable downstream. |
| Mutual friends at 48h | ≥ 5 | The activation threshold. Predicts everything. |
| k-factor, first 14 days | > 1.0 | Below this it isn't a social product, it's a game with a marketing budget. |
| D1 / D7 | 40% / 20% | Teen social benchmarks. |
| Rounds ending in an outbound share | ≥ 25% | The conversation-proxy thesis, measured. |
| Bond pairs per user | ≥ 3 | One strong bond is a fluke; three is a habit. |

---

## 10. Naming

**mash** — primary. Short, lowercase, means nothing until you've played it, and keeps the repo's equity.
**ick** — funnier, more current, narrower runway.
**deadass** — most native to the audience, hardest to defend in a boardroom.

---

## Open questions for the client

1. Is a platform move to Expo acceptable now, or does Phase 0 need to prove itself on web first?
2. Ship v1 trivia-only, with the face-mash held back to v1.2 — or is the mash considered core?
3. Launch scope: one school, one university, or one friend group?
