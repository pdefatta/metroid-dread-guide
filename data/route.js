// The main route. One entry for each upgrade, in the order the story hands them out.
// give: what it does.  open: what it gets you past.  group: section on the Suit tab.
// from, to: areas shown on Next.  nudge: a hint with no places.  where: the place.
// steps: [area, text], in order.  way: [area, x, y, label], marked on the room maps (measured on the same drawing as data/maps.js).
// boss: id in data/fights.js of the fight on the way.
const AREAS=[
{n:'Artaria',c:'#dcc964',about:'Where you start. You come back here again and again.'},
{n:'Cataris',c:'#ff6a55',about:'Hot rooms, lava and heat switches.'},
{n:'Dairon',c:'#f57fce',about:'A lab that stays dark until you restore the power, twice.'},
{n:'Burenia',c:'#7dbdec',about:'Mostly under water, and slow going until late on.'},
{n:'Ghavoran',c:'#6edb58',about:'A forest with ways out to nearly everywhere.'},
{n:'Elun',c:'#c591f7',about:'Small and sealed off, with one way in.'},
{n:'Ferenia',c:'#98a0ff',about:'A palace with a very alert guard.'},
{n:'Hanubia',c:'#efa765',about:'Short, and close to the end.'},
{n:'Itorash',c:'#79cfb9',about:'The last stop.'}];

const LINKS={
Artaria:[['Cataris','Elevator, red and blue Teleportals'],['Dairon','Elevator, yellow Teleportal'],['Burenia','Elevator']],
Cataris:[['Artaria','Elevator, red and blue Teleportals'],['Dairon','Shuttle, purple Teleportal'],['Ghavoran','Orange Teleportal']],
Dairon:[['Cataris','Shuttle, purple Teleportal'],['Artaria','Elevator, yellow Teleportal'],['Burenia','Two shuttles'],['Ferenia','Two elevators'],['Ghavoran','Elevator']],
Burenia:[['Dairon','Two shuttles'],['Artaria','Elevator'],['Ghavoran','Elevator, green Teleportal'],['Ferenia','Cyan Teleportal']],
Ghavoran:[['Burenia','Elevator, green Teleportal'],['Dairon','Elevator'],['Ferenia','Shuttle'],['Elun','Shuttle'],['Hanubia','Shuttle'],['Cataris','Orange Teleportal']],
Ferenia:[['Dairon','Two elevators'],['Ghavoran','Shuttle'],['Hanubia','Elevator'],['Burenia','Cyan Teleportal']],
Elun:[['Ghavoran','Shuttle']],
Hanubia:[['Ferenia','Elevator'],['Ghavoran','Shuttle'],['Itorash','Capsule']],
Itorash:[['Hanubia','Capsule']]};

const ROUTE=[
{n:'Charge Beam',group:'Beams',from:'Artaria',to:'Artaria',
give:'Hold fire for a stronger shot.',open:'Doors that pulse orange.',
nudge:'Everything is new, so keep going until something chases you.',
where:'The statue you want is in the bottom left of the rooms you can reach so far.',
steps:[
['Artaria','Follow the only way on until a damaged EMMI blocks you. Break the glowing Central Unit nearby with missiles and you get a one-time cannon.'],
['Artaria','Charge the cannon and fire at the EMMI. That opens the way on.'],
['Artaria','Go past the Map Station and through the water. The next zone has a working EMMI, so cross it quickly and leave by any archway.'],
['Artaria','Drop below the zone, shoot the red growths out of the way and head left to the statue.']],
way:[['Artaria',384,416,'Statue']]},

{n:'Spider Magnet',group:'Movement',from:'Artaria',to:'Artaria',
give:'Cling to walls and ceilings that glow blue.',open:'Glowing blue walls and ceilings.',
nudge:'You passed a door that pulses orange. Now you can open it.',
where:"Start at the station with four doors, on the right. The Central Unit is at the right edge of the hunting zone.",
steps:[
['Artaria','At the station with four doors, charge a shot and open the pulsing door.'],
['Artaria','In the first room, shoot through the ceiling and climb. Turn the heat switch you find up there.'],
['Artaria','Follow the glowing pipes to the doors that just opened. They lead back into the hunting zone.'],
['Artaria','Find the Central Unit and break it for the cannon.'],
['Artaria','Pick a long hallway. Rapid fire at the EMMI until its face plate breaks, then back off and hit the core with a charged shot.']],
way:[['Artaria',737,320,'Central Unit']]},

{n:'Phantom Cloak',group:'Aeion',from:'Artaria',to:'Artaria',boss:'corpius',
give:'Turn invisible for a while. Standing still saves Aeion.',open:'Doors that shut as you get close.',
nudge:'Look up. Some walls glow blue.',
where:'Climb the tall room with blue walls, then follow it to a door covered in growth on the right.',
steps:[
['Artaria','In the hunting zone, hang from the blue ceiling to pull the platform down.'],
['Artaria','Climb the tall room with blue walls and save at the station.'],
['Artaria','Walk up to the creature on the last door. When it strikes with a flash, press X.'],
['Artaria','Beat the boss behind it.']],
way:[['Artaria',934,235,'Boss room']]},

{n:'Wide Beam',group:'Beams',from:'Artaria',to:'Dairon',via:['Cataris'],
give:'Three shots side by side. It also pushes heavy boxes.',open:'Covers and boxes with three dots.',
nudge:"One kind of door shuts when it senses you coming. Now it can't.",
where:'Leave Artaria at the far upper right. Cross Cataris to its shuttle, then restore the power in Dairon.',
steps:[
['Artaria','Go to the far upper right. Turn the cloak on before the sensor door under the hot room, and keep it on until you are through. Ride the elevator.'],
['Cataris','Shoot the wall left of the entrance to find the way on.'],
['Cataris','Turn the first heat switch below the station. Shoot the right wall by the energy station to get out.'],
['Cataris','Cross the lava room and enter the hunting zone. Hide with the cloak, reach the second heat switch and follow the glowing pipe.'],
['Cataris','Cloak through the sensor door and shoot the generator. The lava nearby drains and the blue lifts start working.'],
['Cataris','Ride the blue lifts up to the third switch. Follow its pipe back through the zone.'],
['Cataris','From the upper right station, climb into the drained room and hang on the blue wall to lower the platform. Turn the fourth switch and follow the pipe to the shuttle, top left.'],
['Dairon','It is dark. At each dead end, shoot the floor just ahead of you.'],
['Dairon','Turn on the generator, go back to the huge room and climb. The statue is just left of it.']],
way:[['Artaria',1184,152,'Elevator'],['Cataris',357,41,'Shuttle'],['Dairon',795,216,'Generator'],['Dairon',977,150,'Statue']]},

{n:'Morph Ball',group:'Ball form',from:'Dairon',to:'Cataris',
give:'Roll into small gaps. You can jump in ball form too.',open:'Gaps too low to slide under.',
nudge:'You left wide, covered doors behind you, close to something that hunts.',
where:'Ride the shuttle back to Cataris. The Central Unit is behind doors your new beam opens.',
steps:[
['Dairon','Leave past the EMMI zone. Push the wide boxes out of the way to get back to the shuttle.'],
['Cataris','Push the wide box, then take the shaft in the hunting zone above the station.'],
['Cataris','Break the three-dot cover and destroy the Central Unit.'],
['Cataris','Lure the green EMMI into a long hallway. Break its face plate, switch hallways, then hit the core with a charged shot.']],
way:[['Dairon',1549,68,'Shuttle'],['Cataris',270,95,'Central Unit']]},

{n:'Varia Suit',group:'Suits',from:'Cataris',to:'Artaria',
give:'Heat no longer hurts you. Lava still does.',open:'Hot rooms.',
nudge:'You can fit through small gaps now. One of them leads back to where you started.',
where:'Take the red Teleportal, far left in Cataris, to Artaria. Then look for a heat switch to the upper left.',
steps:[
['Cataris','Leave the hunting zone by the middle left door. Roll into the mouth of the big statue.'],
['Cataris','Above the hot door, shoot the ceiling and wall to reach a station. Take the red Teleportal beside it.'],
['Artaria','Go left through the station, then up to a heat switch.'],
['Artaria','Turn it and run. The rooms above heat up and fall apart, so keep climbing and shoot anything in the way.'],
['Artaria','Break the missile cover at the top. The statue is in the next room.']],
way:[['Cataris',62,217,'Red Teleportal'],['Artaria',357,25,'Statue']]},

{n:'Diffusion Beam',group:'Beams',from:'Artaria',to:'Cataris',boss:'kraid',
give:'Charged shots spread through walls when they hit.',open:'Growth sealed behind a wall.',
nudge:"Heat can't hurt you any more. Think about where it stopped you.",
where:'Go back through the red Teleportal and head for the bottom left of Cataris.',
steps:[
['Cataris','Take the red Teleportal back. From the ammo station, go through the left door.'],
['Cataris','Hop the small lava pool in the very hot room, then follow the caves down. Shoot the dead ends.'],
['Cataris','Fill up at the last stations, press X on the flash at the creature on the door, and beat the boss.'],
['Cataris','Climb the blue strips above the arena, roll through and break the missile cover a little further down. The statue is there.']],
way:[['Cataris',130,352,'Boss room'],['Cataris',200,348,'Statue']]},

{n:'Bomb',group:'Ball form',from:'Cataris',to:'Dairon',
give:'Drop bombs in ball form.',open:'Pink blocks with a ball symbol.',
nudge:'Your charged shots now spread through walls. Try one on the way out.',
where:'Take the purple Teleportal to Dairon. A second generator is in the upper left.',
steps:[
['Cataris','Charge a shot at the growth to the upper right, then at the next one further up. Take the purple Teleportal.'],
['Dairon','Shoot a charged shot down through the floor, then go through the three-dot door into the hot rooms.'],
['Dairon','Cross the hunting zone upward. Draw the EMMI left, then slip past on the right and hide in the small gaps if you need to.'],
['Dairon','Turn on the second generator at the top left. The statue is close to the station up there.']],
way:[['Cataris',299,302,'Purple Teleportal'],['Dairon',549,90,'Second generator'],['Dairon',672,45,'Statue']]},

{n:'Flash Shift',group:'Aeion',from:'Dairon',to:'Burenia',
give:'Dash up to three times in a row, even in mid-air.',open:'Shutters and wide gaps.',
nudge:'Now you can break soft blocks. There is a launcher near where you are.',
where:'Take the upper of the two shuttles on the left side of Dairon. The statue is in the middle of Burenia.',
steps:[
['Dairon','Drop into the room below the station. Roll into the launcher and follow the launchers to the far left. Take the upper of the two shuttles.'],
['Burenia','Follow the path to the station. At the fans, shoot through the floor to find a hidden way down.'],
['Burenia','Keep going down, then right, to the statue.']],
way:[['Dairon',113,360,'Shuttle'],['Burenia',260,410,'Statue']]},

{n:'Speed Booster',group:'Movement',from:'Burenia',to:'Dairon',
give:'Click the left stick while running to break into a sprint. Press down to store a spark, then jump and launch.',open:'Orange blocks with arrows.',
nudge:'You have the tool to pass shutters now. A fast hunter is waiting.',
where:'Go right through Burenia to the lower shuttle. Dairon’s Central Unit is in the lower left.',
steps:[
['Burenia','Go up to the station, then right. Ride the blue ceiling to the shutter and dash across.'],
['Burenia','In the tank room, break the growths on both sides to drain the water. Charge a shot at the blocked alcove by the right door.'],
['Burenia','Take the lower shuttle back.'],
['Dairon','Enter the hunting zone from the lower left. In the big room, take the middle left door and go up.'],
['Dairon','Destroy the Central Unit, then take on the yellow EMMI. Give yourself the longest hallway you can.']],
way:[['Burenia',499,354,'Lower shuttle'],['Dairon',460,404,'Central Unit']]},

{n:'Grapple Beam',group:'Beams',from:'Dairon',to:'Artaria',
give:'Pull blocks and swing from blue points.',open:'Blue triangles on blocks, boxes and doors.',
nudge:'You can break blocks with arrows now. Some were close to the shuttle in the upper right.',
where:'Reach the yellow Teleportal in the upper right of Dairon. The statue is at the top of Artaria.',
steps:[
['Dairon','Go back to the generator room on the upper right side. Break the arrow blocks in the right wall and carry on right.'],
['Dairon','In the room beside the Cataris shuttle, launch through the arrow blocks to reach the yellow Teleportal.'],
['Artaria','In the room to the left, break the arrow blocks in the upper left corner. Store a spark, stand still, jump, then launch right over the gap.'],
['Artaria','Follow the path up and around to the statue.']],
way:[['Dairon',1329,76,'Yellow Teleportal'],['Artaria',724,125,'Statue']]},

{n:'Super Missile',group:'Missiles',from:'Artaria',to:'Ghavoran',boss:'drogyga',via:['Dairon','Ferenia','Burenia'],
give:'Much stronger missiles.',open:'Green mesh covers.',
nudge:'This is a long one. Swing up and see where the elevator goes.',
where:'You pass through Dairon and a new area, then Burenia, to reach a forest at the top of Burenia.',
steps:[
['Artaria','Climb the blue wall by the station and swing across to the elevator up to Dairon.'],
['Dairon','Go up through the hunting zone. Pull the box with the blue triangle away from the elevator on the upper level.'],
['Ferenia','Go up into the big zone and drop through the floor for a story scene. A tough soldier follows.'],
['Ferenia','Sprint against the wind in the turbine room and take the other elevator down.'],
['Dairon','Head for the left side and take the shuttle to Burenia.'],
['Burenia','Sprint through the fan hall. Go up past the Map Station to the boss at the top.'],
['Burenia','After the fight, step into the middle of the room and drop. Climb to the elevator, top right.'],
['Ghavoran','Cross the zone and carry on past the station to a big room with a huge creature.'],
['Ghavoran','Go left, bomb the hidden block in the floor and drop to the statue.']],
way:[['Artaria',584,58,'Elevator'],['Dairon',882,27,'Elevator'],['Ferenia',379,372,'Soldier'],['Ferenia',304,320,'Elevator'],['Burenia',250,72,'Boss room'],['Burenia',331,23,'Elevator'],['Ghavoran',248,324,'Statue']]},

{n:'Plasma Beam',group:'Beams',from:'Ghavoran',to:'Elun',
give:'Shots pass through enemies.',open:'Green light domes.',
nudge:'You saw a cover made of green mesh.',
where:'A shuttle on the right side of Ghavoran leads to a small, sealed area. The statue is at its lower middle.',
steps:[
['Ghavoran','Go up and left to the full recharge station. Break the green mesh above it and roll into the launcher.'],
['Ghavoran','Go right, open the grapple door and ride the shuttle.'],
['Elun','Save at the entrance. At the dead end, bomb the floor.'],
['Elun','Follow the path down and around to the statue.']],
way:[['Ghavoran',512,256,'Shuttle'],['Elun',844,196,'Statue']]},

{n:'Spin Boost',group:'Movement',from:'Elun',to:'Ghavoran',boss:'soldier',
give:'Jump a second time in the air.',open:'High ledges.',
nudge:'Your new beam opens a door in this place. Something is loose, so be ready.',
where:'Finish in Elun, then go back to Ghavoran. The statue is right of the tall central shaft.',
steps:[
['Elun','Go left, up past the ammo station, then right to the green dome. Shoot it open.'],
['Elun','A soldier waits above. Beat it, open the way out and take the shuttle back.'],
['Ghavoran','From the full recharge station, drop down the shaft with blue walls. Climb the room to the left to reach the statue.']],
way:[['Elun',820,82,'Soldier'],['Elun',92,125,'Shuttle'],['Ghavoran',388,168,'Statue']]},

{n:'Ice Missile',group:'Missiles',from:'Ghavoran',to:'Ghavoran',boss:'robot',
give:'Missiles that freeze what they hit.',open:'Burning plants.',
nudge:'You can jump again in the air. That puts the top of the hunting zone in reach.',
where:"Ghavoran's Central Unit is in the upper left.",
steps:[
['Ghavoran','To get out of the statue room, jump left from under the ledge, then right.'],
['Ghavoran','Go back toward the last station and beat the soldier in the next room.'],
['Ghavoran','Climb to the upper part of the hunting zone and destroy the Central Unit.'],
['Ghavoran','The blue EMMI climbs fast. Ride the blue ceiling to pull it after you, drop down, then hit it with a charged shot along the floor.']],
way:[['Ghavoran',462,195,'Soldier'],['Ghavoran',170,99,'Central Unit']]},

{n:'Pulse Radar',group:'Aeion',from:'Ghavoran',to:'Ghavoran',
give:'Scan the room to light up hidden blocks.',open:'Blocks that show no sign at all.',
nudge:'A plant is on fire near the top of the tall shaft.',
where:'The statue is right of the top of the central shaft.',
steps:[
['Ghavoran','Leave the hunting zone by the right door.'],
['Ghavoran','In the tall shaft, freeze the burning plant in the top right.'],
['Ghavoran','In the next room, roll through the bottom left corner and drop to the statue.']],
way:[['Ghavoran',413,74,'Statue']]},

{n:'Storm Missile',group:'Missiles',from:'Ghavoran',to:'Ferenia',boss:'escue',
give:'Lock on to several targets, then fire a volley.',open:'Boxes with five green lights.',
nudge:'Freeze your way to the shuttle on the right. Then use the scan when a room looks empty.',
where:'Ferenia, far lower right.',
steps:[
['Ghavoran','Near the full recharge station, freeze the plant on the door and pull the box. Take the middle right shuttle.'],
['Ferenia','Cross the palace to the station, then take the lower left door through the hunting zone.'],
['Ferenia','At the next station, go lower right to the last tower. Scan to find the hidden blocks.'],
['Ferenia','Drop to the boss door.']],
way:[['Ghavoran',659,134,'Shuttle'],['Ferenia',890,279,'Boss room']]},

{n:'Space Jump',group:'Movement',from:'Ferenia',to:'Ferenia',boss:'twins',
give:'Keep jumping in the air for as long as you like.',open:'Wide gaps, tall rooms and shallow water.',
nudge:'You passed a box with five green lights.',
where:'The statue is in the upper left of Ferenia, near the shuttle.',
steps:[
['Ferenia','Go back up the tower and under the station. Roll into the statue room and hit all five lights with one volley.'],
['Ferenia','Go up and left through the hunting zone to the great hall. Two robot soldiers wait there.'],
['Ferenia','Break the five-light box above the station on the left. The statue is behind it.']],
way:[['Ferenia',492,187,'Great hall'],['Ferenia',343,109,'Statue']]},

{n:'Gravity Suit',group:'Suits',from:'Ferenia',to:'Burenia',via:['Ghavoran'],
give:'Move freely under water. Cold and lava stop hurting.',open:'Deep water, lava and freezing rooms.',
nudge:'Shallow water no longer stops you. A green Teleportal might.',
where:'Use the green Teleportal in Ghavoran. The statue is at the bottom of Burenia, in the middle.',
steps:[
['Ferenia','Take the shuttle back to Ghavoran.'],
['Ghavoran','Roll through the long vent left of the full recharge station. Cross the short water and take the green Teleportal.'],
['Burenia','Drop into the water and cross the big flooded room. Open the green dome on the left.'],
['Burenia','Go down. Clear the growths, then pull the blue triangle out of the wall and keep heading to the lower right.'],
['Burenia','In the largest water room, clear the growths and pull the loose pod. It drops onto the bridge and opens the way left to the statue.']],
way:[['Ghavoran',476,152,'Green Teleportal'],['Burenia',344,684,'Statue']]},

{n:'Screw Attack',group:'Movement',from:'Burenia',to:'Artaria',boss:'z57',via:['Cataris'],
give:'Your Space Jump now hurts what it touches.',open:'Blue blocks with lightning.',
nudge:'Something is wrong back where you started. You are dressed for it now.',
where:'Artaria has frozen over. Fix that in Cataris, then come back by the blue Teleportal.',
steps:[
['Burenia','Go to the station and take the elevator on the right to Artaria.'],
['Artaria','Go right through the ice. A soldier with a shield waits past a red growth.'],
['Artaria','Most doors are frozen shut. Take the lower path to the station, then the elevator to Cataris.'],
['Cataris','Go down through the tall shaft to the lower right station and fill up. Clear the growth and take the launcher to the boss.'],
['Cataris','When the heat is back, go toward the Artaria elevator and carry on right. Take the blue Teleportal.'],
['Artaria','You arrive at the far left. Pull the grapple block, then roll under the crumbling floor to the statue.']],
way:[['Burenia',646,597,'Elevator'],['Artaria',244,347,'Soldier'],['Cataris',517,382,'Boss room'],['Cataris',864,212,'Blue Teleportal'],['Artaria',150,295,'Statue']]},

{n:'Cross Bomb',group:'Ball form',from:'Artaria',to:'Ghavoran',boss:'golzuna',via:['Burenia'],
give:'A blast in four directions. Hold R, then press Y. It can push you over crumbling floor.',open:'Crumbling floors that are too long to cross.',
nudge:'You can spin through ceilings now. Look for lightning on blue blocks.',
where:'The boss is in the upper right of Ghavoran.',
steps:[
['Artaria','Spin up through the ceiling and take the elevator to Burenia.'],
['Burenia','Climb left to the tall shaft. Two robot soldiers wait at the top. Don’t spin into them, it hurts you.'],
['Burenia','Take the green Teleportal to Ghavoran.'],
['Ghavoran','Spin up through the blocks above the water and open the grapple door. The station is behind the lower right door.'],
['Ghavoran','Spin up and right, slide through the tunnel and drop to the boss.']],
way:[['Artaria',68,265,'Elevator'],['Burenia',385,460,'Robot soldiers'],['Burenia',279,466,'Green Teleportal'],['Ghavoran',537,77,'Boss room']]},

{n:'Wave Beam',group:'Beams',from:'Ghavoran',to:'Ferenia',via:['Hanubia'],
give:'Shots go straight through walls.',open:'Purple light domes, and growth deep inside a wall.',
nudge:'The floor used to crumble before you could cross it. Try your new bomb.',
where:'Go to the surface, then take its elevator down to Ferenia. The Central Unit is in the upper right.',
steps:[
['Ghavoran','Use the new bomb to push yourself over the crumbling floors. Go up and right to the shuttle.'],
['Hanubia','Go right to the station, then take the lower right door.'],
['Hanubia','Spin past the creature, roll in and clear the tunnels with cross bombs. Take the elevator down.'],
['Ferenia','Cross the freezing rooms to the hunting zone. The Central Unit is at the far right.'],
['Ferenia','Clear the growths with charged shots and dash over the two floor plates.'],
['Ferenia','The purple EMMI can spot you through walls. Break its face plate, then finish it with a charged shot.']],
way:[['Ghavoran',703,45,'Shuttle'],['Hanubia',471,220,'Elevator'],['Ferenia',994,65,'Central Unit']]},

{n:'Power Bomb',group:'Ball form',from:'Ferenia',to:'Hanubia',boss:'red',
give:'A blast that fills the room. Hold R to charge it, then press Y.',open:'Orange blocks with a big blast.',
nudge:'One last zone. This time you can’t hide.',
where:'Hanubia, in the hunting zone on the right.',
steps:[
['Ferenia','Leave by the upper left of the zone, save, and take the elevator up.'],
['Hanubia','Shoot the purple dome open and go through the archway into the zone.'],
['Hanubia','Go to the lower right. The last EMMI will catch you. Press X on the flash. The timing is kinder than before.'],
['Hanubia','Then beat the soldier that follows.']],
way:[['Ferenia',669,25,'Elevator'],['Hanubia',637,186,'Last fight here']]},

{n:'The end',group:'',from:'Hanubia',to:'Itorash',boss:'raven',via:['Hanubia'],end:1,
give:'',open:'',
nudge:'You have everything the story gives you. Pick up any items you want first, then go.',
where:'Leave Hanubia by the capsule in the upper right.',
steps:[
['Hanubia','Break out of the zone with a Power Bomb, then go back to the station and save.'],
['Hanubia','Go through the left door. Break the cracked hall with a Power Bomb and climb.'],
['Hanubia','Beat the golden soldier at the top right and take the capsule.'],
['Itorash','Break the glowing generator with a Power Bomb. Ride the lift to the station and save.'],
['Itorash','Step forward for the final fight.'],
['Itorash','Afterwards you have about three minutes to reach your ship. Shoot what blocks you and keep moving.']],
way:[['Hanubia',515,29,'Golden soldier'],['Hanubia',576,32,'Capsule']]}
];
