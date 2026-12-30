// "What's in my way?", skips, rewards and sources.
// look: art key in js/art.js.   need: the upgrade.   map: true when it is marked on the room maps as a lock.
const OBSTACLES=[
{t:'Orange door that pulses',need:'Charge Beam',look:'charge'},
{t:'Glowing blue wall or ceiling',need:'Spider Magnet',look:'magnet'},
{t:'Door that shuts as you get close',need:'Phantom Cloak',look:'sensor'},
{t:'Cover or box with three dots',need:'Wide Beam',look:'wide'},
{t:'Gap too low to slide under',need:'Morph Ball',look:'gap'},
{t:'Hot room that drains energy',need:'Varia Suit',look:'hot'},
{t:'Growth sealed behind a wall',need:'Diffusion Beam',look:'growth'},
{t:'Pink block with a ball symbol',need:'Bomb',look:'bomb'},
{t:'Shutter with a floor plate',need:'Flash Shift',look:'shutter'},
{t:'Orange block with arrows',need:'Speed Booster',look:'speed'},
{t:'Blue triangle on a block or door',need:'Grapple Beam',look:'tri'},
{t:'Green mesh over a door',need:'Super Missile',look:'mesh'},
{t:'Green light dome',need:'Plasma Beam',look:'dome'},
{t:'Ledge just out of reach',need:'Spin Boost',look:'ledge'},
{t:'Burning plant',need:'Ice Missile',look:'fire'},
{t:'Dead end that looks wrong',need:'Pulse Radar',look:'scan'},
{t:'Box with five green lights',need:'Storm Missile',look:'five'},
{t:'Wide gap or very tall room',need:'Space Jump',look:'tall'},
{t:'Deep water, lava or freezing room',need:'Gravity Suit',look:'cold'},
{t:'Blue block with lightning',need:'Screw Attack',look:'bolt'},
{t:'Long floor that crumbles',need:'Cross Bomb',look:'fall'},
{t:'Purple light dome',need:'Wave Beam',look:'wave'},
{t:'Orange block with a big blast',need:'Power Bomb',look:'power'}];

const ALWAYS=[['Yellow door','Any shot.'],['Red cover or red block','A missile.'],['Fleshy growth','Rapid fire.'],['Creature on a door','Walk up and press X on the flash.'],['Door joined to a glowing pipe','Find the heat switch at the other end.'],['EMMI zone archway','Walk in. It locks only while you are being chased.'],['Dead end','Shoot the walls, floor and ceiling first.']];

// Every lock that can show on a room map: art key and what it looks like.
const LOCKS={'Charge Beam':['charge','Orange door that pulses'],'Phantom Cloak':['sensor','Door that shuts when it senses you'],'Wide Beam':['wide','Box or cover with three dots'],'Morph Ball':['gap','Gap too low to slide under'],'Diffusion Beam':['growth','Growth sealed behind a wall'],'Bomb':['bomb','Pink block with a ball symbol'],'Flash Shift':['shutter','Shutter or gap you must dash across'],'Speed Booster':['speed','Orange block with arrows'],'Grapple Beam':['tri','Blue triangle on a box or door'],'Super Missile':['mesh','Green mesh over a door'],'Plasma Beam':['dome','Green light dome'],'Ice Missile':['fire','Burning plant'],'Pulse Radar':['scan','Hidden block that shows no sign'],'Storm Missile':['five','Box with five green lights'],'Screw Attack':['bolt','Blue block with lightning'],'Cross Bomb':['fall','Floor that crumbles under you'],'Wave Beam':['wave','Growth deep inside a wall'],'Power Bomb':['power','Orange block with a big blast']};

// leg: hidden until you are this far along.  link: a page with the exact inputs.
const SKIPS=[
{id:'s-grapple',leg:6,t:'Grapple Beam early',d:'Go for it right after the Varia Suit. A slide jump and a wall jump cross a lava room in Dairon.'},
{id:'s-bomb',leg:6,t:'Bomb early',d:'Needs the early Grapple Beam. It gives Kraid a very short second half.'},
{id:'s-speed',leg:9,t:'Speed Booster early',d:'You can reach it before the story sends you.',link:'https://game8.co/games/MetroidDread/archives/344288'},
{id:'s-gravity',leg:15,t:'Gravity Suit early',d:'Possible once you have the Ice Missile. It takes a tricky set of sparks in Burenia.',link:'https://game8.co/games/MetroidDread/archives/346037'},
{id:'s-cross',leg:16,t:'Cross Bomb early',d:'Two sparks in a row take you to the boss sooner. Have Flash Shift ready.',link:'https://game8.co/games/MetroidDread/archives/344309'}];

const SPARK=['Click the left stick while running and keep going until you glow.','Press down to store the spark. You have a few seconds.','Jump, then pick a direction to launch.','Coming out of a spin jump? Shoot or aim first, or it won’t start.','Launch into a slope and you land running, ready to store another.'];

const ENDINGS=[['Any time','e-n0','Zero Mission','e-h0','Other M'],['Under 8 hours','e-n8','Samus Returns','e-h8','Fusion'],['Under 4 hours','e-n4','Super Metroid','e-h4','Dread']];

const TIPS=[
['Missiles drop from almost anything','Out of missiles or energy in a boss fight? Shoot what it throws.'],
['Doors marked ??? on your map','You need an upgrade or a win first. Leave them.'],
['Dodge first, shoot second','Bosses punish trading hits. Every pattern has a safe gap.'],
['Highlight icons on the game’s map','Pick an icon there and every match lights up. Good for finding a door type you can now open.']];

const SOURCES=[
['Game8: walkthrough and where to go when stuck','https://game8.co/games/MetroidDread/archives/345977'],
['Gameranx: walkthrough and every upgrade','https://gameranx.com/features/id/274690/article/metroid-dread-where-to-find-every-suit-upgrade-progression-locations-guide/'],
['Gameranx: Artaria items','https://gameranx.com/features/id/272215/article/metroid-dread-artaria-collectibles-how-to-find-all-energy-missile-tanks/'],
['Thonky: walkthrough','https://www.thonky.com/metroid-dread/'],
['Omega Metroid: walkthrough','https://omegametroid.com/?p=2477'],
['Nintendo Life: finished maps','https://www.nintendolife.com/guides/metroid-dread-maps-all-zdr-region-maps'],
['Nintendo Life: EMMI help','https://www.nintendolife.com/guides/metroid-dread-e-m-m-i-guide-how-to-evade-escape-and-kill-an-e-m-m-i'],
['GameSpot: bosses','https://gamespot.com/articles/metroid-dread-boss-guide-tips-for-how-to-beat-all-10-monstrous-foes/1100-6496926/'],
['Game Rant: doors and blocks','https://gamerant.com/metroid-dread-how-to-guide-open-every-door-destroy-every-block/']];
