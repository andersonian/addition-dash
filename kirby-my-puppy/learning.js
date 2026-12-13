/* Shared learning content for the Kirby games: dog facts, word lists, rhymes, dog body language,
   bath steps, second-grade math questions and an analog clock drawing. Edit here, then run tools/sync_shared.sh. */
window.Learning = (() => {
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const FACTS = [
  { t: 'Labs love to swim', p: 'Labrador Retrievers love water. They have webbed toes, a little like a duck, that help them paddle. Their thick tail helps them steer, like the rudder on a boat.', q: 'What helps a Lab steer when she swims?', a: ['Her thick tail', 'Her floppy ears', 'Her wet nose'] },
  { t: 'Where Labs come from', p: 'The first Labs lived in Newfoundland, an island in Canada. They helped fishermen pull in heavy nets and fetch fish that fell into the cold water.', q: 'How did the first Labs help people?', a: ['They helped fishermen', 'They pulled snow sleds', 'They guarded castles'] },
  { t: 'Three Lab colors', p: 'Labs come in three colors: yellow, black and chocolate brown. Kirby is a yellow Lab. Puppies in the same family can even be different colors!', q: 'Which one is NOT a Lab color?', a: ['Green', 'Yellow', 'Chocolate'] },
  { t: 'Super sniffer', p: "A dog's nose has about 300 million smell sensors. Your nose has only about 6 million! That is why Kirby wants to sniff EVERYTHING on a walk.", q: 'Why does Kirby sniff so much on walks?', a: ['Her nose is super powerful', 'She is feeling sleepy', 'She lost her ball'] },
  { t: 'One-of-a-kind nose', p: "Every dog's nose has its own pattern of bumps and lines. No two dogs have the same nose print, just like no two people have the same fingerprints.", q: "What is special about a dog's nose print?", a: ['No two are the same', 'It glows in the dark', 'It is always pink'] },
  { t: 'Puppy teeth', p: 'Puppies have 28 baby teeth. Grown-up dogs have 42 teeth! Puppies chew a lot because their new grown-up teeth are growing in.', q: 'Why do puppies chew so much?', a: ['New teeth are growing in', 'They are tired of food', 'They want to dig holes'] },
  { t: 'Cool dogs', p: "Dogs don't sweat all over like people do. They cool off mostly by panting with their tongues out. They also sweat a tiny bit through their paw pads!", q: 'How do dogs mostly cool off?', a: ['By panting', 'By sweating on their backs', 'By lying in the sun'] },
  { t: 'Sleepy puppies', p: 'Puppies need LOTS of sleep, up to 18 to 20 hours a day! Sleep helps their bodies and brains grow big and strong.', q: 'Why do puppies need so much sleep?', a: ['It helps them grow', 'They do not like toys', 'Their beds are too comfy'] },
  { t: 'Dog colors', p: 'Dogs see mostly blues and yellows. Red and green look kind of brownish to them. A blue ball is much easier for Kirby to spot in green grass than a red ball!', q: 'Which ball is easiest for Kirby to find in the grass?', a: ['A blue ball', 'A red ball', 'A green ball'] },
  { t: 'Big ears', p: 'Dogs can hear high, squeaky sounds that people cannot hear at all. That is how a dog whistle works: dogs hear it, but people do not!', q: 'How does a dog whistle work?', a: ['It is too high for people to hear', 'It is super loud', 'It plays a song'] },
  { t: 'Check-up day', p: 'Puppies visit the vet for check-ups and shots that help keep them from getting sick. The vet listens to their heart with a tool called a stethoscope.', q: "What does the vet use to listen to Kirby's heart?", a: ['A stethoscope', 'A telescope', 'A microphone'] },
  { t: 'Closed eyes', p: 'Puppies are born with their eyes closed tight. Their eyes open when they are about two weeks old.', q: 'When do puppies open their eyes?', a: ['When they are about two weeks old', 'The minute they are born', 'On their first birthday'] },
  { t: 'Hungry Labs', p: 'Labs are famous for loving food. Some Labs are born with a gene that makes them feel hungry more often! That is why we measure Kirby\'s food carefully.', q: "Why do we measure Kirby's food?", a: ['Labs can eat too much', 'Kirby does not like food', 'The food bowl is too small'] },
  { t: 'Wonderful whiskers', p: "A dog's whiskers are extra-sensitive hairs. They help dogs feel things that are close to their faces, even in the dark.", q: 'What do whiskers help dogs do?', a: ['Feel things near their faces', 'Smell treats', 'Swim faster'] },
  { t: 'Fresh water', p: 'Dogs need fresh, clean water every day. They need even more after running and playing, so always check that the water bowl is full!', q: 'When do dogs need even more water?', a: ['After running and playing', 'When they are asleep', 'Only on Mondays'] },
  { t: 'A secret eyelid', p: 'Dogs have a secret third eyelid! It is a thin, see-through lid in the corner of each eye. It slides across to help keep the eye clean and wet.', q: 'What does the third eyelid do?', a: ['Keeps the eye clean and wet', 'Helps the dog smell', 'Makes the eyes change color'] },
  { t: 'Guide dogs', p: 'Labs are one of the most popular breeds for guide dogs. Guide dogs help people who are blind or cannot see well cross streets and get around safely.', q: 'How do guide dogs help people?', a: ['They help people who cannot see get around', 'They deliver the mail', 'They find lost socks'] },
  { t: 'Quiet at first', p: 'Newborn puppies cannot hear yet, because their ear canals are closed. Puppies start hearing when they are about two or three weeks old.', q: 'When do puppies start to hear?', a: ['At about two or three weeks old', 'The day they are born', 'When they are one year old'] },
  { t: 'Warm puppies', p: "A dog's body is a little warmer than yours. A healthy dog's temperature is about 101 to 102 degrees. A person's is about 98 degrees.", q: 'Whose body is warmer?', a: ['A dog', 'A person', 'They are exactly the same'] },
  { t: 'Tongue spoon', p: 'When a dog drinks, she curls the tip of her tongue backward like a spoon. She flicks water up into her mouth. That is why drinking can get so splashy!', q: 'How does a dog get water into her mouth?', a: ['She curls her tongue like a spoon', 'She sucks it up like a straw', 'She drinks with her nose'] },
  { t: 'Taste buds', p: 'People have about 9,000 taste buds. Dogs have only about 1,700! Dogs use their amazing noses to decide if food is yummy.', q: 'Who has more taste buds?', a: ['People', 'Dogs', 'They have the same number'] },
  { t: 'Wet noses', p: "A dog's nose is often wet. The wetness helps catch tiny smells floating in the air, so the dog can sniff them even better.", q: 'Why is a wet nose helpful?', a: ['It helps catch smells', 'It keeps the dog warm', 'It stops sneezes'] },
  { t: 'Busy ears', p: 'Dogs have more than a dozen muscles that move their ears. They can turn and tilt their ears to listen better, and to show how they feel.', q: 'What can a dog do with all her ear muscles?', a: ['Turn and tilt her ears', 'Wiggle her nose', 'Fly like a bird'] },
  { t: 'The play bow', p: 'When a dog puts her front legs down low and her bottom up high, it is called a play bow. It means "Let\'s play!"', q: 'What does a play bow mean?', a: ["Let's play!", 'I am grumpy', 'I am sleepy'] },
  { t: 'Two coats', p: 'Labs have two layers of fur. The soft under-layer keeps them warm. The outer layer helps water roll right off, like a raincoat!', q: "What does a Lab's outer layer of fur do?", a: ['Helps water roll off', 'Makes her glow', 'Helps her see'] },
  { t: 'Fur everywhere', p: 'Labs shed a LOT, especially in spring and fall, when they change between their winter coat and summer coat. Brushing helps catch the loose fur.', q: "What helps catch a Lab's loose fur?", a: ['Brushing', 'A bath in juice', 'Sunglasses'] },
  { t: 'Super popular', p: 'Labs have been one of the most popular dog breeds in America for many, many years. People love them because they are friendly, smart and playful.', q: 'Why do people love Labs?', a: ['They are friendly, smart and playful', 'They can talk', 'They never get hungry'] },
  { t: 'Word smart', p: 'Dogs can learn lots of words! A famous dog named Chaser learned the names of more than 1,000 different toys.', q: 'What did the dog named Chaser learn?', a: ['The names of more than 1,000 toys', 'How to drive a car', 'How to read books'] },
  { t: 'Tiptoe walkers', p: 'Dogs walk on their toes! The pads on their paws work like cushions. They help dogs run, jump and grip the ground.', q: 'What do paw pads do?', a: ['Cushion and grip', 'Help dogs smell', 'Keep ears warm'] },
  { t: 'Dewclaws', p: 'Many dogs have a dewclaw, a little claw higher up on the inside of the front leg. It is a bit like a dog thumb!', q: 'What is a dewclaw a bit like?', a: ['A thumb', 'A tooth', 'A whisker'] },
  { t: 'Nail trims', p: 'Dogs need their nails trimmed. If you hear click, click, click on the floor when a dog walks, her nails might be too long.', q: "What sound can mean a dog's nails are too long?", a: ['Clicking on the floor', 'A loud bark', 'A tiny sneeze'] },
  { t: 'A soft mouth', p: 'Labs have what people call a "soft mouth." They were bred to carry birds back to hunters without biting them. Many Labs love to carry toys and socks around gently!', q: 'What does a "soft mouth" mean?', a: ['Carrying things gently without biting', 'Having squishy teeth', 'Only eating soft food'] },
  { t: 'Retrievers', p: 'Kirby is a Labrador Retriever. To retrieve means to go get something and bring it back. That is why Labs LOVE playing fetch!', q: 'What does "retrieve" mean?', a: ['To go get something and bring it back', 'To take a long nap', 'To bark very loudly'] },
  { t: 'Night eyes', p: 'Dogs have a shiny layer at the back of their eyes that helps them see when it is dim. That is why dog eyes can glow in photos taken at night!', q: 'Why can dog eyes glow in night photos?', a: ['A shiny layer at the back of the eye', 'They have tiny flashlights', 'They are wearing glasses'] },
  { t: 'Brushing teeth', p: 'Dogs need their teeth brushed too! Always use toothpaste made for dogs. People toothpaste can make dogs sick.', q: 'What toothpaste should you use for Kirby?', a: ['Toothpaste made for dogs', 'Your own toothpaste', 'Peanut butter'] },
  { t: 'Wolf cousins', p: 'Dogs are related to wolves. Long, long ago, dogs became the very first animals that people tamed. Dogs have been our friends for thousands of years!', q: 'Which wild animal are dogs related to?', a: ['Wolves', 'Lions', 'Bears'] },
  { t: 'Lots of energy', p: 'Labs have tons of energy. They need exercise every day, like walks, swimming and games of fetch, to stay healthy and happy.', q: 'What do Labs need every day?', a: ['Exercise', 'A haircut', 'A new collar'] },
  { t: 'Round and round', p: 'Have you seen a dog turn in circles before lying down? Scientists think wild dogs long ago did this to flatten the grass and make a cozy bed.', q: 'Why might dogs turn in circles before lying down?', a: ['To make a cozy bed', 'To catch their tails', 'To get dizzy for fun'] },
  { t: 'Wiggly teeth', p: 'Puppies start losing their baby teeth when they are about 3 or 4 months old. Grown-up teeth push them out, just like yours!', q: "What pushes out a puppy's baby teeth?", a: ['Grown-up teeth', 'Crunchy food', 'Her tongue'] },
  { t: 'Curled-up naps', p: 'Dogs often curl up in a ball to sleep when it is chilly. Curling up keeps their body warmth in, like a fuzzy blanket.', q: 'Why do dogs curl up when it is chilly?', a: ['To keep warm', 'To hide their tails', 'To look like a donut'] },
];

const TF = [
  ['Labs have webbed toes that help them swim.', true, 'True! Webbed toes help Labs paddle like ducks.'],
  ['Dogs see red and green better than any other colors.', false, 'Not true! Dogs see blues and yellows best.'],
  ['Puppies are born with their eyes closed.', true, 'True! Their eyes open at about two weeks old.'],
  ['Chocolate is a healthy treat for dogs.', false, 'Not true! Chocolate can make dogs very sick.'],
  ['Every dog has its very own nose print.', true, 'True! No two nose prints are the same.'],
  ['Grown-up dogs have the same number of teeth as puppies.', false, 'Not true! Puppies have 28 teeth and grown-ups have 42.'],
  ['Dogs cool off mostly by panting.', true, 'True! Panting lets heat out through their mouths.'],
  ['Puppies only need about 2 hours of sleep a day.', false, 'Not true! Puppies can sleep 18 to 20 hours a day.'],
  ['Dogs can hear squeaky sounds that people cannot hear.', true, 'True! That is how a dog whistle works.'],
  ['Labs come in only one color.', false, 'Not true! Labs can be yellow, black or chocolate.'],
  ['Dogs have a third eyelid.', true, 'True! It helps keep their eyes clean and wet.'],
  ['People shampoo is best for washing dogs.', false, 'Not true! Use dog shampoo. People shampoo can make dog skin itchy.'],
  ['Dogs walk on their toes.', true, 'True! Their paw pads work like cushions.'],
  ['A wagging tail ALWAYS means a dog is happy.', false, 'Not true! A stiff, high wag can mean a dog is nervous or upset. Look at the whole dog.'],
  ['The first Labs helped fishermen.', true, 'True! They helped pull in nets in Newfoundland, Canada.'],
  ['Dogs sweat all over their bodies, just like people.', false, 'Not true! Dogs sweat just a little, through their paw pads.'],
  ['Dogs curl their tongues backward like a spoon to drink.', true, 'True! That is why drinking gets splashy.'],
  ['It is fine to hug a dog you just met.', false, 'Not true! Ask the owner first, and never hug a dog you do not know.'],
  ['A play bow means "Let\'s play!"', true, 'True! Front legs down, bottom up, ready for fun.'],
  ['Grapes are a safe snack for dogs.', false, "Not true! Grapes can hurt a dog's kidneys."],
  ["A dog's body is a little warmer than a person's.", true, 'True! Dogs are about 101 to 102 degrees.'],
  ['Dogs are close cousins of cats.', false, 'Not true! Dogs are related to wolves.'],
  ['Some dogs help people who cannot see.', true, 'True! Guide dogs help them get around safely.'],
  ['Dogs never need their nails trimmed.', false, 'Not true! Long nails go click, click, click and need a trim.'],
];

const RHYMES = [['BARK', 'park', 'dog', 'wag'], ['BONE', 'phone', 'bowl', 'tail'], ['PUP', 'cup', 'pet', 'dog'], ['TAIL', 'snail', 'toy', 'nose'], ['PAW', 'saw', 'leg', 'sit'], ['DOG', 'frog', 'cat', 'bark'], ['BALL', 'tall', 'toy', 'bone'], ['WAG', 'bag', 'tail', 'run'], ['TREAT', 'feet', 'food', 'bone'], ['NOSE', 'rose', 'nap', 'sniff'], ['BATH', 'math', 'tub', 'wet'], ['SLEEP', 'sheep', 'bed', 'nap'], ['FETCH', 'stretch', 'throw', 'catch'], ['LEASH', 'peach', 'walk', 'pull'], ['FUR', 'her', 'coat', 'hair'], ['SIT', 'mitt', 'stay', 'down'], ['HOWL', 'owl', 'moon', 'bark'], ['CHEW', 'blue', 'bite', 'eat']];

const TALK = [
  ['Kirby puts her front legs down low and her bottom up in the air. Her tail is wagging.', "Let's play!", 'I am scared', 'I want a nap', 'That is a play bow. It is a happy invitation to play!'],
  ['A dog tucks her tail between her legs and crouches down low.', 'I feel scared or worried', 'I want to play', 'I am hungry', 'A tucked tail means the dog is scared. Give her space and let her calm down.'],
  ['A dog stands very stiff, stares hard and growls.', 'Give me space!', 'Pet me, please!', 'Throw my ball!', 'Growling and staring mean "stay back." Walk away slowly and tell a grown-up.'],
  ['A dog yawns and licks her lips when a stranger comes close, but she is not tired.', 'I feel a little nervous', 'I want a snack', 'I am bored', 'Dogs sometimes yawn and lick their lips to calm themselves down when they feel nervous.'],
  ['Kirby brings you her leash and spins in circles by the front door.', 'Walk time, please!', 'Bath time, please!', 'I want to sleep', 'Kirby is asking for a walk the best way she knows how!'],
  ["Kirby's whole body wiggles and her tail swoops in big, loose wags when you come home.", 'I am SO happy to see you!', 'I feel grumpy', 'I am scared of you', 'A loose, wiggly body means a happy, friendly dog.'],
  ['A dog pins her ears flat back and turns her head away from a person reaching to pet her.', 'Please give me space', 'Pet me more!', 'Let us race!', 'Ears back and turning away mean the dog is not comfortable. Do not pet her right now.'],
  ['Kirby tilts her head to the side when you make a funny squeaky sound.', 'I am listening and curious', 'I am angry', 'I am sleepy', 'A head tilt often means a dog is listening closely and trying to figure out a sound.'],
];

const WORDS = [
  ['BONE', 'A chewy treat dogs love to gnaw.', 'bone'], ['BALL', 'Kirby chases it and brings it back.', 'ball'], ['DUCK', 'A yellow rubber toy that floats in the bath.', 'duck'], ['BOWL', "Kirby's food goes in this.", 'bowl'], ['MOON', 'It shines in the sky at bedtime.', 'moon'],
  ['TAIL', 'Kirby wags it when she is happy.'], ['BARK', 'The sound a dog makes: woof!'], ['PAWS', "A dog's four feet."], ['NOSE', 'Kirby sniffs everything with it.'], ['BATH', 'Splash time in the tub with soap.'],
  ['LEASH', 'You clip it onto the collar for a walk.'], ['TREAT', 'A small, yummy snack for being good.'], ['FETCH', 'A game: you throw it, Kirby brings it back.'], ['SNIFF', 'What Kirby does to smell things.'], ['PUPPY', 'A baby dog, just like Kirby!'],
  ['COLLAR', "Kirby's pink one has a heart tag."], ['CARROT', 'A crunchy orange snack that is safe for dogs.', 'carrot'], ['TOWEL', 'Use this to dry a wet puppy.'], ['WATER', 'Dogs need fresh, clean ___ every day.'], ['FRIEND', 'Kirby thinks you are her best ___.'],
];

const BATH = ['Fill the tub with warm water. Not hot!', "Wet Kirby's fur and rub in dog shampoo.", 'Rinse off ALL the bubbles.', 'Dry Kirby with a big fluffy towel.'];

function clockSvg(h, m) {
  let ticks = '';
  for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; ticks += `<text x="${(60 + 40 * Math.sin(a)).toFixed(1)}" y="${(66 - 40 * Math.cos(a)).toFixed(1)}" text-anchor="middle" font-size="15" font-family="Comic Neue,sans-serif" font-weight="700" fill="#1d1a16">${i}</text>`; }
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  return `<svg class="clock" viewBox="0 0 120 120" role="img" aria-label="A clock"><circle cx="60" cy="60" r="55" fill="#fff" stroke="#1d1a16" stroke-width="5"/>${ticks}
  <line x1="60" y1="60" x2="${(60 + 26 * Math.sin(ha * Math.PI / 180)).toFixed(1)}" y2="${(60 - 26 * Math.cos(ha * Math.PI / 180)).toFixed(1)}" stroke="#1d1a16" stroke-width="6" stroke-linecap="round"/>
  <line x1="60" y1="60" x2="${(60 + 38 * Math.sin(ma * Math.PI / 180)).toFixed(1)}" y2="${(60 - 38 * Math.cos(ma * Math.PI / 180)).toFixed(1)}" stroke="#ff5c93" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#1d1a16"/></svg>`;
}

function mathQ(theme, L) {
  let a, b, c;
  if (theme === 'breakfast') {
    if (L === 1) { a = R(1, 4); b = R(1, 4); return { text: `Kirby eats ${a} scoops at breakfast and ${b} scoops at dinner. Tap the scoop to put the whole day's food in her bowl!`, ans: a + b, kind: 'tap', hint: `Start at ${a}, then count ${b} more.` }; }
    if (L === 2) { a = R(2, 6); b = R(2, 6); c = R(2, 6); return { text: `Puppies eat 3 meals a day. Kirby eats ${a} scoops at breakfast, ${b} at lunch and ${c} at dinner. How many scoops in all?`, ans: a + b + c, hint: 'Add two numbers first. Then add the last one.' }; }
    if (L === 3) { a = R(45, 95); b = R(12, 29); if (b % 10 <= a % 10) b += (a % 10) - (b % 10) + 1; if (b >= a) b = a - 11; return { text: `Kirby's treat jar has ${a} biscuits. This week she eats ${b} of them. How many biscuits are left in the jar?`, ans: a - b, hint: 'Take away the tens first, then the ones.' }; }
    a = R(2, 4); b = R(3, 5); return { text: `Kirby eats ${a} cups of food every day. How many cups does she eat in ${b} days?`, ans: a * b, hint: `Add ${a} again and again, one ${a} for each day.` };
  }
  if (theme === 'walk') {
    let step, start, n = 5;
    if (L === 1) { step = pick([2, 5]); start = 0; }
    else if (L === 2) { step = pick([5, 10]); start = step * R(2, 8); }
    else if (L === 3) { step = 10; start = R(1, 4) * 10 + R(1, 9); }
    else { step = pick([-10, 100, -5]); start = step === 100 ? R(1, 4) * 100 : step === -10 ? R(7, 9) * 10 + R(0, 9) : R(14, 19) * 5; }
    const seq = Array.from({ length: n }, (_, i) => start + i * step), hole = R(1, n - 1);
    const dir = step > 0 ? `count by ${step}s` : `count BACK by ${-step}s`;
    return { text: `Kirby hops from stone to stone. The stones ${dir}. Which number goes on the empty stone?`, ans: seq[hole], kind: 'pad', stones: seq.map((v, i) => i === hole ? null : v), hint: `Look at two stones side by side. How much bigger or smaller does each one get?` };
  }
  if (theme === 'bath') {
    if (L === 1) { a = R(3, 9); b = R(2, 9); return { text: `There are ${a} bubbles on Kirby's head and ${b} bubbles on her tail. How many bubbles in all?`, ans: a + b, hint: `Start at the bigger number and count on.` }; }
    if (L === 2) { a = R(6, 12); b = R(3, 8); c = R(2, a + b - 2); return { text: `${a} rubber ducks are in the tub. You add ${b} more. Then Kirby splashes and ${c} ducks fall out! How many ducks are still in the tub?`, ans: a + b - c, hint: 'First add the new ducks. Then take away the ones that fell out.' }; }
    if (L === 3) { a = R(52, 98); b = R(14, 39); return { text: `Kirby shook and sprayed ${a} water drops. ${b} drops landed on you. How many drops missed you?`, ans: a - b, hint: 'Subtract. You can count up from the smaller number to the bigger one.' }; }
    a = R(2, 5); b = R(3, 5); return { text: `You line up rubber ducks in ${a} rows with ${b} ducks in each row. How many ducks?`, ans: a * b, kind: 'pad', grid: [a, b], hint: `Count the ducks in one row, then add that many again for each row.` };
  }
  if (theme === 'vet') {
    if (L === 1) { a = R(8, 14); b = R(2, 5); return { text: `Kirby weighed ${a} pounds. Then she grew ${b} more pounds. How much does she weigh now?`, ans: a + b, hint: `Start at ${a} and count on ${b}.` }; }
    if (L === 2) { a = R(9, 15); b = a + R(3, 9); return { text: `Last month Kirby weighed ${a} pounds. Today the scale says ${b} pounds! How many pounds did she grow?`, ans: b - a, hint: `Count up from ${a} to ${b}.` }; }
    if (L === 3) { a = R(18, 34); b = a + R(6, 19); return { text: `At her last check-up Kirby weighed ${a} pounds. Now she weighs ${b} pounds. How many pounds did she gain?`, ans: b - a, hint: 'Subtract the old weight from the new weight. Tens first, then ones.' }; }
    a = R(11, 17); return { text: `Kirby is ${a} inches tall. A grown-up girl Lab is about 23 inches tall. How many more inches will Kirby grow?`, ans: 23 - a, hint: `Count up from ${a} to 23.` };
  }
  if (theme === 'snack') {
    if (L === 1) { a = R(2, 6); b = R(2, 6); return { text: `Kirby gets ${a} blueberries for sitting and ${b} blueberries for shaking paws. How many blueberries?`, ans: a + b, hint: 'Count on from the bigger number.' }; }
    if (L === 2) { a = R(11, 18); b = R(3, 9); return { text: `There are ${a} carrot sticks on the plate. Kirby crunches ${b} of them. How many are left?`, ans: a - b, hint: `Start at ${a} and count back ${b}.` }; }
    if (L === 3) { a = R(3, 6); return { text: `Kirby did ${a} tricks. She gets 2 blueberries for each trick. How many blueberries does she get?`, ans: a * 2, hint: 'Count by 2s, one jump for each trick.' }; }
    a = R(3, 7); return { text: `Kirby did ${a} tricks. She gets 5 blueberries for each trick. How many blueberries?`, ans: a * 5, hint: 'Count by 5s: 5, 10, 15...' };
  }
  /* clock */
  const fmt = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
  let h = R(1, 12), m = L === 1 ? 0 : L === 2 ? 30 : R(1, 11) * 5;
  if (L === 4) {
    m = 0; const n = R(2, 3); const w = ((h + n - 1) % 12) + 1;
    const opts = shuffle([fmt(w, 0), fmt(((h + n) % 12) + 1, 0), fmt(h, 30)]);
    return { text: `Kirby fell asleep at the time on this clock. She naps for ${n} hours. What time will she wake up?`, ans: fmt(w, 0), kind: 'choice', opts, clock: [h, 0], hint: `First read the clock. Then count forward ${n} hours.` };
  }
  const right = fmt(h, m);
  const wrongs = new Set();
  while (wrongs.size < 2) { const x = pick([fmt(((h % 12) + 1), m), fmt(h, (m + 30) % 60), fmt((m / 5) || 12, h * 5 % 60), fmt(((h + 10) % 12) + 1, m)]); if (x !== right) wrongs.add(x); }
  return { text: `Kirby's bedtime alarm! What time does the clock say?`, ans: right, kind: 'choice', opts: shuffle([right, ...wrongs]), clock: [h, m], hint: 'The short black hand shows the hour. The long pink hand shows the minutes. Count by 5s for each number.' };
}

return { FACTS, TF, RHYMES, TALK, WORDS, BATH, clockSvg, mathQ };
})();
