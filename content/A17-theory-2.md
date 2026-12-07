Assignment A17, part 2 of 2: s12-desire-paths, s12-stroads.

@@topic
id: s12-desire-paths
disciplines: Urban design; Biology; Mathematics; Computer science; Economics
official: The outline introduces desire paths, the unofficial trails people wear into the ground when planned routes do not suit them, and notes that slime molds can also find efficient routes. It asks scholars to explore seven related terms: the traveling salesman problem, vector-based navigation, the explore-exploit problem, route elasticity, Braess's Paradox, dead reckoning and the Steiner Tree Problem.
@@body
The previous topic was about roads that authorities build. This one is about routes that nobody plans. It asks how walkers, a single-celled organism and a mathematician each answer the same question, which is the best way to get from here to there. The seven terms give you a vocabulary for that question. Three are about finding your position (vector-based navigation, dead reckoning) or deciding what to try (explore-exploit). Four are about the shape and behaviour of networks (the travelling salesman problem, the Steiner tree problem, Braess's paradox and route elasticity).

### Desire paths

A desire path is a track worn across grass or bare ground by people who ignored the paved route. You have seen one wherever a pavement turns a right-angled corner and a diagonal line of bare earth cuts across the lawn. Other names include desire lines, cow paths, goat tracks and, in Dutch, elephant paths.

The article the outline links, by Ellie Violet Bramley in the Guardian (2018), calls them trails that defy urban planners. They form through a simple feedback loop. The first few walkers flatten the grass slightly. That makes the line easier to see and to walk, so more people follow it, which wears it further. Routes that are used get stronger and routes that are not used grow back. Keep that mechanism in mind, because the slime mould below uses exactly the same one.

Planners can respond in three ways. They can fight the path with fences, hedges and signs. They can accept it and pave it. Or they can let the paths form first and build afterwards. Several American universities are known for the last approach, among them Michigan State University and Ohio State University, where the web of paths crossing the main lawn follows the lines students had already worn. Planners in Finland are reported to visit parks after the first snowfall, when footprints show where people actually walk. The architect Rem Koolhaas mapped students' tracks across the Illinois Institute of Technology campus before designing a building around them. The oldest large example may be Broadway in New York, which cuts diagonally across Manhattan's grid because it follows a Native American trail that existed before the grid did.

Designers of software use the idea as well. "Pave the cowpaths" means watching what users already do and then building it properly. The hashtag and the @-reply on Twitter were invented by users before the company supported them.

A desire path is a small vote. It can be read as laziness, as useful data, or as a mild act of disobedience, and a good debate case can be built on any of the three.

### Slime moulds

*Physarum polycephalum* is a bright yellow slime mould. It is neither a plant, an animal nor a fungus. In its feeding stage it is a single enormous cell with many nuclei, and it creeps across damp surfaces looking for food. It has no brain and no nervous system.

In 2000 the Japanese researcher Toshiyuki Nakagaki and colleagues placed it in a maze with food at both exits. The slime mould first spread through every corridor, then withdrew from the dead ends and left a single thick tube along the shortest route between the two food sources.

In 2010 a team led by Atsushi Tero published a more ambitious experiment in the journal *Science*. They laid out 36 oat flakes on a wet dish in the positions of Tokyo and the cities around it, and used patches of light, which the slime mould avoids, to stand for mountains and water. Starting from "Tokyo", the organism explored the whole dish and then thinned itself into a network of tubes linking the flakes. After about a day the network looked strikingly like the real Greater Tokyo rail system. Measured for cost (total length), efficiency (how short the journeys are) and fault tolerance (whether one broken link cuts anything off), it performed about as well as the railway that engineers had spent a century designing.

The mechanism is positive feedback. Tubes that carry a lot of fluid grow wider, and tubes that carry little shrink and vanish. No part of the organism knows the map. The researchers turned the rule into a mathematical model that can be used to design networks. Both studies won Ig Nobel Prizes, the awards for research that first makes people laugh and then makes them think.

For scholars heading to the Tokyo-Yokohama round, this is the syllabus's most local experiment. It is also a fair warning about what it does not show. The slime mould matched the network, but it did not have to deal with land prices, politics or passengers.

### The seven terms

#### Travelling salesman problem

A salesman must visit a list of cities once each and return home. What is the shortest possible round trip? The question is easy to state and very hard to solve exactly, because the number of possible tours explodes. For n cities there are (n − 1)! / 2 different tours. With 4 cities that is 3. With 10 cities it is 181,440. With 20 cities it is about 60 million billion, and with 70 cities there are far more tours than atoms in the observable universe.

Mini-example: with home H and cities A, B and C, the only distinct round trips are H–A–B–C–H, H–A–C–B–H and H–B–A–C–H. You can check all three. Nobody can check all the tours for 70 cities.

The problem is NP-hard, which means no known method is guaranteed to find the best answer quickly as the list grows, and most computer scientists believe none exists. So in practice people use heuristics, rules of thumb that give good answers fast. The simplest is "nearest neighbour" (always go to the closest unvisited city), which is quick but can be noticeably longer than the best tour. Delivery companies, circuit-board drilling machines and DNA sequencing all depend on better heuristics. The problem appears in this topic because bees visiting flowers, ants following scent trails and slime moulds linking food sources all produce short tours without doing any arithmetic.

#### Vector-based navigation

A vector is a quantity with both a size and a direction. An animal navigating by vector does not need a map or landmarks. It keeps a running total of how far and in which direction it has travelled, and from that it always knows the single straight line that leads home. Biologists call the process path integration.

Mini-example: you walk 3 km east and then 4 km north. Your home vector is now 5 km long (a 3-4-5 right-angled triangle) and points south-west, a little more south than west. You can walk straight home across ground you have never seen.

The champion is the Saharan desert ant *Cataglyphis*, which wanders hundreds of metres in search of food and then runs back to its nest in a nearly straight line. It measures direction from the pattern of polarised light in the sky and distance by counting its steps. Researchers showed this in 2006 by gluing tiny stilts to ants' legs. With longer strides the ants overshot the nest. The alternative strategies are route-based navigation (following a remembered sequence of landmarks) and map-based navigation (knowing where everything is in relation to everything else). A desire path is what vector thinking looks like on a lawn: people walk the straight line to where they are going.

#### Explore-exploit problem

Should you use the best option you already know (exploit) or try something new that might be better or worse (explore)? You face it when choosing between your usual lunch place and a new one. Exploit too much and you never find the better option. Explore too much and you waste time on bad ones.

Mathematicians study it as the multi-armed bandit problem. A gambler faces a row of slot machines ("one-armed bandits") with unknown payouts and has to decide how many pulls to spend testing machines and how many to spend on the one that seems best. Good strategies explore heavily at the start, when information is most valuable, and exploit more as time runs out. The slime mould does this in order: it floods the whole dish first, then prunes down to the best tubes.

A real route example: during a two-day strike on the London Underground in 2014, many commuters were forced to try new routes. Economists who studied the travel-card data found that about one in twenty kept their new route afterwards, which means they had been using a worse one for years because they never explored. The same trade-off governs how navigation apps test alternative routes and how recommendation algorithms choose what to show you.

#### Route elasticity

This is the least standard term on the list, and you will not find one agreed textbook definition. The most useful reading borrows from economics, where elasticity measures how strongly one quantity responds to a change in another, usually as a ratio of percentage changes. Route elasticity is then how sensitive travellers' choices are to a change in a route's cost, where cost can mean time, distance, tolls or discomfort.

Mini-example: a bridge toll rises by 10 per cent and traffic on the bridge falls by 3 per cent. The elasticity is −0.3. Demand is inelastic, meaning drivers are not very responsive, probably because the alternative routes are poor. If traffic had fallen by 20 per cent, the elasticity would be −2: highly elastic, with good alternatives close by.

The idea explains induced demand. When a city widens a congested road, travel on it becomes cheaper in time, so more people drive on it. Studies of American cities have found that traffic rises almost in proportion to new road capacity, so the congestion returns. Elasticity also describes the desire path: when the official route costs a few extra seconds, walkers switch at once, which shows that pedestrians are highly elastic. In a looser sense some writers use the phrase for how far a route can stretch or detour and still work. If the term comes up, define it before you use it.

#### Braess's Paradox

Adding a road to a network can make every driver's journey slower. The German mathematician Dietrich Braess described it in 1968.

The standard example uses 4,000 drivers travelling from Start to End. There are two routes. The northern route is a narrow road, taking (number of cars ÷ 100) minutes, followed by a wide road that always takes 45 minutes. The southern route is the same in the opposite order: a wide 45-minute road followed by a narrow road taking (cars ÷ 100) minutes.

- Without a link: drivers split evenly, 2,000 each way. Each journey takes 20 + 45 = **65 minutes**. No one can do better by switching.
- Now build a very fast shortcut joining the end of the first narrow road to the start of the second narrow road. Every driver reasons that the narrow road (at most 40 minutes) beats the wide road (45 minutes), so everyone takes narrow, shortcut, narrow. With all 4,000 cars on both narrow roads, each journey takes 40 + 0 + 40 = **80 minutes**.
- No single driver can escape by going back to an old route, because that would now take 40 + 45 = 85 minutes.

Everyone acted sensibly and everyone lost 15 minutes. The paradox arises because drivers choose what is best for themselves, not for the system. In game theory the stable outcome of selfish choices is called a Nash equilibrium, and it can be worse than what a central planner would arrange. The gap between the two is nicknamed the price of anarchy.

It also runs backwards: closing a road can speed traffic up. Cases often cited are Stuttgart in 1969, where traffic improved only after a newly built street was closed; 42nd Street in New York, closed for Earth Day in 1990 without the predicted gridlock; and Seoul, where an elevated motorway was demolished between 2003 and 2005 to uncover the Cheonggyecheon stream and traffic around the city centre did not collapse.

#### Dead reckoning

Working out where you are from where you started, using your direction, speed and the time that has passed, with no outside reference. It was the main method of ocean navigation for centuries. The navigator took direction from the compass, speed from the log and line, and time from a sandglass, and marked the estimated position on the chart. Columbus crossed the Atlantic this way.

Mini-example: a ship sails due west at 6 knots for 3 hours. It is now 18 nautical miles west of where it began.

Its weakness is that errors accumulate. A small mistake in heading or an unnoticed current is added to every later estimate, so the uncertainty grows until a "fix" from a landmark, a star sighting or a satellite corrects it. The method is still in use. Aircraft and submarines carry inertial navigation systems that do it automatically, and your phone does it in a tunnel when the satellite signal disappears. Dead reckoning is the human, instrument-based version of the ant's path integration.

#### Steiner Tree Problem

Given a set of points, what is the shortest network of lines that connects them all, if you are allowed to add extra junctions wherever you like? The extra junctions are called Steiner points, after the 19th-century Swiss geometer Jakob Steiner.

Compare it with the minimum spanning tree, which links the points using only direct lines between them and is easy to compute. The Steiner tree can be shorter because of its added junctions, but finding the best one is NP-hard, like the travelling salesman problem.

Mini-example: four towns at the corners of a square with sides of 1 km. Joining them along three sides uses 3 km of road. Two diagonals crossing in the middle use about 2.83 km. The true shortest network uses two junctions inside the square, joined by a short central link, and has a length of 1 + √3, about 2.73 km. At each Steiner point exactly three roads meet at angles of 120 degrees. That rule holds for every Steiner tree.

Nature solves small versions without calculation. Dip two clear plates joined by pins into soapy water and the film that forms between the pins pulls itself into a Steiner-like network, because surface tension minimises its area. The slime mould's tube networks also come close to Steiner trees. Engineers meet the problem when laying out pipelines, cables, circuit wiring and road links between towns.

### Putting the terms together

A quick way to keep them apart:

- **Where am I?** Dead reckoning (by instruments) and vector-based navigation (by an internal running total).
- **What should I try?** The explore-exploit problem.
- **What is the shortest tour?** The travelling salesman problem (visit everything and return).
- **What is the shortest network?** The Steiner tree problem (connect everything, junctions allowed).
- **How will people react?** Route elasticity (how much they shift when costs change) and Braess's paradox (how individually sensible shifts can hurt everyone).

Desire paths and slime moulds both show that a system with no planner can find good answers to the first four through feedback. Braess's paradox is the warning that it does not always work.

@@terms
desire path :: An unofficial track worn by people taking the route they prefer instead of the planned one.
Physarum polycephalum :: A single-celled yellow slime mould that forms efficient tube networks between food sources.
positive feedback :: A process in which an effect strengthens its own cause, as when a used path becomes easier and so more used.
travelling salesman problem :: Finding the shortest round trip that visits each of a set of places exactly once.
NP-hard :: Describes problems for which no fast exact method is known and none is believed to exist as the problem grows.
heuristic :: A rule of thumb that finds a good answer quickly without guaranteeing the best one.
vector-based navigation :: Navigating by keeping a running estimate of distance and direction from the start; also called path integration.
explore-exploit problem :: The trade-off between using the best known option and trying unknown ones that may be better.
multi-armed bandit :: The mathematical model of explore-exploit, pictured as a gambler choosing among slot machines with unknown payouts.
route elasticity :: How strongly route choice or traffic responds to a change in a route's cost; not a standardised term.
induced demand :: Extra traffic created when new road capacity makes driving cheaper in time.
Braess's paradox :: The finding that adding a link to a network can make every user's journey longer.
Nash equilibrium :: A situation in which no individual can do better by changing their own choice alone.
dead reckoning :: Estimating present position from a known starting point, heading, speed and elapsed time.
Steiner tree problem :: Finding the shortest network connecting given points when extra junctions may be added.
Steiner point :: An added junction in a Steiner tree, where three lines meet at 120 degrees.
@@connections
s11-animal-navigation :: Section 11 lists desert ants and their path integration among animal navigators. Vector-based navigation is the mathematical name for what those ants do, so one example serves both sections. Echolocation and magnetoreception answer "which way?", while path integration answers "how far have I come?".
s11-navigation-tools :: Dead reckoning is what the compass, the log and line and the sandglass were for. The chronometer and the sextant were invented to correct its accumulating errors, which is why they appear on Section 11's list.
s11-wayfinding :: Polynesian navigators held their position in mind over thousands of kilometres without instruments, a form of dead reckoning combined with star and swell cues. It is worth asking whether their skill is better described as vector-based or map-based.
s06-laws :: Brooks' Law says adding people to a late software project makes it later. Braess's paradox says adding a road can make traffic slower. Both are warnings that more resources can make a network of interacting parts perform worse.
s08-prototyping :: Letting people walk first and paving afterwards is user testing applied to landscape. A lawn is a low-fidelity prototype of a path network, and the desire paths are the test results.
s02-nudging :: Fences and hedges that block a desire path are nudges that have turned into force. The question of when design should follow behaviour and when it should steer it is the same in a park and in an app.
s07-sidewalks :: Sidewalks are the planned answer to where people should walk, and desire paths are the reply. Pedestrians are the most elastic road users because switching route costs them nothing.
s12-roman-roads :: Roman surveyors imposed straight lines from above, while holloways and trackways grew from below. The two topics together give you both models of how a road network forms.
Computer science :: Ant colony optimisation and slime-mould-inspired algorithms are real methods for routing problems, copied from organisms that find short routes through feedback. The travelling salesman problem is also the standard example in the famous open question of whether P equals NP.
@@disputed
"Route elasticity" has no single accepted definition, and the outline does not define it. The economic reading given here (responsiveness of route choice or traffic to cost) is the most defensible, but a question might use the looser sense of how far a route can stretch or adapt. State your definition before you argue from it.

The term "desire lines" is often credited to the French philosopher Gaston Bachelard's *The Poetics of Space* (1958). The attribution is widely repeated, but the exact phrase is hard to locate in the book, so treat it as uncertain.

The campus stories, in which a university waited to see where students walked and then paved those lines, are told about many institutions, and some versions are closer to legend than record. Michigan State and Ohio State are the best-supported examples. The Finnish snow method is reported in several sources without much official detail.

The real-world cases of Braess's paradox are suggestive, not proven. When traffic improved after a road closure in Stuttgart, New York or Seoul, other things changed too, including public transport and drivers simply making fewer trips. The mathematics is certain. Whether a particular city showed the paradox is a matter of interpretation.

The slime mould "recreated" the Tokyo rail network in the sense of producing a network of similar efficiency and broadly similar shape. It did not reproduce the lines one for one.

The origin of the phrase "dead reckoning" is disputed. The popular story that it shortens "deduced reckoning" is not supported by early usage.
@@prompts
- Should planners pave desire paths, block them, or leave them alone? Does your answer change if the path crosses a memorial lawn, a wildlife area or a railway line?
- A brainless organism designed a rail network about as well as Tokyo's engineers. Does that make the slime mould intelligent, or does it mean the problem needs less intelligence than we assumed?
- Braess's paradox shows that each person choosing the best route for themselves can make everyone worse off. Where else in the syllabus does individual good sense add up to a collective failure?
- You have one week before a competition. How should you divide your time between exploring topics you have not studied and exploiting the ones you already know well?
- Dead reckoning accumulates error until a fix corrects it. What plays the role of a "fix" when you are tracking progress on a long project?
- If a navigation app knows about Braess's paradox, should it ever send you on a slower route for the good of other drivers without telling you?
@@sources
official :: The Guardian, "Desire paths: the illicit trails that defy the urban planners" (Ellie Violet Bramley, 2018) :: https://www.theguardian.com/cities/2018/oct/05/desire-paths-the-illicit-trails-that-defy-the-urban-planners
research :: Tero et al., "Rules for biologically inspired adaptive network design", Science 327 (2010) :: https://pubmed.ncbi.nlm.nih.gov/20093467/
research :: National Geographic, "Slime mould attacks simulates Tokyo rail network" (2010) :: https://www.nationalgeographic.com/science/article/slime-mould-attacks-simulates-tokyo-rail-network
research :: 99% Invisible, "Least Resistance: How Desire Paths Can Lead to Better Design" :: https://99percentinvisible.org/article/least-resistance-desire-paths-can-lead-better-design/
research :: Wikipedia, "Desire path" :: https://en.wikipedia.org/wiki/Desire_path
research :: Wikipedia, "Braess's paradox" :: https://en.wikipedia.org/wiki/Braess%27s_paradox
research :: Anna Nagurney (UMass Amherst), "The Braess Paradox" :: https://supernet.isenberg.umass.edu/braess/braess-new.html
research :: Wikipedia, "Travelling salesman problem" :: https://en.wikipedia.org/wiki/Travelling_salesman_problem
research :: Wikipedia, "Steiner tree problem" :: https://en.wikipedia.org/wiki/Steiner_tree_problem
research :: Wikipedia, "Dead reckoning" :: https://en.wikipedia.org/wiki/Dead_reckoning
@@end

@@topic
id: s12-stroads
disciplines: Urban planning; Civil engineering; Economics; Public health
official: The outline introduces stroads, thoroughfares that are neither a proper street nor a proper road, links an article that calls them disasters of urban planning and suggests fixes, and asks scholars to consider why they exist and what should be done about them.
@@body
"Stroad" is a blend of *street* and *road*. The American civil engineer Charles Marohn coined it in 2011. Marohn founded the organisation Strong Towns in Brainerd, Minnesota, and later wrote *Confessions of a Recovering Engineer* (2021). The word is deliberately ugly, because he thinks the thing it names is ugly too.

### Streets and roads do different jobs

The argument depends on a distinction that everyday speech ignores.

- A **road** connects places. Its job is movement: getting vehicles from one town or district to another quickly and safely. A good road has few junctions, no driveways and nothing along its edges that people need to stop for. A railway is the ideal road in this sense.
- A **street** is a place. Its job is everything that happens along it: shops, homes, cafes, conversations, children walking to school. A good street is slow, narrow, full of people and lined with buildings that open on to it.

A stroad tries to do both. It has the wide lanes and high design speed of a road, and the shops, car parks, driveways and traffic lights of a street. The typical example is the multi-lane commercial strip found on the edge of almost every North American town, lined with fast-food outlets, petrol stations and big stores set back behind parking. Marohn compares it to a futon, which is a poor sofa and a poor bed.

### Why stroads fail

**They are dangerous.** High speed is safe when nothing crosses your path, and frequent crossing is safe when everyone is slow. A stroad combines high speed with constant conflict: cars turning into and out of driveways, vehicles stopping at lights, pedestrians trying to cross six lanes to reach a bus stop. The chance that a pedestrian dies when hit by a car rises steeply with speed, so a design that mixes people on foot with 70 km/h traffic is predictably deadly. In the United States a large share of pedestrian deaths happen on this kind of arterial.

**They are slow.** Traffic lights, turning vehicles and driveways mean that the high design speed is rarely achieved. Drivers get the stress of a fast road and the journey time of a slow one.

**They are bad places.** Nobody lingers beside six lanes of traffic. Distances between buildings are too great to walk, so every trip needs a car, which adds more traffic.

**They cost more than they earn.** This is the Strong Towns argument that separates it from ordinary complaints about ugliness. Wide roads, long pipes and many traffic signals are expensive to build and maintain. The low-rise, spread-out businesses beside a stroad produce little property tax for each hectare they occupy, much less than a traditional main street with buildings side by side. So the stroad can cost a town more to maintain than the land beside it pays back.

### Why they exist anyway

No one set out to build a stroad. They grow in stages. A fast road is built between towns. Land beside it is cheap and visible, so businesses ask for access. Each new driveway and traffic light is reasonable on its own. Engineers then widen the road to restore the lost speed, which attracts more businesses. Traffic engineering standards that judge success by vehicle flow, together with zoning rules that require large car parks, push every decision the same way. The stroad is what results when a road is asked to be a street one compromise at a time.

### The article the outline links

The linked piece is by Liam Davies, an urban planning lecturer at RMIT University in Melbourne, and was published in The Conversation in July 2024. It shows that the problem is not only American. Davies names Australian examples such as Parramatta Road in Sydney and Sydney Road in Melbourne. He describes the conflict as one between "movement" and "place", the terms used in the planning frameworks of several Australian states, and argues that those frameworks diagnose the problem without solving it. His proposed fixes are to give road space back to people and place, with wider footpaths, cycle lanes, public transport lanes and small parks in former parking bays. His success stories are Times Square in New York, closed to through traffic in 2009; George Street in Sydney, rebuilt around light rail; and Swanston Street in Melbourne, closed to through traffic in 1992. Each change was fiercely opposed before it happened.

### How to fix a stroad

The cure is to choose.

- **Turn it into a street.** Narrow the lanes and reduce their number (often called a road diet), lower the speed, widen the pavements, plant trees, add crossings and cycle lanes, allow buildings to come up to the pavement, and reduce the parking requirement. Movement gets slower, and the place gets safer and more valuable.
- **Turn it into a road.** Remove driveways and side accesses, close minor junctions, and move local traffic to parallel streets. Movement gets faster, and the shops are reached another way.

The Netherlands builds this choice into national policy. Under its "Sustainable Safety" approach, adopted in the 1990s, every road is given one function only: through traffic, distribution or local access. The design must make that function obvious to the driver. Dutch planners treat a road with mixed functions as a design error to be corrected.

### Arguments for the other side

A good scholar should be able to argue against the fashionable view. Stroads give cheap, visible land to small businesses. They carry buses and deliveries as well as cars. Converting them is expensive and can push traffic into residential streets. In many low-density cities there is no realistic alternative way to reach shops. "Stroad" is also an advocacy term, coined by a campaigner to make a design sound like a mistake, so its definition is not neutral. Davies's own examples show that every conversion met strong local resistance, often from shop owners afraid of losing customers who drive.

### Why it is on the syllabus

The stroad is the road version of this year's theme. It is stuck between two destinations and reaches neither, a piece of infrastructure in a permanent in-between state. Unlike the liminal spaces of Section 9, nobody finds this one lovely.

@@terms
stroad :: A street-road hybrid: a wide, fast thoroughfare lined with shops, driveways and traffic lights that works badly as both.
street :: In Marohn's usage, a slow public place whose value comes from the activity along it.
road :: In Marohn's usage, a high-speed connection between places with limited access.
Strong Towns :: The American advocacy organisation founded by Charles Marohn that popularised the term "stroad".
road diet :: Reducing the number or width of traffic lanes to slow vehicles and free space for other uses.
arterial :: A major urban through-road intended to carry large volumes of traffic.
conflict point :: A place where the paths of road users cross, merge or diverge, such as a driveway or junction.
movement and place :: A planning framework, used in several Australian states, that classifies streets by how much they serve travel and how much they serve as destinations.
Sustainable Safety :: The Dutch road-safety policy that gives each road a single function and designs it to match.
@@connections
s07-parking :: Stroads and parking minimums create each other. Rules requiring large car parks push buildings back from the road and far apart, which makes walking impractical and guarantees more driving. Section 7's question about a right to free parking is the same argument seen from the kerb.
s07-sidewalks :: The outline contrasts Dubai, which barely has sidewalks, with New York, where they are full of life. A stroad may have a sidewalk that almost nobody uses, which shows that a walking surface alone does not make a street.
s07-grand-park :: Los Angeles turning downtown car parks into a public park is the same move as converting a stroad into a street: land given to vehicles is returned to people, against predictions of chaos.
s12-desire-paths :: Braess's paradox supplies the mathematics behind the case studies. Times Square and Swanston Street were closed to through traffic and the predicted gridlock did not arrive. Pedestrians' worn tracks across stroad verges are also desire paths that show where crossings are missing.
s09-waiting-architecture :: The anthropologist Marc Augé's "non-places" are spaces people pass through without belonging to them. A stroad is a non-place that was meant to be a destination.
s06-iron-triangle :: A stroad is what happens when a project refuses to trade off. It tries to maximise speed, access and low cost at once, in the way a project that will not choose between scope, time and cost ends up missing all three.
Economics :: The Strong Towns case rests on comparing the tax a piece of land produces with the public cost of serving it. It is an argument about long-term maintenance liabilities, the same issue that decides whether any megaproject was worth building.
@@disputed
"Stroad" is an advocacy term. It has no legal or engineering definition, and whether a particular road counts as one depends on who is judging. Engineers usually describe the same roads as urban arterials.

Sources usually date the coinage to 2011, though some Strong Towns pages give 2013 for when the term was popularised.

The claim that stroads lose money for their towns comes from analyses by Strong Towns and the consultancy Urban3. The method, which compares tax per hectare, is contested. Critics point out that big-box stores also generate sales tax and jobs that the comparison can leave out.

The linked Conversation article gives no safety statistics or cost figures. The safety argument in this note draws on general road-safety research, and exact fatality percentages vary by study and country, so none are quoted here.
@@prompts
- If you had to convert the busiest stroad in your city, would you make it a street or a road? Who would gain and who would lose?
- Stroads appeared through many small, reasonable decisions. What other problems on the syllabus have no single decision to blame?
- Shop owners often oppose removing parking and traffic lanes, yet pedestrianised streets often end up with more customers. Why is the fear so persistent?
- Is the word "stroad" a useful piece of vocabulary or a piece of persuasion disguised as vocabulary? Can it be both?
- The Dutch rule is one road, one function. Could the same rule improve the design of a school timetable, an app or a government?
@@sources
official :: The Conversation, "Not quite a street, not quite a road: why stroads are disasters of urban planning and how to fix them" (Liam Davies, 2024) :: https://theconversation.com/not-quite-a-street-not-quite-a-road-why-stroads-are-disasters-of-urban-planning-and-how-to-fix-them-232485
research :: Strong Towns, "How to Turn a Stroad into a Street (or a Road)" :: https://strongtowns.org/journal/2018/2/15/how-to-turn-a-stroad-into-a-street-or-a-road
research :: Bloomberg CityLab, "Defining the Worst Type of Street Design" (2014) :: https://www.bloomberg.com/news/articles/2014-01-07/defining-the-worst-type-of-street-design
research :: Wikipedia, "Stroad" :: https://en.wikipedia.org/wiki/Stroad
research :: Wikipedia, "Charles Marohn" :: https://en.wikipedia.org/wiki/Charles_Marohn
@@end
