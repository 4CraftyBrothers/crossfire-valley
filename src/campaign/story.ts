import type { Faction } from './factions';

/** The cast. Original characters; portraits are initials until the art pass. */
export const SPEAKERS = {
  kerrow: { name: 'Sgt. Ada Kerrow', role: 'Your adjutant', side: 'red', initials: 'AK' },
  hallam: { name: 'Col. Rook Hallam', role: 'Red command', side: 'red', initials: 'RH' },
  orlen: { name: 'Gen. Vass Orlen', role: 'Blue high command', side: 'blue', initials: 'VO' },
  grey: { name: 'Maj. Tamsin Grey', role: 'Blue field commander', side: 'blue', initials: 'TG' },
  maren: { name: 'Dr. Ilse Maren', role: 'Blue engineer, builder of the Foundries', side: 'blue', initials: 'IM' },
  draeg: { name: 'Mar. Corvin Draeg', role: 'Red renegade', side: 'red', initials: 'CD' },
  sarn: { name: 'Dir. Odile Sarn', role: 'Head of the Violet Compact', side: 'violet', initials: 'OS' },
  vale: { name: 'Capt. Jory Vale', role: 'Compact field captain', side: 'violet', initials: 'JV' },
  kade: { name: 'Cdre. Idris Kade', role: 'Blue coastal fleet', side: 'blue', initials: 'IK' },
} as const satisfies Record<string, { name: string; role: string; side: Faction; initials: string }>;

export type SpeakerId = keyof typeof SPEAKERS;

export interface StoryLine {
  who: SpeakerId;
  text: string;
}

export interface MissionStory {
  /** Shown on the briefing card. */
  before: StoryLine[];
  /** Shown on the results card after a win. */
  after: StoryLine[];
}

const l = (who: SpeakerId, text: string): StoryLine => ({ who, text });

/** Book I dialogue, by mission index. */
export const STORY: MissionStory[] = [
  // ----- Act I — The Valley -----
  {
    before: [
      l('kerrow', "Welcome to the valley, Commander. Sergeant Kerrow, your adjutant. I keep the coffee hot and the maps dry."),
      l('hallam', 'Blue scouts crossed the border at dawn. Send them home. Politely, if possible.'),
      l('kerrow', "It won't be possible."),
    ],
    after: [
      l('kerrow', 'Two scouts fewer and a city on our books. Not a bad first day.'),
      l('grey', 'Red has a new commander. Noted.'),
    ],
  },
  {
    before: [
      l('hallam', "The factories here are ours to use. Build what you need, but spend like it's your own money."),
      l('kerrow', "It isn't our money, sir."),
      l('hallam', "Then spend like it's mine."),
    ],
    after: [
      l('orlen', 'A factory skirmish. Major Grey, remind me why I am being told about this.'),
      l('grey', 'Because they won it, General.'),
    ],
  },
  {
    before: [
      l('kerrow', "Bad news: Blue's counterattack is coming straight at us, and the factories are behind their lines."),
      l('kerrow', 'Good news: the forests are on our side. Dig in and hold until relief arrives on day 6.'),
    ],
    after: [
      l('hallam', "Relief column's through. You held. I'll put that in writing."),
      l('kerrow', 'He never puts anything in writing.'),
    ],
  },
  {
    before: [
      l('grey', 'Thunder Ridge has two passes, and I have guns on both. Come ahead, Red.'),
      l('kerrow', "She isn't bluffing. Artillery can't fire after moving, or at anything right beside it. Get close, fast."),
    ],
    after: [
      l('grey', 'Pulling back from the ridge. Well fought.'),
      l('kerrow', 'Did the enemy commander just compliment us?'),
    ],
  },
  {
    before: [
      l('hallam', 'The towns on those plains are unclaimed. Whoever holds eight of them pays the bills this winter.'),
      l('kerrow', "Recon is fast but can't capture. Infantry does the paperwork."),
    ],
    after: [
      l('kerrow', 'Eight flags up. The tax office is thrilled.'),
      l('orlen', 'Towns! They are fighting over towns. Buy them back, Major.'),
    ],
  },
  {
    before: [
      l('kerrow', 'Rotor noise over the ridge. Blue has gunships.'),
      l('hallam', 'Anti-air to the front. And you have a helicopter of your own now, Commander. Try not to scratch it.'),
    ],
    after: [
      l('kerrow', 'Skies are clear. The pilots want a bigger hangar.'),
      l('hallam', 'The pilots always want a bigger hangar.'),
    ],
  },
  {
    before: [
      l('grey', 'Heavy armor is rolling. I would advise your infantry to seek other employment.'),
      l('kerrow', 'Heavies are slow and pricey. Soften them with artillery, then finish them with bazookas.'),
    ],
    after: [
      l('orlen', 'Sixteen thousand a tank, Major. Sixteen thousand!'),
      l('grey', 'They were very good tanks, General.'),
    ],
  },
  {
    before: [
      l('kerrow', "Fog's in, and the forest is full of something. Scouts first. We don't shoot what we can't see."),
      l('hallam', "And they can't shoot what they can't see. Remember that too."),
    ],
    after: [
      l('kerrow', 'Valley clear. I only jumped twice.'),
      l('grey', "Their scouting has improved. Mine hasn't."),
    ],
  },
  {
    before: [
      l('hallam', 'Two bridges, and Blue waiting on the far bank. One unit on a bridge stops a whole column, so move fast.'),
      l('kerrow', 'Our helicopter can hop the river. Their anti-air is waiting for exactly that.'),
    ],
    after: [
      l('kerrow', "We're across. The engineers are painting the bridges red. Literally."),
      l('orlen', 'Who authorised them to cross the river?'),
      l('grey', "Nobody, General. That's rather the point."),
    ],
  },
  {
    before: [
      l('hallam', 'Strike team only. No factories, no reinforcements, and their cities feed them every turn you wait.'),
      l('kerrow', "So we don't wait. Stay in the dark and run for the HQ."),
    ],
    after: [
      l('kerrow', "HQ taken before breakfast. Blue's sector command is very confused."),
      l('grey', 'I would like to know how a whole strike team walked past my pickets.'),
    ],
  },
  {
    before: [
      l('kerrow', 'Blue has more money, more ground, and every toy in the catalogue.'),
      l('hallam', "And we have a commander on a winning streak. Take the towns early, and keep that heavy tank off your factories."),
    ],
    after: [
      l('hallam', 'The valley road is open. One more push.'),
      l('orlen', "Major Grey. Hold Crossfire Valley. I don't care what it costs."),
      l('grey', 'Understood, General. It will cost a great deal.'),
    ],
  },
  {
    before: [
      l('kerrow', 'This is it, Commander. The whole valley, fog to the ridgelines, and a war chest three times ours.'),
      l('grey', 'No tricks today, Red. Just you, me, and the valley.'),
      l('hallam', 'Whatever happens out there today, Commander, it has been an honour.'),
    ],
    after: [
      l('kerrow', "The valley's ours. The flag goes up over the old HQ tonight."),
      l('hallam', 'Well done. Now we take the war to them.'),
      l('grey', "Withdrawing across the rivers. This isn't over."),
    ],
  },

  // ----- Act II — Counteroffensive -----
  {
    before: [
      l('hallam', "Two rivers, four bridges, towns on the far bank. Blue is richer, so we out-grab them. Hold nine buildings."),
      l('kerrow', 'Recon to the bridges first. Infantry right behind.'),
    ],
    after: [
      l('kerrow', 'Nine flags on the far bank. The front just moved a whole river.'),
      l('orlen', 'Then build a new front, Major!'),
    ],
  },
  {
    before: [
      l('kerrow', 'Our forward column is cut off in the old citadel. Two gaps in the mountains, and fog everywhere.'),
      l('hallam', 'No relief until day 7. Plug the gaps. A bazooka in a pass is worth three in the open.'),
    ],
    after: [
      l('kerrow', "Day 7, and the gates are still ours. The column's walking out."),
      l('grey', 'A good position, well held. I should have taken it first.'),
    ],
  },
  {
    before: [
      l('kerrow', "Nothing left here to capture and nothing to build. Just what we marched in with."),
      l('hallam', 'Then every trade counts. Finish wounded units; a unit at half health hits at half strength.'),
    ],
    after: [
      l('kerrow', 'Last Blue unit down. The field is quiet.'),
      l('grey', 'An expensive afternoon, for both of us.'),
    ],
  },
  {
    before: [
      l('hallam', 'Blue gunships are raiding our supply lines from a forward airfield. Shut it down.'),
      l('kerrow', 'Anti-air to the front, and more of it as the money comes in.'),
    ],
    after: [
      l('kerrow', "The airfield's quiet. Their pilots left the kettle on."),
      l('orlen', 'Those helicopters were a gift from the Treasury, Major.'),
      l('grey', 'Then the Treasury may send a sympathy card.'),
    ],
  },
  {
    before: [
      l('kerrow', 'Fog, snow, and Blue holding more towns than we do.'),
      l('hallam', 'This is the grind. Scout, spread out, grab every town, and hold the forests.'),
    ],
    after: [
      l('kerrow', 'Spring came early, sir. So did our flags.'),
      l('hallam', "Their citadel is next. Rest the troops."),
    ],
  },
  {
    before: [
      l('grey', "Walls, guns, and everything we have left. You'll have earned it if you take it."),
      l('hallam', 'Screen the gunships, out-range the guns, bazookas on the armor. Keep one foot soldier alive for the HQ.'),
      l('kerrow', 'This could end the war, Commander.'),
    ],
    after: [
      l('kerrow', 'The citadel has fallen. Blue high command... was not in it.'),
      l('hallam', "Orlen fled to the coast with what's left of their army. It isn't over."),
    ],
  },

  // ----- Act III — Endgame -----
  {
    before: [
      l('kerrow', "Blue's remnants are dug in along the coast. The front runs the whole width of the map."),
      l('hallam', "You can't be strong everywhere. Pick a wing and hit it."),
    ],
    after: [
      l('kerrow', 'Coast road open. You can smell the sea from here.'),
      l('orlen', 'Every soldier to the hill town. Every one!'),
    ],
  },
  {
    before: [
      l('kerrow', 'A walled town with one gate and farms all around. Hold eight buildings and the province is ours.'),
      l('grey', "I'll be trying the same thing, Commander. Let's see who's quicker."),
    ],
    after: [
      l('grey', "The hill is yours. I'm running out of hills."),
      l('kerrow', "She's running out of army, too."),
    ],
  },
  {
    before: [
      l('kerrow', 'A crossroads town at dusk. Small map, fast roads, contact by turn two.'),
      l('hallam', 'Blue has twice our money. Hold the centre city and trade only from cover.'),
    ],
    after: [
      l('kerrow', 'Crossroads held. That was the last road to their capital.'),
      l('grey', 'General, we should talk terms.'),
      l('orlen', 'We should talk about your replacement, Major.'),
    ],
  },
  {
    before: [
      l('hallam', 'One bridge to the peninsula, and the whole Blue army on the far bank. The relief fleet arrives on day 9.'),
      l('kerrow', 'Bazookas and anti-air on the bridge, artillery behind. And this time we can build.'),
    ],
    after: [
      l('kerrow', 'Day 9, and sails on the horizon. The bridge held.'),
      l('orlen', 'Throw everything at them, Grey!'),
      l('grey', 'I did, General. That was everything.'),
    ],
  },
  {
    before: [
      l('kerrow', 'Blue reached the river country first, with three times our money.'),
      l('hallam', 'Then out-run them. Recon to the far bridges, infantry to the island. Ten buildings.'),
    ],
    after: [
      l('kerrow', "Ten flags. Their treasury is buying nothing now but maps of the retreat."),
      l('grey', "Orlen is back in the capital. He won't surrender. I'm sorry, Commander."),
    ],
  },
  {
    before: [
      l('kerrow', 'One road through the mountains, a factory on each flank, and the last Blue army in the field.'),
      l('hallam', 'Mountains stop tanks, not infantry or gunships. Grind them down, then choose your way in.'),
      l('orlen', 'You will never take this city!'),
    ],
    after: [
      l('grey', 'General Orlen has... left. On behalf of Blue, I surrender the capital.'),
      l('hallam', "Accepted. It's over, Commander. Go home."),
      l('kerrow', "I'll put the coffee on."),
    ],
  },

  // ===== Book II — Skies and Seas =====
  // ----- Act I — Landfall -----
  {
    before: [
      l('hallam', 'Commodore Kade kept Blue’s navy out of the surrender. He has taken the islands off the Sapphire Coast.'),
      l('kerrow', 'Our troops can’t swim, sir.'),
      l('hallam', 'That is what the Skylift is for.'),
    ],
    after: [
      l('kerrow', 'First island’s ours. The Skylift pilots want the afternoon off.'),
      l('kade', 'A few soldiers on a rock. Let them have it. For now.'),
    ],
  },
  {
    before: [
      l('grey', 'Commander. Major Grey, formerly of Blue. Kade doesn’t speak for us, and I know this coast.'),
      l('hallam', 'She’s with us now. Barges carry your armour across; the shore is where you land.'),
      l('kerrow', 'And Kade’s artillery is exactly where the shore is.'),
    ],
    after: [
      l('grey', 'Beachhead secured. Kade will be furious.'),
      l('kade', 'A traitor and a barge. Is that the best Red can manage?'),
    ],
  },
  {
    before: [
      l('kerrow', 'Oil country. Refineries pay double, and you can upgrade them to pay even more.'),
      l('hallam', 'Money buys ships. Take the refineries before Kade’s men do.'),
    ],
    after: [
      l('kerrow', 'The pumps are running and the money’s flowing.'),
      l('kade', 'Enjoy the oil, Red. You will still need a navy to use it.'),
    ],
  },
  {
    before: [
      l('hallam', 'We have a port now. Build a navy, Commander. Start small.'),
      l('grey', 'Kade drills rigs everywhere. Only a Cutter can claim one, and they pay well.'),
    ],
    after: [
      l('kerrow', 'Two rigs, one road, and a harbour full of our ships.'),
      l('kade', 'A harbour is a target, Red. I have plenty of targets.'),
    ],
  },

  // ----- Act II — Open Water -----
  {
    before: [
      l('kerrow', 'Nothing but water between us and them. Neither army can walk across.'),
      l('hallam', 'Then the rigs decide it. Hold ten buildings, and whoever rules the sea gets there first.'),
    ],
    after: [
      l('grey', 'The sea lanes are ours. Kade’s supply ships will have to go the long way round.'),
      l('kade', 'I am the long way round.'),
    ],
  },
  {
    before: [
      l('grey', 'Kade has tanks you can’t see. Stealth hulls. I only heard rumours until now.'),
      l('kerrow', 'Lovely. Scouts first, pairs only, and nobody wanders into the reeds alone.'),
    ],
    after: [
      l('kerrow', 'Two ghosts found and finished. The infantry are very pleased with themselves.'),
      l('kade', 'Invisible is not the same as invincible. Noted.'),
    ],
  },
  {
    before: [
      l('hallam', 'Kade’s fleet is at sea, subs in front. You can’t hit what you can’t find.'),
      l('grey', 'Frigates hear submarines. Keep one next to anything you care about.'),
    ],
    after: [
      l('kerrow', 'His fleet is on the bottom. The fish have new neighbours.'),
      l('kade', 'Ships can be rebuilt, Commander. Can your nerve?'),
    ],
  },
  {
    before: [
      l('kerrow', 'Our west-shore garrison is cut off, and Kade has bombers in the air.'),
      l('hallam', 'Anti-air on the approaches, turrets on the gaps. Hold until day 8.'),
    ],
    after: [
      l('kerrow', 'Day 8, and the garrison is still standing. Relief is landing now.'),
      l('grey', 'Kade will be back with more. He always has more.'),
    ],
  },
  {
    before: [
      l('kerrow', 'Kade’s bombers are hitting our supply lines from two airbases in the north.'),
      l('hallam', 'Build fighters. Only fighters knock planes out of the sky; anti-air keeps them honest.'),
    ],
    after: [
      l('kerrow', 'The sky is clear. The fighter pilots are insufferable now.'),
      l('kade', 'Planes are cheap. Pilots who know this coast are not.'),
    ],
  },

  // ----- Act III — The Anchorage -----
  {
    before: [
      l('grey', 'Kade’s coast is lined with turrets. They reach five tiles and patch themselves up.'),
      l('hallam', 'Then outrange them. Cruisers from the sea, rockets from the land.'),
    ],
    after: [
      l('kerrow', 'The guns are silent and the beaches are open.'),
      l('kade', 'You took my guns. You will never take my anchorage.'),
    ],
  },
  {
    before: [
      l('hallam', 'Kade holds everything east of the narrows. One bridge crosses, and it splits the sea in two.'),
      l('grey', 'Ships can’t pass under that bridge. Whoever holds it holds the land war.'),
    ],
    after: [
      l('grey', 'The narrows are ours. Kade has run out of room to retreat.'),
      l('kade', 'Then I will stop retreating.'),
    ],
  },
  {
    before: [
      l('kerrow', 'This is it: Kade’s whole fleet, every turret he has, and his last airbase.'),
      l('grey', 'Take the anchorage and the coast war ends. I would very much like to see his face.'),
      l('kade', 'Come, then. The sea has room for all of you.'),
    ],
    after: [
      l('grey', 'Kade has struck his colours. The coast is free.'),
      l('hallam', 'Well done, Commander. Again.'),
      l('kerrow', 'Coffee? Coffee.'),
    ],
  },

  // ----- Bonus -----
  {
    before: [
      l('kerrow', 'No war this time, Commander. An archipelago, a full treasury, and every toy in the catalogue.'),
      l('hallam', 'Enjoy it. Try not to sink anything expensive.'),
    ],
    after: [l('kerrow', 'That was the most fun I’ve had with a budget.')],
  },

  // ===== Book III — Ash and Ore =====
  // ----- Act I — The Ashlands -----
  {
    before: [
      l('grey', 'New uniform, Commander. It’s blue. You’ll get used to it.'),
      l('grey', 'Marshal Draeg of Red refused the peace. He holds the Ashlands, and it’s our border he’s sitting on.'),
      l('kerrow', 'Colonel Hallam sent me along. He says Draeg is Red’s mistake, so Red should help fix it.'),
    ],
    after: [
      l('kerrow', 'Outpost taken. The Striders didn’t even slow down for the mountain.'),
      l('draeg', 'So Blue sends a hired hand from the other side. Good. I was bored.'),
    ],
  },
  {
    before: [
      l('grey', 'Draeg’s people like a wall. This one has a column parked nose to tail behind it.'),
      l('kerrow', 'That’s very tidy of them. The Rail Tank crews are grinning.'),
    ],
    after: [
      l('kerrow', 'One shell, two holes. I’ve asked them to stop keeping score.'),
      l('draeg', 'Spread the column out next time. Do I have to say it?'),
    ],
  },
  {
    before: [
      l('kerrow', 'Red salvage company on the flats, picking over wrecks from the last war.'),
      l('grey', 'We have two Magpies. Let the guns do the hard part and let them do the rest.'),
    ],
    after: [
      l('kerrow', 'Field’s clear. One of the Magpies brought back a hubcap.'),
      l('maren', 'That hubcap is off a tracked works! Commander, Draeg is building Foundries. My Foundries.'),
    ],
  },
  {
    before: [
      l('maren', 'Dr. Maren, engineering. I designed the thing Draeg has stolen. I’d like it back.'),
      l('grey', 'First we need a base. The old kilns still run, and there’s a factory you can use.'),
    ],
    after: [
      l('maren', 'The kilns will do nicely. Give me a month and I’ll give you something with tracks.'),
      l('draeg', 'Keep the kilns. I have a mountain of ore and all the time in the world.'),
    ],
  },
  // ----- Act II — Walking Factories -----
  {
    before: [
      l('grey', 'Draeg has come down off the ridge with a proper army. So have we.'),
      l('kerrow', 'Two factories each and nowhere to hide. Refineries first, Commander?'),
    ],
    after: [
      l('grey', 'The ridge is ours. That was as fair a fight as he’ll ever offer us.'),
      l('draeg', 'Fair is for people who can’t afford better.'),
    ],
  },
  {
    before: [
      l('kerrow', 'Kade’s old Stealth Tanks. Draeg bought the lot. Three of them, out in that fog.'),
      l('maren', 'Take the Jammer. It can’t shoot, but nothing stays hidden near it.'),
    ],
    after: [
      l('kerrow', 'Three ghosts, no surprises. I could get used to that.'),
      l('maren', 'The relay had his orders in it. I know where the ore is going.'),
    ],
  },
  {
    before: [
      l('maren', 'Here she is, Commander. A factory you can drive. Please don’t scratch her.'),
      l('grey', 'Draeg has one out here as well. Lose ours and we go home. Same for him.'),
    ],
    after: [
      l('maren', 'You brought her back! And his is scrap. I have mixed feelings about that.'),
      l('draeg', 'One Foundry. I have a yard full of them.'),
    ],
  },
  {
    before: [
      l('kerrow', 'Road’s closed behind us. And in front of us. Draeg’s got both ends.'),
      l('maren', 'She’s sitting on ore, at least. She can build while you hold.'),
      l('grey', 'I’m coming with everything I have. Give me until day 9.'),
    ],
    after: [
      l('grey', 'You held. I’ve never been so glad to see a traffic jam.'),
      l('draeg', 'She drove through the night for you. Interesting.'),
    ],
  },
  {
    before: [
      l('maren', 'Seven deposits, and Draeg sent two Foundries to dig them out.'),
      l('kerrow', 'Two against one. We’ve had worse. When have we had worse?'),
    ],
    after: [
      l('maren', 'Both of them, gone. That’s the last of his field works.'),
      l('draeg', 'Then come to the Forge and see where they’re born.'),
    ],
  },
  // ----- Act III — The Forge -----
  {
    before: [
      l('grey', 'Draeg’s wall. Concrete, guns, and mountains at each end.'),
      l('kerrow', 'Striders don’t care about mountains. Magpies don’t care about walls.'),
    ],
    after: [
      l('kerrow', 'Wall’s down. Well, it has a door in it now. Several doors.'),
      l('draeg', 'Walls only buy time. I’ve had enough of it.'),
    ],
  },
  {
    before: [
      l('maren', 'Volcanoes, all along the line. Nothing flies over that and lives.'),
      l('grey', 'Two gaps, then. He’ll be watching both, and we won’t see him doing it.'),
    ],
    after: [
      l('kerrow', 'Through, and only slightly on fire.'),
      l('draeg', 'You’re close enough to hear it now. That’s the Forge.'),
    ],
  },
  {
    before: [
      l('grey', 'This is where it ends. His headquarters is up the road, his Foundries are in the corner.'),
      l('maren', 'Break either and he’s finished. I’d rather you broke the Foundries. Closure.'),
      l('draeg', 'I built more in a year than Red and Blue did in ten. Come and take it.'),
    ],
    after: [
      l('draeg', 'Put the fires out, then. It was good work. All of it.'),
      l('grey', 'Red wants him back for trial. Hallam says he’ll come and sign for him personally.'),
      l('kerrow', 'Two armies on the same side of a table. I’ll make the coffee.'),
    ],
  },
  // ----- Bonus -----
  {
    before: [
      l('maren', 'A disused quarry, unlimited funds and no safety inspector. Purely for research, you understand.'),
      l('grey', 'I didn’t see any of this. Have fun, Commander.'),
    ],
    after: [
      l('maren', 'Wonderful data. Please never do that near a town.'),
    ],
  },

  // ===== Book IV — The Third Flag =====
  // ----- Act I — Strange Colours -----
  {
    before: [
      l('kerrow', 'Column on the southern border, Commander. Violet flags. I’ve looked it up and there’s no such country.'),
      l('hallam', 'No country. A company. Stop them first and read their paperwork after.'),
    ],
    after: [
      l('kerrow', 'Their trucks had an invoice in the glovebox. It’s made out to General Orlen.'),
      l('vale', 'Captain Vale, Violet Compact. Consider that a sample of our services.'),
    ],
  },
  {
    before: [
      l('grey', 'Orlen, Kade, Draeg. The same people paid for all three. Our wars had an accountant.'),
      l('hallam', 'And now they’re buying towns outright. Get there before the cheque clears.'),
    ],
    after: [
      l('kerrow', 'Nine towns still flying their own flag. The mayors send their regards and one cake.'),
      l('sarn', 'You’re expensive to compete with, Commander. I do respect that.'),
    ],
  },
  {
    before: [
      l('kade', 'Parole suits me. Your Colonel asked what I know about the Compact’s depot. I know the way in.'),
      l('kerrow', 'Two of his old Stealth Tanks, too. We’ve painted over the anchor.'),
    ],
    after: [
      l('kade', 'In and out before the kettle boiled. I taught them badly, I see.'),
      l('vale', 'Who told you about the depot? Never mind. I can hear him being smug from here.'),
    ],
  },
  {
    before: [
      l('grey', 'Their squadron is out and the bridge is wide open. We can’t lose either.'),
      l('kade', 'Submarine in front. It’s always in front. Frigates, Commander.'),
    ],
    after: [
      l('kerrow', 'Bridge held, harbour held, and the fish are having a very strange week.'),
      l('sarn', 'Captain Vale, please stop sinking the assets.'),
    ],
  },
  // ----- Act II — The Compact -----
  {
    before: [
      l('hallam', 'They want this junction. They’re coming from every corner of the map to get it.'),
      l('kerrow', 'Ten days. I’ve counted the coffee. We can do ten days.'),
    ],
    after: [
      l('hallam', 'Ten days. I’ve seen forts fall in two. Get some sleep, Commander.'),
      l('vale', 'I said it would take a week. I’ll be explaining that to the Director.'),
    ],
  },
  {
    before: [
      l('kade', 'Oil, Commander. The Compact floats on it. Take four rigs and watch what happens to their credit.'),
      l('hallam', 'He’s enjoying this far too much.'),
    ],
    after: [
      l('kade', 'Dry tanks from here to the horizon. I should have changed sides years ago.'),
      l('sarn', 'There are other seas, Commodore. There were other commodores, too.'),
    ],
  },
  {
    before: [
      l('maren', 'Their research district. Half my stolen drawings are in there, and most of their Stealth Tanks.'),
      l('grey', 'Everybody hiding from everybody. Keep a Jammer alive and shoot second.'),
    ],
    after: [
      l('maren', 'I found my drawings. They’d corrected my spelling.'),
      l('vale', 'You went through the hedge maze. Nobody goes through the hedge maze.'),
    ],
  },
  {
    before: [
      l('maren', 'Two Foundries each, and enough ore to build a city. This one is personal.'),
      l('kerrow', 'She’s named ours. Please bring back Gertrude and Little Gertrude.'),
    ],
    after: [
      l('maren', 'Both home, not a dent. Well. A few dents. She’s earned them.'),
      l('sarn', 'That was a third of our heavy industry. I think I’d better take over from here.'),
    ],
  },
  // ----- Act III — The Exchange -----
  {
    before: [
      l('grey', 'Volcanoes, water, one little bridge. The ground hardly matters. Win the sky.'),
      l('kerrow', 'The fighter pilots have asked me to say they are, and I quote, ready to be admired.'),
    ],
    after: [
      l('kerrow', 'Sky’s ours. The pilots are now impossible to live with.'),
      l('vale', 'I’ve told the Director we should settle. She told me to update my records.'),
    ],
  },
  {
    before: [
      l('hallam', 'Coast road and bay at once. Grey has the ships, I have the road, you have both of us.'),
      l('grey', 'Red and Blue on one map, all pointing the same way. I never thought I’d see it.'),
    ],
    after: [
      l('hallam', 'Southern yard’s down. Good work. Both of you. All of you. You know what I mean.'),
      l('grey', 'He practised that.'),
    ],
  },
  {
    before: [
      l('kerrow', 'The Exchange. Every bullet we’ve ever dodged was paid for in that building.'),
      l('sarn', 'It’s only business, Commander. It always was. The wars were going to happen anyway.'),
      l('hallam', 'Then she won’t mind if we close the office.'),
    ],
    after: [
      l('kerrow', 'We’re in. There’s a ledger here with all our names in it. Mine’s cheap. I’m a bit hurt.'),
      l('vale', 'Captain Vale, formerly of the Compact. I’d like to talk about that settlement now.'),
    ],
  },
  {
    before: [
      l('vale', 'She’s pulled everything back to head office. Two Foundries on the lawn. She really liked that lawn.'),
      l('grey', 'Red on your left, Blue on your right. Say the word, Commander.'),
      l('sarn', 'You could have been so well paid.'),
    ],
    after: [
      l('sarn', 'Very well. Close the books. I would have liked one more quarter.'),
      l('hallam', 'That’s the last flag down. Go home, Commander. I mean it this time.'),
      l('kerrow', 'Table for six, sir. I’ve already put the coffee on.'),
    ],
  },
  // ----- Bonus -----
  {
    before: [
      l('vale', 'New management. We do logistics now. Mostly. We’d like a friendly match, equal sides, for charity.'),
      l('kerrow', 'I’ve booked the field, the bay and a brass band.'),
    ],
    after: [
      l('kerrow', 'Good game, everyone. Hands shaken, nothing important on fire. Same time next year?'),
    ],
  },
];
