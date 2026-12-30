// Hunter help and boss pages. leg: position in ROUTE (0 is the first) where you meet them, which keeps later names hidden.
const LIGHTS=[
{t:'Blue',c:'#53a9ff',h:"It doesn't know you're here",do:['Walk, or stay still. Running and shooting make noise.','Turn on the cloak before the light sweeps over you.','Standing still while cloaked saves Aeion.'],cone:[190,62,100],you:268,fill:.15,alt:'A blue light sweeping short of you'},
{t:'Yellow',c:'#ffd95e',h:'It heard something',do:['Move away from the last sound you made.','Cloak and hold still, or cling to a blue wall.','Moving while cloaked burns Aeion, then your energy.'],cone:[344,44,118],you:250,fill:.5,alt:'A yellow light searching close to you'},
{t:'Red',c:'#ff4a3d',h:'It saw you. Run',do:['The zone doors lock until it loses you.','Slide, climb and break its line of sight.','Then cloak and stop moving. The doors open when it gives up.'],cone:[344,30,146],you:214,fill:1,alt:'A red light fixed on you'},
{t:'Caught',c:'#ff4a3d',h:'Press X on the flash',do:['You get two tries: one as it grabs you, one before the strike.','The timing changes every time, so watch for the flash instead of counting.','If it works, slide under it and hide.'],cone:[344,40,140],you:122,fill:1,alt:'A red light with you right in front of it'}];

const EMMIS=[
{a:'Artaria',leg:1,c:'#ffffff',n:'White',does:'Climbs walls and ceilings.'},
{a:'Cataris',leg:4,c:'#6edb58',n:'Green',does:'Squeezes through small gaps after you.'},
{a:'Dairon',leg:9,c:'#ffd95e',n:'Yellow',does:'Sprints. Give yourself the longest hallway you can.'},
{a:'Ghavoran',leg:14,c:'#53a9ff',n:'Blue',does:'Can freeze you from a distance. Don’t stay in its line of sight.'},
{a:'Ferenia',leg:21,c:'#c591f7',n:'Purple',does:'Sees and shoots through walls. Two floor plates slam doors shut, so dash over them.'},
{a:'Hanubia',leg:22,c:'#ff6a55',n:'Red',does:'You can’t avoid it. Walk in, get caught, and press X on the flash.'}];

const TAKEDOWN=['Find the Central Unit in that area and break it with missiles. You get a one-time cannon.','Pick a long, straight hallway.','Rapid fire at the face plate until it breaks. A long pause lets it recover.','Back off, charge a full shot and hit the core.'];

// parts: [name, where to aim, [[what it does, what you do], ...]]
const BOSSES=[
{id:'corpius',n:'Corpius',a:'Artaria',leg:2,bring:'Charge Beam and full missiles.',parts:[
['First half','The head',[['Stabs with its tail','Dodge toward it. The tail sticks, so shoot the head.'],['Sweeps its tail','Jump.'],['Spits acid','Shoot it out of the air. It drops refills.'],['Swings with a flash','Press X, then keep firing missiles.']]],
['Second half','The glowing tail, then the head',[['Turns invisible','The glow on its tail still shows. Hit it with a charged shot.'],['Floods the floor','Hang from the blue strip on the ceiling. Don’t stay longer than you need to.'],['Rears up','Slide under it and get back to a safe distance.']]]]},
{id:'kraid',n:'Kraid',a:'Cataris',leg:6,bring:'Varia Suit and full missiles.',parts:[
['First half','The eye, then the open mouth',[['Swings a claw','Jump it, or back off to the wall.'],['Throws claws','Shoot them out of the air. They drop missiles.'],['Spits a mix of shots','Shoot what breaks. Dodge the fireballs.'],['Roars','Your moment. Missiles straight in.']]],
['Second half','The wound on its belly',[['Purple blob','Kick off the left wall and go over it.'],['Bouncing balls','Hit them with a charged shot for energy.'],['Spikes','Crouch, or use ball form.'],['Magnetic strip shows','Climb it, open the mouth and fire.'],['Eyes glow red','Drop down at once. That punch hits very hard.']]],
['Quick win','Early Bomb, for a second run',[['You need','The Grapple Beam and Bomb before this fight. Skips and rewards has more.'],['Then','In the second half, launch into the belly and drop bombs.']]]]},
{id:'drogyga',n:'Drogyga',a:'Burenia',leg:11,bring:'Grapple Beam and full missiles.',parts:[
['Under water','The big tentacle above its head',[['Slashes twice','Jump both.'],['Stabs from above','Swing to the blue panel, then drop.'],['Blue shots','Break them for refills.'],['Orange shots','Dodge. They don’t break.']]],
['Drain the room','The glowing switches on the walls',[['It is stunned','Shoot the first switch with a charged shot.'],['Water starts to drop','Swing across on the blue panel and shoot the second.'],['The core shows','Fire every missile you can.'],['It lunges','Press X on the flash. Then do it all again, two or three times.']]]]},
{id:'soldier',n:'Chozo Soldier',a:'Elun',leg:13,bring:'Full missiles and Flash Shift.',parts:[
['First half','Anywhere, with missiles',[['Lunges down at you','Jump over it, or slide or dash to the side.'],['Dark waves on the floor','Jump.'],['Beam from the wall','Move just before its mouth opens.']]],
['Second half','Same, but faster',[['Moves like an animal','Keep your distance and dash through gaps.'],['Swings with a flash','Press X.']]],
['With a shield','The shield first',[['Hides behind a shield','Missiles won’t work. Get close and wait.'],['Shield flashes yellow','Press X.'],['Shield hangs loose','Pull it off with the Grapple Beam.']]]]},
{id:'robot',n:'Robot Chozo Soldier',a:'Ghavoran',leg:14,bring:'Full missiles.',parts:[
['The fight','Anywhere, with missiles',[['Blade glows blue','Press X on the swing.'],['Blade glows red','Jump or dash over it.'],['Three orbs','Dodge between them.'],['One strong beam','Dash to the other side.']]]]},
{id:'escue',n:'Escue',a:'Ferenia',leg:16,bring:'Ice Missiles and Flash Shift.',parts:[
['The fight','The body, only when its shield is down',[['Shield is up','Nothing works. Just dodge.'],['Slow purple orb','Dash away from it.'],['Volley of shots','Keep moving.'],['Charges','Let it hit a wall, then fire missiles.']]],
['After it falls','The shell of the floating core',[['Core floats around','Hit it with missiles. It can’t be hurt for a few seconds after each hit.'],['Shell cracks','Touch what comes out to get your upgrade.']]]]},
{id:'twins',n:'Two robot soldiers',a:'Ferenia',leg:17,bring:'Storm Missiles.',parts:[
['The fight','One at a time, with volleys',[['They attack together','Stay to one side so both are in front of you.'],['Blade glows blue','Press X.'],['Blade glows red','Jump or dash over it.'],['A gap opens','Fire a full volley at the same one each time.']]]]},
{id:'z57',n:'Experiment No. Z-57',a:'Cataris',leg:19,bring:'Space Jump, Storm Missiles and a full tank.',parts:[
['First half','The head',[['Swipes left, then right','Space Jump into the far corner and swap after each swing.'],['Pink beam','Wait for it to end, then dash to the safe spot.'],['Huge beam','Run under its head and press X on the flash.']]],
['Second half','All five tentacles at once',[['Plants its tentacles','Lock on to all five with one volley to stop it.'],['Wind and energy from the right','Sprint against the wind and Space Jump the waves.'],['Swipes three times','Stay high in the middle for the last one.'],['Flash','Press X to finish.']]]]},
{id:'golzuna',n:'Golzuna',a:'Ghavoran',leg:20,bring:'Storm Missiles, Space Jump and Flash Shift.',parts:[
['The fight','Its glowing back',[['Rears up','Slide under it and fire at the back.'],['Charges','Back into the corner and slide under.'],['Single bombs','Stand diagonal to them.'],['Four bombs in a square','Spin in the middle.'],['Bombs in a line','Jump over the boss and dash across.']]],
['After it falls','The floating core',[['Core floats around','Charged shots or missiles until it breaks.']]]]},
{id:'red',n:'Red Chozo Soldier',a:'Hanubia',leg:22,bring:'Everything you have. It follows the EMMI scene.',parts:[
['The fight','Anywhere, with volleys',[['Same moves as before','They come faster, so dodge first.'],['Swings with a flash','Press X.'],['Lands near you','Dash through and fire from behind.']]]]},
{id:'gold',n:'Golden Chozo Soldier',a:'Hanubia',leg:23,bring:'Storm Missiles and the Grapple Beam.',parts:[
['The fight','Its shield, then the body',[['Plants a shield','Wait for the yellow flash and press X.'],['Shield hangs loose','Pull it away with the Grapple Beam.'],['Without the shield','Fire volleys between its attacks.']]]]},
{id:'raven',n:'Raven Beak',a:'Itorash',leg:23,bring:'Full energy and missiles. Save first.',parts:[
['On the ground','Anywhere, with missiles',[['Three quick hits','Dash away.'],['Dark orb','Shoot it for refills.'],['Fist flashes','Press X on the punch.'],['Fills the floor with energy','Stand right beside him.'],['Glows gold and taunts','Shots do nothing. Walk up and press X when he swings.']]],
['In the air','Under him',[['Rapid beam','Space Jump in a circle around him.'],['Stomps down','Dash.'],['Swoops','Slide or use ball form.'],['Aims at an angle','Get below him and fire a volley.']]],
['Last stand','Anywhere, with missiles',[['Huge beam','Space Jump to the ceiling, then drop and fire.'],['Orange fireball','Keep away until it fades.'],['Fist flashes','Press X. This ends the fight.']]],
['Afterwards','The face',[['It comes back','Hold a charged shot on it until it is gone.'],['Countdown','About three minutes. Shoot what blocks you and head for the ship.']]]]}];
