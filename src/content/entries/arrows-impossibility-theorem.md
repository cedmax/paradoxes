---
title: "Arrow's impossibility theorem"
format: argument
titleAccent: "impossibility theorem"
searchTerms:
  [
    "Arrow's theorem",
    "Arrow's paradox",
    "Kenneth Arrow",
    "social welfare function",
    "independence of irrelevant alternatives",
    "social choice",
  ]
chapter: collective
order: 70
status: unreconciled
relatedTo: condorcet-paradox
simplification: "heavy"
noMaths: true
sourcesVerified: true
problem: "Is there a fair way to turn everyone's rankings of three or more options into one ranking for the group?"
claimA: "A voting rule should be able to combine any rankings consistently, respect unanimity, ignore irrelevant options and avoid dictatorship."
claimB: "For three or more options and finitely many voters, any rule meeting those other demands gives one voter total control."
claimFraming: correction
whatBreaks: "The hope that a ranking rule can meet every demand. The theorem settles the clash; it does not settle which demand fairness requires giving up."
statusNote: "the theorem itself is proved, so each way out drops a demand: allowing only some patterns of preference, allowing ties that need not carry through, letting other options matter, or asking people to grade rather than rank."
setup: "A committee asks everyone to rank three or more proposals. It wants one ranking for the whole group. It seems reasonable to ask for a consistent result, to respect everyone’s agreement and to give no one person control. It also wants to accept any rankings and to compare two proposals using only people’s preferences between those two."
whyWrong: "Each demand sounds fair on its own. Arrow proved that no rule can meet all of them. The [Condorcet paradox](condorcet-paradox) shows majority voting getting stuck in a circle. Arrow’s result reaches every rule that combines rankings, not just majority voting."
resolution:
  - "The proof does not say that every voting system is unfair. It says these particular demands cannot all be met by a rule working from rankings alone."
  - "For example, give an option 2 points for first place, 1 for second and 0 for third. Three voters rank A, then B, then C. Two rank B, then C, then A. B wins with 7 points to A’s 6. Keep all three options, but let those two voters rank B, then A, then C. A now wins with 8 points to B’s 7. Nobody changed their preference between A and B, only where C sits, yet the group’s comparison of A and B changed. The points rule lets rankings of another option affect that comparison."
  - "Calling all the demands essential to fairness rules out a fair ranking rule. Keeping the hope of such a rule means relaxing a demand or asking voters for more information. The theorem does not choose the trade-off."
positions:
  - title: "Limit the rankings"
    body: "Allow only certain patterns of preference. Cost: the rule cannot accept every set of views people might have."
  - title: "Ask for less than a full ranking"
    body: "Allow A to tie with B and B with C without requiring A to tie with C, while keeping strict preferences consistent. Cost: Gibbard shows that every such rule meeting the other demands gives a fixed group veto power."
  - title: "Let other options matter"
    body: "Use more of each person’s ranking when comparing a pair, as a points system does. Cost: voters can have opportunities to manipulate the result by ranking strategically."
  - title: "Ask for grades"
    body: "Let people rate each option instead of merely ranking them. Cost: grades can use different scales, and other problems of strategic voting remain."
finePrint: "The five demands here follow the Stanford Encyclopedia’s formulation: any set of individual rankings is allowed, including ties; the group’s ranking is complete and has no cycles; if everyone strictly prefers one option, so does the group; no one person’s strict preferences always determine the group’s; and the group’s comparison of a pair depends only on each voter’s comparison of that pair. The result assumes a finite electorate and at least three options. “Fair” in the claims is an everyday judgement, not an extra mathematical condition. The theorem does not establish that all five demands are necessary for fairness. Restricting preferences to a single peak can help in some settings. If strict group preferences must stay transitive but ties need not, Gibbard shows that the only rules satisfying the other demands give a fixed group veto power: any member can block a strict group preference. Grades escape Arrow’s ranking framework but still face other impossibility results."
sources:
  - title: "Stanford Encyclopedia of Philosophy: Arrow's Theorem"
    url: "https://plato.stanford.edu/entries/arrows-theorem/"
    note: "Main source for the five conditions, the theorem’s history, single-peaked preferences, ways of relaxing the conditions and the link to Condorcet’s cycle."
  - title: "Wikipedia: Arrow's impossibility theorem"
    url: "https://en.wikipedia.org/wiki/Arrow%27s_impossibility_theorem"
    note: "Source for rated rules, Gibbard’s theorem, the common misconception, Arrow’s later views and the 2012 quotation."
---
