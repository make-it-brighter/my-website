const sections = document.querySelector('.sections');
const reader = document.querySelector('#reader');
const article = document.querySelector('#article-body');
const posts = {
  "i-am-done-with-ai": {
  "title": "I Am Done With AI",
  "date": "2026-12-20",
  "category": "20 December 2026\n@Raj",
  "bodyHtml": "<p>Which, coming from me, is admittedly a rather extraordinary statement. I suppose I should caveat this broad claim by saying I am done with AI being shoved down my throat where I don't want it. I’m calling you out Google.</p>\n<p>On 9 December, <a class=\"post-link\" href=\"https://www.youtube.com/watch?v=HM4pCw4nrFY\">Linus Tech Tips</a> released a little browser extension that removes Gemini from Google Docs, Sheets, Slides, Drive, Gmail and Search. I rather liked it. It is public domain, requires virtually no permissions and lets you individually disable the various AI features Google has introduced across its products.</p>\n<p>I had two problems with it.</p>\n<p>First, I live in Singapore. The extension only supports a handful of Google domains, none of which happen to be google.com.sg.</p>\n<p>Second, I actually quite like Google's AI Overviews. Occasionally.</p>\n<h2 class=\"post-heading\">The solution: Let me decide when I want AI</h2>\n<p>There are searches where an AI Overview saves me the trouble of opening three different websites to piece together an answer. There are others where I know exactly which website I am looking for and would appreciate Google getting out of the way.</p>\n<p>I would quite like to have both experiences available to me.</p>\n<p>So I added a button.</p>\n<p>Where the AI Overview would ordinarily appear, there is now a small bar labelled <strong>Reveal AI Overview</strong>. Clicking it reveals the original Google AI Overview in its entirety. Clicking it again hides it.</p>\n<p>The extension remembers your last preference across searches.</p>\n<p>I also added support for google.com.sg.</p>\n<h2 class=\"post-heading\">How it works</h2>\n<p>Conveniently, Linus had already done most of the work.</p>\n<p>His extension uses CSS to hide individual AI elements. Google still generates and loads the AI Overview whenever it ordinarily would. You simply cannot see it.</p>\n<p>This makes implementing a reveal button remarkably straightforward. Clicking the button temporarily disables the relevant CSS rule, revealing the overview that was sitting there all along.</p>\n<p>By the by, there is a userscript floating around in the <a class=\"post-link\" href=\"https://linustechtips.com/topic/1645121-ai-ruined-google-docs-i-removed-it/\">original forum thread</a> that prevents the AI Overview from loading altogether. That is arguably a more elegant solution if you have absolutely no interest in using the feature.</p>\n<h2 class=\"post-heading\">Try it yourself</h2>\n<p>I've made my modified version available for download <strong><a class=\"post-link\" href=\"/downloads/hide-gemini-reveal.zip\" download>here</a></strong>.</p>\n<p>Installation is fairly straightforward.</p>\n<ol class=\"post-steps\">\n<li>Download and extract the ZIP file.</li>\n<li>Navigate to <code>chrome://extensions</code> in Google Chrome.</li>\n<li>Enable <strong>Developer mode</strong> in the top right corner.</li>\n<li>Click <strong>Load unpacked</strong> and select the extracted folder.</li>\n<li>Refresh any Google tabs you already have open.</li>\n</ol>\n<p>You can customise which AI features you would like to keep through the extension's options page. I took the liberty of giving that page a little aesthetic attention as well.</p>\n<p>A small caveat. The extension relies on Google's internal naming conventions, which Google is at liberty to change whenever it pleases. Your mileage may therefore vary.</p>"
},
  'how-to-class-part-correctly': {
  "title": "How to Class Part correctly",
  "titleHtml": "How to Class Part <em>correctly</em>",
  "date": "2025-09-07",
  "category": "7 September 2025\nFood for Tort",
  "body": [
    "Class participation is an art, not a science. Done right, it will be like you and the prof are on the same wavelength and it feels effortless, but done wrong no amount of effort will change their mind about you.",
    "The first step is to understand your professor’s tolerance for questioning. Some professors welcome constant probing, while others grow exasperated when challenged too often. It is better to test lightly (or better yet, let someone else test it) at the start and adjust based on their reactions. Then, you must ask yourself before you ask if your question would cross this threshold.",
    "Class part is not a game where “the most wins.” As I’m sure all of you have seen from your course outlines, almost all professors have some variant of valuing class participation <em>quality</em> over quantity.",
    "What this means therefore, is that you must aim to become a presence the professor <em>looks forward to hearing.</em> That means coming prepared, responding to classmates, and framing questions in a way that contributes to dialogue rather than disrupting it. A well-timed, thoughtful question leaves a more lasting impression than gunning for 5 questions a class.",
    "I admit I struggle with this myself. I often want to jump in whenever the professor touches on something I’ve read up on. The question I force myself to ask in those moments is: <strong>would this question interrupt the flow of the lecture or derail the discussion</strong>. If the answer is yes, then it is better to hold it for the break or after class. If the question genuinely adds value to the conversation, that is the moment to speak. And sometimes you might even get feedback like “That’s an excellent question.” If you hear that you’re on the right track.",
    "Oh, and if your prof starts sounding like this when you are talking that’s your sign that you should probably talk less…"
  ],
  "video": {
    "src": "/assets/class-participation.mp4",
    "label": "Video accompanying How to Class Part correctly",
    "width": 1280,
    "height": 576
  }
},
  'now-i-know-my-abcs': {
  "title": "Now I Know My ABCs",
  "date": "2025-09-19",
  "category": "19 September 2025\nFood for Tort",
  "body": [
    "Hi everyone, here are some tips to keep in mind for the LRW assignment you have this Saturday, and as we continue the challenging task of mastering legal writing.",
    "The ABCs of legal writing are Accuracy, Brevity and Clarity. However, the order is a bit off far as I’m concerned. Accuracy comes first, because being wrong defeats our arguments outright. However, <em>clarity</em> comes second. If clarity and brevity conflict, choose clarity. Examiners will forgive verbosity under time pressure, but they <strong>will not forgive confusing sentence structure or mistakes of law.</strong> We shall break down these hallmarks in turn.",
    "<strong>(1) What is Accuracy?</strong>",
    "Accuracy is stating the overarching rule correctly, and breaking down the elements. This must subsequently be followed by the authority provided.",
    "Thereafter, in each element, we often analogise our facts to a previous case. Accuracy is being mindful that when we present a summary of the facts of the preceding case, we do not oversimplify or exaggerate the facts to make our analogy seem stronger than it actually is.",
    "Another aspect is keeping the facts of our present case straight. To that end, scrutinise the vignette of facts presented carefully.",
    "<strong>(2) What is Clarity?</strong>",
    "Clarity means not burying the lede. Example:",
    "1. “It will take me about three hours to do the research, four hours to write, three hours to edit, so a total of 10 hours”",
    "2. “It will take me 10 hours to complete the memo. Three hours to do the research, four hours for writing and three hours for editing.”",
    "Although both sentences have the same meaning, Sentence 1 hides the most important part (the lede) while Sentence 2 puts it front and center, improving clarity.",
    "Also, make sure to only have one issue per paragraph, and to check writing intermittently and fix typos.",
    "Furthermore, use consistent party labels throughout. If we start with “claimant” and “defendant”, keep them consistent. Do not swap to “plaintiff” or “Mr. Tan” in later paragraphs.",
    "<strong>(3) What is Brevity?</strong>",
    "Remove filler and throat-clearing. Examples: “It is important to note that,” “It can be seen that,” “I believe that.” Our lines should survive without them.",
    "Cut redundant synonyms. Say “because” rather than “due to the fact that\".",
    "In summary, keep in mind the ABCs of writing on Saturday. When brevity and clarity are in conflict, choose clarity. Take some time during the exam to re-read and rephrase your writing to make it more sound. All the best for your Assignment 1A. 🧡🧡"
  ]
},
  'writing-legal-truisms': {
  "title": "Writing Legal Truisms",
  "date": "2025-09-08",
  "category": "8 September 2025\nFood for Tort",
  "body": [
    "Hey everyone, today’s piece won’t be too long, but should overlap quite nicely with what you’re having to think about as Assignment 1A draws closer.",
    "Let us consider this legal truism: <strong><em>Stare decisis</em></strong>. The lower courts are bound by the decisions of the Court of Appeal and must apply the law as articulated by the apex court. It is not open to the court to apply the law in a manner inconsistent with binding precedent.",
    "This is, by now, a point so implicitly understood, so trite, that it is hardly worth mentioning! However, there is nevertheless a need to <em>remind</em> the court of this fact when writing a legal brief. This is especially true where a rule is debated, but nevertheless subject to binding court precedent.",
    "There, we must as officers of the court <em>helpfully supply</em> a phrase to rouse the court’s memory.",
    "However, there is <em>no need</em> to walk the court through the principles behind stare decisis. In a memo, we convey the rule clearly and concisely. Put another way, we should not restate <em>stare decisis</em> in abstract. Instead, <strong>anchor the point to the specific precedent</strong>.",
    "The model sentence below illustrates the concise, clear tone you are expected to use.",
    "<strong>Model sentence:</strong>",
    "Although criticised in later decisions, [Case] has not been overturned and remains binding on the [Court]."
  ]
},
  'on-attribution': {
  "title": "On Attribution",
  "date": "2026-04-09",
  "category": "9 April 2026\nFood for Tort",
  "body": [
    "Hi everyone. As we prepare for exams, one thing that I am reminded of is the problem of <strong>attribution</strong>.",
    "By now, you all know how to identify sources. The harder part is making sure your reader can tell, at every point, whose view is being expressed. Your writing should be <strong>unambiguous</strong>. The marker should never have to guess whether a proposition is your own, an academic’s, or the court's.",
    "For your own position, use direct markers such as “I argue that” or “In my view”. These signals make it clear that the claim is <strong>yours</strong>.",
    "Likewise, for academic positions, use \"as X notes\" or \"X argues that\".",
    "Things to avoid are weasel phrases such as \"it might be argued that\" (who is arguing?) or \"the literature suggests that\" (what literature?). Be clear on who is putting forth an idea.",
    "Cool cool, but we are lawyers. What about the court's position. How do we write that?",
    "The court's position is a tad more complex.",
    "To start, when you state the court’s legal rule or holding, use “the court held”. When describing the court’s reasoning, use “the court reasoned that” or “In reaching this decision, the court focused on the fact that”. For obiter, use “the court considered that” or “Yong CJ (or the relevant judge) remarked that”. For something the court has routinely and consistently held, use \"The Singapore courts have repeatedly asserted that\" or \"Chan CJ in [X] articulates the court’s consistent view that\"",
    "<strong>Putting it all together</strong>",
    "In <em>Ong Ah Chuan</em>, the Privy Council <strong>held that</strong> the phrase “in accordance with law” in Art 9(1) refers to law that incorporates the fundamental rules of natural justice. (The Verdict/Legal Rule) The court <strong>reasoned that </strong>a narrower reading, under which “law” means only legislation validly enacted by Parliament, would render Art 9(1) little better than a mockery. (Reasoning/Ratio Decidendi) However, the court <strong>considered that </strong>it would be premature to provide a comprehensive list of what constitutes the fundamental rules of natural justice. (Obiter Dicta)",
    "<strong>Final Thoughts</strong>",
    "By the way, since I have added comments (finally), if you have any other phrases you think go towards attribution and would like to share for the benefit of the others, or are just not sure whether a certain phrase properly attributes or ought to be said altogether, feel free to ask me in the comments. Cheers and all the best for the exams ahead!"
  ]
},
  'how-to-end-things': {title:'How to End Things',date:'2026-10-07',category:'7 October 2026\nFood for Tort',body:[
    'A good concluding paragraph should tell the reader what they should take away from everything they have just read. But that alone isn’t enough. A good conclusion shouldn’t just be wrapping up everything you said in a little bow, but instead emphasise the main points. Not everything you wrote deserves equal weight, and the conclusion should only remind the reader of the point (or few points) that should remain in their mind after they put the document down.',
    'This matters particularly in predictive legal writing. By the time a reader reaches your conclusion, you have already done the work of explaining the law, applying it to the facts, and developing your reasoning. The conclusion should not restart that analysis. Instead, it should answer a more practical question: so what?',
    'Depending on what you are writing, that might mean briefly reiterating the points that matter most, stating the outcome you seek, recommending a course of action, or identifying what should happen next.',
    'Consider the difference:',
    'For the reasons discussed above, the defendant is unlikely to succeed.',
    'That gives the reader an answer, but little else.',
    'Compare:',
    'The defendant is therefore unlikely to succeed. We recommend resisting the application and preparing affidavit evidence addressing the weaknesses identified above.',
    'The second version gives the reader both an assessment and a next step. The conclusion earns its place by turning the analysis into something the reader can use.'
  ]},
  "a-funny-thought": {
  "title": "A Funny Thought",
  "date": "2026-09-08",
  "category": "8 September 2026\nFood for Tort",
  "body": [
    "Law school is like having to eat a big stack of pancakes every single day. Sure, it's a little tough, but if you set your mind to it you can eat your stack for the day. Where you run into trouble is when you skip eating your pancakes for the day, and now you have to eat two days worth of pancakes in a single day. Suddenly you're faced with a much tougher task. Each day you fall behind, the challenge of catching up becomes greater and greater.",
    "If you don’t wanna fall behind, eat your daily stack of pancakes. If you’ve already stacked 3 weeks worth of pancakes, well, get to eating already!"
  ]
},
  "stop-quoting-me-please": {
  "title": "Stop Quoting Me Please",
  "date": "2026-08-20",
  "category": "20 August 2026\nFood for Tort",
  "body": [
    "Readers' eyes naturally skip over <em>indented</em> quotations, as well as lengthy in-text quotations. (Admit it, you've done this)",
    "This is almost exactly why we always see the words \"[emphasis added]\" at the end of every indented quotation. It's an implicit \"hey! look here!\" the author writes to direct your attention.",
    "A simple tip not to get the point lost is to <em>paraphrase</em> the gist of the indented quote and avoid the block altogether.",
    "Consider:",
    "<em>Noor Azlin</em> held at [74] that \"doctors in the A&amp;E department work under conditions that are starkly different from that of a specialist or GP. As the Judge found, A&amp;E doctors are entitled, and in fact, expected to adopt a targeted approach and make speedy decisions.\"",
    "As opposed to:",
    "<em>Noor Azlin</em> held that A&amp;E doctors are entitled to adopt a targeted approach, focusing on making speedy decisions given the time pressures they work under: <em>Noor Azlin</em> at [74].",
    "This is not me disavowing quotations entirely, however.",
    "Indented quotations still have a place when the <em>precise language</em> itself matters, such as statutory wording, contractual language, a particularly important (and often cited) judicial formulation, or where your argument turns on <em>exactly</em> how the court expressed something. But even then, the sentence immediately before the quotation should usually tell the reader <strong>why they are about to read it</strong>. So even if the reader's eyes skip over the indented quote, they still know what is there.",
    "Hence the simple rule: If you can paraphrase, do it. If you must have a quote, explain why you are quoting it."
  ]
},
  "framing-the-issue": {
  "title": "Framing the Issue",
  "date": "2026-04-27",
  "category": "27 April 2026\nFood for Tort",
  "body": [
    "It is not enough to write issues in a bare or generic way, such as “I. Battery”, “Did A commit battery?”, “Was A negligent?”, or “Whether A’s omission constitutes negligence.”",
    "That tells the marker the <strong>area of law</strong>, but it does not show understanding of the actual facts engaged.",
    "A better issue statement should <em>combine the facts and the law</em>. It should (1) identify the relevant conduct, (2) the party whose liability is being analysed, and (3) why that conduct is legally contentious.",
    "For example, instead of writing:",
    "“Did A commit battery?”",
    "Write:",
    "“Whether A’s act of throwing a pie at B constitutes the tort of battery.”",
    "Instead of writing:",
    "“Was A negligent?”",
    "Write:",
    "“Whether A, by leaving a spill unattended for 20 minutes, after which B slipped and suffered injury, constitute negligence.”",
    "Instead of writing:",
    "“Whether Director A breached his duty”",
    "Write:",
    "“Whether Director A’s approval of the transaction on [date] amounted to a breach of his directors’ duties.”",
    "The basic point is this: a good issue statement should not merely name the legal category, but indicate to the marker exactly which facts are legally significant and what legal question those facts raise.",
    "A caveat though, for some professors, they prefer not seeing issues laid out in the headings. If that is the case, then merely state the area of law you are going to discuss (e.g “I. Battery”) in your headings, and in your <strong>first sentence</strong> outline the issue statement as aforementioned.",
    "All the best for your exams folks, we’re almost at the end, just keep pushing through!"
  ]
}
};
const studyGroups=[{"label": "Year 1", "subjects": [{"title": "Contract Law", "slug": "contract-law", "intro": "A place to organise the structure of a contractual problem: the agreement, its terms, performance, and the consequences when the relationship breaks down. The eventual guide will bring topic outlines and worked problems together.", "forthcoming": false}, {"title": "Criminal Law", "slug": "criminal-law", "intro": "A framework for working through criminal problems with precision. The eventual guide will organise offence elements, fault requirements, and defences, with close attention to the facts that make each issue worth discussing.", "forthcoming": false}, {"title": "Legal Research & Writing", "slug": "legal-research-and-writing", "intro": "Research and writing belong to the same process. This guide will follow a legal question from finding and evaluating authorities to presenting a clear, supported analysis for a particular reader.", "forthcoming": false}, {"title": "Law of Torts", "slug": "law-of-torts", "intro": "A collection of frameworks for analysing civil wrongs. Planned topics include negligence, intentional torts, and vicarious liability, with examples showing how to frame the issue and connect the facts to each stage of the analysis.", "forthcoming": false}]}, {"label": "Year 2", "subjects": [{"title": "Property Law", "slug": "property-law", "intro": "A reference for thinking about interests in property and the relationships between those who hold them. Planned notes will organise the subject around ownership, competing interests, and the practical significance of the rights being asserted.", "forthcoming": false}, {"title": "Constitutional Law", "slug": "constitutional-law", "intro": "A place to map constitutional institutions, public power, and the questions that arise when its exercise is challenged. The eventual guide will connect conceptual frameworks with the structure of a reasoned constitutional argument.", "forthcoming": true}, {"title": "Corporate Law", "slug": "corporate-law", "intro": "A reference organised around the company, the people who make its decisions, and those affected by them. Planned material will cover governance, directors’ duties, and shareholder disputes, with an emphasis on identifying whose conduct and interests matter.", "forthcoming": true}]}, {"label": "Year 3", "subjects": [{"title": "Legal Theory and Philosophy", "slug": "legal-theory-and-philosophy", "intro": null, "forthcoming": false}, {"title": "Evidence Law", "slug": "evidence-law", "intro": null, "forthcoming": true}]}, {"label": "Legal Skills", "subjects": [{"title": "Issue Spotting", "slug": "issue-spotting", "intro": "An issue statement should connect the relevant conduct, the person whose position is being analysed, and the legal question raised by those facts. Planned exercises will show how to move from a broad topic label to a question that gives the analysis direction.", "forthcoming": true}, {"title": "Predictive Legal Writing", "slug": "predictive-legal-writing", "intro": "Predictive writing asks what is likely to happen and why. This guide will focus on weighing authorities, applying them to the facts, and communicating uncertainty. A conclusion should leave the reader with the assessment that matters and its practical implications.", "forthcoming": true}, {"title": "Academic Legal Writing", "slug": "academic-legal-writing", "intro": "A place to develop arguments about law rather than merely report what authorities say. Planned notes will cover a focused thesis, the structure of an argument, fair treatment of objections, and the use of quotations when their precise language matters.", "forthcoming": true}]}];
const studySubjects=Object.fromEntries(studyGroups.flatMap(group=>group.subjects.map(item=>[item.slug,{...item,group:group.label}])));
studySubjects['contract-law'].sections=[{"heading": "My Experience", "paragraphs": ["Contract Law was one of the earliest subjects I studied in law school, and I found many legal concepts difficult to grasp because it was my first real exposure to the law. I found the practitioner texts on the subject equally dizzying. I distinctly remember sitting down at Starbucks for 3 days in a row during my recess week understanding the topic of breach fully."]}, {"heading": "My Advice", "paragraphs": ["Final exams in law school are usually issue-spotting hypotheticals (hypos). These exams present a story with a conflict, followed by an open-ended prompt like: \"What claims does Party A have against Party B?\"", "For final exams, I would prioritise practising on past hypos and identifying the answers to the following questions: (a) what were the terms of the contract between the parties; and (b) did a party breach the contract, and may the innocent party terminate.", "I would <em>not</em> spend a significant proportion of my analysis on formation and terms. The crux is whether a contractual obligation was breached, and if so, whether it falls under any of the 4 <em>RDC Concrete</em> situations where a breach gives rise to termination, and whether the “defences” of frustration and discharge by performance apply."]}, {"heading": "My Recommended Resources", "resources": true, "paragraphs": ["<em>Basic Principles of Singapore Business Law</em> by A.B.L Phang", "<em>Contract Smart</em> by S.M. Tan", "I recommend your starting point when reading a topic to be the texts above. They provide a simple understanding of what contract law is all about precisely because they were not written for legally sophisticated audiences.", "<em>Contract Law in Singapore</em> by A.B.L Phang and Y. Goh", "This textbook provides greater details on the law.", "<em>Contract Law in Singapore: Cases, Materials and Commentary</em>, 2nd ed by B. Ong and B. Wong", "This is your first port of call if you need to identify the material facts of a case covered in class. The most valuable parts of this book were the blurb at the beginning summarising the background facts and issues of the case, and the “Questions” section.", "<em>Contract Law: Text, Cases, and Materials</em>, 11th ed by E. McKendrick", "I also recommend the following casebook as it summarises many of the old English contract law cases."]}];
studySubjects['criminal-law'].sections=[{"heading": "My Experience", "paragraphs": ["Criminal Law was one of the easier law school subjects, particularly because the cases were engaging and it was principally statute driven. I remember an after-class conversation with my professor, where he lamented that there was little to debate after the Penal Code Review Committee amendments. How tragic.", "Anyway, that is not to say this subject is easy. I remember sitting down at Coffee Bean one day, determined to understand all of s 300 of the Penal Code (murder). After an entire day of studying, I left having completed only my analysis of s 300(<em>d</em>)."]}, {"heading": "My Advice", "paragraphs": ["This subject will take considerable time to study because of the number of offences, their constituent elements, and the factual distinctions between cases.", "I would first prioritise understanding the elements of each offence, particularly the actus reus and mens rea requirements. Once you have a firm grasp of these fundamentals, devote substantial attention to homicide, especially the different limbs of murder under s 300 of the Penal Code.", "Beyond understanding the legal tests, you should also devote time to the material facts of the cases (e.g. <em>Chan Lie Sian</em>, <em>Govindasamy</em>). It is very likely the final exam will have facts similar to a case you previously studied, with seemingly minor factual distinctions which can affect the determination of whether an offence is made out.", "The structure of your answer for a hypothetical also must be <em>tailored</em>. I have below a general structure you may use depending on who you act for.", {"heading": "Prosecution", "paragraphs": ["The prosecution seeks to bring a charge of s 302 for the offence of murder under s 300 (<em>a</em>). The prosecution may also seek to bring an alternative charge under s 300 (<em>c</em>)/ Sir, I recommend proceeding with the a primary charge of murder under s 300 (<em>a</em>), and seeking an alternative charge of murder under s 300 (<em>c</em>). (If writing to the AG)", "<em>IF THE DEFENCE IS VERY LIKELY NOT MADE OUT</em>", "The defence may seek to prove the existence of circumstances, pursuant to s 107 of the Evidence Act, to bring the case within (i) the general exception of (UoM/Intoxication)/ OR (ii) the specials exceptions to murder under s 300.", "However, we contend the defence is not made out/in my view, the defence is not made out as the circumstances presented does not meet the threshold required to establish the exception(s) of [exception] on a balance of probabilities.", "Thus, we submit that the circumstances do not give rise to any reasonable doubt as to the accused's guilt.", "<em>IF THE DEFENCE IS VERY LIKELY MADE OUT</em>", "The defence could establish circumstances, per s 107 of the Evidence Act, to bring the case within the special exceptions to murder under s 300 and, in my view, would likely succeed in reducing the charge from murder to culpable homicide.", "Thus, I suggest we exercise prosecutorial discretion and pursue a charge of culpable homicide under s 299, which better reflects the circumstances of the offence."]}, {"heading": "Defence", "paragraphs": ["The prosecution would likely bring a charge of s 302 for murder under s 300(<em>a</em>). However, the prosecution's potential charges under s 300(<em>a</em>) will likely not succeed", "<em>BECAUSE</em>", "not every element of murder under s 300 (a) has been satisfied to the legal standard of beyond a reasonable doubt", "<em>AND/OR</em>", " the defence would seek to prove the existence of circumstances, per s 107 of the Evidence Act, to convincingly bring the case within (i) the general exception of (UoM/Intoxication)/ (ii) the special exceptions to murder under s 300."]}, "For the essay component, focus on understanding the underlying principles and policy aims behind criminal law, as well as being familiar with the structure of Singapore’s criminal justice system."]}, {"heading": "My Recommended Resources", "resources": true, "paragraphs": ["<em>Foundations of Criminal Law in Singapore</em> by B. Tan", "This book clearly articulates the principles of criminal law, and is good for providing material to answer essay questions.", "<em>Criminal Law in Singapore</em> by S. Yeo, N. Morgan and W.C. Chan", "This textbook provides a detailed treatment of the law, but remains very easy to read."]}];
studySubjects['property-law'].sections = [
  {
    "heading": "My Experience",
    "paragraphs": [
      "I found Property Law drier because it involves fewer interesting legal debates, and the issues aren't particularly intuitive for someone encountering them for the first time. Much of the subject involves understanding technical legal rules and how they interact with one another, which can make studying it feel rather mechanical.",
      "Although I remember, it was precisely <em>because</em> there were very few debates that I spotted the essay question for property law (on Torrens fraud in Bebe) dead on."
    ]
  },
  {
    "heading": "My Advice",
    "paragraphs": [
      "Property Law is best studied using flowcharts. The legal principles in property law, especially for joint ownership and other subjects, can be understood as conditional decision trees.",
      "Before even beginning your first chapter on fixtures and chattels, you should first understand how land ownership in Singapore works (<em>i.e.</em> the Torrens system).",
      "Then, it is merely a matter of getting the broad legal issues right, engaging with hypotheticals, and getting your flow charts made robust."
    ]
  },
  {
    "heading": "My Recommended Resources",
    "resources": true,
    "paragraphs": [
      "<em>The Torrens System in Singapore: 75 Years from Conception to Commencement</em> by Alvin W.-L. See",
      "This article explains the history and development of the Torrens system in Singapore, providing useful context for understanding how our system of land registration operates.",
      "<em>Introduction to Property Law &amp; Conveyancing in Singapore</em> by C. Lim",
      "This book provides a simple introduction to Property Law in Singapore, helping you understand the fundamental concepts and principles before studying the topics in detail.",
      "<em>Concentrate Questions &amp; Answers: Land Law</em> by R. Malcolm",
      "This book has hypothetical questions and model answers to learn how the Property Law principles are applied in practice."
    ]
  }
];
studySubjects['legal-research-and-writing'].sections=[
  {
    "heading": "My Experience",
    "paragraphs": [
      "Oh boy, where do we begin. First off, I found this law school class the most valuable I have ever taken. What this class and Prof. Ong taught me was a foundational understanding of law school structure, effective study techniques, how to read cases, key skills and strategies, and how to think like a lawyer. In my view, this class is far and away the most important class for a first year law student.",
      "I remember winning a prize during Kickstarter, which gave me Lexis store coupons, which I then used to buy Prof Ong’s book, and I swear, every time I read that book, I always take away something new about legal writing. The fact that there is so much to just learn about writing in general is why I started a blog called Food for Tort to share writing tips that I have picked up over the years."
    ]
  },
  {
    "heading": "My Advice",
    "paragraphs": [
      "Do all your readings for this class. The book is a joy to read and a useful guide for getting through law school.",
      "Reach out to your seniors to vet your legal writing, and feel free to ask your professor on best practices for legal research and legal writing. I remember Prof. Ong sharing about Zotero and that has made legal research that much more organised for me."
    ]
  },
  {
    "heading": "My Recommended Resources",
    "resources": true,
    "paragraphs": [
      "<em>Guide to Legal Research and Writing</em> by E. I. Ong",
      "The go-to guide for a year 1 law student. Think of it like a operating manual for how to play the game of law school.",
      "<em>Point Made</em> by R. Guberman",
      "A more advanced book, catered to advocacy, but remains very useful."
    ]
  }
];
studySubjects['law-of-torts'].sections=[
  {
    "heading": "My Experience",
    "paragraphs": [
      "I found Torts an ambiguous and uncertain area of law. Much of it is guided by policy, and there is not always a bright-line rule. You just need to get used to it.",
      "To quote Prof. Low Kee Yang, “Where there is imperfection in the law, you must understand the imperfections. In my experience, it takes students til week 5 of a 15-week term to, with great reluctance, arrive at the realisation and acceptance that <em>the law is sometimes wrong</em>.”",
      "Some people may find tort law intuitive, but not me. It was very difficult because I tried to fit the law of negligence into a perfectly coherent framework, when the better approach was to accept from the outset that the law is complicated."
    ]
  },
  {
    "heading": "My Advice",
    "paragraphs": [
      "For final exams, I would prioritise practising on past hypos and developing a structured approach to negligence and nuisance. In particular, focus on negligence and identify (a) whether the defendant owed the claimant a duty of care; (b) whether that duty was breached; (c) whether the breach caused the claimant’s loss; and (d) whether that loss is too remote.",
      "You then need to identify the closest cases and reason through analogy and distinction.",
      "I would pay particular attention to the <strong>duty of care analysis</strong> under <em>Spandeck</em>. It is tempting to treat the framework as a mechanical test, but the real difficulty lies in understanding how proximity and policy considerations operate, particularly where the alleged duty falls <em>outside</em> the established categories.",
      "More generally, I would resist the temptation to force the cases into a perfectly coherent set of rules. Where the authorities appear inconsistent, understand the competing policy considerations and learn to argue both sides. In Torts, recognising uncertainty and explaining how a court might resolve it is often more valuable than insisting on a definitive answer."
    ]
  },
  {
    "heading": "My Recommended Resources",
    "resources": true,
    "paragraphs": [
      "<em>Tort Law: A Critical Overview</em> by K. Y. Low",
      "A helpful starting point to explain the basic frameworks of tort law. The diagrams are particularly helpful to incorporate into your own notes.",
      "<em>The Law and Practice of Singapore Income Tax</em> edited by D. Koh, E. H. Poh and S. Y. Tang",
      "This may look strange at first blush, but this is a book written for <em>tax practitioners</em>, and it provides a useful, simple breakdown of the laws relating to negligence in Singapore (both in general, and specifically in the tax context).",
      "<em>The Law of Torts in Singapore</em> by G. Chan",
      "I mean, this is a pretty good textbook."
    ]
  }
];
studySubjects['legal-theory-and-philosophy'].sections = [
  {
    "heading": "My Experience",
    "paragraphs": [
      "It’s interesting how some people find moral questions so intuitive, yet others find them dull and difficult. I came into this class with a reasonably developed worldview, shaped by years of experience, but through the analytical lens we brought to the moral arguments we encountered, I realised I had never interrogated the foundations on which my morals rested.",
      "After all, how often do you ask yourself, “Why do I think doing this is wrong?”",
      "This class was my first real exposure to concepts like moral relativism and objectivism. Are right and wrong true independent of what human beings believe, or do they depend on the societies and circumstances one finds oneself in? It is a deceptively simple question, with profound implications for how we understand law.",
      "It was also my first exposure to Saint Thomas Aquinas, whose intellectual work astounded me. Essentially, his life’s undertaking was to distil and synthesise Aristotelian thought, other Greco-Roman philosophical traditions, and Christian theology into the encyclopedic <em>Summa Theologica</em>.",
      "Imagine the sheer magnitude of the undertaking. To integrate all the scholarly knowledge available to him, then synthesise it simply. Calling it ambitious is an understatement. But I digress.",
      "Each class was, I must confess, inordinately difficult to follow. Exposure to philosophical arguments is rather like drinking wine. You must give yourself some time to appreciate what you have consumed.",
      "The difficulty with philosophy is that understanding an argument is only the beginning. You must understand its assumptions, appreciate why someone might reject those assumptions, and consider whether an argument can survive the objections raised against it.",
      "Consider, for instance, Radbruch’s formula, which suggests that a law can be so intolerably unjust that it ceases to be valid law.",
      "Your initial objection might be that this gives judges too much power. After all, what constitutes intolerable injustice? Surely that is too vague a standard for determining a law's validity.",
      "But constitutional provisions can be remarkably vague too. We routinely entrust judges with interpreting abstract concepts such as equality and liberty. Why, then, are you comfortable with one but uncomfortable with the other?",
      "Perhaps your response is that we have agreed to be governed by the Constitution, but have never agreed to be governed by Radbruch’s formula.",
      "Very well. But why do you believe that our collective agreement lends the Constitution its authority? Perhaps it is because you believe that every person possesses equal moral worth and deserves an equal say in how society is governed. If that is the moral principle underlying your position, what happens when Parliament enacts a law that fundamentally denies the equal moral worth of certain people? Might your own moral commitments provide a reason to accept something resembling Radbruch’s formula?",
      "Notice what has happened. What began as a relatively straightforward objection concerning vagueness has become an inquiry into the foundations of your own political and moral beliefs.",
      "You may ultimately still disagree with Radbruch. But you will have to develop a considerably more sophisticated account of why you disagree.",
      "That, to me, is the intellectual exercise at the heart of Legal Theory and Philosophy. You are constantly being asked to justify the things you had never previously thought needed justification."
    ]
  },
  {
    "heading": "My Advice",
    "paragraphs": [
      "<strong>Get comfortable writing essays.</strong>",
      "No, seriously.",
      "The philosopher Hannah Arendt conceived of thinking as a silent conversation with oneself, and I find writing to be the sharpest form of that conversation.",
      "In preparing for the final examination, I wrote eight essays on Legal Theory and Philosophy. The process of writing them greatly deepened my understanding of the subject. There were numerous occasions where I thought I understood a philosopher's position, only to discover, upon attempting to articulate it in writing, that my understanding was considerably more superficial than I had imagined.",
      "Writing exposes the gaps in your reasoning. It forces you to explain why one proposition follows from another, why a particular objection is persuasive, and why you ultimately prefer one position over another. You cannot conceal an absence of understanding from yourself quite so easily when the argument is laid out in front of you.",
      "To paraphrase my professor, you do not need to come up with original philosophical ideas. You need to be able to understand and articulate the ideas to which you were exposed in class, and engage meaningfully with them.",
      "The other thing you must appreciate about philosophical arguments is that we tend to subject arguments against our own positions to considerably greater scrutiny than arguments that support them.",
      "I would encourage you to be especially conscious of this tendency when studying this subject. There is little intellectual accomplishment in identifying the weaknesses in an argument you were already predisposed to reject. It is considerably more difficult, and considerably more rewarding, to identify the weaknesses in an argument you desperately want to be true.",
      "Try to understand why an intelligent and intellectually sincere person might arrive at a conclusion diametrically opposed to your own. Take their reasoning seriously. Articulate their position in a manner that they themselves would recognise as fair before attempting to dismantle it.",
      "You may find that, on occasion, you are the one who ought to change your mind.",
      "Finally, give yourself time. I found that my appreciation for much of the course developed retrospectively, as I revisited arguments from earlier weeks and began to appreciate how the different philosophical positions related to one another.",
      "Philosophy is hard, but much of its value lies in the inquiry itself. You need not emerge from every intellectual undertaking with a definitive answer. Sometimes, emerging with a better question is accomplishment enough."
    ]
  },
  {
    "heading": "My Recommended Resources",
    "paragraphs": [
      "<em>Professor Tan Seow Hon's publications</em>",
      "If you are taking Professor Tan Seow Hon's class, I would strongly recommend reading some of her academic publications relevant to the topics covered in class.",
      "Her articles help you appreciate her philosophical commitments, her understanding of philosophers like Aquinas, Finnis, Thunder and Pepper, the reasoning behind her positions, and the intellectual rigour with which she engages competing arguments. I only discovered some of her work after each class, and I wish I had done so earlier. You need not agree with her positions to benefit from understanding how she arrived at them.",
      "<em>Jeffrey Kaplan's videos on Legal Positivism</em>",
      "Kaplan does an excellent job of communicating rather complicated philosophical ideas in accessible language. I found his videos on legal positivism particularly helpful in developing an intuitive understanding of the subject before engaging with the more demanding academic readings.",
      "<em>ChatGPT</em>",
      "I found ChatGPT particularly useful as an intellectual sparring partner. Explain a philosophical position in your own words, articulate why you agree or disagree with it, and have ChatGPT challenge your reasoning.",
      "Ask it to identify your underlying assumptions, present the strongest possible counterarguments, and point out any inconsistencies in your thinking. You can even have it adopt the position of a particular legal philosopher and engage in a sustained discussion with you.",
      "Exercise some caution, however. ChatGPT can misrepresent philosophical positions and can be overly agreeable. Always return to the original readings to verify your understanding."
    ],
    "resources": true
  }
];
function renderStudy(subject){
  article.classList.remove('notes-view');
  article.classList.remove('archive');article.classList.add('study-view');article.replaceChildren();
  document.querySelector('#article-meta').textContent='Rajpreet Singh • Study Tips';
  document.querySelector('#article-meta').classList.add('concourse-caption');
  closeButton.textContent='Close';
  backButton.hidden=!subject;
  backButton.setAttribute('aria-label','Back to Study');
  const title=document.createElement('h1');title.id='article-title';title.textContent=subject?subject.title:'Study';article.append(title);
  if(subject){
    if(subject.sections){
      subject.sections.forEach(item=>{
        const section=document.createElement('section');section.className='guide-section'+(item.resources?' guide-resources':'');
        const heading=document.createElement('h2');heading.textContent=item.heading;section.append(heading);
        let comparison=null;
        item.paragraphs.forEach(text=>{
          if(typeof text==='string'){
            comparison=null;
            const paragraph=document.createElement('p');paragraph.innerHTML=text;section.append(paragraph);
          }else{
            const structure=document.createElement('div');structure.className='guide-structure';
            const label=document.createElement('h3');label.textContent=text.heading;structure.append(label);
            text.paragraphs.forEach(content=>{const paragraph=document.createElement('p');paragraph.innerHTML=content;structure.append(paragraph)});
            if(subject.slug==='criminal-law'){
              if(!comparison){comparison=document.createElement('div');comparison.className='guide-comparison';section.classList.add('has-comparison');section.append(comparison)}
              comparison.append(structure);
            }else{section.append(structure)}
          }
        });
        article.append(section);
      });
    }else{
      const intro=document.createElement('p');intro.textContent=subject.intro;article.append(intro);
      const notice=document.createElement('p');notice.className='study-placeholder';notice.textContent='This page is a placeholder. The full study guide and supporting materials will be added here.';article.append(notice);
    }
    if(subject.slug==='contract-law'){
      const section=document.createElement('section');section.className='guide-section';
      const heading=document.createElement('h2');heading.textContent='Seminar Notes';
      const paragraph=document.createElement('p');const link=document.createElement('a');
      link.href='/research/frustration/';link.className='research-link';link.textContent='Frustration';
      paragraph.append(link);section.append(heading,paragraph);article.append(section);
    }
    view='study-subject';document.title=subject.title+' | Study Tips | Rajpreet Singh';
  }else{
    let number=0;
    studyGroups.forEach(group=>{
      const section=document.createElement('section');section.className='study-group';
      const heading=document.createElement('h2');heading.textContent=group.label;section.append(heading);
      const list=document.createElement('ul');list.className='study-list';
      group.subjects.forEach(item=>{
        const li=document.createElement('li');const row=document.createElement(item.forthcoming?'div':'a');row.className='study-row';
        if(item.forthcoming){row.classList.add('forthcoming')}else{row.href='/study/'+item.slug+'/'}
        const id=document.createElement('span');id.className='meta';id.textContent=String(++number).padStart(2,'0');
        const name=document.createElement('span');name.textContent=item.title;row.append(id,name);
        if(item.forthcoming){const status=document.createElement('span');status.className='study-status';status.textContent='Forthcoming';name.append(status)}
        li.append(row);list.append(li);
      });section.append(list);article.append(section);
    });
    view='study';document.title='Study Tips | Rajpreet Singh';
  }
}
const workReflections={"research-assistant": {"title": "Research Assistant", "category": "Rajpreet Singh • Reflections", "body": ["Being a Research Assistant is an interesting position, particularly for a law student, because you occupy a space somewhere between being a student and being a professional researcher.", "As a student, you are generally given questions for which someone already knows the answer. As a Research Assistant, you may be asked questions for which even <strong>the professor does not yet have a satisfactory answer</strong>.", "That changes the nature of the work. I had to do research into the wrongful trading regime under s 239 of the IRDA for submissions to the Supreme Court.", "I examined legislative history, compared jurisdictions, interpreted statutory language, and considered how the courts might approach questions of knowledge and relief.", "There was no answer sheet waiting at the end. I alone had to exercise judgment about what the law was, what it ought to mean, and which authorities deserved weight.", "I think there are several particularly interesting aspects of that experience.", "First, research teaches <em>intellectual independence</em>. A professor can give you a research question, but cannot necessarily tell you where the answer lies. You have to decide which avenues are promising, when an argument is sufficiently supported, and when further research is unlikely to yield anything useful. These are judgments that ordinary coursework rarely demands to the same degree.", "Second, it changes your relationship with <em>uncertainty</em>. Law school examinations tend to reward identifying the relevant legal issues and applying established principles. Academic legal research can expose you to genuine doctrinal uncertainty. Two plausible interpretations may coexist, and neither may have been definitively resolved. The challenge becomes constructing the most defensible position while acknowledging its limitations.", "Third, you begin to appreciate the sheer amount of <em>intellectual labour</em> behind a seemingly simple legal proposition. A paragraph in a judgment might dispose of a legal issue in five sentences. But establishing whether those five sentences accurately represent the law could require hours of reading legislation, judgments, parliamentary materials, and comparative authorities.", "There is something humbling about that.", "Fourth, research teaches you to distinguish intellectual productivity from mere activity. Spending twelve hours reading cases is not necessarily productive. Sometimes the most valuable contribution is identifying a single authority that changes the analysis. Sometimes it is recognising that a seemingly promising line of inquiry leads nowhere.", "And finally, there is the question of professional identity.", "When you contribute research to a professor’s work, you begin participating, however modestly, in producing legal knowledge rather than merely consuming it. There is a certain delight in adding to the corpus of Singaporean literature on the law, and it inspires me to take on more work of this character."]}, "teaching-assistant": {"title": "Teaching Assistant", "category": "Rajpreet Singh • Reflections", "body": ["Reflection forthcoming."]}, "btplaw": {"title": "BTPLaw", "category": "Rajpreet Singh • Reflections", "body": ["Reflection forthcoming."]}, "attorney-generals-chambers": {"title": "Attorney General's Chambers", "category": "Rajpreet Singh • Reflections", "body": ["Reflection forthcoming."]}, "shook-lin-and-bok": {"title": "Shook Lin & Bok", "category": "Rajpreet Singh • Reflections", "body": ["Reflection forthcoming."]}, "setia-law": {"title": "Setia Law", "category": "Rajpreet Singh • Reflections", "body": ["Reflection forthcoming."]}};
function openSection(name){
  document.querySelectorAll('section[data-section]').forEach(section=>{
    const open=section.dataset.section===name;
    section.classList.toggle('open',open);
    section.querySelector('button').setAttribute('aria-expanded',String(open));
    section.querySelector('.panel').inert=!open;
  });
  sections.classList.toggle('has-open',Boolean(name));
}
let view = 'home';
let transitionId = 0;
let requestedRoute = null;
let renderedRoute = null;
let closePending = false;
let closeDirectReaderRoot = false;
const closeButton = document.querySelector('#close-reader');
const backButton = document.querySelector('#back-reader');
const currentRoute = () => location.pathname + location.hash;
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const pause = milliseconds => reducedMotion() ? Promise.resolve() : new Promise(resolve => setTimeout(resolve, milliseconds));
// Track only this site's visits, so Close never leaves the site on a direct link.
const directReaderEntry=(/^\/(?:blog|study|work|notes)(?:\/|$)/.test(location.pathname)||location.hash.startsWith('#blog/'))&&!(history.state?.readerDepth>0);
history.replaceState({...history.state,siteVisit:true,...(directReaderEntry?{directReaderRoot:true,readerDepth:0}:{})},'',location.href);
function rememberPosition(){
  if(renderedRoute !== currentRoute())return;
  history.replaceState({...history.state,readerScroll:article.scrollTop},'',location.href);
}
function navigate(url,replace=false){
  if(url === currentRoute())return;
  rememberPosition();
  const targetIsReader=/^\/(?:blog|study|work|notes)(?:\/|$)/.test(url)||url.startsWith('/#blog/');
  const currentIsReader=/^\/(?:blog|study|work|notes)(?:\/|$)/.test(currentRoute())||currentRoute().startsWith('/#blog/');
  const state=replace?{siteVisit:true}:{siteVisit:true,parentRoute:currentRoute()};
  if(!replace&&targetIsReader){
    state.readerDepth=currentIsReader?(history.state?.readerDepth||0)+1:1;
    if(currentIsReader&&history.state?.directReaderRoot)state.directReaderRoot=true;
  }
  history[replace?'replaceState':'pushState'](state,'',url);
  syncRoute();
}
document.querySelectorAll('.title').forEach(button=>button.addEventListener('click',()=>{
  const section=button.closest('section');
  navigate(section.classList.contains('open')?'/':`/#${section.dataset.section}`);
}));
function renderReader(isArchive,post){
  article.classList.remove('notes-view');
  const fromArchive=!isArchive&&Object.values(posts).includes(post)&&/^\/blog\/?$/.test(history.state?.parentRoute||'');
  backButton.hidden=!fromArchive;
  backButton.setAttribute('aria-label','Back to Blog');
  article.classList.remove('study-view');
  article.classList.toggle('archive',isArchive);
  article.replaceChildren();
  const title=document.createElement('h1');title.id='article-title';title.textContent=isArchive?'Blog':post.title;if(!isArchive&&post.titleHtml)title.innerHTML=post.titleHtml;article.append(title);
  closeButton.textContent='Close';
  document.querySelector('#article-meta').textContent=isArchive?'Rajpreet Singh · All Posts':post.category;
  document.querySelector('#article-meta').classList.toggle('concourse-caption',isArchive||Object.values(posts).includes(post));
  if(isArchive){
    const ordered=Object.entries(posts).sort((a,b)=>b[1].date.localeCompare(a[1].date));
    let year=null,list;
    ordered.forEach(([key,item])=>{
      if(item.date.slice(0,4)!==year){
        year=item.date.slice(0,4);const label=document.createElement('p');label.className='archive-year';label.textContent=year;article.append(label);
        list=document.createElement('ul');list.className='rows posts archive-list';article.append(list);
      }
      const li=document.createElement('li'),link=document.createElement('a'),date=document.createElement('span'),text=document.createElement('span');
      link.href=`/blog/${key}/`;date.className='meta';date.textContent=item.date;text.textContent=item.title;link.append(date,text);li.append(link);list.append(li);
    });
    view='archive';document.title='All Posts | Rajpreet Singh';
  }else{
    if(post.bodyHtml)article.insertAdjacentHTML('beforeend',post.bodyHtml);
    else post.body.forEach(text=>{const p=document.createElement('p');p.innerHTML=text;article.append(p)});
    if(post.video){
      const video=document.createElement('video');
      video.className='post-video';video.controls=true;video.playsInline=true;video.preload='none';
      video.width=post.video.width;video.height=post.video.height;
      video.setAttribute('aria-label',post.video.label);
      const source=document.createElement('source');source.src=post.video.src;source.type='video/mp4';
      const fallback=document.createElement('a');fallback.href=post.video.src;fallback.textContent='Watch the video';
      video.append(source,fallback);article.append(video);
    }
    if(post===workReflections['research-assistant']){const p=document.createElement('p');const link=document.createElement('a');link.href='/research/wrongful-trading/';link.className='research-link';link.textContent='See Research Notes on Wrongful Trading';p.append(link);article.append(p)}
    view='post';document.title=`${post.title} | Rajpreet Singh`;
  }
}
function renderNotes(){
  backButton.hidden=true;
  article.classList.remove('archive','study-view');
  article.classList.add('notes-view');
  article.replaceChildren();
  const meta=document.querySelector('#article-meta');
  meta.textContent='Rajpreet Singh • Research Notes';
  meta.classList.add('concourse-caption');
  closeButton.textContent='Close';
  const title=document.createElement('h1');
  title.id='article-title';title.textContent='Notes';article.append(title);
  const list=document.createElement('ul');list.className='notes-list';
  const item=document.createElement('li');
  const link=document.createElement('a');
  link.className='note-entry';link.href='/research/wrongful-trading/';
  const number=document.createElement('span');number.className='note-number';number.textContent='01';
  const content=document.createElement('span');content.className='note-content';
  const name=document.createElement('span');name.className='note-title';name.textContent='Wrongful Trading';
  const details=document.createElement('span');details.className='note-details';
  const tag=document.createElement('span');tag.className='note-tag';tag.textContent='Corporate Law';
  const descriptor=document.createElement('span');descriptor.className='note-description';descriptor.textContent='Section 239 IRDA';
  details.append(tag,descriptor);content.append(name,details);link.append(number,content);item.append(link);list.append(item);article.append(list);
  const frustrationItem=document.createElement('li');
  const frustrationLink=document.createElement('a');frustrationLink.className='note-entry';frustrationLink.href='/research/frustration/';
  const frustrationNumber=document.createElement('span');frustrationNumber.className='note-number';frustrationNumber.textContent='02';
  const frustrationContent=document.createElement('span');frustrationContent.className='note-content';
  const frustrationName=document.createElement('span');frustrationName.className='note-title';frustrationName.textContent='Frustration';
  const frustrationDetails=document.createElement('span');frustrationDetails.className='note-details';
  const frustrationTag=document.createElement('span');frustrationTag.className='note-tag note-tag-contract';frustrationTag.textContent='Contract Law';
  const frustrationDescription=document.createElement('span');frustrationDescription.className='note-description';frustrationDescription.textContent='Seminar Notes';
  frustrationDetails.append(frustrationTag,frustrationDescription);frustrationContent.append(frustrationName,frustrationDetails);frustrationLink.append(frustrationNumber,frustrationContent);frustrationItem.append(frustrationLink);list.append(frustrationItem);
  view='notes';document.title='Research Notes | Rajpreet Singh';
}
async function syncRoute(){
  if(closeDirectReaderRoot){
    const destination=closeDirectReaderRoot==='study'?'/':'/#blog';
    closeDirectReaderRoot=false;
    history.replaceState({siteVisit:true},'',destination);
  }
  const route=currentRoute();
  if(route === requestedRoute)return;
  article.querySelectorAll('video').forEach(video=>video.pause());
  requestedRoute=route;
  const id=++transitionId;
  const path=location.pathname.replace(/\/$/,'');
  const hash=location.hash.slice(1);
  const slug=path.startsWith('/blog/')?decodeURIComponent(path.slice(6)):(hash.startsWith('blog/')?hash.slice(5):null);
  const isArchive=path==='/blog';
  const post=slug&&posts[slug];
  const isStudy=path==='/study';
  const isNotes=path==='/notes';
  const studySlug=path.startsWith('/study/')?decodeURIComponent(path.slice(7)):null;
  const subject=studySlug&&studySubjects[studySlug];
  const isSubject=Boolean(subject&&!subject.forthcoming);
  const workSlug=path.startsWith('/work/')?decodeURIComponent(path.slice(6)):null;
  const reflection=workSlug&&workReflections[workSlug];
  const destinationState=history.state;
  const wantsReader=Boolean(isArchive||post||isStudy||isSubject||reflection||isNotes);
  if(wantsReader){
    reader.classList.remove('reader-closing');
    const alreadyOpen=reader.open;
    if(alreadyOpen){
      article.classList.add('content-out');
      await pause(140);
      if(id!==transitionId)return;
    }
    openSection(reflection?'work':isStudy||isSubject||isNotes?null:'blog');
    if(isNotes)renderNotes();
    else if(reflection){renderReader(false,reflection);view='reflection'}
    else if(isStudy||isSubject)renderStudy(isSubject?subject:null);else renderReader(isArchive,post);
    if(!alreadyOpen)reader.showModal();
    article.scrollTop=destinationState?.readerScroll||0;
    article.classList.remove('content-out');
    const focusLink=isArchive&&destinationState?.focusHref&&Array.from(article.querySelectorAll('a')).find(link=>link.getAttribute('href')===destinationState.focusHref);
    (focusLink||article).focus({preventScroll:true});
  }else{
    if(reader.open){
      reader.classList.add('reader-closing');
      await pause(220);
      if(id!==transitionId)return;
      reader.close();
      reader.classList.remove('reader-closing');
    }
    article.classList.remove('content-out');
    openSection(['about','blog','work','edu'].includes(hash)?hash:null);
    view='home';document.title='Rajpreet Singh | Writing & Work';
  }
  renderedRoute=route;
  closePending=false;closeButton.disabled=false;
}
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');
  if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target==='_blank')return;
  const url=new URL(link.href,location.href);
  if(url.origin!==location.origin)return;
  if(url.pathname!=='/'&&url.pathname!=='/blog'&&url.pathname!=='/blog/'&&!url.pathname.startsWith('/blog/')&&url.pathname!=='/study'&&!url.pathname.startsWith('/study/')&&!url.pathname.startsWith('/work/')&&url.pathname!=='/notes'&&url.pathname!=='/notes/')return;
  event.preventDefault();
  if(view==='archive'||view==='study')history.replaceState({...history.state,focusHref:link.getAttribute('href')},'',location.href);
  navigate(url.pathname+url.hash);
});
function closeReader(){
  if(closePending)return;
  closePending=true;closeButton.disabled=true;
  if(view==='reflection'||view==='notes'){navigate('/',true);return}
  if(history.state?.siteVisit&&history.state.readerDepth>0){
    closeDirectReaderRoot=history.state.directReaderRoot?(view.startsWith('study')?'study':'blog'):false;
    rememberPosition();history.go(-history.state.readerDepth);
  }else{
    // Directly opened posts and archives have no in-site parent visit.
    navigate(view.startsWith('study')?'/':'/#blog',true);
  }
}
backButton.addEventListener('click',()=>{
  if(view==='post'&&/^\/blog\/?$/.test(history.state?.parentRoute||'')){
    rememberPosition();history.back();
  }else{navigate('/study/')}
});
closeButton.addEventListener('click',closeReader);
reader.addEventListener('cancel',event=>{event.preventDefault();closeReader()});
article.addEventListener('scroll',rememberPosition,{passive:true});
window.addEventListener('hashchange',syncRoute);window.addEventListener('popstate',syncRoute);syncRoute();
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Singapore',hour:'2-digit',minute:'2-digit',hour12:false});
function renderClock(){document.querySelector('#clock').textContent=`${clock.format(new Date())} SGT`}
renderClock();setInterval(renderClock,15000);
const backgrounds=[
  {src:'/assets/night-harbour.webp',position:'50% 46%'},
  {src:'/assets/swings.webp',position:'50% 42%'},
  {src:'/assets/london-night.webp',position:'50% 55%'},
  {src:'/assets/lake-boat.webp',position:'50% 58%'},
  {src:'/assets/subway-window.webp',position:'40% 50%'},
  {src:'/assets/lupin-field.webp',position:'50% 38%'},
  {src:'/assets/desert-cafe.webp',position:'50% 72%'},
  {src:'/assets/waterfall.webp',position:'50% 60%'}
];
const layers=Array.from(document.querySelectorAll('.photo'));
const counter=document.querySelector('#frames');let frame=0,front=0,loading=false,timer;
function renderFrameCounter(){
  // Replace the text renderer rather than updating a hovered, opacity-composited text node.
  const label=document.createElement('span');
  label.textContent=`${String(frame+1).padStart(2,'0')} / ${String(backgrounds.length).padStart(2,'0')}`;
  counter.replaceChildren(label);
  counter.setAttribute('aria-label',`Next background photograph. Showing ${frame+1} of ${backgrounds.length}`);
}
renderFrameCounter();
function nextFrame(){
  if(loading)return;loading=true;const next=(frame+1)%backgrounds.length;const backdrop=backgrounds[next];const image=new Image();
  image.onload=()=>{const back=layers[1-front];back.style.backgroundImage=`url('${backdrop.src}')`;back.style.backgroundPosition=backdrop.position;back.classList.add('visible');layers[front].classList.remove('visible');front=1-front;frame=next;loading=false;renderFrameCounter()};
  image.onerror=()=>{loading=false};image.src=backdrop.src;
}
function schedule(){clearInterval(timer);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(nextFrame,14000)}
counter.addEventListener('click',()=>{nextFrame();schedule()});schedule();
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInterval(timer);else schedule()});
