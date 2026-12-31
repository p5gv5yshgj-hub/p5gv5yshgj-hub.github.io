import json
ST="High-quality stylized 3D render in the style of a premium mobile game, chunky rounded forms, soft hand-painted textures, vivid saturated colours, crisp rim light, strong readable silhouette."
GR="One single object, centred, fully visible with a small margin. The background is one completely flat uniform pure green, no floor, no shadow, no text, no letters, no people."
BL="One single effect, centred, fully visible with a margin on all sides. The background is completely flat pure black, no floor, no text, no letters, no people."
F=[('lore',"a small rusty iron mine cart heaped with shiny black coal, seen from the front and slightly above, rolling towards the viewer, sparks at the wheels",GR),
('brocken',"a big heavy lump of shiny black coal rock with glowing orange cracks",GR),
('hufeisen',"a huge heavy steel horseshoe with nail holes, open side down, battered shiny metal",GR),
('haken',"a heavy iron crane hook hanging on a short thick straight vertical chain, chain at the top, hook at the bottom",GR),
('kristall',"a cluster of three sharp violet and pink crystal spikes shooting up out of the ground, glowing inside",GR),
('taube',"a grey homing pigeon flying to the right in side view, wings spread up, determined funny face",GR),
('kanari',"a small bright yellow canary flying to the right in side view, wings spread, cheeky face",GR),
('karte',"one single playing card, white with a big red heart in the middle, slightly tilted, thick card",GR),
('suppe',"a brown clay bowl full of yellow pea soup with sausage slices and a little steam",GR),
('lampe',"a brass miner's safety lamp with a glowing warm flame inside",GR),
('brikett',"one rectangular black coal briquette with rounded edges",GR),
('flasche',"a small round glass medicine bottle with glowing red liquid and a cork",GR),
('note',"one single thick shiny golden musical eighth note",GR),
('knall',"a big cartoon explosion, bright yellow-white core, orange fire balls around it, chunky puffs and flying sparks",BL),
('feuer',"one tall chunky cartoon flame, yellow core, orange and red edges, flat base at the bottom",BL),
('gas',"a round fluffy cloud of toxic yellow-green mine gas, soft puffs, slightly glowing",BL),
('dampf',"a round fluffy burst of thick white steam, chunky soft puffs",BL),
('wasser',"a big turquoise water splash erupting upwards, crown shape, foam and flying drops",BL),
('eisen',"a glowing ball of molten iron with bright yellow core and orange dripping edge, sparks",BL),
('heilung',"a swirl of glowing green light with small green hearts and sparkles rising upwards",BL),
('schild',"a perfectly round transparent bubble shield made of glowing light blue energy, bright thin rim, almost empty dark centre, seen from the front",BL),
('treffer',"a bright white and yellow comic impact star flash with short sharp rays and sparks",BL)]
SZ="Same two characters as in image 1 and image 2: identical faces, headgear, clothes, colours and proportions with big heads, identical premium 3D rendered mobile game style. A dynamic wide action splash scene showing both together: "
SE=" Close-up action framing, both faces clearly visible, dramatic diagonal composition, motion lines, bright saturated colours, strong rim light. Exactly two characters. No text, no letters."
r=lambda k:f"kr_{ {'oma':'oma2','steiger':'steiger2','doktor':'doktor2'}.get(k,k)}_00001_.png"
D=[('schlagwetter','steiger','schmelzer',"the foreman throws his glowing mine lamp while the bearded smelter flings molten iron, behind them a huge yellow-green gas explosion in a mine tunnel"),
('lore','hauer','pferd',"the moustached miner rides a coal-filled mine cart cheering with his pickaxe raised, the brown pit pony gallops in front pulling the cart, sparks, mine tunnel"),
('klatsch','oma','wasch',"the grandma with her ladle and the washerwoman with her wet cloth stand back to back with crossed arms and fierce smiles inside a glowing blue bubble shield, cosy miners' kitchen with steaming coffee cups"),
('walzer','tauben','kalle',"the accordion player plays with full energy while the pigeon keeper conducts, a swarm of grey pigeons bursts out over them, golden musical notes, purple stage light"),
('gedeck','wirt','boxer',"the innkeeper slams two foaming beer mugs on the bar while the boxer throws a mighty punch towards the viewer with his red glove, beer splashing, old pub"),
('lunge','amboss','doktor',"the doctor in the white coat holds a small red smoking bottle under the nose of the huge red-bearded blacksmith, who jumps back to life roaring with his hammer raised, green healing glow"),
('dampf','heinz','karl',"the shirtless stoker shovels blazing coal into a roaring furnace while the old man holds up a brass cage with a yellow canary, white steam and orange fire everywhere"),
('garten','gustav','siggi',"the gardener holds a giant green cabbage like a shield while the card player throws a fan of playing cards forward, sunny allotment garden with a small wooden hut")]
L=[{"n":"kf_"+k,"t":f"{d}. {ST} {b}","s":7000+i,"w":640,"h":640} for i,(k,d,b) in enumerate(F)]
L+=[{"n":"kd_"+k,"t":SZ+t+"."+SE,"s":7100+i,"w":1216,"h":640,"ref":[r(a),r(b)]} for i,(k,a,b,t) in enumerate(D)]
json.dump(L,open('/mnt/user-data/outputs/kf_1.json','w'),ensure_ascii=False); print(len(L))
