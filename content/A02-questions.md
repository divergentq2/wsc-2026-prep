@@question
topic: s02-progress-bar
type: fact
diff: 1
q: In his 1985 conference paper, what did Brad Myers call the displays we now know as progress bars?
A: Percent-done progress indicators
B: Completion gauges
C: Task thermometers
D: Wait-time estimators
E: Harmonograms
answer: A
explain: Myers's CHI '85 paper studied "percent-done progress indicators" and argued every interface should have them. The harmonogram is a much older paper planning chart by Karol Adamiecki, and the other names are invented.
@@end

@@question
topic: s02-progress-bar
type: concept
diff: 2
q: Myers found that the people in his study were not much bothered when a progress bar was inaccurate. What is the best conclusion to draw from that?
A: Users cannot tell the difference between fast and slow computers
B: Knowing the system is alive and roughly how far along it is matters more than a precise estimate
C: Progress bars should always move at a constant speed
D: Inaccurate bars cause more anxiety than no bar at all
E: Only expert users benefit from progress indicators
answer: B
explain: About 86 percent of his 48 subjects preferred having an indicator, and a rough one still reassured them that the command had been accepted and the system had not frozen. Myers found novices benefit most, not experts, and nothing in the study suggests inaccurate bars are worse than none.
@@end

@@question
topic: s02-progress-bar
type: interpret
diff: 2
q: Three downloads each take exactly 20 seconds. Bar X fills at a steady rate, bar Y starts fast and crawls at the end, and bar Z starts slowly and speeds up at the end. According to research on how bars are perceived, which will users most likely judge the fastest?
A: Bar X, because steady movement feels most honest
B: Bar Y, because early speed creates a good first impression
C: Bar Z, because acceleration towards the end makes a wait feel shorter
D: All three equally, because the duration is identical
E: Whichever bar is the widest on screen
answer: C
explain: Chris Harrison's 2007 experiments found that bars which speed up towards the end are judged faster, while bars that stall near the end are judged slowest. This fits the peak-end rule: the end of an experience dominates the memory of it. Identical clock time does not produce identical perceived time.
@@end

@@question
topic: s02-progress-bar
type: fact
diff: 2
q: The outline dates the progress bar to 1985, but a graphical progress bar in computing is usually credited to an earlier source. Which one?
A: The first Apple Macintosh's wristwatch cursor
B: Jakob Nielsen's response-time limits
C: Henry Gantt's wartime production charts
D: Mitchell Model's 1979 doctoral thesis
E: Namco's patent on loading screens
answer: D
explain: Mitchell Model's 1979 thesis is generally cited as the first graphical progress bar in computing; Myers's 1985 contribution was to test and champion the idea. The Macintosh wristwatch (1984) showed "busy" without any fraction, and Gantt's charts were on paper, not in software.
@@end

@@question
topic: s02-progress-bar
type: connect
diff: 3
q: An installer races to 90 percent in one minute and then spends another full minute on the last 10 percent. Which "law of human effort" from the project-management section most exactly describes this behaviour?
A: Conway's Law
B: Brooks' Law
C: Putt's Law
D: The Hawthorne Effect
E: The 90-90 Rule
answer: E
explain: The 90-90 Rule jokes that the first 90 percent of the work takes 90 percent of the time and the last 10 percent takes the other 90 percent. Brooks' Law concerns adding people to a late project, Conway's Law concerns organisations mirroring their communication structure in what they build, and the Hawthorne Effect concerns behaviour changing under observation.
links: s06-laws
@@end

@@question
topic: s02-indicators-ui
type: fact
diff: 1
q: A news app opens to a page of grey rectangles and grey lines arranged exactly where the photos and headlines will appear a moment later. What is this loading technique called?
A: Skeleton screen
B: Splash screen
C: Throbber
D: Console output
E: Indeterminate progress bar
answer: A
explain: A skeleton screen shows the empty layout of the page as placeholder shapes and fills it in as content arrives. A splash screen is a full image such as a logo, and a throbber is a small looping animation with no layout at all.
@@end

@@question
topic: s02-indicators-ui
type: concept
diff: 2
q: In which situation is an indeterminate progress bar the most honest choice?
A: When the task will take less than a tenth of a second
B: When the program cannot know how much total work there is
C: When the designer wants to display the company logo
D: When an expert needs to see which step failed
E: When the task has exactly ten equal steps
answer: B
explain: A determinate bar needs a known total in order to show a fraction. If the software is waiting on a server or does not know how many items it will find, an indeterminate bar admits the uncertainty while still showing activity. With ten known steps, a normal bar would be more informative.
@@end

@@question
topic: s02-indicators-ui
type: interpret
diff: 2
q: A school's IT technician is installing software on 200 laptops and one of them keeps failing halfway. Which kind of progress display would help her most in working out what went wrong?
A: A throbber
B: A splash screen
C: Console output
D: A skeleton screen
E: An indeterminate progress bar
answer: C
explain: Console output prints each step as text, so an expert can see exactly which operation was running when the failure occurred. Its weakness, that most users find it unreadable, does not apply to a technician. The other four deliberately hide those details.
@@end

@@question
topic: s02-indicators-ui
type: concept
diff: 2
q: What is the most serious weakness of a throbber, such as a spinning ring, as a progress indicator?
A: It takes up too much of the screen
B: It requires the program to know the total amount of work
C: It can only be used when a page layout is predictable
D: It looks exactly the same whether the task is nearly finished or has silently failed
E: It reveals technical details that alarm ordinary users
answer: D
explain: A throbber only says "busy". Because the animation runs independently of the real work, it keeps spinning on a dead connection, giving no hint of time remaining or of failure. Needing a predictable layout is the skeleton screen's limitation, and alarming detail is the console's.
@@end

@@question
topic: s02-indicators-ui
type: connect
diff: 2
q: A skeleton screen in a finished app most closely resembles which artefact from the early stages of prototyping?
A: A minimum viable product
B: A proof of concept
C: A storyboard
D: A risk register
E: A wireframe
answer: E
explain: A wireframe is a bare layout of boxes and lines showing where content will go, without the content itself, which is exactly what a skeleton screen displays while loading. A storyboard shows a sequence of use, and a proof of concept tests whether something can work at all.
links: s08-prototyping
@@end

@@question
topic: s02-placebo
type: fact
diff: 1
q: Which United States law is most often cited to explain why many elevator "close door" buttons no longer respond to ordinary passengers?
A: The Americans with Disabilities Act of 1990
B: The Clean Air Act of 1970
C: The Civil Rights Act of 1964
D: The Digital Millennium Copyright Act of 1998
E: The Occupational Safety and Health Act of 1970
answer: A
explain: Rules following the Americans with Disabilities Act require lift doors to stay open long enough for people using wheelchairs, crutches or canes to enter. The elevator industry's trade group has said this is why the public generally cannot make doors close faster, though firefighters and maintenance staff still can.
@@end

@@question
topic: s02-placebo
type: fact
diff: 2
q: Which psychologist's 1975 experiments, including one in which people valued lottery tickets more when they had picked the ticket themselves, gave us the term "illusion of control"?
A: Bluma Zeigarnik
B: Ellen Langer
C: Daniel Kahneman
D: David Maister
E: Clark Hull
answer: B
explain: Ellen Langer showed that people act as if they can influence chance outcomes when they are given a feeling of choice or skill. Zeigarnik studied memory for unfinished tasks, Kahneman the peak-end rule, Maister waiting lines and Hull the goal-gradient effect.
@@end

@@question
topic: s02-placebo
type: interpret
diff: 2
q: A flight-search website finds its results almost instantly, but its designers add ten seconds during which the screen lists each airline as it is "being searched". Customers rate the slower version as more trustworthy. Which finding does this illustrate?
A: The goal-gradient effect
B: The doorway effect
C: The labor illusion
D: The Hawthorne Effect
E: The endowed progress effect
answer: C
explain: Buell and Norton's labor illusion is the finding that people value a service more when they can see effort apparently being made for them, even if it costs them time. The goal-gradient and endowed progress effects concern motivation to finish one's own task, not trust in someone else's work.
@@end

@@question
topic: s02-placebo
type: concept
diff: 3
q: A building manager says: "The fake thermostat stopped the complaints and nobody was harmed, so it was the right thing to do." Which reply would a follower of Kant's ethics most likely give?
A: It is acceptable because the staff would have consented if asked
B: It is acceptable only if it also saved energy
C: It is wrong because the thermostat was expensive to install
D: It is wrong because deceiving people manages them like objects and bypasses their reason, whatever the result
E: It is wrong because the complaints will eventually return
answer: D
explain: The manager's argument is consequentialist: it judges the act by its outcome. A Kantian objection does not depend on outcomes; it holds that deception fails to respect people as rational beings who are entitled to decide on the basis of the truth. Options C and E are still arguments about consequences.
@@end

@@question
topic: s02-placebo
type: connect
diff: 2
q: Before each performance, the cabinet of the eighteenth-century chess-playing Mechanical Turk was opened to show the audience its gears. What does this ritual share with a placebo button?
A: Both were protected by patents for twenty years
B: Both were required by disability law
C: Both were invented to shorten waiting times
D: Both gave false readings because of entropy
E: Both display apparent mechanism in order to produce a belief that is not true
answer: E
explain: The Turk's visible clockwork persuaded audiences that a machine was playing when a hidden human was; a placebo button persuades a user that pressing it does something. In each case the hardware is real but its implied function is theatre.
links: s08-mechanical-turk
@@end

@@question
topic: s02-waiting-psych
type: fact
diff: 1
q: In the story told about a Houston airport, what change finally stopped passengers complaining about slow baggage?
A: Arrival gates were moved farther from baggage claim, so the walk took longer
B: The number of baggage handlers was doubled
C: Passengers were given vouchers for free coffee
D: Screens were installed showing the position of each bag
E: Checked bags were banned on short flights
answer: A
explain: Extra handlers had already cut the wait to about eight minutes without ending complaints. Lengthening the walk meant passengers arrived at the carousel at about the same time as their bags, so the time spent standing idle almost disappeared, although the bags came no faster.
@@end

@@question
topic: s02-waiting-psych
type: concept
diff: 1
q: Which principle best explains why the airport's solution worked?
A: People will wait longer for a more valuable service
B: Occupied time feels shorter than unoccupied time
C: Waiting in a group feels shorter than waiting alone
D: People judge an experience by its most intense moment
E: Effort increases as a goal gets closer
answer: B
explain: Walking is purposeful activity; standing at a carousel is empty time in which attention fixes on the delay. This is the first of David Maister's propositions about waiting lines. The other options are real findings but do not describe what changed for the passengers.
@@end

@@question
topic: s02-waiting-psych
type: interpret
diff: 2
q: A theme park posts a sign reading "45 minutes from this point" at a spot from which the ride is usually reached in 30. Which idea is the park applying?
A: The illusion of control
B: The endowed progress effect
C: Satisfaction equals perception minus expectation
D: The labor illusion
E: Libertarian paternalism
answer: C
explain: Maister's equation says satisfaction depends on how the experience compares with what was expected. By overstating the wait, the park ensures guests arrive "early" and feel pleased. No control is offered to guests and no head start is given, so the other options do not fit.
@@end

@@question
topic: s02-waiting-psych
type: concept
diff: 2
q: A clinic wants its waiting to feel shorter. According to Maister's propositions, which of these changes would be most likely to backfire?
A: Showing each patient an estimated time until they are seen
B: Explaining that a doctor has been called to an emergency
C: Moving patients into an examination room to begin paperwork
D: Letting patients who say they are in a hurry jump ahead of those who arrived earlier
E: Providing magazines and a television
answer: D
explain: Maister holds that unfair waits feel longer than equitable ones, and queue research shows people defend first come, first served fiercely. The other four options apply his points about uncertainty, explanation, getting started and occupied time.
@@end

@@question
topic: s02-waiting-psych
type: connect
diff: 3
q: Which invention studied elsewhere in the syllabus is installed in airports to achieve the exact opposite of what the Houston story's managers did?
A: The throbber
B: The caravanserai
C: The Gantt chart
D: The placebo button
E: The moving sidewalk
answer: E
explain: Moving sidewalks shorten the walk between gate and exit, while the Houston fix deliberately lengthened it. The comparison shows two rival theories of passenger comfort: reduce the time, or fill it. A caravanserai is a roadside inn for traders, not a device in a terminal.
links: s07-moving-sidewalks
@@end

@@question
topic: s02-nudging
type: fact
diff: 2
q: Researchers gave car-wash customers a loyalty card needing ten stamps with two already filled in, and found they completed it more often than customers given an empty eight-stamp card. What is this result called?
A: The endowed progress effect
B: The Zeigarnik effect
C: The illusion of control
D: The Pareto principle
E: The labor illusion
answer: A
explain: Nunes and Drèze's 2006 study showed that an artificial head start raises completion (about 34 percent against 19 percent) even though both groups needed eight more washes. It is the reason new online profiles often start at "20 percent complete".
@@end

@@question
topic: s02-nudging
type: fact
diff: 1
q: Who wrote the 2008 book *Nudge*, which popularised the idea of steering choices through "choice architecture"?
A: Daniel Kahneman and Amos Tversky
B: Richard Thaler and Cass Sunstein
C: Joel Mokyr and Philippe Aghion
D: Ryan Buell and Michael Norton
E: Sabina Alkire and James Foster
answer: B
explain: Thaler, an economist, and Sunstein, a legal scholar, argued for "libertarian paternalism": steering people towards better choices while leaving them free to choose otherwise. Alkire and Foster devised the method behind the Multidimensional Poverty Index, and Buell and Norton studied the labor illusion.
@@end

@@question
topic: s02-nudging
type: concept
diff: 2
q: Research on progress bars in online surveys suggests which design is most likely to keep respondents from quitting?
A: A bar that moves slowly at first and speeds up at the end
B: A bar that stays hidden until the last page
C: A bar that moves quickly at first and slows down later
D: A bar that moves at a perfectly constant, honest speed
E: A bar that counts down from 100 percent
answer: C
explain: Experiments and a 2013 meta-analysis found that fast-then-slow bars reduce drop-out because early progress looks encouraging, while slow-then-fast bars increase it by revealing that the survey is long. Honest constant bars showed no reliable benefit, which is why the temptation to distort exists.
@@end

@@question
topic: s02-nudging
type: interpret
diff: 2
q: A shopping site offers a discount pop-up with two buttons: "Yes, sign me up!" and "No thanks, I enjoy paying full price." What would a critic of manipulative design call the second button?
A: A default option
B: A placebo button
C: A throbber
D: A dark pattern
E: An Easter egg
answer: D
explain: Wording a refusal so that it shames the user is a classic dark pattern, an interface built to pressure people into choices that benefit the designer. A placebo button does nothing when pressed; this one works but is worded to make refusing feel foolish.
@@end

@@question
topic: s02-nudging
type: concept
diff: 3
q: Richard Thaler has suggested tests that separate a legitimate nudge from manipulation. Which of the following would he NOT accept as a feature of a legitimate nudge?
A: It should be transparent and not misleading
B: It should be easy to opt out of
C: There should be good reason to believe it helps the person being nudged
D: It should leave the person's options open
E: It should work only if the person never notices it
answer: E
explain: Thaler's tests are transparency, ease of opting out and benefit to the person nudged, and nudges by definition leave options open. A design that depends on never being noticed fails the transparency test and is closer to manipulation.
@@end

@@question
topic: s02-nudging
type: connect
diff: 3
q: A scholarship application shows "You are 70% complete!" just as you realise you no longer want the scholarship. If the message persuades you to finish anyway, which idea from the syllabus's concluding questions has it exploited?
A: The sunk cost fallacy
B: Zeno's dichotomy paradox
C: The end of history
D: The peak-end rule
E: Hofstadter's Law
answer: A
explain: The 70 percent already done is a past investment that cannot be recovered, so it should not affect whether the remaining 30 percent is worth doing. Progress indicators make that sunk cost vivid. Zeno's paradox concerns never arriving, not reasons for continuing.
links: s15-giving-up
@@end

@@question
topic: s02-loading-games
type: fact
diff: 1
q: Which classic arcade game could PlayStation owners play while Namco's Ridge Racer loaded?
A: Pac-Man
B: Galaxian
C: Space Invaders
D: Pong
E: Dig Dug
answer: B
explain: Ridge Racer's loading screen ran a slice of Galaxian, Namco's 1979 shooter; clearing every enemy unlocked extra cars. Pac-Man and Dig Dug are also Namco games, which makes them tempting, but they were not the one used.
@@end

@@question
topic: s02-loading-games
type: fact
diff: 2
q: Namco's United States patent on "auxiliary games" played during loading was filed in 1995. In what year did it expire?
A: 2000
B: 2005
C: 2015
D: 2020
E: 2025
answer: C
explain: United States patents of that era ran for twenty years from filing, so the patent expired in November 2015. Developers celebrated with a "Loading Screen Jam", although faster storage had by then made long loading screens less common.
@@end

@@question
topic: s02-loading-games
type: fact
diff: 1
q: The Chrome Dinosaur Game was developed under the codename "Project Bolan". Who was Bolan?
A: The engineer who invented Wi-Fi
B: The palaeontologist who named Tyrannosaurus rex
C: The first person to score 99,999 in the game
D: The lead singer of the band T. Rex
E: The designer of Namco's Galaxian
answer: D
explain: Marc Bolan fronted the 1970s rock band T. Rex, so the codename is a pun on the game's dinosaur. The game was created in 2014 by Chrome designers Sebastien Gabriel, Alan Bettes and Edward Jung.
@@end

@@question
topic: s02-loading-games
type: interpret
diff: 2
q: In what important way does the Chrome Dinosaur Game differ from Galaxian on Ridge Racer's loading screen?
A: It was patented, and Galaxian was not
B: It costs money to play
C: It rewards the player with extra content in a larger game
D: It was made by a company that did not make the surrounding software
E: It fills a wait that has no progress to show and may never end
answer: E
explain: Galaxian hid a real process with a definite end: the main game loading. The Dinosaur Game appears when there is no connection at all, so nothing is advancing; it consoles the user for a failure. Both games were made by the company behind the surrounding product, and only Galaxian unlocked rewards.
@@end

@@question
topic: s02-loading-games
type: concept
diff: 2
q: What was the main complaint in the news report the outline links about games on restaurant table tablets?
A: Playing them added a fee to the bill that diners, often children, could trigger without clearly agreeing
B: The games were too difficult for young children
C: The tablets replaced all human servers
D: The games contained violent content
E: The tablets recorded customers' conversations
answer: A
explain: NBC Chicago reported customers surprised by a charge (quoted as $1.99 at one chain) after children started games, with the notice easy to miss. The case shows a wait being turned into something sold to a captive audience.
@@end

@@question
topic: s02-loading-games
type: concept
diff: 3
q: Critics of the patent system often cite Namco's loading-screen patent. Which statement best captures their argument?
A: Namco never used the idea in any of its own games
B: Similar ideas already existed, and the patent's main effect was to discourage a harmless feature for two decades
C: The patent was granted to the wrong company
D: The patent lasted for fifty years, far longer than normal
E: Namco sued hundreds of small developers into bankruptcy
answer: B
explain: Critics point to prior art such as mini-games in 1980s home-computer loaders and argue that the idea was obvious, so the patent mostly produced twenty years of static loading screens. Namco did use the idea itself, the term was the normal twenty years, and there is no record of mass lawsuits; fear of infringement did the work.
@@end

@@question
topic: s02-socioeconomic
type: fact
diff: 1
q: Which publication invented the Big Mac Index in 1986?
A: The Wall Street Journal
B: Forbes
C: The Economist
D: The Financial Times
E: National Geographic
answer: C
explain: *The Economist* introduced the index as a light-hearted test of purchasing power parity, comparing the price of the same burger across countries to judge whether currencies are over- or undervalued.
@@end

@@question
topic: s02-socioeconomic
type: concept
diff: 2
q: Millions of citizens of Country P work abroad and send their wages home, while very few foreign companies operate inside Country P. What would you expect of its national accounts?
A: Its GDP and GNI must be exactly equal
B: Its GDP will be much higher than its GNI
C: Its Gini Coefficient will be zero
D: Its GNI will be higher than its GDP
E: Its GNI cannot be calculated
answer: D
explain: GDP counts production inside the borders; GNI adds income residents receive from abroad and subtracts income flowing out to foreigners. Large remittances with little outflow push GNI above GDP, as in the Philippines. Ireland shows the opposite pattern because of multinational profits.
@@end

@@question
topic: s02-socioeconomic
type: fact
diff: 2
q: Which of the following is NOT one of the components used to calculate the Human Development Index?
A: Life expectancy at birth
B: Mean years of schooling
C: Expected years of schooling
D: Gross National Income per capita
E: The Gini Coefficient
answer: E
explain: The HDI combines health (life expectancy), knowledge (mean and expected years of schooling) and standard of living (GNI per capita). It does not include inequality, which is why the UNDP publishes a separate inequality-adjusted HDI.
@@end

@@question
topic: s02-socioeconomic
type: interpret
diff: 2
q: Country X has a Gini Coefficient of 0.63 and Country Y has one of 0.25. What can you correctly conclude?
A: Income is far more unequally distributed in X than in Y, but the figures do not show which country is richer
B: X is richer than Y
C: Y is richer than X
D: 63 percent of people in X live in poverty
E: X has higher labor productivity than Y
answer: A
explain: The Gini Coefficient runs from 0 (perfect equality) to 1 (one person has everything), so X is much more unequal. It says nothing about the level of income: a poor country and a rich one can share the same value. It is not a poverty rate.
@@end

@@question
topic: s02-socioeconomic
type: fact
diff: 2
q: Under the global Multidimensional Poverty Index, when is a person counted as multidimensionally poor?
A: When their household income is below $2.15 a day
B: When their household is deprived in at least one third of the weighted indicators
C: When they are deprived in all ten indicators
D: When their country's HDI is below 0.550
E: When they rate their life below 5 on a ten-step ladder
answer: B
explain: The MPI checks ten indicators across health, education and living standards and counts someone as poor if their household is deprived in a third or more, by weight. It measures deprivations directly instead of income; an income line is a different way of measuring poverty.
@@end

@@question
topic: s02-socioeconomic
type: fact
diff: 1
q: The country rankings in the World Happiness Report are based mainly on which of the following?
A: The number of smiles recorded on public cameras
B: A formula combining GDP, life expectancy and crime rates
C: People's answers to a survey question asking them to place their life on a ladder from 0 to 10
D: The number of public holidays per year
E: Votes cast by the report's authors
answer: C
explain: The ranking uses the Cantril ladder question from the Gallup World Poll, averaged over three years. Factors such as GDP and social support are used afterwards to explain differences between countries, not to calculate the scores, which is a common misunderstanding.
@@end

@@question
topic: s02-socioeconomic
type: interpret
diff: 3
q: A Big Mac costs the equivalent of $3.00 in Country Q at the current exchange rate and $6.00 in the United States. According to the Big Mac Index, Country Q's currency is:
A: Overvalued by about 50 percent
B: Overvalued by about 100 percent
C: Correctly valued
D: Undervalued by about 50 percent
E: Impossible to assess without GDP data
answer: D
explain: Purchasing power parity says the burger should cost the same everywhere. If it costs half as much in dollar terms, the currency buys more than the exchange rate implies, so it is undervalued by about 50 percent on this measure. The raw index needs no GDP data, though a GDP-adjusted version exists because wages make burgers cheaper in poorer countries.
@@end

@@question
topic: s02-socioeconomic
type: concept
diff: 2
q: Which criticism applies specifically to the Passport Index as a measure of a country's standing?
A: It ignores unpaid work such as childcare
B: It cannot distinguish nominal from real values
C: It depends on the price of a product that is not traded across borders
D: It is strongly correlated with life expectancy
E: It counts every destination equally and says nothing about the right to live or work there
answer: E
explain: A passport index counts visa-free destinations, so a tiny territory weighs as much as a large country, and short visits tell us nothing about residence or work rights. Ignoring unpaid work is a criticism of GDP, and the untraded product is the Big Mac Index's weakness.
@@end

@@question
topic: s02-socioeconomic
type: concept
diff: 3
q: Since 2010 the Human Development Index has combined its three dimensions using a geometric mean instead of a simple average. What is the main effect of that choice?
A: A very poor result in one dimension can no longer be fully cancelled out by a very good result in another
B: Income now counts for three times as much as health
C: Countries with larger populations receive higher scores
D: The index can now exceed 1.0
E: Inequality within a country is now included
answer: A
explain: A geometric mean multiplies the dimension scores, so a low value in any one drags the whole index down more than it would in an arithmetic average. The three dimensions remain equally weighted, the index stays between 0 and 1, and inequality is still handled by a separate adjusted index.
@@end

@@question
topic: s02-socioeconomic
type: connect
diff: 2
q: Labor productivity measures output per hour worked. Which figure from the syllabus's section on project management pursued the same goal on the factory floor, using a stopwatch to find the "one best way" to do each job?
A: Henry Gantt
B: Frederick Taylor
C: Max Weber
D: Karol Adamiecki
E: Vilfredo Pareto
answer: B
explain: Taylor's scientific management timed workers to raise output per hour, the workshop-level version of what labor productivity measures for a whole economy. Gantt and Adamiecki charted schedules, Weber analysed bureaucracy, and Pareto observed unequal distributions.
links: s06-taylorism
@@end

@@question
topic: s02-socioeconomic
type: concept
diff: 2
q: A government promises to raise the country's ranking on one indicator and then changes how the underlying data are collected so that the number improves while daily life stays the same. Which principle does this illustrate?
A: Purchasing power parity
B: The endowed progress effect
C: Goodhart's Law
D: The Second Law of Thermodynamics
E: Hofstadter's Law
answer: C
explain: Goodhart's Law holds that when a measure becomes a target it ceases to be a good measure, because people find ways to move the number without changing what it was meant to capture. It is a standard warning about every indicator on the outline's list.
@@end

@@question
topic: s02-progress-idea
type: fact
diff: 1
q: Martin Luther King, Jr.'s line about the arc of the moral universe was adapted from a sermon by which nineteenth-century figure?
A: Frederick Douglass
B: Abraham Lincoln
C: Ralph Waldo Emerson
D: Theodore Parker
E: Henry David Thoreau
answer: D
explain: Theodore Parker, a Unitarian minister and abolitionist in Boston, wrote in a sermon published in 1853 that he could not see the whole arc but was sure it bent towards justice. King condensed the passage and usually presented it as a quotation.
@@end

@@question
topic: s02-progress-idea
type: concept
diff: 2
q: A classmate argues: "The Second Law of Thermodynamics says disorder always increases, so cities, libraries and living things should be impossible." What is the flaw in the argument?
A: The Second Law was disproved by Einstein
B: The Second Law applies only to gases
C: Entropy decreases whenever intelligent beings are present
D: The Second Law applies only at very low temperatures
E: The law concerns isolated systems, and Earth receives a constant flow of energy that pays for local order
answer: E
explain: Entropy cannot fall in an isolated system, but Earth is not one: sunlight arrives and waste heat leaves. Local order can grow as long as the entropy of the surroundings rises by more. The law does not forbid order; it says order always has a cost.
@@end

@@question
topic: s02-progress-idea
type: interpret
diff: 2
q: Will Crawford's 1909 work "Surely the world is growing better" shows a battle fought by aircraft above the sea, battleships on it and submarines beneath it. How is its title best understood?
A: As sarcasm: each technical advance shown is a new way to wage war
B: As sincere praise for the navy's modernisation
C: As an advertisement for a shipbuilding company
D: As a religious prophecy drawn from the Book of Revelation
E: As a celebration of the end of the First World War
answer: A
explain: The caption jokes that battles once fought only on top of the water can now be fought on it, over it and under it. Crawford, drawing for the satirical magazine *Puck* during the pre-war arms race, uses the cheerful title ironically. The First World War had not yet begun in 1909.
@@end

@@question
topic: s02-progress-idea
type: concept
diff: 2
q: What is the central claim of Joel Mokyr's essay "Progress Isn't Natural"?
A: Economic growth is impossible without natural resources
B: The belief that humans can deliberately improve their condition is a fairly recent invention, taking hold between Columbus and Newton
C: Progress is guaranteed by the laws of physics
D: Ancient societies believed in progress more strongly than modern ones do
E: The Industrial Revolution happened by accident
answer: B
explain: Mokyr argues that most societies revered the wisdom of the ancients and did not expect the future to surpass the past. The idea of progress emerged in early modern Europe as discoveries showed the ancients could be wrong, and it helped make sustained growth possible. It is a cultural belief, not a law of nature.
@@end

@@question
topic: s02-progress-idea
type: interpret
diff: 3
q: Read carefully, the Second Law of Thermodynamics and King's sentence about the moral arc seem to point in opposite directions. On which statement would both nevertheless agree?
A: The universe is moving towards a fixed and happy ending
B: Individual effort makes no difference to the outcome
C: Improvement is not automatic; it takes continual work against a default
D: The past was better than the present
E: Moral progress can be measured in units of energy
answer: C
explain: The Second Law says order decays unless energy is spent maintaining it. King insisted that justice arrives only through struggle, not on "wheels of inevitability". Both therefore treat improvement as something achieved against resistance. Option A fits neither: physics predicts heat death, and King's arc is a faith, not a forecast.
@@end

@@question
topic: s02-progress-idea
type: connect
diff: 3
q: Five years after Crawford's cartoon, a conflict began that was later nicknamed with a phrase examined in the syllabus's concluding questions. Taken together, the cartoon and the nickname most directly undermine which belief?
A: That art cannot predict the future
B: That satire has no political influence
C: That progress bars reduce anxiety
D: That more advanced weapons and one decisive war will bring lasting peace
E: That the idea of progress began in Europe
answer: D
explain: The First World War was called "the war to end all wars", a hope that the Second World War destroyed. Crawford had already mocked the assumption that better technology means a better world. Both suggest that technical power and moral progress are separate things.
links: s15-end-of-history
@@end

@@question
topic: s02-progress-idea
type: fact
diff: 2
q: Which physicist formulated the Second Law of Thermodynamics in the 1850s and later coined the word "entropy"?
A: Isaac Newton
B: James Clerk Maxwell
C: Sadi Carnot
D: Erwin Schrödinger
E: Rudolf Clausius
answer: E
explain: Clausius stated that heat does not flow by itself from cold to hot and introduced the term entropy in 1865. Carnot's earlier study of steam engines laid the groundwork, Boltzmann later gave entropy its statistical meaning, and Schrödinger applied the idea to living things in 1944.
@@end

@@question
topic: s02-progress-idea
type: interpret
diff: 2
q: A debater arguing that "the world is growing better" wants an indicator that measures directly what the poorest people lack (schooling, clean water, electricity) instead of how much money they have. Which should she choose?
A: The Multidimensional Poverty Index
B: Gross Domestic Product
C: The Big Mac Index
D: The Passport Index
E: Labor Productivity
answer: A
explain: The MPI checks households against ten deprivations in health, education and living standards. GDP and labor productivity measure output, the Big Mac Index concerns currencies and the Passport Index concerns travel freedom, so none of them shows what poor households actually lack.
links: s02-socioeconomic
@@end

@@question
topic: s02-progress-bar
type: connect
diff: 2
q: Which planning tool, studied in the syllabus's project-management section, is in effect a set of progress bars, one for each task, laid out along a calendar?
A: The risk register
B: The Gantt chart
C: The Kanban board
D: The Agile Manifesto
E: The Iron Triangle
answer: B
explain: A Gantt chart draws each task as a horizontal bar on a time axis and shades it as work is completed, so it works as a progress bar for a whole project. A Kanban board moves cards between columns, and the Iron Triangle is a model of the trade-off between scope, time and cost.
links: s06-gantt
@@end

@@question
topic: s02-socioeconomic
type: connect
diff: 3
q: In 1939 the passengers of the St. Louis held valid tickets and were still refused entry at port after port. Which modern indicator from this section measures, country by country, how likely that kind of refusal is today?
A: The Human Development Index
B: The Gini Coefficient
C: The Passport Index
D: The Happiness Index
E: Gross National Income
answer: C
explain: A passport index ranks nationalities by how many destinations admit them without a visa arranged in advance, so it is in effect a measure of whose movement other states trust. The other indicators describe conditions inside a country, not how the rest of the world treats its travellers.
links: s11-st-louis
@@end

@@question
topic: s02-loading-games
type: connect
diff: 2
q: A loading screen is a place the player occupies only because they are between two other places. Which term from the section "The Lovely and the Liminal" best names that quality?
A: Sublime
B: Ambient
C: Picturesque
D: Liminal
E: Apocalyptic
answer: D
explain: Liminal describes thresholds and in-between states, such as corridors, waiting rooms and loading screens. Works like The Backrooms and The Stanley Parable build whole experiences out of that feeling. Ambient names a musical genre the same section studies, which makes it a tempting but wrong choice.
links: s09-backrooms
@@end
