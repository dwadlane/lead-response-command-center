# Notes for explaining this demo on a call

## What it is, in one breath
A small web app that shows an Owner of an HVAC company which customers are still waiting for a reply, and what unanswered inquiries cost. Everything in it is invented sample data, and the page says so.

## Key decisions

**Why a dashboard plus a calculator.** The dashboard makes the problem visible: names, waits, dollars. The calculator makes it personal: the Owner types their own four numbers and sees their own leak. The calculator is the star because it is the thing an Owner will try for themselves.

**Why these four inputs.** Monthly inquiries, percent unanswered, close rate and average job value are numbers an Owner already knows or can guess in a minute. Each step of the formula is shown on screen with their numbers in it, so nobody has to trust a black box.

**Why it says "estimate" everywhere.** The result assumes the unanswered inquiries would have closed at the same rate as answered ones. That is a reasonable guess, not a fact. Saying so up front is what makes the number believable. The real work, on a Free 15-Minute Call and after, is replacing the guess with the Owner's actual call and message records and putting a dollar value on each lost customer in writing.

**Why a fictional company.** No real client data, no invented testimonials, no invented results. Cedar Valley Heating & Air does not exist. "Demo with sample data" sits in the top bar of every page and in the footer.

**Why it starts from shadcn-admin.** It is an MIT-licensed dashboard shell with a good sidebar, layout and component set. Using it saved time on the plumbing. Everything unrelated was removed (users, tasks, chats, sign in, settings) so the demo is two focused pages. Credit and license are kept. Say plainly that the shell is upstream and the pages, data and formula are new.

**Why static and hash routing.** It runs with no server, no accounts and no cost, and the build is plain files that can go on any static host. Hash links (the `#/` in the address) mean refreshing a page never breaks on a basic host.

**Why the sample day is frozen at 2:40 PM.** So the screenshots and the numbers always match. The 9 waiting people, $16,698 in quotes and $5,844 at risk are computed from the invented list, using a stated 35% close rate.

**Look and feel.** The Gaps2Gains style: warm off-white, ink text, orange for the leak, green for the fix, Inter Tight headlines, soft rounded cards. Light and dark themes, text size buttons, keyboard focus outlines, reduced motion respected.

**Call to action.** One: the Free 15-Minute Call at https://gaps2gains.com/diagnosis. It is in the sidebar, the dashboard hero and the end of the calculator page.

## Honest limits to mention
- It is a picture of how this could look, not a live inbox. It does not connect to phones or messages.
- The calculation is simple on purpose. It ignores repeat work, referrals and maintenance plans.
- Tested in Chromium only. Nothing is deployed.
