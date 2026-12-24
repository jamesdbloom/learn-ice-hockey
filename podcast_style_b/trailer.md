# Trailer — Ice Hockey — Learning to Play the Game (script)

**Fourth draft (24 Dec 2026), shortened at the owner's request: the season-by-season tour became one sentence, and the first of the two spoken web addresses was cut. Published 24 Dec 2026** as `/audio/trailer-36030b7f.m4a`, replacing `/audio/trailer-19582062.m4a` (ElevenLabs `eleven_v4`, `mp3_44100_192`, encoded once to AAC 64k mono; the owner chose the Creator tier). A speech-to-text pass matched this draft word for word, and the address is heard as "learn-ice-hockey.com". (The third draft's "Hockey I Q" fix no longer applies: this draft does not say "Hockey IQ".) The 192 kbps MP3 master is backed up outside the repository.
**What it is:** the show's trailer, `<itunes:episodeType>trailer</itunes:episodeType>`. It describes the show and teaches nothing, so it carries no hockey claim beyond what the feed and the site already say.
**Voice:** one voice, chosen by the owner (24 Dec 2026, after reading the script), the ElevenLabs default in `synthesize_style_b.py` (`L0Dsvb3SLTyegXwtm47J`), which is the coach voice in The Basics. The Basics itself is two voices.
**Facts it states, and where they come from (built feed, 24 Dec 2026):**
- each guide has two episodes, Conversation (two hosts, unscripted) and Playing principles (scripted). The Basics is a separate collection and is not a format (`site/src/data/podcast.ts`);
- the series, in feed order: Getting Started (season 1), Foundation (2), Positions (3), Systems and Situations (4), Technique (5), Hockey IQ (6), Off the Ice (7), The Basics (8);
- "built on a written guide, with its sources" is singular for brevity; 6 of the 13 Basics episodes draw on two or three guides, each of which has its sources;
- the one-sentence tour names the series loosely ("the rink itself" is Foundation, "reading the game" is Hockey IQ, "the work you do off the ice" is Off the Ice) and names no episode;
- every guide has a Sources section. Eight guides have no diagram (neither a `diagram:` nor a `drill:` marker), so the trailer does not promise diagrams;
- the spoken address is spelled out with its hyphens. `learnicehockey.com` is a different host;
- no promise is made that every episode flags system-dependent answers. That is unaudited for the unscripted Conversations, so the script only tells the listener to find out what their team plays;
- The Basics' audience is the owner's wording, "newer players or younger players" (20 Oct 2026, "drop any mention of parents"). An "or you help someone learn" limb was cut on 24 Dec 2026 at the owner's ruling, because it put the helper audience back;
- no episode count is spoken, because The Basics' `planned` list is append-only.
**Length:** 1 minute 8 seconds as published (67.7 s), down from 1 minute 39 seconds; the owner found the first version a little long.

Everything between the delimiters is spoken text.

---

===== SCRIPT START =====

This is Ice Hockey: Learning to Play the Game.

It is a podcast about how to play. Where to be on the ice, what to do with the puck, and how to see what is about to happen. Less about the rulebook, and more about the decisions you make on every shift.

Each guide comes as two episodes. A Conversation, where two hosts talk the topic through. And Playing principles, a scripted lesson that sets out plainly what to do, and why.

The episodes run in order: from Getting Started and the rink itself, through every position, to systems, technique, reading the game, and the work you do off the ice.

If you are new to the game, or you are a younger player, there is also The Basics. Shorter episodes on the core things to get right first.

Every episode is built on a written guide, with its sources.

Teams play different systems, so find out what yours plays.

New to the game? Start with The Basics. Otherwise, begin at the beginning, with Getting Started. Ice Hockey: Learning to Play the Game, at learn dash ice dash hockey dot com.

===== SCRIPT END =====
