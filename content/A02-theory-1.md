@@topic
id: s02-progress-bar
disciplines: Computer science; Psychology; Design history
official: The outline says that before 1985 there was no telling how long a program or a file save would take, asks scholars to consider the history of the progress bar, and asks what else in life would benefit from one.
@@body
A progress bar is a small picture that answers the question this whole syllabus asks: are we there yet? It turns an invisible process inside a machine into a strip that fills from left to right. The outline uses it as the opening image of the section because it is the simplest tool humans have built for showing how far along something is, and because its history shows that people care less about how long they wait than about whether they know what is happening.

### Before the bar

Early computer users mostly had no feedback at all. A command was typed, the machine went silent, and the user could not tell a long calculation from a crash. Programmers improvised: a row of dots printed one at a time, a line of text counting records processed, a blinking light on the front panel. When graphical interfaces arrived in the early 1980s the common signal was a changed cursor, such as the wristwatch on the first Apple Macintosh (1984) and later the hourglass in Windows. These said "busy" but not "how much longer".

The idea of drawing progress as a filling bar is older than computing. Factory planners used it on paper: the Polish engineer Karol Adamiecki's harmonogram (1896) and Henry Gantt's charts (1910s) both showed work completed as a bar growing along a time axis. Inside computing, a graphical bar of this kind is usually credited first to Mitchell Model's 1979 doctoral thesis, and scattered systems showed "percent done" figures before the mid-1980s. Historians of the interface admit that the exact first use is unclear.

### Brad Myers and 1985

The date in the outline, 1985, belongs to Brad A. Myers, then a graduate student at the University of Toronto and later a professor at Carnegie Mellon University. At the CHI '85 conference he presented a paper on what he called "percent-done progress indicators". He did not claim to have invented them. What he did was test them and argue that every interface should have one.

In his experiment, 48 people ran database searches on a computer, some with a progress indicator and some without. About 86 percent said they preferred having the indicator. Myers reported that people felt less anxious, could plan what to do while they waited, and trusted that the system had not frozen. He also noticed something that matters for the rest of this section: people did not much mind when the bar was inaccurate. A rough picture of progress was better than none.

Myers listed what a good indicator gives a user. It confirms the command was accepted, shows the system is still alive, and lets the user estimate the time remaining. Novices benefit most because they cannot guess how long a task should take.

### After 1985: the bar becomes a design problem

Once bars were everywhere, their flaws became jokes. A file copy dialog might promise "5 seconds remaining" for several minutes, because the computer estimates total time from the speed of the first few files and the later files are different. A bar measures work units (files, bytes, steps), not time, so it moves unevenly.

Researchers then studied how the *movement* of the bar changes the feeling of the wait. Chris Harrison and colleagues (2007) showed people bars that all took the same time but moved differently. Bars that sped up towards the end were judged faster, and bars that stalled near the end were judged slowest. In a 2010 follow-up, bars with ripples moving backwards against the direction of fill seemed to finish about a tenth sooner than plain ones. Designers took the lesson: perceived time can be engineered separately from real time.

The usability researcher Jakob Nielsen gave designers three thresholds that are still taught. A response within about 0.1 seconds feels instant; up to about 1 second the user's train of thought survives; beyond about 10 seconds attention wanders, so the system should show a percent-done indicator.

### Why it belongs in this syllabus

The progress bar is a promise. It claims that the task is finite, that it is moving, and that someone knows where the end is. The rest of the section asks where else we make that promise (in surveys, in airports, in national statistics, in theories of history) and how often it is honest.

@@terms
progress bar :: A graphical strip that fills in proportion to how much of a task has been completed.
percent-done progress indicator :: Brad Myers's 1985 name for any display showing what fraction of a task is finished.
determinate indicator :: A progress display used when the total amount of work is known, so a fraction can be shown.
perceived duration :: How long a wait feels, as distinct from how long it lasts on the clock.
response-time limits :: Nielsen's rule-of-thumb thresholds (about 0.1 s, 1 s and 10 s) for when feedback is needed.
@@connections
s06-gantt :: The Gantt chart is a progress bar for a whole project: each task is a bar on a time axis, shaded as work is completed. Both tools turn "how far along are we?" into a length the eye can judge at once, and both inherit the same weakness, which is that a neat bar can hide an uncertain estimate.
s06-laws :: Hofstadter's Law and the 90-90 Rule explain why progress bars stall near the end. The last part of a task routinely takes far longer than its share of the bar suggests, in software projects and in file copies alike.
s15-zeno :: A bar that always covers half of the remaining distance never arrives. Zeno's dichotomy paradox is the philosophical version of the bar stuck at 99 percent.
s03-zeigarnik :: An unfinished bar holds attention for the same reason an unfinished task does. The Zeigarnik effect helps explain why a visible, incomplete indicator pulls people to finish.
Psychology of uncertainty :: Myers's finding that an inaccurate bar still comforts users fits a wider result in psychology: uncertain waits feel longer and more stressful than known ones, so information can matter more than speed.
@@disputed
The outline's claim that before 1985 there was "no telling" how long a task would take is a simplification. Percent-done displays and a graphical bar in Mitchell Model's 1979 thesis existed earlier, and paper charts with filling bars date from the 1890s. The year 1985 marks Myers's influential study and advocacy, not an invention. The linked Gizmodo article draws on a New York Times piece by Daniel Engber; details such as Myers's inspiration are his own later recollection.
@@prompts
- What else in life would benefit from a progress bar? Choose one case where it would help and one where it would do harm, and explain the difference.
- Myers found that people were content with an inaccurate bar. Is a comforting but wrong indicator better than no indicator?
- A school year, a friendship and a career all lack progress bars. Is that a design flaw or a mercy?
@@sources
official :: Gizmodo, "Where the Progress Bar Came From" :: https://gizmodo.com/where-the-progress-bar-came-from-1538713383
research :: Brad A. Myers, "The importance of percent-done progress indicators for computer-human interfaces", CHI '85 :: https://www.cs.cmu.edu/~bam/papers/percentdoneCHI85.pdf
research :: Carnegie Mellon HCII, note on Myers's role in popularising progress bars :: https://hcii.cmu.edu/news/nyt-highlights-myers-role-popularizing-progress-bars
research :: Wikipedia, "Progress bar" (history and later research) :: https://en.wikipedia.org/wiki/Progress_bar
@@end

@@topic
id: s02-indicators-ui
disciplines: Computer science; Design; Psychology
official: The outline lists five alternatives to the standard progress bar (indeterminate progress bar, splash screen, console output, skeleton screen and throbber) and asks for the pros and cons of each.
@@body
A standard progress bar needs one thing that software often lacks: knowledge of how much work there is in total. When a program is waiting for a server, or does not know how many files it will find, it cannot honestly draw 40 percent. Designers therefore built a family of other signals. Each one makes a different trade between honesty, information and calm. The useful way to study them is to ask of each: what does it tell the user, what does it hide, and when does it go wrong?

#### Indeterminate progress bar

An indeterminate progress bar looks like a bar but shows no fraction. A stripe slides back and forth, or a "barber pole" pattern scrolls along the track. It says: something is happening, and we do not know how long it will take.

- **Pros:** it is honest about uncertainty, it shows the program has not frozen, and it sits in the same place a real bar would, so it can turn into a determinate bar once the total becomes known.
- **Cons:** it gives no basis for planning. Thirty seconds and thirty minutes look identical. Because the animation usually runs separately from the real work, it can keep moving after the task has actually stalled.

#### Splash screen

A splash screen is a full image, usually a logo, shown while an application starts. It was common on large desktop programs such as office suites and image editors, sometimes with a line of small text naming the component being loaded, and it survives as the launch screen of mobile apps.

- **Pros:** it appears instantly, so the user knows the click registered; it covers an untidy half-built interface; and it gives the company a moment of branding.
- **Cons:** it carries almost no information about progress, it blocks the screen, and it can feel like an advertisement placed in front of the thing the user wanted. Platform guidelines for phones now advise making the launch screen resemble the app's first real screen so that loading feels shorter.

#### Console output

Console output is the stream of text a program prints as it works: lines such as "copying file 12 of 300" or the scrolling log of a computer starting up. Installers often hide it behind a "show details" button.

- **Pros:** it is the most transparent option. An expert can see exactly which step is running, how fast lines appear and where a failure happened, which makes it valuable for diagnosing problems.
- **Cons:** to most people it is unreadable noise, and a wall of technical text can be alarming. It also gives no overall fraction, so even an expert may not know whether the end is near.

#### Skeleton screen

A skeleton screen shows the empty layout of a page (grey boxes where pictures will be, grey lines where text will be) and fills it in as content arrives. The term is credited to the designer Luke Wroblewski in 2013, and the pattern became familiar through social media feeds and video sites.

- **Pros:** attention goes to the content that is coming, not to the wait. The page seems to load faster because the user has already begun to read its structure, and items can appear one by one.
- **Cons:** it is a quiet promise that can be broken. If the content never arrives, the user stares at a plausible-looking page of nothing with no error. It works only when the layout is predictable, and when the real content has a different shape the page jumps.

#### Throbber

A throbber is a small looping animation: a spinning ring, a row of pulsing dots, an hourglass, the animated logo in the corner of early web browsers, or the spinning coloured disc that Mac users call the beach ball.

- **Pros:** it is tiny, easy to add anywhere, and universally understood as "wait".
- **Cons:** it says nothing about how long, and nothing about whether progress is being made. A throbber spinning on a dead connection looks identical to one that is about to finish. Usability advice is to use it only for short waits of a few seconds.

### Choosing between them

Two questions sort the five. First, *is the total known?* If yes, a determinate bar is the honest choice; if no, an indeterminate bar or throbber. Second, *how long will it take?* Under a second, show nothing, since a flashing indicator is a distraction. A few seconds, a throbber or skeleton. Longer, something with numbers or stages.

The pros and cons also reveal a moral scale. Console output tells the truth and comforts few. A skeleton screen comforts many and tells little. Every designer of an indicator is deciding how much truth the user can use, which is the same decision the outline raises next with placebo buttons.

@@terms
indeterminate progress bar :: A bar-shaped animation that shows activity without showing what fraction is complete.
splash screen :: A full-window image, often a logo, shown while a program starts.
console output :: Lines of text printed by a program describing what it is doing, step by step.
skeleton screen :: A placeholder version of a page's layout, shown in grey shapes until real content loads.
throbber :: A small looping animation, such as a spinner, that signals the system is busy.
perceived performance :: How fast a system feels to a user, which design can change without changing actual speed.
@@connections
s02-placebo :: An indeterminate bar or throbber that keeps animating after the real task has stalled is a small accidental deception. The next topic is about the deliberate kind.
s08-prototyping :: A skeleton screen is a wireframe shown to the customer: the low-fidelity layout that designers sketch early in prototyping reappears in the finished product as a loading state.
s09-waiting-architecture :: A splash screen is the lobby of an app. Like a waiting room, it is a designed space whose whole purpose is to hold people between where they were and where they want to be, and its design can calm or irritate.
s14-ai-writing :: Chat assistants show a "thinking" indicator and reveal text word by word. These are throbbers and skeletons for a new kind of wait, and they shape how intelligent and how fast the system seems.
Semiotics :: Each indicator is a sign whose meaning is learned by convention. A spinning ring has no natural link to waiting; a whole population had to learn to read it.
@@prompts
- Rank the five alternatives from most honest to least honest. Does your ranking match your ranking from most pleasant to least pleasant?
- Design the loading indicator for a hospital app that is fetching test results. Which of the five would you never use, and why?
- Is a splash screen a courtesy to the user or an advertisement at the user's expense?
@@sources
official :: Gizmodo, "Where the Progress Bar Came From" (linked for the history of the progress bar) :: https://gizmodo.com/where-the-progress-bar-came-from-1538713383
research :: Wikipedia, "Progress bar" (determinate and indeterminate indicators) :: https://en.wikipedia.org/wiki/Progress_bar
research :: Wikipedia, "Throbber" :: https://en.wikipedia.org/wiki/Throbber
research :: Wikipedia, "Splash screen" :: https://en.wikipedia.org/wiki/Splash_screen
@@end

@@topic
id: s02-placebo
disciplines: Psychology; Ethics; Design; Law
official: The outline notes that stuck progress bars sometimes keep inching along and compares them to placebo buttons such as elevator "close door" buttons and pedestrian crossing buttons that may do nothing. It asks when it is acceptable to mislead people.
@@body
A placebo in medicine is a treatment with no active ingredient that can still make a patient feel better. A placebo button is the mechanical equivalent: a control that does nothing, or much less than it appears to, but leaves the person who pressed it feeling that they acted. The outline puts it beside the progress bar that creeps forward while nothing is happening. In both cases a machine reports progress or offers control that is not real, and in both cases many users are happier for it.

### Stuck progress bars that keep moving

Software designers discovered that a bar frozen at 60 percent makes people assume a crash, so some bars are programmed to keep inching along whatever the real state of the task. Others are invented outright. Researchers Eytan Adar, Desney Tan and Jaime Teevan described this family of tricks in a 2013 paper as "benevolent deception": design that misleads users for what the designer believes is the users' benefit.

Well-known examples include tax and comparison websites that display an animated "checking your details" sequence lasting several seconds when the computation is in fact instantaneous. A related finding is the *labor illusion*, studied by Ryan Buell and Michael Norton (2011): people valued a travel search more when the site visibly listed the airlines it was "searching", even when that made them wait longer. Seeing effort creates trust. A result that arrives instantly can seem careless.

### Placebo buttons

#### Elevator "close door" buttons

In the United States, the Americans with Disabilities Act of 1990 led to rules requiring lift doors to stay open long enough for someone using a wheelchair, crutches or a cane to get in. Karen Penafiel, head of the trade group National Elevator Industry Inc., told the New York Times in 2016 that since then the public generally cannot make the doors close any faster, and that most door-close buttons in service work only for firefighters and maintenance staff with a key or code. Since a lift lasts around 25 years, few older, fully working buttons remain. The button is real hardware; it simply does not answer to ordinary passengers.

#### Pedestrian crossing buttons

Many pedestrian crossing buttons were installed when traffic signals reacted to demand. As cities moved to computer-coordinated signal timing, pressing the button stopped mattering at many junctions, but removing the hardware costs money. A 2004 New York Times report found that the large majority of New York City's roughly 3,250 walk buttons had been disconnected. The picture is not uniform: at quieter junctions, late at night, or in other cities and countries the button may be the only way to get a green signal, and in some places it only changes the signal during certain hours. A pedestrian cannot tell which kind they are pressing.

#### Office thermostats

Building engineers have admitted installing dummy thermostats, or real ones wired to nothing, because complaints about temperature fall when staff believe they have a dial. Some add a hiss of white noise so that an adjustment sounds as if it had an effect.

### Why they work: the illusion of control

The psychologist Ellen Langer named the *illusion of control* in 1975. In her experiments people behaved as though skill could influence pure chance: for example, lottery players who chose their own ticket valued it more than players handed one at random. Humans prefer acting to waiting, and they infer cause from sequence. I pressed, and then the light changed; therefore the press worked. Every "success" strengthens the habit, which is why people press a crossing button repeatedly.

There is a real benefit. A sense of control lowers stress, and studies of noise and pain show that people tolerate more when they believe they could stop it. The pedestrian who has pressed the button is also more likely to wait for the signal than to run across the road.

### When is it acceptable to mislead?

The outline asks for a judgement, so it helps to have tests.

- **Whose interest does it serve?** A dummy thermostat that reduces complaints mainly helps the building manager. A crossing button that keeps someone on the kerb helps the pedestrian.
- **Is anything lost?** A fake progress animation costs seconds. A fake "your data is being encrypted" animation might cost someone their security.
- **Would people consent if asked?** Patients often agree in advance to possibly receiving a placebo in a trial. Nobody is asked about the lift.
- **What happens when the trick is discovered?** Trust is a shared resource. Once people learn that some buttons are fake, they may stop trusting the ones that work, including the emergency ones.
- **Is the lie active or passive?** Leaving an old button in place differs from building a new control designed to do nothing.

Two classic positions sit behind these tests. A consequentialist asks only whether people end up better off. A Kantian objects that deceiving someone treats them as an object to be managed and bypasses their reason, whatever the outcome. Most real cases, such as the lift button that works only for firefighters, sit awkwardly between the two.

@@terms
placebo button :: A control that appears to operate something but has no effect, or far less than the user believes.
illusion of control :: Ellen Langer's term for the tendency to believe we influence outcomes that we do not.
benevolent deception :: Design that deliberately misleads users in a way the designer believes benefits them.
labor illusion :: The finding that people value a service more when they can see signs of effort being made for them.
paternalism :: Overriding or bypassing someone's choices or beliefs for what is judged to be their own good.
@@connections
s08-fake-ai :: A fake progress animation and a "self-checkout AI" secretly watched by human reviewers are the same move at different scales: the interface claims a machine is doing something that it is not. The ethical tests are the same, and the stakes rise with what customers and investors pay on the strength of the claim.
s08-mechanical-turk :: The Turk's cabinet doors were opened to "prove" there was only machinery inside. Like a placebo button, the display of mechanism was theatre built to produce belief.
s02-nudging :: Placebo controls and nudges both steer behaviour through design instead of argument. A nudge changes what you choose; a placebo button changes how you feel about having no choice.
s04-doomsday-clock :: The Doomsday Clock is a dial nobody can turn directly, yet it is presented as a reading of human action. It raises the same question about whether a symbolic instrument informs people or only manages their feelings.
Medical ethics :: Doctors debate whether prescribing a placebo without telling the patient can be justified by the benefit. Research on "open-label" placebos, where patients are told and still improve, suggests deception may not always be needed.
@@disputed
The claim that most American door-close buttons are non-functional rests largely on one trade-group statement reported by the New York Times in 2016 and repeated widely. Technicians point out that many buttons do work once the legally required minimum door-open time has passed, and that practice differs between countries; in much of Asia and Europe the button normally works. The New York crossing-button figures date from 2004 and describe one city. Stories about dummy thermostats come from industry surveys and anecdotes, not systematic counts.
@@prompts
- When is it acceptable to mislead people? Try to state a rule that permits the crossing button but forbids a fake "secure connection" icon.
- If a placebo button reduces stress and nobody ever finds out, has anyone been wronged?
- Would you want to know which buttons in your school do nothing? What would change if everyone knew?
@@sources
official :: You Are Not So Smart, "Placebo Buttons" :: https://youarenotsosmart.com/2010/02/10/placebo-buttons/
research :: CBS News Boston, report on door-close buttons and the ADA :: https://www.cbsnews.com/boston/news/door-close-elevator-button-dont-work-placebo
research :: US Access Board, ADA guide to elevators (door timing requirements) :: https://www.access-board.gov/files/ada/guides/elevators.pdf
research :: NBC News, "Do crosswalk buttons really change traffic lights?" :: https://www.nbcnews.com/pop-culture/lifestyle/do-crosswalk-buttons-really-change-traffic-lights-n674491
research :: WHYY, "Streetsplainer: Do crosswalk buttons do anything?" :: https://whyy.org/articles/streetsplainer-do-crosswalk-buttons-do-anything/
research :: computer.rip, "The door close button" (a technician's sceptical account) :: https://computer.rip/2023-03-13-the-door-close-button.html
research :: Wikipedia, "Placebo button" :: https://en.wikipedia.org/wiki/Placebo_button
@@end

@@topic
id: s02-waiting-psych
disciplines: Psychology; Operations management; Ethics
official: The outline describes an airport that moved its planes farther from the terminal so that passengers spent longer walking to baggage claim and less time standing there, links an article on why waiting is torture, and asks what other ways people could be tricked into feeling less impatient.
@@body
The story in the outline is told about an airport in Houston, Texas. Passengers complained about slow bags. Managers hired more baggage handlers and cut the average wait to about eight minutes, which was within industry targets, yet the complaints continued. Someone then timed the journey: passengers took about one minute to walk from the gate to baggage claim and then stood for about seven. The airport's answer was to route arrivals to gates farther away, so that the walk took roughly six times longer. Bags and passengers now reached the carousel at nearly the same time. Complaints, the story says, fell to almost nothing, although nobody got their bag any sooner.

The article the outline links summarises a 2012 New York Times essay by Alex Stone, "Why Waiting Is Torture". Its argument is that the experience of a wait depends more on what the mind is doing than on the number of minutes.

### Occupied and unoccupied time

The central idea is that *occupied time feels shorter than unoccupied time*. Walking through a terminal is activity with a goal; standing at a carousel is empty time in which attention has nothing to hold except the clock. Research on queues suggests people overestimate how long they have waited by around a third.

The standard reference is David Maister's 1985 essay "The Psychology of Waiting Lines", which set out a list of propositions that service designers still use:

- Occupied time feels shorter than unoccupied time.
- People want to get started: a wait before the process begins feels longer than a wait inside it.
- Anxiety makes waits seem longer.
- Uncertain waits feel longer than known, finite waits.
- Unexplained waits feel longer than explained ones.
- Unfair waits feel longer than equitable ones.
- The more valuable the service, the longer people will wait for it.
- Waiting alone feels longer than waiting with others.

Maister also offered a simple equation: satisfaction equals perception minus expectation. A service can raise satisfaction by improving the experience or by lowering what people expected.

### Other tricks for impatience

Each of Maister's points suggests a technique, and most are in daily use.

- **Mirrors by the lifts.** A much-repeated case from the mid-twentieth century says that complaints about slow lifts in tall buildings fell after mirrors were installed beside them. People checked their appearance and watched each other, and the wait became occupied.
- **Overestimated waits.** Theme parks post waiting times that are longer than the real ones, so that guests reach the ride "early" and feel pleased. This uses the expectation side of Maister's equation.
- **Winding queues.** A line that folds back on itself hides its true length and keeps people moving in short stages, each of which feels like progress.
- **The single line.** One queue feeding several counters feels fairer than several parallel queues, even when average waits are similar, because nobody watches a later arrival get served first.
- **Starting the process.** Restaurants hand out menus to people still waiting for a table; clinics move patients from the waiting room to an examination room, where they wait again but feel that things have begun.
- **Information.** Countdown clocks at bus stops and maps showing the approaching taxi do not shorten waits. They convert uncertain waits into known ones.
- **Distraction.** Music on hold, television in waiting rooms, magazine racks and, as the next topics show, games.

### Fairness and endings

Stone's essay stresses that queues are small social systems. People will tolerate a long wait far better than a queue-jumper, and the rule of first come, first served is defended fiercely. Experiments also show that memory of an experience is dominated by its most intense moment and its end (Daniel Kahneman's *peak-end rule*). A queue that speeds up near the end is remembered kindly; one that stalls at the last step is remembered as worse than its length deserves. The same pattern was found for progress bars.

### Is it a trick?

The outline's word is "tricked", and the airport case is a good test of it. Nobody was lied to. No information was hidden. Passengers simply walked farther. Yet the change was made to alter feelings, not outcomes, and passengers were not told why their gate had moved. One defence is that the complaint was really about the feeling of wasted time, so the airport fixed the actual problem. One criticism is that the cheaper fix removed the pressure to deliver bags faster, and that it cost extra effort for passengers who find walking difficult.

@@terms
occupied time :: Waiting time filled with activity or attention, which feels shorter than empty time.
pre-process wait :: A wait before a service has visibly begun, which feels longer than a wait once it is under way.
peak-end rule :: Kahneman's finding that people judge an experience mostly by its most intense point and its end.
serpentine queue :: A single line folded back and forth, used to make queues feel fair and hide their length.
expectation management :: Shaping what people expect (for example by overstating a wait) so that the reality feels better.
@@connections
s09-waiting-architecture :: The airport fix is architecture used as psychology. The study of waiting rooms and "non-places" asks the same question at the scale of a building: how does the design of an in-between space change the experience of being held there?
s15-patience :: The concluding section asks about the psychology of patience. Maister's propositions are the applied side of that research: they show that impatience responds to uncertainty and unfairness more than to duration.
s07-moving-sidewalks :: Moving walkways survive mainly in airports, the same long corridors that this story lengthened. One device shortens the walk and the other deliberately extends it, and both are attempts to manage how a passenger feels between gate and exit.
s02-loading-games :: A loading-screen game is occupied time by design. It applies Maister's first proposition to software.
Economics :: Queues ration goods by time instead of price. Economists compare the two: a queue seems fair because everyone's minutes count equally, but it wastes those minutes, while selling the right to skip the line is efficient and widely resented.
@@disputed
The Houston story is an anecdote. It entered wide circulation through Alex Stone's 2012 essay, and the airport, airline and year have not been independently documented; some aviation writers doubt it happened as told. The lift-mirror story is similarly traditional and hard to source. Both are best used as illustrations of well-supported principles (occupied time, uncertainty, fairness), not as proven case studies.
@@prompts
- What other ways could people be tricked into feeling less impatient? Which of them would you object to if you found out?
- The airport solved the complaints without solving the delay. Was the real problem the delay or the complaints?
- Design the wait for exam results so that it is as bearable as possible. Which of Maister's propositions did you use?
@@sources
official :: Association for Psychological Science, "Why Waiting Is Torture" :: https://www.psychologicalscience.org/news/why-waiting-is-torture.html
research :: Medium (CAUS), "The issue at Houston airport: occupied time design" :: https://medium.com/caus/the-issue-at-houston-airport-occupied-time-design-542b092b3747
research :: Air Traveler Club, sceptical review of whether the Houston story can be verified :: https://www.airtraveler.club/insider/airport-operations/houston-baggage-fix-cut-complaints-yet-nobody-can-verify-it-happened/
@@end

@@topic
id: s02-nudging
disciplines: Behavioural economics; Psychology; Ethics; Design
official: The outline notes that progress bars in apps make users more likely to complete surveys and applications, links an article on progress indicators and engagement, and asks where nudging becomes manipulation.
@@body
The earlier topics treated the progress bar as a way of informing people. This one treats it as a way of moving them. A bar that says "you are 80 percent done" does more than report. It makes stopping feel like waste. Designers use that pull to get surveys finished, profiles filled in and applications submitted, and the outline asks where such nudging turns into manipulation.

### Why visible progress motivates

Three findings from psychology explain the pull.

**The goal-gradient effect.** In the 1930s the psychologist Clark Hull observed that rats ran faster as they got closer to food at the end of a maze. Effort rises as a goal approaches. In 2006 Ran Kivetz, Oleg Urminsky and Yuhuang Zheng found the same pattern in people: members of a café loyalty scheme bought coffee more frequently the closer they were to a free one.

**The endowed progress effect.** Joseph Nunes and Xavier Drèze (2006) gave car-wash customers loyalty cards. Some cards needed eight stamps. Others needed ten but came with two stamps already added. The distance to the reward was identical, yet about 34 percent of the "head start" group completed the card against 19 percent of the other group, and they did it faster. An artificial sense of having begun changes behaviour. This is why a new profile page often opens at "20 percent complete" before the user has typed anything.

**The pull of unfinished tasks.** The Zeigarnik effect (studied in section 3) and loss aversion work together: a part-filled bar is both an open loop and an investment that would be lost by quitting.

The article linked by the outline traces these techniques to role-playing games, where experience bars, levels and quest logs keep players engaged for hundreds of hours, and shows how app designers borrowed them: profile-strength meters, streak counters in language apps, step-by-step checkout indicators.

### What the survey research shows

The outline says progress bars make people more likely to complete surveys. The research is more careful than that. Experiments by Frederick Conrad and colleagues, and a 2013 meta-analysis by Ana Villar, Mario Callegaro and Yongwei Yang, found that an honest, constant-speed bar does not reliably reduce drop-out. What matters is the speed pattern. Bars that move quickly at the start and slow down later encourage people to continue; bars that move slowly at first drive people away, because an early "5 percent" tells respondents the survey is long. Some survey designers therefore build bars that deliberately overstate early progress. At that point the tool has stopped informing and started steering.

### Nudges

The economist Richard Thaler and the legal scholar Cass Sunstein gave this kind of design a name in their 2008 book *Nudge*. A nudge is any feature of the way choices are presented (the "choice architecture") that predictably changes behaviour without forbidding options or significantly changing incentives. Putting fruit at eye level is a nudge; banning sweets is not. Their philosophy, *libertarian paternalism*, holds that it is legitimate to steer people towards choices that they themselves would endorse, provided they remain free to choose otherwise.

The strongest nudge is the default. Countries where people are organ donors unless they opt out record far higher consent rates than countries where people must opt in, and automatic enrolment in pension schemes sharply raises saving. Governments took notice: the United Kingdom set up a Behavioural Insights Team in 2010, and Thaler received the Nobel Memorial Prize in Economic Sciences in 2017.

### Where nudging becomes manipulation

Thaler has offered three tests for a legitimate nudge: it should be transparent and not misleading, it should be easy to opt out of, and there should be good reason to think it improves the welfare of the person nudged. Each test marks a way a nudge can go wrong.

- **Hidden or false.** A bar that jumps to 60 percent after two questions misstates the facts to keep the user going.
- **Hard to escape.** Thaler calls friction that works against people "sludge": subscriptions that take one click to start and a phone call to cancel.
- **For someone else's benefit.** A streak counter may serve a learner's goal of practising daily, or a company's goal of daily advertising views. The mechanism is identical; the beneficiary differs.

Designs built to benefit the designer at the user's expense are called *dark patterns*, a term coined by the designer Harry Brignull in 2010. Examples include fake countdown timers, guilt-laden refusal buttons ("No thanks, I don't like saving money"), pre-ticked boxes and cancellation mazes. Regulators have begun to act: the European Union's Digital Services Act prohibits online platforms from designing interfaces that deceive or manipulate users, and the US Federal Trade Commission sued Amazon in 2023 over the design of its Prime sign-up and cancellation flows.

Philosophers add a deeper worry. Even a kindly nudge works by going around a person's reasoning instead of through it. A world of constant gentle steering might leave people less practised at deciding for themselves. Defenders reply that there is no neutral design: someone must choose which option comes first, so the only question is whether the choice is made with care.

@@terms
nudge :: A feature of how choices are presented that predictably changes behaviour without removing options or changing incentives much.
choice architecture :: The design of the setting in which people make decisions.
libertarian paternalism :: Thaler and Sunstein's view that it is acceptable to steer people towards better choices while leaving them free to choose otherwise.
goal-gradient effect :: The tendency to work harder as a goal gets closer.
endowed progress effect :: The finding that people given an artificial head start towards a goal are more likely to complete it.
dark pattern :: An interface design that tricks or pressures users into choices that benefit the designer.
sludge :: Thaler's word for friction that makes it harder for people to do what is in their own interest.
@@connections
s03-zeigarnik :: A half-filled progress bar exploits the same mental tension as an unfinished to-do item. The Zeigarnik effect is part of why progress indicators raise completion, and why a "done list" can motivate.
s15-giving-up :: Progress indicators invite the sunk cost fallacy. "You are 70 percent done" is an argument from past investment, which a rational chooser should ignore when deciding whether the remaining 30 percent is worth it.
s06-taylorism :: Taylor timed workers with a stopwatch to find the one best way; gamified progress meters and productivity dashboards are a gentler successor. Both treat human effort as something to be measured and steered by the designer of the system.
s08-fake-ai :: The question "is fake it till you make it justified?" and the question "is a head-start progress bar justified?" share a structure: a small falsehood is defended by the good outcome it helps produce.
s02-placebo :: A placebo button soothes; a nudge steers. Both raise the question of whether design may bypass a person's reasoning for that person's benefit.
Political philosophy :: John Stuart Mill argued that the state should not interfere with a person's choices for their own good. Nudging tests the edges of that principle, because it changes choices without coercion.
@@disputed
The outline's statement that progress bars raise completion is supported for loyalty schemes and multi-step forms, but the survey literature is mixed: honest constant-speed bars show little or no benefit, and bars that reveal a long survey early can increase drop-out. The famous organ-donation comparison is also debated, since consent rates on paper do not translate neatly into actual transplants, which depend on hospital systems and family consent. Some celebrated nudge studies have failed to replicate, and reviews disagree about how large nudge effects are on average.
@@prompts
- Where does nudging become manipulation? Apply Thaler's three tests to a streak counter in a language-learning app.
- Is a progress bar that deliberately overstates early progress a lie, even if it helps you finish something you wanted to finish?
- If every design steers people somehow, is the idea of a "neutral" interface meaningful?
@@sources
official :: UX Collective, "From RPGs to UX: How progress indicators affect user engagement" :: https://uxdesign.cc/from-rpgs-to-ux-how-progress-indicators-affect-user-engagement-8748f02d766a
research :: Wikipedia, "Nudge theory" :: https://en.wikipedia.org/wiki/Nudge_theory
research :: Wikipedia, "Dark pattern" :: https://en.wikipedia.org/wiki/Dark_pattern
@@end

@@topic
id: s02-loading-games
disciplines: Game design; Law; Psychology; Business ethics
official: The outline describes the Easter egg in the loading screens of Namco's Ridge Racer (1994), a version of Galaxian, alongside Google Chrome's Dinosaur Game and restaurant table-mounted payment terminals that offer games for a fee. It asks whether more processes should come with "auxiliary games".
@@body
If occupied time feels shorter than empty time, the most direct fix for a wait is to give people something to do. This topic follows that idea through three cases: a game inside a game's loading screen, a game inside an error page, and a game on a restaurant table that turned out to cost money. The phrase the outline quotes, "auxiliary games", comes from the legal text at the centre of the first case.

#### Namco, Ridge Racer and Galaxian

In the mid-1990s consoles moved from cartridges to compact discs. Discs held far more data but were slow to read, so players met a new experience: the loading screen. When Namco brought its arcade racing game Ridge Racer to the first PlayStation as a launch title in December 1994, the game took a noticeable time to load. Namco filled the gap with a playable slice of Galaxian, its 1979 arcade shooter. The small program loaded almost instantly and kept the player busy while the large one loaded behind it. Players who shot down every enemy before loading finished were rewarded with extra cars in the main game. It worked as an Easter egg, a hidden bonus for those who knew, and as a way of hiding the wait.

Namco then patented the idea. United States Patent 5,718,632 was filed in 1995 and granted in February 1998, credited to Yoichi Hayashi. It covered loading and running a small "auxiliary game" while the main game's program code loads. For the next two decades other publishers mostly avoided playable loading screens, apparently for fear of infringing, and filled the time with tips, artwork and rotating models. Namco itself kept using the idea, for example with small practice games in its Tekken series.

The patent expired on 27 November 2015. Developers marked the date with a "Loading Screen Jam" in which people made deliberately silly loading-screen games. By then, however, faster storage had made long loading screens rarer, so the freedom arrived just as the need faded.

The episode is a standard case in arguments about patents. Supporters say Namco deserved a reward for a clever idea. Critics reply that interactive loading screens existed earlier (loaders with mini-games on 1980s home computers such as the Commodore 64 are usually cited), that the idea was obvious, and that the main effect was twenty years of duller waiting for everyone else. Some lawyers add that the patent's actual claims were narrower than its reputation, and that fear did more than the law.

#### Google Chrome's Dinosaur Game

Since 2014 Google's Chrome browser has shown a small pixel-art Tyrannosaurus rex on the page that appears when there is no internet connection. Pressing the space bar (or tapping, on a phone) starts an endless running game in which the Dino jumps over cacti and ducks under pterodactyls in a desert that speeds up and switches between day and night.

It was made by members of the Chrome design team, Sebastien Gabriel, Alan Bettes and Edward Jung. The joke is that being offline is like living in prehistoric times, before Wi-Fi. The project's codename was "Project Bolan", after Marc Bolan, singer of the 1970s band T. Rex. According to Google's 2018 interview with the creators, the game was being played about 270 million times a month, with many players in countries such as India, Brazil, Mexico and Indonesia where mobile data is costly or unreliable. The game is built to last roughly 17 million years of play, about as long as T. rex existed on Earth. Schools and employers complained that it was too distracting, so Google gave administrators a way to switch it off.

The Dinosaur Game differs from Galaxian in one respect. Nothing is loading. The wait has no progress to show and may never end, so the game does not hide a process; it consoles the user for a failure.

#### Games at the restaurant table

Many chain restaurants, especially in the United States, placed small tablets on their tables in the 2010s. Devices from companies such as Ziosk let diners order, call a server and pay without waiting for a bill. They also offer games. The catch reported by NBC Chicago, the outline's source, is that the games are not free: playing adds a fee to the bill, quoted as $1.99 at Chili's for unlimited play during the meal. Parents said their children had started games without any adult agreeing to a charge, and that the notice was easy to miss. Restaurants answered that the fee is disclosed on the screen and removed on request, and the tablet companies said many guests pay it happily to keep children occupied until the food arrives.

Here the wait has become something to sell. The restaurant creates the delay, then offers relief from it at a price, on a device whose main audience cannot read a fee notice.

### Should more processes come with auxiliary games?

Arguments in favour draw on the psychology of waiting: games convert unoccupied time into occupied time, reduce anxiety and reward people for patience. Imagine a game in the queue for a visa, on hold with a bank, or at a bus stop.

Arguments against are more varied.

- **Attention is not free.** Filling every pause removes the idle minutes in which people think, talk or notice their surroundings. Boredom has uses.
- **A pleasant wait removes the pressure to shorten it.** If customers stop complaining, the company has less reason to fix the delay. The airport that lengthened the walk never sped up the bags.
- **Engagement can be exploited.** Once a wait is entertaining it can carry advertising, charges or data collection, as the restaurant tablets show.
- **Context matters.** A game while a file downloads is harmless; a game in a hospital waiting room or during an emergency call may be insulting.
- **Who is distracted?** A Dino game on a school laptop distracts the user from the reason the laptop was provided.

The three cases form a scale. Galaxian was a gift hidden inside a product already paid for. The Dinosaur Game is a free consolation. The table game is a product sold to people who are stuck. The outline's question is partly about which of these the next "auxiliary game" would turn out to be.

@@terms
loading screen :: The display shown while a program reads data, common once games moved to slow optical discs.
auxiliary game :: The patent's term for a small game that runs while a larger program loads.
Easter egg :: A hidden feature or joke placed in software for users to discover.
patent :: A time-limited legal monopoly on an invention, in the United States normally 20 years from filing.
prior art :: Earlier public examples of an idea, which can show that a patent should not have been granted.
endless runner :: A game genre in which the character moves forward automatically and the player only avoids obstacles.
@@connections
s02-waiting-psych :: Loading-screen games apply Maister's first rule, that occupied time feels shorter. The restaurant tablet shows the next step: once a business understands that rule, it can charge for the occupation.
s09-backrooms :: A loading screen is a liminal space in software, a room the player is in only because they are between two other places. The Backrooms and The Stanley Parable build whole works out of the feeling of being held in such a space.
s14-almost-there :: Namco's patent expired just as solid-state storage made long loading screens rare. It is a small example of a technology becoming free at the moment it stopped being needed, a reminder that timing shapes which inventions matter.
s08-rapid :: The patent debate links to the outline's question about who should have access to the tools of invention. A patent grants one firm twenty years of control in exchange for publishing the idea.
Economics :: Patents are meant to solve a public-goods problem, since ideas are costly to create and cheap to copy. The Namco case is used to argue both that the system rewards creativity and that it can block harmless innovation.
@@disputed
Whether Namco's patent truly prevented others from making loading-screen games is contested. Its claims describe a particular way of loading an auxiliary game before the main code, and some games of the period included interactive loading screens without legal trouble; critics say publishers were deterred more by caution than by the claims themselves. The expiry date of 27 November 2015 is reported by secondary sources from the filing date. On the restaurant fee, reports differ: NBC Chicago quotes $1.99, while a lawsuit against Chili's described a 99-cent charge. The Dinosaur Game's "17 million years" and "270 million plays a month" figures come from Google's own 2018 interview.
@@prompts
- Should more processes come with auxiliary games? Name one process that should and one that should never.
- Was Namco's patent a fair reward for a good idea or a twenty-year tax on everyone's patience?
- The restaurant sells a cure for a wait that the restaurant itself controls. Is that different from an airline selling faster boarding?
@@sources
official :: Polygon, "A secret slice of loading screen history" :: https://www.polygon.com/2015/1/13/7540047/a-secret-slice-of-loading-screen-history/
official :: Google, "As the Chrome dino runs, we caught up with the Googlers who built it" :: https://blog.google/products-and-platforms/products/chrome/chrome-dino/
official :: NBC Chicago, "'Beware the Table Game': Consumers Complain About Restaurant Table Games' Little-Known Fee" :: https://www.nbcchicago.com/news/local/beware-the-table-game-consumers-complain-about-restaurant-table-games-little-known-fee/57696/
research :: Patent Arcade, "U.S. Patent No. 5,718,632" :: https://www.patentarcade.com/?p=333
research :: Digital Trends, "Namco loading screen minigames patent expires" :: https://digitaltrends.com/gaming/namco-loading-screen-minigames-patent-expires
research :: PC Gamer, "Loading Screen Jam celebrates the end of Namco's minigame patent" :: https://www.pcgamer.com/uk/loading-screen-jam-celebrates-the-end-of-namcos-dumb-minigame-patent
research :: Wikipedia, "Dinosaur Game" :: https://en.wikipedia.org/wiki/Dinosaur_Game
research :: Wikipedia, "Ziosk" :: https://en.wikipedia.org/wiki/Ziosk
@@end
