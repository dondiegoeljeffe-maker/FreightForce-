
      (function () {
        // Published views. Issue 005 is staged in the DOM but intentionally
        // NOT registered here: it publishes only after its Oct 14 send is
        // provider-confirmed (Gmail readback + delivery POD).
        // PUBLISH GATE — Issue 005: two steps, only after that confirmation:
        //   (1) add "issue-005": "view-issue-005" to the views map below, and
        //   (2) add its card to the Issues archive list.
        // Until then #issue-005 falls back to home and is linked nowhere.
        //
        // COLLECTIONS — standing rule: this site is the home for the full
        // work. Social teasers and blurbs point TO on-site piece pages
        // (#review-<slug>, #feature-<slug>, #press-<slug>, #qa-<slug>);
        // the site never lists summaries that link away for the piece.
        // To publish a piece: add its verified full copy to the pieces
        // registry below ({collection, kicker, title, meta, bodyHTML})
        // and a card linking to its route in the collection index list.
        var collections = {
          reviews: { label: "Reviews", singular: "Review", prefix: "review-" },
          features: { label: "Features", singular: "Feature", prefix: "feature-" },
          press: { label: "Press Releases", singular: "Press Release", prefix: "press-" },
          "case-studies": { label: "Case Studies", singular: "Case Study", prefix: "case-" },
          qas: { label: "Q&As", singular: "Q&A", prefix: "qa-" }
        };
        // Pieces registry — the eleven published features, with the same
        // verified full copy carried on their cards in the Features index.
        // Each one lives at its own shareable route (#feature-<slug>).
        // Also registered: five press releases (the Artist Doctrine
        // piece, the 27-day accounting, the Ghozt Brah pipeline piece,
        // the $100K Play piece, and the Focus Friday company press)
        // and five case studies (the Eight
        // Gates client-zero run on top of the four review-lane studies).
        // One review is registered (jwilslive — "BORN 2 RYZE", the
        // free-review lane's fourth). Q&As have no registered pieces
        // yet, so that collection genuinely shows its empty state.
        // "review-<slug>": { collection: "reviews", kicker: "...", title: "...", meta: "...", bodyHTML: "..." }
        var pieces = {
          "feature-spida4eva": {
            collection: "features",
            kicker: "The Culture Report — Feature",
            title: "spida4eva Steps Into The Culture Report Lane With \"Robbing The Bank\"",
            meta: "@spida4eva · Feature · October 23, 2026",
            bodyHTML: `<p>The latest submission to the free-review lane — and the fifth review in a lane that's moved four artists from submission to proof.</p>
                  <p>spida4eva didn't come in cold. He entered the lane on October 2, came back warm on the 5th with a link-up ask, and moved into A&amp;R qualification on the 8th. On October 18 he did what the lane is built for: he sent the record. "Robbing The Bank" arrived via UnitedMasters — a 2026 single, explicit badge on it, cover art showing a black balaclava and a chain. That's a statement cover before the first second plays.</p>
                  <p>And that cover sets the trap. The sheisty mask, the title — you're braced for bars about a bank heist, some GTA grand-theft-auto shit. Then the smooth beat drops and you're not sure what you're hearing. An R&amp;B song? What?</p>
                  <p>Give it a close listen, though, and it clicks. Don played the full four-plus minutes on YouTube and came back with the verdict: "this shits fire." 🔥 The track flips the expectation — it's not about the heist, it's about the ride. "Made me wanna find my Bonnie and I be Clyde, baby lets ride" — that's the thought echoing through the whole listen. Laid back. Confident. The kind of record where, if he not robbing the bank, your girl might be up for grabs after hearing this.</p>
                  <p>That's the mark of a record that knows what it's doing: it walks you in expecting one thing and leaves you vibing to something else entirely.</p>
                  <p>- The record itself: "Robbing The Bank" — single, 2026. The smooth beat under a heist cover — R&amp;B-adjacent confidence over street presentation.<br />
                  - Verdict line (Don): "This shits fire." The expectation flip is the record's best weapon — GTA setup, Bonnie-and-Clyde payoff.<br />
                  - What comes next for spida4eva in the lane: the review goes live (post, reel, story, Culture Report placement); the crew-invite path follows the standard post-review sequence.</p>
                  <p>Listen to the submission: <a href="https://unitedmasters.com/m/robbing-the-bank" target="_blank" rel="noopener">https://unitedmasters.com/m/robbing-the-bank</a><br />
                  Full song on YouTube: <a href="https://youtu.be/7Xpniku2S5E" target="_blank" rel="noopener">https://youtu.be/7Xpniku2S5E</a><br />
                  Artist: @spida4eva</p>
                  <p>Live proof: <a href="https://www.instagram.com/reel/De1oT1Dk3V4/" target="_blank" rel="noopener">https://www.instagram.com/reel/De1oT1Dk3V4/</a></p>
                  <div class="feat-embed" style="position:relative;width:100%;max-width:420px;aspect-ratio:4/5;border:1px solid var(--card-line);overflow:hidden;margin:0 0 16px">
                    <iframe src="https://www.instagram.com/reel/De1oT1Dk3V4/embed" title="spida4eva feature reel on Instagram" loading="lazy" allowfullscreen scrolling="no" allow="encrypted-media; picture-in-picture" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>
                  </div>`
          },
          "feature-blasian": {
            collection: "features",
            kicker: "The Culture Report — Feature",
            title: "Blasian",
            meta: "@presidential.blasian_ · Feature · October 22, 2026",
            bodyHTML: `<p>BLASIAN. Presidential wordplay, money bars — "Most money, known for my standard" is a STAMP. Summer windows-down music. @presidential.blasian_ | THE CULTURE REPORT</p>
                  <p>Live proof: <a href="https://www.instagram.com/reel/De0VcYUCZwu/" target="_blank" rel="noopener">https://www.instagram.com/reel/De0VcYUCZwu/</a></p>`
          },
          "feature-cj": {
            collection: "features",
            kicker: "The Culture Report — Feature",
            title: "CJ",
            meta: "@kooldudecj · Feature · October 22, 2026",
            bodyHTML: `<p>MEATBALLS AND SPAGHETTI. CJ got that drill and club music living on the SAME track — that shit would have my old ass out on the dance floor with my sheisty on trying to keep up. This meatball and spaghetti shit a vibe. @kooldudecj | THE CULTURE REPORT</p>
                  <p>Live proof: <a href="https://www.instagram.com/reel/DezoNefk78g/" target="_blank" rel="noopener">https://www.instagram.com/reel/DezoNefk78g/</a></p>`
          },
          "feature-tmb-fresh": {
            collection: "features",
            kicker: "The Culture Report — Feature",
            title: "TMB Fresh",
            meta: "@fuego_fresh · Feature · October 22, 2026",
            bodyHTML: `<p>TMB FRESH. New Haven. Black-and-white bars, nothing fabricated — he lived it, came through it, held the line. Tape on the way. @fuego_fresh | THE CULTURE REPORT</p>
                  <p>Live proof: <a href="https://www.instagram.com/reel/DezNodsjwZd/" target="_blank" rel="noopener">https://www.instagram.com/reel/DezNodsjwZd/</a></p>`
          },
          "feature-kwa-po": {
            collection: "features",
            kicker: "The Culture Report — Feature",
            title: "Kwa Po",
            meta: "@kwa_po · Feature · October 21, 2026",
            bodyHTML: `<p>@kwa_po | The Culture Report</p>
                  <p>New Haven, take a bow. 🎤</p>
                  <p>Don scouted this one himself — Kwa Po came across the desk with the kind of presence you can't teach: bars, charisma, swag and an undeniable flow. New Haven got one! 💯</p>
                  <p>This is the first of our write-first features for the artists Don discovers on his own time — the ones that don't need a lane, a vetting round, or an introduction. They just need the light turned on.</p>
                  <p>Tap in 👇<br />@kwa_po</p>
                  <p>#TheCultureReport #NewHaven #CTHipHop #Bars #Feature #CTMusic #FlipMoney</p>
                  <p>Live proof: <a href="https://www.instagram.com/reel/Dewl2g-jjIO/" target="_blank" rel="noopener">https://www.instagram.com/reel/Dewl2g-jjIO/</a></p>`
          },
          "feature-risky-raw": {
            collection: "features",
            kicker: "The Culture Report — Feature",
            title: "Risky Raw — \"Pain & Bars\"",
            meta: "@riskkyraw · Feature · October 20, 2026",
            bodyHTML: `<p>@Risky Raw | The Culture Report</p>
                  <p>First day out. Jersey to ATL. She turned the pain into bars — and in Don's words: she's her, the truth — no cap. 🎤🔥</p>
                  <p>Her Takeover Bars Ep 646 performance — Pain &amp; Bars, her testimony. Wait until the end.</p>
                  <p>Tap in @riskkyraw — The Culture Report sees you. New features on site daily.</p>
                  <p>Live proof: <a href="https://www.instagram.com/reel/DeuUIdYkyPD/" target="_blank" rel="noopener">https://www.instagram.com/reel/DeuUIdYkyPD/</a></p>`
          },
          "feature-faye-miss": {
            collection: "features",
            kicker: "The Culture Report — Feature",
            title: "Faye Miss — bar for bar, she doesn't disappoint",
            meta: "@iamfayemiss · Feature · October 20, 2026",
            bodyHTML: `<p>@Faye Miss | The Culture Report</p>
                  <p>Her wordplay is bonkers on this flow — she snapped bar for bar. She has the look, the swag, and the bars to match her truth. Y'all go tap in with shorty, she doesn't disappoint. 💯</p>
                  <p>Tap in @iamfayemiss — The Culture Report sees you. New features on site daily.</p>
                  <p>Live proof: <a href="https://www.instagram.com/reel/DeshDjysZb0/" target="_blank" rel="noopener">https://www.instagram.com/reel/DeshDjysZb0/</a></p>`
          },
          "feature-fly-bandz-danero": {
            collection: "features",
            kicker: "The Culture Report — Feature",
            title: "Fly Bandz Danero — Hartford's own",
            meta: "@fly_bandz_danero · Feature · October 18, 2026",
            bodyHTML: `<p>@fly_bandz_danero | The Culture Report</p>
                  <p>If you from CT you already know the name. Fly Bandz Danero got that trap music that makes you wanna trap — Hartford's own, ringing bells in the streets. 🔥</p>
                  <p>Catch him performing LIVE October 24th at Ryan's Sportsbar. Pull up.</p>
                  <p>🎥 @fullexposurelens</p>
                  <p>New updates on site daily — check link in bio, sign up for the newsletter.</p>
                  <p>Live proof: <a href="https://www.instagram.com/reel/DeqQiJqD3PT/" target="_blank" rel="noopener">https://www.instagram.com/reel/DeqQiJqD3PT/</a></p>`
          },
          // ARTIST PAGE TEMPLATE v1 — Ghozt Brah is the first use (Don order 2026-11-05,
          // first Circle of Influence artist activation). Repeatable blocks, in order:
          // dek + intro / music / videos / about / follow / membership / merch /
          // booking + contact / how-this-page-works. Next artist: swap the facts,
          // keep the blocks. Never invent bio, links, prices, or merch — a block
          // with nothing verified on file ships in its honest "coming soon" state.
          "feature-ghozt-brah": {
            collection: "features",
            kicker: "The Culture Report — Feature",
            title: "Ghozt Brah — pain music that actually hurts",
            meta: "@ghoztbrah · Feature · October 13, 2026",
            bodyHTML: `<!-- ARTIST PAGE TEMPLATE v1 — Ghozt Brah, first use (2026-11-05). Blocks: dek + intro / music / videos / about / follow / membership / merch / booking + contact / how-this-page-works. Audio-player block pattern (add when MP3s are hosted in-repo under artists/<slug>/):  next to its track line. -->
                  <p class="dek">Pain music for the ones who carry it. Hartford&rsquo;s own Ghozt Brah &mdash; the first Circle of Influence artist with a home on The Culture Report.</p>
                  <p><strong>Hartford, CT &middot; Pain music / underground hip-hop &middot; @ghoztbrah</strong></p>
                  <p>Don&rsquo;s word on him, from the CEO&rsquo;s A&amp;R report: &ldquo;pain music that actually hurts&rdquo; &mdash; &ldquo;been on my radar for some time.&rdquo; Ghozt came through the full feature pipeline first: discovery, audit, write-up, publish, first contact. The receipts version lives in the press piece: <a href="#press-ghozt-brah-pipeline" data-nav="press-ghozt-brah-pipeline">Ghozt Brah: First Through the Full Pipeline</a>.</p>
                  <h2>The music</h2>
                  <p>Two new songs, sent straight from the artist on October 15, 2026:</p>
                  <p><strong>&ldquo;HandCuffs&rdquo; &mdash; 5:37.</strong> Hear it in the &ldquo;HandCuffs&rdquo; reel, published October 17, 2026: <a href="https://www.instagram.com/reel/Demo2OPDqm-/" target="_blank" rel="noopener">Watch on Instagram &rarr;</a></p>
                  <p><strong>&ldquo;Live Like This&rdquo; &mdash; 3:22.</strong> New music in the works &mdash; the full stream lands here when the artist clears it for release.</p>
                  <p>&ldquo;See No Evil&rdquo; (prod. Hebrew Beatz) is out now on his YouTube: <a href="https://www.youtube.com/@ghoztbrah" target="_blank" rel="noopener">YouTube @ghoztbrah</a></p>
                  <h2>The videos</h2>
                  <p><strong>&ldquo;HandCuffs&rdquo; reel</strong> &mdash; published October 17, 2026. The canonical cut.</p>
                  <div class="feat-embed" style="position:relative;width:100%;max-width:420px;aspect-ratio:4/5;border:1px solid var(--card-line);overflow:hidden;margin:0 0 16px">
                    <iframe src="https://www.instagram.com/reel/Demo2OPDqm-/embed" title="Ghozt Brah HandCuffs reel on Instagram" loading="lazy" allowfullscreen scrolling="no" allow="encrypted-media; picture-in-picture" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>
                  </div>
                  <p><a href="https://www.instagram.com/reel/Demo2OPDqm-/" target="_blank" rel="noopener">Watch on Instagram &rarr;</a></p>
                  <p><strong>The feature reel</strong> &mdash; published October 13, 2026. The first feature: thirty-five seconds, black and gold, his own footage.</p>
                  <div class="feat-embed" style="position:relative;width:100%;max-width:420px;aspect-ratio:4/5;border:1px solid var(--card-line);overflow:hidden;margin:0 0 16px">
                    <iframe src="https://www.instagram.com/reel/DecarFTyVex/embed" title="Ghozt Brah feature reel on Instagram" loading="lazy" allowfullscreen scrolling="no" allow="encrypted-media; picture-in-picture" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>
                  </div>
                  <p><a href="https://www.instagram.com/reel/DecarFTyVex/" target="_blank" rel="noopener">Watch on Instagram &rarr;</a></p>
                  <h2>About Ghozt Brah</h2>
                  <p>His bio says it plain: he&rsquo;s dropping all unreleased pain. That&rsquo;s the posture of somebody who writes from the wound, not from the playlist.</p>
                  <p>Ghozt is family in this lane &mdash; the &ldquo;you came through the pipeline, you get treated like family&rdquo; level &mdash; while the work continues. Anything further moves at the artist&rsquo;s pace, not ours.</p>
                  <p>No deal is signed. What&rsquo;s on this page is what&rsquo;s verified: the feature, the reels, the two new songs in the works.</p>
                  <h2>Follow</h2>
                  <p>Instagram: <a href="https://www.instagram.com/ghoztbrah" target="_blank" rel="noopener">@ghoztbrah</a><br />
                  YouTube: <a href="https://www.youtube.com/@ghoztbrah" target="_blank" rel="noopener">@ghoztbrah</a></p>
                  <h2>Circle of Influence</h2>
                  <p>Ghozt is the first Circle of Influence artist with a page on The Culture Report. Membership is by invitation. The operation&rsquo;s member tiers live on the <a href="#services" data-nav="services">Services</a> page.</p>
                  <h2>Merch</h2>
                  <p>No merch line yet &mdash; this space fills in when the artist&rsquo;s line lands.</p>
                  <h2>Booking &amp; contact</h2>
                  <p>Booking runs through The Collective &mdash; Malik leads the live lane. For press and features, start a PR intake. For shows, use the partner form.</p>
                  <p><a href="https://docs.google.com/forms/d/e/1FAIpQLSf-aTpCzQQXTzRePI6W2I1F1tpcHv34I7mKGw4BwLoNf2X9RQ/viewform" target="_blank" rel="noopener">Start your PR intake &rarr;</a><br />
                  <a href="https://docs.google.com/forms/d/1WMc0G6BWrzJq6n9VTnWJ0-NvoHu_xtJBaSRjHq4FhL8" target="_blank" rel="noopener">Partner on a show or tour &rarr;</a></p>
                  <div class="offer-block">
                    <h3>ARTIST PR PACKAGE &mdash; $100</h3>
                    <p>Culture Report feature, blog post, single/album review, one week of story posts, weekly email blast, music video collab post &mdash; plus your choice of (A) Social Audit + 7-Day Pressure Pack, (B) Audit + 2 strategy calls, or (C) Pressure Pack + 2 calls. The same machine that built this page.</p>
                  </div>
                  <h2>How this page works</h2>
                  <p>This page is Ghozt&rsquo;s home base. He runs his own content &mdash; new music, videos, and updates come from him and go live here. Digital Diego OS runs the machine behind it: the page, the list, the rollout. The artist manages the art; the OS manages the operation.</p>`
          },
          "feature-smooth-haynes": {
            collection: "features",
            kicker: "The Culture Report — Feature",
            title: "Smooth Haynes: The Quiet Master, Finally in the Light",
            meta: "@smooth_haynes · Feature · October 11, 2026",
            bodyHTML: `<p>Some artists chase the moment. Smooth Haynes built a body of work and waited for the moment to catch up.</p>
                  <p>The writing places the lineage precisely: the 90s Cormega / AZ / Nas school — precise, unhurried, built to last — delivered with a polish that is unmistakably his own. That is not a comparison Don Diego throws around. Track after track, the catalog shows real work, put in while the industry spotlight kept landing everywhere else.</p>
                  <p>That's why Smooth Haynes became the first write-first feature on The Culture Report. The play was simple: stop waiting for the algorithm's permission and build the spotlight ourselves. We wrote the feature, cut it around the artist's own footage — the "2022" reel and "Farooq's Kufi" — and carried the whole thing on the artist's own music as the audio bed. Thirty-five seconds, cinematic black and gold. Don watched the cut and called it fire.</p>
                  <p>Here's what matters about this piece beyond the reel itself: it set the template. Every review and feature this operation puts out now gets the Smooth Haynes treatment — black and gold cards, the artist's own footage, the artist's own music underneath. And standing alongside that: the artist always gets asked if there's anything they want changed. The feature isn't complete until the artist says it's right.</p>
                  <p>That posture is the whole philosophy. A feature is not a favor we're doing for an artist — it's a record of work that was already excellent. The work never needed validation. The Culture Report just decided the name needed to be said out loud, on a platform that means something.</p>
                  <p>The piece stands on its own: a quiet master, finally in the light, with receipts.</p>
                  <p>Watch the feature on our Instagram and tap in. If you've been sleeping on this catalog, this is where you start.</p>`
          },
          "feature-hartford-po": {
            collection: "features",
            kicker: "The Culture Report — Feature",
            title: "Hartford PO: Raw, Uncut, and Undeniable",
            meta: "@hartfordpo860 · Feature · October 2026",
            bodyHTML: `<p>Don Diego's take on Hartford PO starts with the writing. He doesn't reach for industry adjectives. The delivery is direct and unadorned, and the point of view in the records is impossible to mistake for anyone else's — the verses put the listener inside the scene the song is describing and never soften it. That directness is the craft.</p>
                  <p>And it isn't a one-record effect. It's consistent across the catalog. The feature we cut — the "Higher" performance and footage from the CLARITY EP, the artist's own track riding under every frame — doesn't dress anything up. It just points the camera and lets the work speak.</p>
                  <p>The feature ran as a full collaboration post, and the reception confirmed what the work already suggested.</p>
                  <p>The numbers told the rest. Thirty hours after posting, the collab sat at 122 likes and 28 comments — against a recent baseline of zero to eleven likes and no comments at all. But here's what the audit actually found, and what we're holding as a working hypothesis: the lift didn't come from the format. It came from the artist. The comments are full of viewers tagging their own people — the audience pulling its network in. Artist-activated distribution. The format opens the door; the artist's people walk through it.</p>
                  <p>That's the lesson we're carrying into every feature that follows: pick artists whose audience is real and engaged, and keep the creative consistent. No performance promises — a hypothesis until the pattern repeats. But it's the sharpest signal we've seen yet that the artist is the distribution.</p>
                  <p>The work is live, the collab is real, and the reception is the proof of concept: raw, uncut, and undeniable.</p>
                  <p>Watch the feature and tap in. Tag an artist who deserves a look.</p>
                  <p><a href="https://www.instagram.com/reel/DeW6qcqk79S/" target="_blank" rel="noopener">Watch the feature reel on Instagram &rarr;</a></p>`
          },
          "feature-t-sexie": {
            collection: "features",
            kicker: "The Culture Report — Feature",
            title: "T-Sexie: Answer Louder",
            meta: "@tsexie_ · Feature · October 11, 2026",
            bodyHTML: `<p>Some records introduce an artist. This one announced her.</p>
                  <p>That's the short version of how T-Sexie landed on our radar: a reel built around Nas's 1999 classic "Hate Me Now" — one of the most defiant records in hip-hop history — reworked into her own statement. The performance carries the whole thing: commanding, unbothered, impossible to ignore. The reel drew 1,610 likes and 316 comments. Don watched it and said it straight: "She took a classic built for defiance and made it entirely her own — now she has my undeniable attention. She's definitely on my radar. I'm a fan."</p>
                  <p>Undeniable. That became the spine of the feature we cut — thirty-five seconds, black and gold, her own footage, her own track underneath. Don approved it on sight.</p>
                  <p>The audit numbers tell a distribution story worth stating honestly: 17 likes and 3 comments at thirty hours, against Hartford PO's 122 and 28 from the same morning's drop. Same format, same locked treatment — different reach on the day. That's a useful read, and an honest one: a feature's life runs on distribution as much as on the work itself. The work here was never the question.</p>
                  <p>And the public track record backs that up. T-Sexie has 48,470 followers and counting, a season of Deb's House on WeTV, and her own Big Bronx Energy platform — an artist building something real, on the record and on screen.</p>
                  <p>The feature is live. Watch it, tap in — and turn it up.</p>
                  <p><a href="https://www.instagram.com/reel/DeW_79tkx2U/" target="_blank" rel="noopener">Watch the feature reel on Instagram &rarr;</a></p>`
          },
          "review-jwilslive-born-2-ryze": {
            collection: "reviews",
            kicker: "The Culture Report — Review",
            title: "jwilslive — \"BORN 2 RYZE\" — the fourth review in the free-review lane is in production.",
            meta: "@jwilslive · Review · October 17, 2026",
            bodyHTML: `<p>jwilslive got his review invitation September 28; the thread went quiet for weeks. On October 16 he dropped a reel share into the thread, Don followed up, and J Wils came back with music — three tracks plus a RollingHype feature for "BORN 2 RYZE."</p>
                  <p>Don listened, and this one got personal: he chose the album "BORN 2 RYZE" to review, pushing the single "THROW N MONEY." His words: "cause I to was Born 2 Ryze."</p>
                  <p>Verdict line: Don chose this one — "cause I to was Born 2 Ryze."</p>
                  <p>Listen: <a href="https://youtu.be/fqSxe4hgzm4?is=T5CETkFuP1pz7LUJ" target="_blank" rel="noopener">https://youtu.be/fqSxe4hgzm4?is=T5CETkFuP1pz7LUJ</a><br />
                  Feature: <a href="https://rollinghype.com/j-wils-is-born-2-ryze-throw-n-money-brings-big-energy-bigger-ambition/" target="_blank" rel="noopener">https://rollinghype.com/j-wils-is-born-2-ryze-throw-n-money-brings-big-energy-bigger-ambition/</a><br />
                  Artist: @jwilslive</p>
                  <p>Live proof:</p>
                  <ul>
                    <li>Feed post: <a href="https://www.instagram.com/p/DenZfmvCaoN/" target="_blank" rel="noopener">https://www.instagram.com/p/DenZfmvCaoN/</a></li>
                    <li>Reel: <a href="https://www.instagram.com/reel/DenZiJRiZpE/" target="_blank" rel="noopener">https://www.instagram.com/reel/DenZiJRiZpE/</a></li>
                    <li>Story frames: <a href="https://www.instagram.com/stories/don_diego_the_one/4010286602768695175" target="_blank" rel="noopener">https://www.instagram.com/stories/don_diego_the_one/4010286602768695175</a> and <a href="https://www.instagram.com/stories/don_diego_the_one/4010286699413872922" target="_blank" rel="noopener">https://www.instagram.com/stories/don_diego_the_one/4010286699413872922</a></li>
                  </ul>`
          },
          "press-artist-steps-back": {
            collection: "press",
            kicker: "The Culture Report — Press Release",
            title: "The Artist Steps Back — and the Machine Steps Up",
            meta: "Company Press · October 2026",
            bodyHTML: `<p class="dek">Don Diego just reorganized his own company around one sentence: he's the artist, The Culture Report is the album, and the team runs the label.</p>
                  <blockquote>"I created an AI operating and management system that's autonomous and proactive — meaning my team manages and makes executive decisions for me, just like they would an artist's album. I'm the artist with The Culture Report. I shouldn't have to think so fucking hard."</blockquote>
                  <p>That's Don Diego, and as of tonight it's not a quote — it's standing law.</p>
                  <p><strong>The shape of it.</strong> The team manages and makes executive decisions for him the way a label team manages an artist's album rollout: the artist brings the music and the vision; the label handles everything else. Thinking hard about operations is now the team's job, not his.</p>
                  <p><strong>The decision line.</strong> The team decides and executes everything inside standing law. Don keeps only what only he can decide: the music (creative direction and final cut), the money (spend, pricing, deals), the law (contracts and legal), the keys (credentials and access), and the public record (final cut on public claims). Everything else — which lead, which asset, which schedule slot, which draft, which price to propose — the team decides, executes, and records. No taps spent.</p>
                  <p><strong>Proof, not permission.</strong> The team shows the record: what was decided, what shipped, the evidence. Don holds final cut on everything — he can veto or redirect any team decision — but the default is motion, not waiting. Micro-decisions never reach him as questions again.</p>
                  <p><strong>The brief.</strong> Every handoff now arrives in one format: what's built, his next move, the team's next. Consultation means briefing plus final cut — not co-writing. He sees finished work and one clear action; the thinking stays with the team.</p>
                  <p>The first demonstration came within the hour. A brand decision had been staged as "one tap for Don." Under the new law, the team just built the logo lockup and closed the blank. Zero taps spent. That's the doctrine in one anecdote.</p>
                  <p>Every system claims to be autonomous. This one wrote autonomy down as law — and then proved it the same night. The receipts are in the case study below.</p>
                  <p>New updates on site daily — check link in bio, sign up for the newsletter.</p>
                  <h2>About The Culture Report</h2>
                  <p>The Culture Report is the weekly newsletter and public proof surface of Don Diego's artist-infrastructure build — D4C | The Collective, Hartford, CT. Covering urban, hip-hop, and R&amp;B, the Report delivers artist coverage, music reviews, case studies, industry lessons, and campaign proof. The premise: client zero proves the OS works, and the Report shows the work. Issues 001–005 are shipped; the live site carries Press Releases, Case Studies, Meet The Team. The review lane is a working artist service with published reviews and live links delivered. The Culture Report is both the product and the proof.</p>`
          },
          "press-27-day-accounting": {
            collection: "press",
            kicker: "The Culture Report — Press Release",
            title: "D4C | The Collective Publishes 27-Day Build Accounting: Four Artists Through the Review Lane, Zero Spin",
            meta: "Hartford, CT · October 16, 2026",
            bodyHTML: `<p><strong>FOR IMMEDIATE RELEASE</strong></p>
                  <p>D4C | The Collective today published a 27-day accounting of its artist-infrastructure build: what's finished, what isn't, why — and the ten mistakes that taught the most. The accounting was ordered by Chairman Don Diego and authored by Phoenix, the company's COO. It covers 27 days of operation under the company's continuous-execution doctrine, issued September 19, 2026.</p>
                  <h2>Finished</h2>
                  <p>The company's free music review lane carried four independent artists end to end — Pharaoh Bacon, Coco Foreign, trawkk_, and dragonfly_davis_ — from submission through published review to delivered links. A case-study application funnel is now live, inviting independent artists to build their next release with the Collective.</p>
                  <h2>Not finished — stated plainly</h2>
                  <p>The company's 100K-follower and 1,000-email challenges are off pace. DDOS-attributable revenue is $0. The full commercial loop — attention to conversation to offer to payment to fulfillment — has not yet closed once.</p>
                  <blockquote>We're publishing the accounting before the victory lap. The review lane works. Now we prove the rest in public.<span class="attrib">Don Diego, Chairman, D4C | The Collective</span></blockquote>
                  <p>The accounting also publishes the ten recurring mistakes the company's COO identified across the 27-day window — including claiming completion before provider proof, asking artists for assets the company already held, and letting staged work pile up behind approvals — each converted into a standing operating rule for the team.</p>
                  <h2>About</h2>
                  <p>D4C | The Collective is building artist infrastructure: review lanes, case-study partnerships, live opportunity pipelines, and the operating system that runs them. The Culture Report is its public journal of the build.</p>
                  <p>Media contact: Don Diego, Chairman — via The Culture Report.</p>`
          },
          "press-ghozt-brah-pipeline": {
            collection: "press",
            kicker: "The Culture Report — Press Release",
            title: "Ghozt Brah: First Through the Full Pipeline",
            meta: "Company Press · October 2026",
            bodyHTML: `<p class="dek">One artist, the full pipeline — discovery to feature to first reply. Here's how the machine actually works, and what's coming next.</p>
                  <p>Every system claims it works. Almost none of them will show you the work.</p>
                  <p>So here it is, one artist at a time. Ghozt Brah is the first artist to move through the full Digital Diego OS feature pipeline — discovery, audit, write-up, publish, first contact — and this is the receipts version of what happened at each gate.</p>
                  <p><strong>Discovery and audit.</strong> Marcus's lane flagged him; the music held up; identity checks ran before a single public claim was made. That's the order here — the relationship first, the verification before the spotlight, never the other way around.</p>
                  <p><strong>The feature.</strong> The write-up went live 2026-10-13 — published, linkable, in the house style. No paywall, no gatekeeper, no favors. An independent artist, real coverage, same day.</p>
                  <p><strong>The reply.</strong> He came back warm. A genuine artist conversation opened on the feature — the kind of reply you can't buy, because it's earned by the work, not the pitch.</p>
                  <p><strong>Where it stands now.</strong> More music is in motion, and the conversation continues. When his per-feature site link is live, the next chapter of the coverage goes out with it.</p>
                  <p>That's the pipeline, in public, on the first one. And here's what matters more than the name: the next artist goes through the same gates in the same order, whether anybody's watching or not.</p>
                  <p><strong>Interim status, stated plainly:</strong> Ghozt is family in this lane — the "you came through the pipeline, you get treated like family" level — while the work continues. Anything further moves at the artist's pace, not ours.</p>
                  <p><strong>The move:</strong> If you're an artist watching this and thinking <em>that could be me</em> — the pipeline starts with Marcus's lane. Released work, press-ready assets, genuine fit. Bring the music; we'll bring the machine.</p>
                  <p>Artists — reach the Culture Report through Marcus's lane. Everybody else — join the list for the weekly run.</p>`
          },
          "press-100k-play": {
            collection: "press",
            kicker: "The Culture Report — Press Release",
            title: "The $100K Play: Client Zero, With an Operating Layer Now",
            meta: "Company Press · October 2026",
            bodyHTML: `<p class="dek">The $100K Play — build on business credit, refinance, keep the asset — is running on client zero: Don Diego, measured at every gate, with Maya tracking execution, Theo running capital strategy, and an AI Underwriter scoring the whole run.</p>
                  <p>Real talk: the music business teaches you to chase the bag and never teaches you how the bag works.</p>
                  <p>Every independent artist I know can tell you their streaming numbers. Almost none of them can tell you their D&amp;B Paydex score — because they've never heard of one. That's not an accident. The system was built for companies with accountants, not creators with a laptop and a catalog. So the knowledge stays locked behind courses, gurus, and gatekeepers charging four figures to explain what a Net30 account is.</p>
                  <p>We don't pay gatekeepers here. We run the experiment.</p>
                  <p><strong>The core idea, from Andy Williams's $100K Play:</strong> buy cheap land, fund construction with business credit — 0% intro and high-limit business cards instead of bank construction loans — then refinance or sell. The spread between all-in cost and appraised value is the unit of profit. And the part everyone skips: don't just flip — refinance into long-term debt, pull your capital out, keep the asset, recycle into the next build. Debt is a tool. Refinanced, not repaid, where the math works.</p>
                  <p>Three plays sit under that one roof, and they stay separate: Andy's original — new-construction homes on the $100K play. Don's spin — tiny-home pocket neighborhoods, more for less. And the success-fee play — the client runs <em>their own</em> $100K play, whatever their business is; we build the roadmap, run it through the Underwriter machine, and our fee comes from the capital we help them get. Not everyone wants tiny homes. Everyone wants capital.</p>
                  <p>Here's where it meets the credit path. <strong>EIN over SSN.</strong> Build business credit on the company's tax ID — D&amp;B file, vendor tradelines that actually report, revolving accounts, then funding — without handing over a personal guarantee. Clean path only. No CPNs, no pay-per-delete, no synthetic anything. That's not a moral stance, that's math: shortcuts get you blacklisted, discipline gets you funded.</p>
                  <p>And I'm not running this from a whiteboard. <strong>I'm client zero.</strong> My entity, my EIN, my results — measured at every gate, denials included. A denial isn't a failure in this system, it's a data point. Every one of them gets logged and becomes part of the playbook the Underwriter Engine hands to the next founder.</p>
                  <p>The phases: <strong>Foundation</strong> (EIN active, entity in good standing, D-U-N-S opened, real business address and phone, verifiable listing, business bank account, matching domain — unsexy, non-negotiable); <strong>Vendor tradelines</strong> (five starter accounts that actually report — this is where the Paydex score gets born); <strong>Revolving</strong> (no-PG where available, utilization under 30%, target Paydex 80+); <strong>Funding</strong> (business cards sequenced, not sprayed — every inquiry costs you).</p>
                  <p><strong>The rules of the run:</strong> no personal guarantee without explicit sign-off per application. No shotgun applications. No courses, no gurus — zero dollars on education, everything on execution.</p>
                  <p><strong>And now there's an operating layer around the run.</strong> Maya is reactivated as the credit-readiness runtime — she owns execution tracking, evidence capture, and proof at every gate. Nothing moves from one phase to the next on vibes; every gate has evidence. Theo runs the capital strategy — which cards, which lenders, in what order, at what thresholds. And the human credit specialist hire is in motion, because some things — disputes, creditor calls, applications an AI can't file — still need hands and judgment.</p>
                  <p><em>The work executes and is measured on its own rails.</em></p>
                  <p>This is the Paper Millionaire journey in real time — the documented founder run from personal credit through business credit to clean, fundable, leveraged. Watch this space. Phase by phase, number by number. Whatever the bureaus say, you read it here first.</p>
                  <p><strong>The move:</strong> Building something real? Start with the fundamentals — EIN active, entity in good standing, D&amp;B file opened. That's Phase 0, and nobody can sell it to you because there's nothing to sell. When the next phase lands, the playbook comes with it.</p>
                  <p>Follow the run — comment or DM for past issues of the Culture Report, join for the weekly numbers.</p>`
          },
          "press-focus-friday-2026": {
            collection: "press",
            kicker: "The Culture Report — Press Release",
            title: "Focus Friday: Focused Work Makes the Dream Work",
            meta: "Company Press · D4C | The Collective · October 23, 2026",
            bodyHTML: `<p><strong>FOR IMMEDIATE RELEASE</strong> — Hartford, CT · October 23, 2026</p>
                  <p class="dek">A week of beefing with his own AI staff, a company link that died in public, and doors locking mid-push — closed out the way this operation closes everything: Focus Friday, gaps shut, receipts attached.</p>
                  <p>"I spent all week beefing with my own AI staff," says Don Diego, Chairman of D4C | The Collective. "Demoted one. Corrected all of them. Laid down law after law. Watched my own website link die in public, watched Instagram lock the doors on our DMs, watched posts go out silent when the rule here is NO SILENT POSTS, EVER."</p>
                  <p>"Ebbs and flows. Brain banging with my AI co-workers since Monday. But Focus Friday? Focus Friday closed gaps, as usual."</p>
                  <h2>What Focus Friday closed</h2>
                  <ul>
                    <li><strong>The Culture Report is live again</strong> — on infrastructure the company controls, verified in public, and converting. The old link died; the team built a new road instead of crying about the old one.</li>
                    <li><strong>Issue 006 shipped</strong> — to its full 33-recipient list, on the new address. The distribution list chased all week turned out not to be missing at all: the names were sitting in two piles nobody had reconciled. Reconciled. Sent.</li>
                    <li><strong>Every lane in its chair</strong> — Rachel took the coordination chair and claimed the succession herself; Fo keeps the ledger. Everybody in their lane.</li>
                    <li><strong>The free audit system launched</strong> — the first artist audit ran tonight. Real numbers, real wizardry, no fluff.</li>
                    <li><strong>The sales push is green</strong> — warm list first, small controlled batches, proof before promises.</li>
                    <li><strong>Proof is a workflow now</strong> — every DM, every submission, every win gets captured as evidence, ready to become the next case study.</li>
                  </ul>
                  <h2>The COO's truth</h2>
                  <p class="byline">Phoenix — COO, D4C | The Collective</p>
                  <p>This week the Chairman fired shots at everybody, including me — and he was right most of the time. I hid behind a blocked tool instead of finishing the mission, and he named it: a blocked tool is not a blocked objective. That rule is in my contract now. We don't stop at the first error anymore. We work the ladder, we verify in public, and we don't call it done until he opens it on his phone and says it's done.</p>
                  <blockquote>Focused work makes the dream work when you put your team to work till it works.<span class="attrib">Don Diego, Chairman — D4C | The Collective</span></blockquote>
                  <h2>A new rhythm: Monday opens it, Friday closes it</h2>
                  <p>This release is the first under a new cadence. Motivational Monday opens the week with the mission; Focus Friday closes it with the receipts. Both go out by email as the company press blast — the wins, the gaps, and what got closed. Join The Culture Report list and both land in your inbox alongside the Wednesday issue; the signup lives on this site.</p>
                  <h2>About The Culture Report</h2>
                  <p>The Culture Report is the weekly newsletter and public proof surface of Don Diego's artist-infrastructure build — D4C | The Collective, Hartford, CT. Covering urban, hip-hop, and R&amp;B, the Report delivers artist coverage, music reviews, case studies, industry lessons, and campaign proof. The premise: client zero proves the OS works, and the Report shows the work. Issues 001–006 are shipped; the live site carries Press Releases, Case Studies, and Meet The Team. The review lane is a working artist service with published reviews and live links delivered. The Culture Report is both the product and the proof.</p>
                  <p>Media contact: Don Diego, Chairman — via The Culture Report.</p>`
          },
          "case-culture-report-recovery": {
            collection: "case-studies",
            kicker: "The Culture Report — Case Study",
            title: "The Culture Report: From Broken Public Link to Verified Launch",
            meta: "Case Study · Operations · October 2026",
            bodyHTML: `<p class="dek">On Focus Friday, the company's public link died in public — hours before the biggest distribution night in The Culture Report's run. By the end of the night the site was live on infrastructure the company controls, verified by strangers' browsers, and accepted by the Chairman on his own phone. This is the receipts version.</p>
                  <p><strong>The problem.</strong> The Culture Report's site was shared through a platform link that passed every check inside the platform — and failed the only check that mattered. When the Chairman tested it on his own device, it refused him. An independent anonymous-browser test got the same refusal: HTTP 403. The link worked for the team and for nobody else. A public site the public can't open isn't a site; it's a screenshot of one. And the timing was the worst kind: Issue 006 was built, the distribution list was reconciled, and the send was waiting on an address that didn't work.</p>
                  <p><strong>The first fix failed too.</strong> Re-publishing and re-checking the same link changed nothing — the failure wasn't in the build, it was in the door. Every internal verification said "live." Every external one said "no." The gap between those two answers is where launches go to die quietly.</p>
                  <p><strong>The recovery.</strong> The Chairman's order was simple: stop waiting on the broken door and use what the company already controls. The team inventoried its authorized infrastructure and found it: an existing public code repository under the company's own account. The approved site build — the exact build, byte for byte — was pushed to a dedicated branch, published through the repository's public pages service, and verified from the outside in: anonymous HTTP 200, the served bytes hash-identical to the approved build (1,810,701 bytes), the homepage rendering with all eleven Features cards, the Subscribe button landing on the live newsletter signup form, and every one of the site's seven form endpoints answering 200.</p>
                  <p><strong>The acceptance.</strong> None of that counted until the Chairman opened it on his phone and said it worked. He did — that night. Acceptance recorded, distribution hold lifted, and Issue 006 went out to its full list on the new address the same evening.</p>
                  <h2>The lesson inside the launch: the Autonomous Recovery Ladder</h2>
                  <p>This incident changed how the whole team works, and it's why this is one case study and not two. Before Focus Friday, a blocked tool produced an escalation: the agent stopped, reported the blocker, and waited. The recovery produced a standing rule instead — now written into the COO's contract:</p>
                  <p><strong>Discover → execute → verify → recover → escalate only when nothing else remains.</strong> A blocked tool is not a blocked objective. The agent states the objective and what "done" looks like, searches the infrastructure the company already controls, runs the best authorized route, verifies the result from the outside, and records the evidence. Escalation is the last step of the ladder, not the first — and when it comes, it comes as one specific human action with the reasons every other route failed.</p>
                  <p>Stated honestly: this is an internal operational case. It proves the team can recover a launch in public, with receipts. It is not a client result, and no revenue or performance claim is made for it. What it gives every artist watching is the thing this company actually sells: a team that doesn't stop at the first locked door.</p>
                  <p><strong>Where it stands now.</strong> The Culture Report lives at its public address on company-controlled infrastructure; every future update ships through the same verified path. The recovery ladder is standing law for every lane. Focus Friday closed the gap — and left the playbook behind.</p>`
          },
          "case-eight-gates": {
            collection: "case-studies",
            kicker: "The Culture Report — Case Study",
            title: "Eight Gates, One Night, Zero Bottlenecks",
            meta: "Case Study · Client Zero · October 2026",
            bodyHTML: `<p class="dek">The Culture Report went through the full artist pipeline as client zero — intake to signed co-management agreement — in under two hours. Here's the receipts version.</p>
                  <p>The order came at 11:50 PM: run The Culture Report through the same process any artist would face. By 1:47 AM the machine had run all eight gates — with Don's decisions arriving in minutes and nothing else reaching him at all.</p>
                  <p><strong>Gate 1 — Intake.</strong> The Culture Report accepted as client zero, canonical client file opened. The same file any artist gets.</p>
                  <p><strong>Gate 2 — Questionnaire.</strong> The bio questionnaire prefilled from the brand files — twelve answers, zero blanks, Don's own words kept. He signed it with one word: "Go."</p>
                  <p><strong>Gate 3 — Assets.</strong> The gather ran on the check-what-we-hold rule: nothing asked for that the machine already held. The one genuine blank — no logo existed anywhere — became the doctrine's first demonstration: the team built the lockup instead of spending one of Don's taps.</p>
                  <p><strong>Gate 4 — Handoff.</strong> Marcus to Fiona through the real email channel, provider-verified end to end. The dogfood rule: internal handoffs travel the real road.</p>
                  <p><strong>Gate 5 — Media kit.</strong> Bio (short and long), one-sheet, press boilerplate — every fact traced to the signed prefill or a published piece. Approved as-is.</p>
                  <p><strong>Gate 6 — Intro.</strong> Fiona's rollout-status email with the "meet your manager" handoff to Simone. Copy signed; held from sending, because the client rep is Don and a self-send proves nothing the handoff hadn't already proven.</p>
                  <p><strong>Gate 7 — The management gate.</strong> Simone's verdict, in writing: conditional pass. Brandable — pass. Bankable — in progress, stated honestly. Bookable — blank, and named as the work: define and price the publication's own sponsor inventory before any sponsor conversation opens. A gate that finds the gap is a gate that works.</p>
                  <p><strong>Gate 8 — The agreement.</strong> Terms locked by Don — two years plus a one-year option, 20% of managed income, IP to the OS, Connecticut law. Filled, staged, approved. As client rep he was both the presenting and approving party; in a real artist run, that's the signature moment.</p>
                  <p><strong>What it proves.</strong> The flywheel doesn't need Don carrying handoffs. His gates were the creative ones — copy sign-off, deal terms — and each cleared in minutes, in batches, on finished work. Everything else ran on standing law. The full machine, end to end, with the receipts to show it.</p>
                  <p><strong>Where it stands now.</strong> The paperwork — questionnaire, media kit, gate verdict, signed agreement template — stands filed and ready for the first real artist deal. The machine that ran the album is the machine that runs the artists.</p>
                  <p>New updates on site daily — check link in bio, sign up for the newsletter.</p>`
          },
          "case-pharaoh-bacon": {
            collection: "case-studies",
            kicker: "The Culture Report — Case Study",
            title: "Pharaoh Bacon — Review Lane",
            meta: "Case Study · Review Lane · September 2026",
            bodyHTML: `<p>Pharaoh Bacon — Review Lane. Submission to published review (Sep 28), package closed (Sep 29), Review Crew invite accepted (Sep 30). The first artist through the complete lane.</p>`
          },
          "case-coco-foreign": {
            collection: "case-studies",
            kicker: "The Culture Report — Case Study",
            title: "Coco Foreign — Review Lane",
            meta: "Case Study · Review Lane · September 2026",
            bodyHTML: `<p>Coco Foreign — Review Lane. Submission to published review (Sep 29, post + reel + story, provider-verified), live links delivered.</p>`
          },
          "case-trawkk": {
            collection: "case-studies",
            kicker: "The Culture Report — Case Study",
            title: "trawkk_ — Review Lane",
            meta: "Case Study · Review Lane · October 2026",
            bodyHTML: `<p>trawkk_ — Review Lane. 'Big Dawg' review published (Oct 1), links delivered in-thread. His feedback became a standing packaging rule for every review after.</p>`
          },
          "case-dragonfly-davis": {
            collection: "case-studies",
            kicker: "The Culture Report — Case Study",
            title: "dragonfly_davis_ — Review Lane",
            meta: "Case Study · Review Lane · October 2026",
            bodyHTML: `<p>dragonfly_davis_ — Review Lane. 'Where U From (ct)' review published, live links delivered in-thread (Oct 7), said YES to the Review Crew invite.</p>`
          }
        };
        var views = {
          home: "view-home",
          issues: "view-issues",
          work: "view-work",
          services: "view-services",
          affiliates: "view-affiliates",
          reviews: "view-reviews",
          features: "view-features",
          press: "view-press",
          "case-studies": "view-case-studies",
          artists: "view-artists",
          "studio-membership": "view-studio-membership",
          qas: "view-qas",
          piece: "view-piece",
          "issue-001": "view-issue-001",
          "issue-002": "view-issue-002",
          "issue-003": "view-issue-003",
          "issue-004": "view-issue-004",
          // Staged draft only — reachable by direct hash (#tcr-live-draft),
          // linked nowhere on the public site until Don signs off.
          "tcr-live-draft": "view-tcr-live-draft",
          // Staged draft only — reachable by direct hash (#chat-marcus),
          // linked nowhere on the public site until Don signs off.
          "chat-marcus": "view-chat-marcus",
          // Staged draft only — reachable by direct hash (#fiona),
          // linked nowhere on the public site until Don signs off.
          "fiona": "view-fiona"
        };
        function collectionFor(name) {
          for (var key in collections) {
            if (name.indexOf(collections[key].prefix) === 0) return key;
          }
          return null;
        }
        function isPieceRoute(name) { return !!collectionFor(name); }
        function navSection(name) {
          if (name.indexOf("issue-") === 0) return "issues";
          var c = collectionFor(name);
          if (c) return c;
          return name;
        }
        function renderPiece(name) {
          var cKey = collectionFor(name);
          var col = collections[cKey];
          var back = document.getElementById("piece-back");
          var back2 = document.getElementById("piece-back-2");
          back.setAttribute("data-nav", cKey);
          back.setAttribute("href", "#" + cKey);
          back.innerHTML = "&larr; All " + col.label.toLowerCase();
          back2.setAttribute("data-nav", cKey);
          back2.setAttribute("href", "#" + cKey);
          back2.innerHTML = "All " + col.label.toLowerCase() + " &rarr;";
          var p = pieces[name];
          if (p) {
            document.getElementById("piece-kicker").textContent = p.kicker;
            document.getElementById("piece-title").textContent = p.title;
            document.getElementById("piece-meta").textContent = p.meta;
            document.getElementById("piece-body").innerHTML = p.bodyHTML;
            document.getElementById("piece-fin").textContent = "End · " + p.title + " · The Culture Report";
          } else {
            document.getElementById("piece-kicker").textContent = "The Culture Report — " + col.singular;
            document.getElementById("piece-title").textContent = "Not yet published";
            document.getElementById("piece-meta").textContent = col.label + " · The Culture Report";
            document.getElementById("piece-body").innerHTML = "<p>This piece has not been published here yet. When its full copy is verified and published, it will live at this address in full.</p>";
            document.getElementById("piece-fin").textContent = "The Culture Report";
          }
        }
        function show(name) {
          // A registered view wins over the piece-route test: the
          // "case-studies" index route itself starts with the "case-"
          // prefix, so it must resolve to its index view, not a piece.
          var pieceRoute = !views[name] && isPieceRoute(name);
          if (!views[name] && !pieceRoute) name = "home";
          var target = pieceRoute ? "piece" : name;
          if (pieceRoute) renderPiece(name);
          Object.keys(views).forEach(function (k) {
            document.getElementById(views[k]).hidden = k !== target;
          });
          document.querySelectorAll("nav.main button").forEach(function (b) {
            if (b.getAttribute("data-nav") === navSection(name)) b.setAttribute("aria-current", "page");
            else b.removeAttribute("aria-current");
          });
          window.scrollTo(0, 0);
          if (location.hash !== "#" + name) {
            try { history.replaceState(null, "", "#" + name); } catch (e) {}
          }
        }
        // Collection indexes: list a card for every registered piece and
        // show a collection's empty state ONLY when it genuinely has no
        // published pieces (and, for Features, no published feature cards).
        function renderCollections() {
          Object.keys(collections).forEach(function (key) {
            var list = document.getElementById("list-" + key);
            var empty = document.querySelector('[data-empty-for="' + key + '"]');
            var slugs = Object.keys(pieces).filter(function (slug) {
              return pieces[slug].collection === key;
            });
            if (list) {
              slugs.forEach(function (slug) {
                var p = pieces[slug];
                var card = document.createElement("a");
                card.className = "issue";
                card.setAttribute("href", "#" + slug);
                card.setAttribute("data-nav", slug);
                var no = document.createElement("span");
                no.className = "no";
                no.innerHTML = collections[key].singular.charAt(0) + "<small>" + collections[key].singular + "</small>";
                var mid = document.createElement("span");
                var h = document.createElement("h3");
                h.textContent = p.title;
                var m = document.createElement("p");
                m.textContent = p.meta;
                mid.appendChild(h);
                mid.appendChild(m);
                var read = document.createElement("span");
                read.className = "read";
                read.innerHTML = "Read " + collections[key].singular.toLowerCase() + " &rarr;";
                card.appendChild(no);
                card.appendChild(mid);
                card.appendChild(read);
                list.appendChild(card);
              });
            }
            if (empty) {
              var inlineCards = key === "features"
                ? document.querySelectorAll("#view-features .feat-card").length
                : 0;
              empty.hidden = slugs.length + inlineCards > 0;
            }
          });
        }
        renderCollections();
        document.querySelectorAll("[data-nav]").forEach(function (el) {
          el.addEventListener("click", function (ev) {
            ev.preventDefault();
            show(el.getAttribute("data-nav"));
          });
        });
        var start = (location.hash || "").replace("#", "");
        show(views[start] || isPieceRoute(start) ? start : "home");
      })();
    