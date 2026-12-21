// Media registry: existing photos (0-7) + newly generated editorial images (8-10)
// Photos from Unsplash (free to use under the Unsplash License, https://unsplash.com/license),
// loaded from the Unsplash image CDN.
const unsplash = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80`;
const mediaFiles = [
  unsplash('1757877151735-e48f41c26393'),
  unsplash('1766853042063-e7fbaccb42c2'),
  unsplash('1686624386665-4cd01b96d0f6'),
  unsplash('1597933471507-1ca5765185d8'),
  unsplash('1680084521816-cc1ad0433ceb'),
  unsplash('1676313496812-f8fc7c4304cf'),
  unsplash('1752579664702-e6609516e21a'),
  unsplash('1594450281353-5a7a067358cc'),
  unsplash('1532094349884-543bc11b234d'),
  unsplash('1712762056200-50d8f803ba10'),
  unsplash('1722573783625-eceb04251036'),
  unsplash('1758691736821-f1a600c0c3f1'),
  unsplash('1682962232755-f1d051ddb638'),
  unsplash('1758691736498-422201cc57da'),
  unsplash('1661595677003-157c57d7d3e4'),
  // 15–23: Indian coaching-class photos for the blog
  unsplash('1629306262232-1f854b4b0b13'),
  unsplash('1660795864432-6e63a88bfb40'),
  unsplash('1709290749293-c6152a187b14'),
  unsplash('1642140027869-03591a109d61'),
  unsplash('1642140076947-7d410aaaa911'),
  unsplash('1573894999291-f440466112cc'),
  unsplash('1514369118554-e20d93546b30'),
  unsplash('1656266724105-302774929dfd'),
  unsplash('1780742961135-7f6b965530fa')
];

const courses = [
  // [Title, subjects, imageIndex, overview, practiceExample, badge, focusAreas]
  ['JEE Main Crash Course','Physics, Chemistry & Maths',4,'For students who have covered the syllabus and want to practise switching between topics under time pressure. Revise mechanics, physical chemistry and algebra through short mixed sets.','Solve one question from each subject. Mark any question where choosing the method took longer than carrying out the calculation.','Crash Course',['Timed mixed sets','Mechanics & algebra','Error-log revision']],
  ['NEET Crash Course','Physics & Chemistry',5,'Focus on the Physics and Chemistry portions of NEET. Connect formula recall with quick numerical work and practise identifying the difference between similar answer choices. Biology is outside this course.','Try a set on current electricity and chemical equilibrium. Explain why each discarded option is wrong before checking the key.','Crash Course',['Physics & Chemistry only','Option elimination','Quick numericals']],
  ['Physics Crash Course','Class 11 & 12 revision',6,'Revisit core ideas in motion, energy, electricity and optics. Build a shorter formula sheet by grouping equations according to when they apply.','Draw a ray diagram, predict where the image forms and check your prediction with the lens formula.','Crash Course',['Motion, energy & optics','Grouped formula sheets','Diagram-first checks']],
  ['Class 9 Foundation','Science & Maths',7,'Build fluency in algebra, geometry, matter and motion. Learn to translate a short paragraph into a diagram or a set of equations before solving it.','Plot distance against time for a walk with a pause. Explain which part of the graph represents the pause.','Foundation',['Algebra & geometry','Matter & motion','Graph reading skills']],
  ['Class 10 Boards','Science & Maths',0,'Prepare for school exams with structured answers, labelled diagrams and step-by-step calculations in topics such as light, chemical reactions and quadratic equations.','Balance a reaction, name its type and write the observation that would help you recognise it in the lab.','Board Prep',['Structured answers','Labelled diagrams','Step-by-step working']],
  ['Class 11 Concepts','Physics, Chemistry & Maths',1,'Bridge the jump to senior secondary work with vectors, mole calculations and functions. Pair each new definition with a worked example and independent practice.','Resolve a force along two perpendicular directions and check the components by finding the original magnitude.','Senior Secondary',['Vectors & kinematics','Mole calculations','Functions & trig']],
  ['Class 12 Boards','Physics, Chemistry & Maths',2,'Organise revision around derivations, multi-step numericals and written explanations. Cover topics such as electrostatics, solutions and calculus.','Write a complete solution for a rate-of-change problem, including what the derivative means and its units.','Board Prep',['Derivations & proofs','Multi-step numericals','Electrostatics & calculus']],
  ['UP Board','Classes 9–12',10,'Follow your UP Board textbooks chapter by chapter. Pair written answers with numerical practice and use earlier exercises to check prerequisite skills.','Choose a chapter exercise and rewrite a solution with separate lines for the given data, formula and substitution.','State Board',['Chapter-by-chapter pace','Written & numerical prep','Prerequisite checks']],
  ['CBSE','Classes 9–12',3,'Start with NCERT examples, then apply the same idea to unfamiliar diagrams and case-based questions. Work on clear reasoning and accurate notation.','Turn a worked example into a new problem by changing the unknown. Solve it without looking at the original steps.','NCERT Aligned',['NCERT core examples','Case-based questions','Clear notation']],
  ['ICSE & ISC','ICSE 9–10 · ISC 11–12',8,'Practise precise definitions, graph reading and structured solutions aligned with your school syllabus. ICSE covers the secondary years and ISC the senior secondary years.','Compare two similar terms from your textbook. Give a definition and a counterexample for each.','Council Board',['Precise definitions','Structured solutions','Secondary & senior']]
];

const groups = {
  Popular:[0,1,2,3],
  'Crash Courses':[0,1,2],
  'Classes 9–10':[3,4],
  'Classes 11–12':[5,6],
  'Board Courses':[7,8,9]
};

const boards = [
  ['UP Board','Classes 9–12 · Textbook-first','Follows your UP Board chapter sequence closely. Students pair clear written derivations with numerical drills so every formula is backed by given data, units and neat presentation.',['Hindi/English terminology awareness','Separate lines for given data & formula','Frequent prerequisite revision']],
  ['CBSE','Classes 9–12 · NCERT-aligned','Builds outward from NCERT examples into case-based problems, assertion–reason checks and unfamiliar diagrams so students can adapt ideas rather than memorise steps.',['NCERT example mastery','Case-based & diagram questions','Board answer-writing structure']],
  ['ICSE & ISC','ICSE 9–10 · ISC 11–12','Emphasises exact scientific definitions, unit discipline, graph interpretation and thorough multi-step solutions across both secondary and senior secondary syllabi.',['Exact definitions & counterexamples','Careful unit & graph work','Structured long-form working']]
];

const pillars = [
  ['Live Interactive Classes','Follow worked examples step by step, attempt a similar question during the lesson, and raise doubts while the diagram is still on the board.'],
  ['Structured Study Material','Chapter notes organise definitions, key formulas, common pitfalls and solved illustrations in a clean sequence you can revise quickly.'],
  ['Daily Practice Papers (DPPs)','Short, focused exercise sets tied to each topic help turn passive listening into independent problem-solving every single day.'],
  ['Doubt & Error Review','Bring back the exact line where a solution stopped making sense so teachers can fix the underlying concept gap, not just the final answer.']
];

const stories = [
  ['Study tips','How to turn a daily practice paper into a revision plan',15,
    'A score tells you how many questions went wrong. A short note beside each mistake tells you what to study tomorrow.',
    'Start with a closed-book attempt','Pick a small set from your Daily Practice Paper (DPP). Put your notes away and mark any answer you guessed, even if you got it right. A lucky guess deserves another attempt.',
    'Find the first wrong step','Compare your work with the solution one line at a time. Label the first difference as a concept gap, a setup mistake or an arithmetic slip. If you used distance in place of displacement, revisit the definitions before doing another calculation.',
    'Choose tomorrow’s first question','Write a fresh version with different numbers. Try it before opening your notes the next day. If the same mistake returns, take both attempts to your next class and ask about the step that changed.'],
  ['JEE Main','A three-pass strategy for mixed question sets',16,
    'Use a practice set to find out when it pays to move on from a difficult question.',
    'First, look for a clear route','Read each question and decide whether you can name a starting equation or method. Solve the ones with a clear, short route. Circle questions that you understand but expect to take longer.',
    'Return to longer calculations','Start with the circled problems. Write down the intermediate quantity you need before substituting values. If two attempts lead to the same dead end, leave a note about the obstacle and move on.',
    'Save time for checks','Revisit unanswered problems and check signs, units and copied values. After marking the set, compare time spent with correct answers on each pass. Use that evidence to adjust your next practice session.'],
  ['Physics','What a velocity–time graph really tells you',17,
    'A horizontal line can describe a moving object. The trick is to check what the vertical axis measures.',
    'Read the height','Imagine a cyclist moving east at 4 m/s for 5 seconds. With east taken as positive, the graph is a horizontal line at 4. The cyclist keeps moving even though the line stays flat.',
    'Read the slope','Acceleration measures how quickly velocity changes. A flat segment has zero slope. If velocity then rises from 4 to 10 m/s over 3 seconds at a steady rate, the acceleration is (10 − 4) ÷ 3 = 2 m/s².',
    'Read the area','The first rectangle has area 4 × 5 = 20 metres. The next segment adds (4 + 10) × 3 ÷ 2 = 21 metres. Total displacement is 41 metres east. A segment below the axis would subtract from displacement.'],
  ['NEET','A simpler way to check mole calculations',18,
    'Keep the units visible through every conversion to catch an inverted fraction before it costs you a mark.',
    'Name the starting quantity','Suppose you have 9 g of water and need the number of molecules. Write the route first. Grams convert to moles, then moles convert to molecules.',
    'Cancel one unit at a time','Using 18 g/mol for water, divide 9 g by 18 g/mol to get 0.5 mol. Multiply by approximately 6.02 × 10²³ molecules per mole. That gives about 3.01 × 10²³ molecules.',
    'Check the wording','If the question asks for hydrogen atoms, each water molecule contributes two. Double your result. Try the same calculation for 36 g of water and check that the number of molecules is four times your first answer.'],
  ['Maths','Two checks for a quadratic equation',19,
    'You can check a pair of roots without solving the entire equation again.',
    'Compare the sum','For ax² + bx + c = 0 with a nonzero, the two roots add to −b/a. In 2x² − 7x + 3 = 0 the target is 7/2. The proposed roots 3 and 1/2 meet that condition.',
    'Compare the product','The product must be c/a. Here it is 3/2, exactly what you get by multiplying 3 by 1/2. Both checks matter because many different pairs share a sum.',
    'Find a sign error','Change the middle term to +7x. The product stays positive but the sum becomes negative. Both roots must now be negative. Substitute −3 and −1/2 to confirm.'],
  ['Board exams','Practise writing answers that show your reasoning',20,
    'A clear solution lets a reader follow your method even when the final calculation is complicated.',
    'Read the command word','A question asking you to explain needs a reason. A calculation needs a method and a result. Underline the requested quantity before you begin.',
    'Make the method visible','For a circuit problem, sketch the connections, label the known values and write the relationship you intend to use. For example, 6 V across a 3 Ω resistor gives I = V/R = 2 A.',
    'Review as a reader','Cover the original question. Can you tell what each symbol means? Check the unit, diagram labels and whether your last sentence directly answers the question. Repeat with a fresh problem under a time limit.'],
  ['Chemistry','How to balance equations by counting atoms',21,
    'Use a simple tally to make sure every atom that enters a reaction also appears in its products.',
    'Start with the formulas','Consider aluminium reacting with oxygen to form aluminium oxide. Start with Al + O₂ → Al₂O₃. Changing a subscript would change the substance, so only change the numbers in front of formulas.',
    'Match the oxygen','The smallest common multiple of two and three is six. Three O₂ molecules supply six oxygen atoms. Two units of Al₂O₃ contain six oxygen atoms and four aluminium atoms.',
    'Check both sides','The result is 4Al + 3O₂ → 2Al₂O₃. Count four aluminium and six oxygen atoms on each side. Try Mg + O₂ → MgO next. The smallest whole-number coefficients are 2, 1 and 2.'],
  ['Study tips','A week of revision for one difficult chapter',22,
    'Build a short revision cycle around a single learning goal. Here is one way to plan a week on electricity.',
    'Days 1 and 2','Sketch a circuit from memory and label the current and potential difference. Check the diagram against your notes. Next day, explain in words what a resistor does and practise rearranging V = IR.',
    'Days 3 to 5','Try a series circuit and a parallel circuit. For each, write down what stays the same across components. On day five, mix the two question types and identify the arrangement without looking at a heading.',
    'Days 6 and 7','Write one complete answer under a time limit. Check the units and explain your reasoning aloud. The next day, revisit the hardest part with a fresh problem and choose a new target based on what is still unclear.'],
  ['Maths','From a word problem to two equations',23,
    'Two notebooks and three pens cost ₹90. One notebook and two pens cost ₹50. How much does each item cost?',
    'Name the unknowns','Let n represent the price of one notebook and p the price of one pen in rupees. Each purchase gives a separate equation. Write 2n + 3p = 90 and n + 2p = 50.',
    'Make one coefficient match','Double the second equation to get 2n + 4p = 100. Subtract the first equation from this one. The notebooks cancel and you get p = 10. Substituting into n + 2p = 50 gives n = 30.',
    'Return to the shop','Check both purchases. Two notebooks cost ₹60 and three pens cost ₹30. One notebook and two pens cost ₹50. Now find the cost of three notebooks and four pens. You should get ₹130.']
];

const readingTimes = ['4 min read','3 min read','4 min read','3 min read','3 min read','4 min read','3 min read','4 min read','3 min read'];

const scenes = [
  ['Daily practice','A student working through a paper','Independent study'],
  ['Digital board lesson','A teacher explaining a graph on a digital board','Classroom'],
  ['Comparing solutions','Two students sharing their methods','Classroom'],
  ['Live Maths lesson','A student following a lesson online','Independent study'],
  ['Engineering aspirations','A university campus building','Study goals'],
  ['Medical entrance preparation','Stethoscope and medical books','Study goals'],
  ['Smart classroom','A classroom with a large digital display','Classroom'],
  ['Ready for revision','A desk globe for geography and science revision','Independent study'],
  ['Chemistry study desk','Clear laboratory glassware on a bench','Labs & materials'],
  ['Study material & DPPs','Handwritten notes with highlighters','Labs & materials'],
  ['Classroom session','Students in class with a projected digital screen','Classroom'],
  ['Faculty on the digital screen','A teacher explaining a lesson on a digital screen','Classroom'],
  ['Group study','Students studying together around a table','Classroom'],
  ['Digital board lesson','A teacher explaining graphs on a large interactive digital board','Classroom'],
  ['Tablet teaching','A diagram being drawn step by step with a stylus on a tablet','Independent study'],
  ['Coaching class','Students listening closely during a coaching class','Classroom'],
  ['Test day','Students writing a test in an exam hall','Classroom'],
  ['Full classroom','A teacher taking a class of senior secondary students','Classroom'],
  ['Solving the paper','A student writing answers in a practice paper','Independent study'],
  ['Answer writing','A student writing step-by-step answers in class','Independent study'],
  ['Board exam batch','Students attentive in a classroom','Classroom'],
  ['Self study','A student revising from a textbook','Independent study'],
  ['Exam preparation','A student sitting beside a stack of preparation books','Study goals'],
  ['Study circle','Students working through a chapter together','Classroom']
];

const answers = {
  'Choosing a study plan':[
    ['How should I balance boards and JEE Main?','Use a chapter common to both plans. Write a full school-style solution first, then try a timed objective question on the same idea. Track written accuracy and speed separately.'],
    ['I am moving from Class 10 to 11. Where should I start?','Check your comfort with ratios, rearranging equations, units and reading graphs. Take one example of a difficult question to your first lesson so the teacher can see which step needs attention.'],
    ['I am behind in one chapter. Do I need a crash course?','List the specific missing skills. If a prerequisite is unclear, ask about regular teaching for that topic first. Timed revision works best when the underlying ideas are familiar.'],
    ['How can I compare two courses?','Open the course comparison on the Courses page. Check the subjects, starting level and practice task for each option, then ask for the syllabus and timings of your preferred batch.']],
  'Preparing for live lessons':[
    ['What should I have ready before class?','Keep your textbook, chapter notes, a notebook and the previous practice paper nearby. Check your internet connection and audio before the scheduled start.'],
    ['How can I ask a useful doubt?','Share the question number, the method you tried and the first line you cannot explain. For a numerical problem, include the units and your diagram.'],
    ['What should I do if I miss a lesson?','Ask which chapter and examples were covered and which DPP to complete. Confirm with the institute whether a recording or another session is available for your batch.'],
    ['Can I revise on a phone?','You can read the study guides and try the interactive examples on a phone. Use paper for calculations and check device requirements for your live batch separately.']],
  'Practice & progress':[
    ['Should I redo a DPP after seeing the solution?','Yes. Put the solution away, change one value and solve again the next day. Write down why your previous method failed.'],
    ['How can parents follow progress?','Ask the student to explain one solved example and show a question they corrected independently. Compare recent work with an earlier attempt on the same topic.'],
    ['My answers are accurate but slow. What should I practise?','Time the reading, setup and calculation steps separately on three similar questions. Practise the slowest step before trying a longer timed set.'],
    ['Where can I try a sample problem?','Try the subject questions on Home or open the Gallery to explore a motion graph. The Blog includes worked examples in Physics, Chemistry and Maths.']],
  'Courses & subjects':[
    ['Which classes do you teach?','We teach Classes 9 and 10 in Maths and the Physics and Chemistry parts of Science. Classes 11 and 12 can study Physics, Chemistry and Maths.'],
    ['Which boards can I choose?','We support UP Board, CBSE and ICSE students, including ISC at senior secondary level. Tell us your class and board so we can match the course to your school year.'],
    ['Does the NEET course cover Biology?','The NEET crash course covers Physics and Chemistry. Students should plan their Biology preparation separately.'],
    ['Should I choose a crash course or a regular class?','Choose regular classes if you are learning a chapter for the first time. A crash course works best after a first pass through the syllabus, when you need revision and timed practice.']],
  'Learning & materials':[
    ['How do live classes work?','Join at the scheduled time with your chapter notes and questions. Follow the worked examples, attempt a problem and ask about the steps you found difficult. Confirm timings and joining details for your batch through the contact form.'],
    ['What is a DPP?','A Daily Practice Paper is a short exercise set tied to a lesson. Attempt it independently and bring unanswered questions to the next session.'],
    ['Is study material included?','Lessons are supported by topic notes, worked examples and practice papers. Ask about the delivery format for your batch before enrolling.'],
    ['Do I need the app to join?','You can request admission here without downloading the app. Check the Google Play badge on Home for availability.']],
  'Admissions':[
    ['How do I apply?','Choose a course and complete the admission form. When WhatsApp is configured, review the draft and press Send there. The institute will need to confirm your place.'],
    ['Where can I find fees and batch timings?','Use the inquiry form with your class, course and preferred timing. Ask for the current fee and schedule before making a decision.'],
    ['Can a parent make an inquiry?','Yes. A parent or guardian can use their own contact details and include the student’s class and learning goals in the message.']]
};

// Real feedback from students and parents: [quote, name, detail].
// Add new reviews here; they appear on the home page feedback wall.
const testimonials = [
  ['Visual explanations and Daily Practice Papers made Physics and Maths much clearer before board exams. Solving doubts right in class helped build real confidence.','Student','Class 12 PCM'],
  ['A disciplined, supportive environment with regular practice and clear guidance across UP Board, CBSE and competitive exam preparation.','Parent','Prisanavi family']
];

// Facts about the institute shown between testimonials: [headline, line].
const feedbackFacts = [
  ['Since 2020','Teaching Classes 9–12, JEE Main &amp; NEET in Malhaur, Lucknow'],
  ['20+ Years','Faculty experience in Physics, Chemistry &amp; Maths'],
  ['DPPs','Chapter-wise Daily Practice Papers with doubt solving in class'],
  ['4–8 PM','Evening batches, Monday to Saturday'],
  ['5,000+','Students trained so far'],
  ['3 Boards','UP Board, CBSE and ICSE/ISC preparation']
];

// Line illustrations for each course card (index matches `courses`); 10 = app notice.
const courseArtSvg = [
  '<circle class="f" cx="44" cy="38" r="28"/><circle class="s" cx="44" cy="38" r="22"/><circle class="s" cx="44" cy="38" r="13"/><circle class="d" cx="44" cy="38" r="4"/><path class="t" d="M86 8 L48 35"/><path class="t" d="M86 8 l-10 1.5 M86 8 l-1.5 10"/><path class="t" d="M79 11 l3.5 5 M74 14.5 l3.5 5"/>',
  '<circle class="f" cx="48" cy="38" r="28"/><path class="s" d="M30 10 v16 a12 12 0 0 0 24 0 V10"/><path class="s" d="M26 10 h7 M51 10 h7"/><path class="s" d="M42 38 v10 a12 12 0 0 0 24 0 v-6"/><circle class="s" cx="66" cy="36" r="6"/><circle class="d" cx="66" cy="36" r="2"/><path class="t" d="M6 62 h14 l4 -8 l5 14 l4 -10 l3 4 h14"/>',
  '<circle class="f" cx="48" cy="36" r="28"/><ellipse class="s" cx="48" cy="36" rx="30" ry="11"/><ellipse class="s" cx="48" cy="36" rx="30" ry="11" transform="rotate(60 48 36)"/><ellipse class="t" cx="48" cy="36" rx="30" ry="11" transform="rotate(-60 48 36)"/><circle class="d" cx="48" cy="36" r="4.5"/><circle class="d" cx="78" cy="36" r="2.6"/>',
  '<circle class="f" cx="48" cy="40" r="28"/><path class="s" d="M14 56 Q31 48 48 56 Q65 48 82 56 V34 Q65 26 48 34 Q31 26 14 34 Z"/><path class="s" d="M48 34 V56"/><path class="t" d="M48 32 V14"/><path class="t" d="M48 22 q-10 -2 -12 -11 q10 0 12 11 M48 17 q8 -2 11 -10 q-9 0 -11 10"/>',
  '<circle class="f" cx="46" cy="38" r="28"/><path class="s" d="M46 12 L70 58 H22 Z"/><path class="s" d="M4 46 L38 36"/><path class="t" d="M57 33 L92 20"/><path class="s" d="M58 37 L92 34"/><path class="t" d="M59 41 L92 48"/>',
  '<circle class="f" cx="46" cy="38" r="28"/><path class="s" d="M16 62 H86 M16 62 V8"/><path class="s" d="M66 24 V62 M16 24 H66" stroke-dasharray="3 5"/><path class="t" d="M16 62 L66 24"/><path class="t" d="M66 24 l-10.5 1 M66 24 l-3.5 10"/><path class="s" d="M32 62 A16 16 0 0 0 29 52.5"/>',
  '<circle class="f" cx="48" cy="38" r="28"/><path class="s" d="M12 64 H88 M18 68 V8"/><path class="s" d="M20 60 C38 58 44 20 84 12"/><path class="t" d="M24 66 L76 16"/><circle class="d" cx="49" cy="40" r="3.6"/>',
  '<circle class="f" cx="46" cy="38" r="28"/><rect class="s" x="22" y="10" width="40" height="54" rx="4"/><path class="s" d="M30 24 H54 M30 33 H54 M30 42 H46"/><path class="s" d="M22 18 h-5 M22 29 h-5 M22 40 h-5 M22 51 h-5"/><path class="t" d="M74 12 L84 16 L68 60 L61 64 L58 57 Z"/><path class="t" d="M58 57 l9 4 M71 19 l10 4"/>',
  '<circle class="f" cx="48" cy="40" r="28"/><rect class="s" x="16" y="50" width="62" height="12" rx="2"/><rect class="t" x="24" y="36" width="54" height="12" rx="2"/><rect class="s" x="20" y="22" width="50" height="12" rx="2"/><path class="s" d="M27 50 v12 M30 22 v12"/><path class="t" d="M67 36 v12"/><path class="d" d="M62 8 l3 6 6.5 1 -4.8 4.6 1.2 6.4 -5.9 -3.1 -5.9 3.1 1.2 -6.4 -4.8 -4.6 6.5 -1z"/>',
  '<circle class="f" cx="42" cy="40" r="28"/><path class="s" d="M34 10 H50 M38 10 V28 L22 58 a4 4 0 0 0 3.6 6 H56.4 a4 4 0 0 0 3.6 -6 L46 28 V10"/><path class="t" d="M28 48 H56"/><circle class="s" cx="38" cy="55" r="2.6"/><circle class="s" cx="48" cy="57" r="1.8"/><circle class="t" cx="78" cy="18" r="5"/><circle class="s" cx="87" cy="35" r="4"/><circle class="s" cx="69" cy="33" r="3.6"/><path class="s" d="M80.5 23 L85 31 M75.5 22.5 L71.5 29.8"/>',
  '<circle class="f" cx="46" cy="38" r="28"/><rect class="s" x="28" y="6" width="32" height="60" rx="6"/><path class="s" d="M40 12 H48"/><circle class="d" cx="44" cy="58" r="2.4"/><path class="t" d="M36 26 l6 5 -6 5 Z"/><path class="s" d="M36 44 H52 M36 49 H47"/><path class="t" d="M70 14 a7 7 0 0 1 14 0 v6 l3 4 H67 l3 -4 Z"/><path class="t" d="M74.5 27 a3 3 0 0 0 5 0"/><path class="s" d="M86 8 l4 -3 M88 14 h5"/>'
];
const courseArt = i => courseArtSvg[i] ? `<svg class="course-art" viewBox="0 0 96 72" aria-hidden="true" focusable="false">${courseArtSvg[i]}</svg>` : '';

// Campus photos for the blog's "Where JEE & NEET can take you" section (location verified on Unsplash).
const goalCampuses = [
  ['1729395736788-37509a61fd49','IIT Delhi','Hauz Khas, New Delhi','JEE Advanced'],
  ['1695204651916-a300caba0d7e','IIT Roorkee','James Thomason Building, Uttarakhand','JEE Advanced'],
  ['1758939557815-2953e83c46a5','AIIMS Bhubaneswar','Odisha','NEET'],
  ['1660404467580-596376d681dc','IIT Ropar','Rupnagar, Punjab','JEE Advanced'],
  ['1683792337566-e305745c15ee','SGPGI','Lucknow, Uttar Pradesh','Medical']
];
