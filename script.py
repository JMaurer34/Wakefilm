"""Wake product film, narration.

The narrator tells a story, the way you'd tell it to someone across the table. Anything written on
screen is left for the viewer to read; the voice doesn't read it out or list things, except in the
next steps, where each offer is introduced one at a time.
Each line: (id, text, pause after).
"""

INTRO = 5.2          # the title runs on music and sound alone

LINES = [
    # 1. OPENING: the scale of what goes unseen
    ("o1", "Every week, your business produces thousands of signals, across all departments and systems. Each one is telling you something.", .45),
    ("o2", "But only about one in ten of them ever make it into a decision. The rest go dark.", .5),
    ("o3", "And that's exactly where the trouble starts.", .8),

    # 2. THE PROBLEM: it lives between the teams, and it compounds
    ("p1", "Because the problems that cost you the most often don't live in any one place or system. They live in the space between.", .6),
    ("p2", "Here's how it can play out with a single customer. Small changes start to surface, in different corners of the business. Nothing dramatic.", .4),
    ("p3", "Each team sees its own piece. And on its own? It looks harmless.", .45),
    ("p4", "But put the pieces together... and it adds up to a significant loss. One nobody saw coming.", 1.1),
    ("p5", "And that's just one. Right now, hundreds more are compounding in areas all across the business. And most of them, no one is watching.", .45),
    ("p6", "By the time any of it shows up in a report, it's already cost you.", .55),
    ("p6b", "To catch it all, someone would have to read every system, connect all signals across each team, and play out individual scenarios against ranked priorities — 24 hours a day.", .5),
    ("p7", "The data already exists. Most of it just isn't connected or utilized.", 1.0),

    # 3. WAKE
    ("w1", "That's the gap Wake was built to close.", 1.0),
    ("w2", "Wake is operational intelligence. It plugs into the systems and tools you already use, and reads every signal together — around the clock, including the spaces in between.", .9),

    # 4. HOW IT THINKS
    ("k1", "Here's how it thinks.", .3),
    ("k2", "It learns what normal looks like for your business, so the moment something drifts, it notices.", .35),
    ("k3", "It follows the thread across teams to the real cause, works out what's at stake, and ranks it.", .35),
    ("k4", "Then it puts it in front of the person who can fix it — with a clear next step.", .9),

    # 5. THE PRODUCT
    ("d1", "Let's look at an example — this one relating to labor.", .3),
    ("d2", "Wake flagged it in the first week, and traces it to the root cause, influencing the proper response and action. The person who owns it gets the whole story, plus exactly what to do.", .5),
    ("d3", "Your finance and operations leads start their week the same way, with the proper information.", .5),
    ("d4", "And for any additional guidance or context along the way? Just ask.", 3.2),

    # 6. ONE COMPANY, OR A WHOLE PORTFOLIO
    ("s1", "Wake lives right where the work happens. Inside your company, with the people building it every day.", .6),
    ("s2", "And if you're responsible for more than one company, Wake Pro connects them all, so you can see your entire portfolio in one place.", 1.0),

    # 7. WHAT CHANGES
    ("v1", "Instead of a fraction of the picture, you see all of it — and problems are now caught in days, not quarters.", .5),
    ("v1b", "Every team works from the same picture, and every action has an owner.", .6),
    ("v2", "There's no extra dashboard to learn. Wake works inside the tools your team already knows — and makes every one of them smarter.", 1.0),

    # 8. NEXT STEPS, one at a time
    ("n1", "There are a few ways to explore Wake today.", .5),
    ("n2", "The Wake Experience is a hands-on demo, where you can see Wake in action within a simulated company environment.", .5),
    ("n3", "Our team is around to answer your questions, and guide you through the process.", .5),
    ("n4", "And our Founding Partner Program is your opportunity to implement Wake ahead of the commercial launch.", 1.2),

    # 9. CLOSE
    ("c1", "Contact your local Wake rep for further information on this program, or inquire directly through our website for first-time clients.", .6),
    ("c2", "We look forward to working with you.", 5.0),
]
