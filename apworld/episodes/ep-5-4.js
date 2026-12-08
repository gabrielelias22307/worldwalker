/* HISTORYWALKER · Episode 5.4 · Industrialization Spreads (AP World Topic 5.4, 1750–1900)
   Essen, in the Ruhr, in 1871: the year the German Empire was proclaimed. Krupp's cast-steel works, Ruhr coal, railways
   and the customs union; how industry spread from Britain to Belgium and France, the German states, the United States,
   Russia and Japan; and how it shrank elsewhere (deindustrialization of Indian textiles, Egypt's lost factories).
   The brief named 1870; the episode is set in 1871 so that "German Empire" is accurate (it was proclaimed in
   January 1871, after the war with France in which Krupp guns were used).
   Content source: OER Project, World History AP, Unit 5 "Revolutions", Lesson 5.4 "Industrialization Spreads in the
   Period from 1750 to 1900 CE" (driving question: "How have different modes and locations of production evolved over
   time, and what factors have influenced these changes?"), and its articles "The Global Transformations of the
   Industrial Revolution" by Bennet Sherry and "Imperialism and Deindustrialization in India" by Whitney Howarth (OER
   Project). Facts here come from those readings (British capital building railways to Odessa and Argentina; "Coal fed
   the machines, but wheat fed the workers"; India's share of world industrial output before 1750, cheap British cloth,
   India turning from exporting cloth to exporting raw cotton over about a hundred years) and from the AP course
   framework for Topic 5.4 (spread to Belgium, France, the German states, the US, Russia and Japan; Muhammad Ali's
   factories in Egypt; deindustrialization). Well-established facts about Essen and Krupp (Alfred Krupp's cast steel,
   railway wheels and guns, the Bessemer process, the Zollverein colliery, company housing) are kept general. The share-of-
   manufacturing figures in the Void's table are Paul Bairoch's widely cited estimates.
   Reading stands: Friedrich List, The National System of Political Economy (1841; Sampson S. Lloyd's English
   translation, 1885, public domain), book 4, chapter 33; and an adapted reading from "Imperialism and
   Deindustrialization in India". The Communist Manifesto line in the Void's questions is from the 1888 English
   translation by Samuel Moore (public domain).
   English only, AP level. Child labor, dangerous work and colonial exploitation are told plainly and with care. */
window.EPISODE = {
  id: '5.4',
  realm: 5,
  sol: 'AP 5.4',
  style: 'europe',
  weather: { sky: 'drizzle', time: 'day' },
  title: { en: 'Industrialization Spreads' },
  place: { en: 'Essen, German Empire, 1871' },
  intro: [
    { en: 'The Void is cooling the furnaces of the Ruhr. People are forgetting how industry spread beyond Britain, and who lost out!' },
    { en: 'Talk to the 4 people, read the 2 sources on the lecterns, find a lost drawing, then wake the time stone.' }
  ],
  scenes: {
    at: [7.01, 51.46],
    year: 1871,
    start: [
      { en: 'In 1871, the German states have just united into one German Empire.' },
      { en: 'In Essen, in the Ruhr valley, coal mines and the Krupp steelworks run day and night.' },
      { en: 'Britain had the first industrial revolution. How did industry reach places like this, and what happened where it did not?' }
    ],
    guess: {
      q: { en: 'In 1850 Essen was a small town of about 9,000 people. How big is it in 1871?' },
      choices: [{ t: { en: '🏙️ More than five times bigger' }, ok: true }, { t: { en: '🏘️ About the same size' } }],
      why: { en: 'Over 50,000 people! Coal and steel drew workers from farms across Germany. Industrial towns grew at astonishing speed.' }
    },
    page: { en: 'Industry spread from Britain in waves: Belgium and France, the German states, the United States, then Russia and Japan.' },
    next: {
      q: { en: 'New machines also changed what people built, from steel ships to electric lights. Will technology keep racing ahead?' },
      choices: [{ t: { en: '⚡ Yes, new inventions kept coming' }, ok: true }, { t: { en: '🛑 No, it stopped with the steam engine' } }],
      why: { en: 'Steel, chemicals, electricity and the telegraph drove a second wave of industry. That is topic 5.5.' }
    }
  },
  start: [14, 9],
  map: [
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
    'WXXXXXXllXXXXXXlllllllllllXXXXlW',
    'WXXXXXXllXXXXXXllxllllllllXXXXlW',
    'WXXdXXXllXXXXdXlllllllllllXXdXlW',
    'WllllllllllllllllllllllllllllllW',
    'W------------------------------W',
    'WlllllllllllllllllllllllllllxllW',
    'WlRRRlRRRlRRRlllDDDDDDlllRRRRllW',
    'WlhdhlhhhlhdhlllDDDdDDlllhhdhllW',
    'WllllllllllllllllllllllllllllllW',
    'WlRRRlRRRlRRRll.mmm.mmm.lRRRRllW',
    'WlhdhlhhhlhdhllllllllllllhhdhllW',
    'WllllllllllllllDDDDDDllllllllllW',
    'WlRRRlRRRlRRRllDDDDDDllQQQlQQQlW',
    'WlhdhlhhhlhdhllDDdDDDllhdhlhdhlW',
    'WllllllllllllllllllllllllllllllW',
    'WlQQQQlQQQQlQQQQll..T..x.,..T.lW',
    'WlhhdhlhdhhlhhdhlllllllllllllllW',
    'WllllllllllllllllllllllllllllllW',
    'W~~~~~~~~~~~~~~~~~~~~B~~~~~~~~~W',
    'W.,..,...ooooo.......l.wwww....W',
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW'
  ],
  words: {
    'industrialization': { en: 'the change to making goods with machines and fossil fuels in factories, instead of by hand' },
    'heavy industry': { en: 'making large, heavy products such as coal, iron, steel, railways and ships' },
    'bessemer process': { en: 'a way of making cheap, strong steel by blowing air through melted iron, patented in Britain in 1856' },
    'customs union': { en: 'a group of states that remove tariffs on trade among themselves and share one tariff toward others' },
    'tariff': { en: 'a tax on goods brought in from another country' },
    'protectionism': { en: 'using tariffs and other rules to protect a country\'s own industries from foreign competition' },
    'deindustrialization': { en: 'the decline of a region\'s manufacturing, as when Indian hand-made cloth lost its markets to British machine-made cloth' },
    'raw material': { en: 'a natural material used to make goods, like raw cotton for cloth or iron ore for steel' },
    'state-led industrialization': { en: 'industry built with strong help from the government, as in Russia and Japan' },
    'migration': { en: 'moving from one place to another to live and work' }
  },
  npcs: [
    {
      x: 7, y: 2, name: { en: 'Heinrich' }, role: { en: 'Krupp steelworker' },
      look: { skin: 1, hair: '#4a3020', shirt: '#5a4a3a', pants: '#2a2a2a', hat: '#2a2a2a', style: 'short' },
      lines: [
        { en: 'I pour cast steel at the Krupp works. Alfred Krupp\'s father started here with a handful of men. Now thousands work these sheds.' },
        { en: 'We make seamless steel wheels for railways, rails, and cannon. Krupp guns helped Prussia beat France this year.' },
        { en: 'Ten years ago Krupp bought the right to use Britain\'s new [[bessemer process|Bessemer process]]. It blasts air through melted iron and makes steel cheaply.' },
        { en: 'Coal, iron and steel are [[heavy industry|heavy industry]]. Britain led with cotton. Germany is catching up with steel.' }
      ],
      ask: {
        stat: 'hei',
        q: { en: 'How did German industry differ from Britain\'s early industry?' },
        choices: [
          { ok: true, t: { en: 'Its strength was steel and heavy industry' }, why: { en: 'Yes. Britain began with cotton textiles. Germany, starting later, built its strength in coal, steel, railways and chemicals.' } },
          { t: { en: 'It grew only from cotton spinning at home' }, why: { en: 'No. Germany had textile mills, but Essen\'s story is coal and steel, made in huge works.' } },
          { t: { en: 'It refused to use any British inventions at all' }, why: { en: 'No. German firms borrowed British methods, like the Bessemer process, and improved them.' } },
          { t: { en: 'It began fifty years before Britain\'s' }, why: { en: 'No. Britain industrialized first, from the 1700s. The German states followed from the 1840s.' } }
        ]
      }
    },
    {
      x: 25, y: 4, name: { en: 'Agnes' }, role: { en: 'Coal sorter at the Zollverein mine' },
      look: { skin: 0, hair: '#7a4a2a', shirt: '#4a4a4a', robe: true, hat: '#3a3a3a', style: 'bun' },
      lines: [
        { en: 'My husband cuts coal deep under our feet. I sort the lumps at the pithead. Our son started down the mine at thirteen.' },
        { en: 'The Ruhr sits on some of Europe\'s richest coal. Coal feeds the steel furnaces, the steam engines and the locomotives.' },
        { en: 'People pour in from farms across the country, and more are coming from the Prussian east. This is [[migration|migration]] for work.' },
        { en: 'The mine is named for the Zollverein, the [[customs union|customs union]] of German states. Mines, mills and railways are why we live here.' }
      ],
      ask: {
        stat: 'loc',
        q: { en: 'Why did heavy industry grow up in the Ruhr?' },
        choices: [
          { ok: true, t: { en: 'It sat on coal, near rivers and railways' }, why: { en: 'Yes. Like Britain, the Ruhr had coal close to transport. Industry grew where energy and transport met.' } },
          { t: { en: 'It had the best cotton fields in all of Europe' }, why: { en: 'No. Cotton does not grow in Germany. The Ruhr\'s wealth was coal.' } },
          { t: { en: 'Its rulers banned all farming there' }, why: { en: 'No. People left farms by choice, looking for wages in mines and works.' } },
          { t: { en: 'It was far from any river or railway' }, why: { en: 'No. The Ruhr and Rhine rivers and new railways carried its coal and steel.' } }
        ]
      }
    },
    {
      x: 18, y: 6, name: { en: 'Friedrich' }, role: { en: 'Railway telegraph clerk' },
      look: { skin: 1, hair: '#2a2a2a', shirt: '#1a2a4a', pants: '#2a2a2a', hat: '#1a2a4a', style: 'short' },
      lines: [
        { en: 'Britain tried to keep its machines a secret. It banned exporting textile machinery until 1843. The secrets leaked anyway.' },
        { en: 'Belgium went first on the continent: coal, iron, and in 1835 the continent\'s first steam railway. France followed more slowly.' },
        { en: 'Our German states were split, with [[tariff|tariffs]] at every border. In 1834 the Zollverein removed them. Railways came next, from the 1840s.' },
        { en: 'Now one empire, one market, one railway network. Coal and steel can reach every German town.' }
      ],
      ask: {
        stat: 'mov',
        q: { en: 'How did the Zollverein help German industry grow?' },
        choices: [
          { ok: true, t: { en: 'It removed tariffs among the German states' }, why: { en: 'Yes. A customs union made a large market. Together with railways, it let German goods move freely.' } },
          { t: { en: 'It banned all trade with other countries' }, why: { en: 'No. It removed tariffs inside the union and kept a shared tariff toward outsiders.' } },
          { t: { en: 'It moved German factories to Britain' }, why: { en: 'No. It helped German industry grow at home.' } },
          { t: { en: 'It made every state use its own money and rules' }, why: { en: 'No. The opposite: it tied the states\' markets together.' } }
        ]
      }
    },
    {
      x: 19, y: 10, name: { en: 'Clara' }, role: { en: 'Cloth seller' },
      look: { skin: 0, hair: '#5a3a1a', shirt: '#7a3a5a', robe: true, style: 'long' },
      lines: [
        { en: 'Machine-made cotton cloth is cheap now, from British and German mills. For centuries, the world bought its finest cotton cloth from India.' },
        { en: 'Indian hand weavers could not compete with machines and British rule. India now sends raw cotton out and buys cloth back. That is [[deindustrialization|deindustrialization]].' },
        { en: 'In Egypt, Muhammad Ali built cotton factories in the 1820s and 1830s. By the 1840s they had failed. Egypt grows [[raw material|raw cotton]] for European mills.' },
        { en: 'So industry spread to some places, and shrank in others. Who gained depended on power as much as on machines.' }
      ],
      ask: {
        stat: 'pla',
        q: { en: 'What happened to India\'s textile industry as British industry grew?' },
        choices: [
          { ok: true, t: { en: 'It shrank as India exported raw cotton instead' }, why: { en: 'Yes. Over about a hundred years, India went from exporting cloth to exporting raw cotton and buying British cloth.' } },
          { t: { en: 'It grew into the world\'s largest steel industry' }, why: { en: 'No. India\'s handmade cloth industry declined under British competition and rule.' } },
          { t: { en: 'It was untouched by British competition' }, why: { en: 'No. Cheap machine-made cloth flooded India\'s own markets.' } },
          { t: { en: 'It moved all its weavers to Manchester' }, why: { en: 'No. The work moved to British machines, not to Indian weavers in Britain.' } }
        ]
      }
    },
    {
      doc: true, x: 22, y: 12, icon: '📜',
      name: { en: 'List: Kicking Away the Ladder' }, role: { en: 'Primary source' },
      src: { en: 'Friedrich List, The National System of Political Economy, 1841, book 4, chapter 33 (English translation by Sampson S. Lloyd, 1885)' },
      lines: [
        { en: '"It is a very common clever device that when anyone has attained the summit of greatness, he kicks away the ladder by which he has climbed up, in order to deprive others of the means of climbing up after him."' },
        { en: 'Who and when: Friedrich List was a German economist. He had lived in the United States and pushed for the Zollverein and for German railways. He wrote this in 1841.' },
        { en: 'His argument: Britain grew rich behind [[tariff|tariffs]], then told others to trade freely. Young industries in Germany need [[protectionism|protection]] until they can compete.' },
        { en: 'What came next: Germany, the US and Japan all used tariffs and state support to build industry. By the 1890s Germany made more steel than Britain.' }
      ],
      ask: {
        stat: 'hei',
        q: { en: 'Point of view: what was List most likely arguing?' },
        choices: [
          { ok: true, t: { en: 'That Germany must protect young industries' }, why: { en: 'Yes. The "ladder" is protection. Britain had used it and, List said, now wanted others to give it up.' } },
          { t: { en: 'That Britain should help Germany for free' }, why: { en: 'No. He thought Britain acted in its own interest. Germany had to help itself.' } },
          { t: { en: 'That free trade helps every nation equally' }, why: { en: 'No. That is the view he was attacking.' } },
          { t: { en: 'That Germany should stay a land of farmers' }, why: { en: 'No. He wanted Germany to industrialize.' } }
        ]
      }
    },
    {
      doc: true, x: 26, y: 16, icon: '📖',
      name: { en: 'Cloth from India' }, role: { en: 'Reading' },
      src: { en: 'Adapted from "Imperialism and Deindustrialization in India" by Whitney Howarth, OER Project' },
      lines: [
        { en: 'Before 1750, much of the world went shopping for cloth in India. Some historians estimate India made about a quarter of the world\'s industrial goods.' },
        { en: 'Then English merchants came to India to buy raw cotton instead of cloth. Cheap English machine-made cloth flooded Indian and European markets.' },
        { en: 'By the mid-1800s most cloth was made in Britain, about 4,500 miles away. Instead of exporting cloth, a manufactured good, India exported cotton, a raw material. This took about a hundred years.' }
      ],
      ask: {
        stat: 'loc',
        q: { en: 'Causation: according to the reading, what caused India\'s deindustrialization?' },
        choices: [
          { ok: true, t: { en: 'Cheap British machine cloth took its markets' }, why: { en: 'Yes. British mills, backed by British power in India, undersold Indian hand weavers.' } },
          { t: { en: 'India ran out of cotton to spin and weave' }, why: { en: 'No. India grew plenty of cotton. It began exporting the raw cotton instead.' } },
          { t: { en: 'Indian weavers chose to stop making their cloth' }, why: { en: 'No. They lost their markets to cheaper machine-made cloth.' } },
          { t: { en: 'India built more steam mills than Britain' }, why: { en: 'No. The machines that replaced Indian weavers were in Britain.' } }
        ]
      }
    }
  ],
  houses: [
    { at: [3, 3], name: { en: 'Furnace boy Paul' }, look: { skin: 0, hair: '#c9a24a', shirt: '#5a4a3a', style: 'short' },
      lines: [{ en: 'I am fourteen. I carry tools to the furnace men.' }, { en: 'The heat makes the air shimmer. One wrong step burns.' }] },
    { at: [13, 3], name: { en: 'Foreman Otto' }, look: { skin: 1, hair: '#6a6a6a', shirt: '#2a2a2a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'Herr Krupp writes rules for everything: hours, safety, even how to behave at home.' }, { en: 'He gives houses and pensions, and wants loyalty, not unions.' }] },
    { at: [28, 3], name: { en: 'Lamp keeper Old Jakob' }, look: { skin: 1, hair: '#d0d0d0', shirt: '#3a3a3a', style: 'short' },
      lines: [{ en: 'I hand every miner a safety lamp and count them back.' }, { en: 'Gas and rockfalls take men every year.' }] },
    { at: [3, 8], name: { en: 'Landlady Frau Weber' }, look: { skin: 0, hair: '#8a5a2a', shirt: '#4a5a3a', robe: true, style: 'bun' },
      lines: [{ en: 'I rent beds by the shift. A day worker sleeps here by night, a night worker by day.' }, { en: 'Essen has more workers than houses.' }] },
    { at: [11, 8], name: { en: 'Locksmith Karl' }, look: { skin: 1, hair: '#3a2a1a', shirt: '#4a3a2a', style: 'short' },
      lines: [{ en: 'My grandfather made locks by hand for farmers.' }, { en: 'Now I fix machines for the railway.' }] },
    { at: [19, 8], name: { en: 'Stationmaster Brandt' }, look: { skin: 0, hair: '#5a4a3a', shirt: '#1a2a4a', hat: '#1a2a4a', style: 'short' },
      lines: [{ en: 'Coal trains leave every hour, day and night.' }, { en: 'Rails here are Krupp steel. The engines once came from England.' }] },
    { at: [27, 8], name: { en: 'Polish miner Józef' }, look: { skin: 0, hair: '#8a6a3a', shirt: '#4a4a5a', style: 'short' },
      lines: [{ en: 'I came west from the Prussian province of Posen.' }, { en: 'Wages are better here. The work is harder than farming.' }] },
    { at: [3, 11], name: { en: 'Widow Martha' }, look: { skin: 0, hair: '#9a9a9a', shirt: '#2a2a2a', robe: true, style: 'bun' },
      lines: [{ en: 'My husband died in a mine accident.' }, { en: 'The miners\' fund pays me a little. Not enough.' }] },
    { at: [11, 11], name: { en: 'Engineer Hoffmann' }, look: { skin: 1, hair: '#4a3020', shirt: '#2a3a3a', hat: '#2a2a2a', style: 'short' },
      lines: [{ en: 'I studied at a technical school in Berlin.' }, { en: 'German schools now train engineers and chemists by the hundreds.' }] },
    { at: [27, 11], name: { en: 'Grocer Liesel' }, look: { skin: 0, hair: '#6a4a2a', shirt: '#8a5a3a', robe: true, style: 'long' },
      lines: [{ en: 'Coffee from Brazil, sugar from beets, flour from the east.' }, { en: 'Even my shelves are part of a world market.' }] },
    { at: [3, 14], name: { en: 'Schoolteacher Herr Lang' }, look: { skin: 1, hair: '#5a4a3a', shirt: '#3a3a5a', robe: true, style: 'short' },
      lines: [{ en: 'The children of the mines learn reading and sums here.' }, { en: 'Some leave at twelve for the pits.' }] },
    { at: [11, 14], name: { en: 'Seamstress Hedwig' }, look: { skin: 0, hair: '#3a2a1a', shirt: '#6a4a6a', robe: true, style: 'bun' },
      lines: [{ en: 'I sew with a machine from America now.' }, { en: 'One machine, ten times the shirts.' }] },
    { at: [17, 14], name: { en: 'Sexton Bernhard' }, look: { skin: 1, hair: '#7a7a7a', shirt: '#1a1a1a', robe: true, style: 'short' },
      lines: [{ en: 'This minster is a thousand years old.' }, { en: 'Now its bells compete with factory whistles.' }] },
    { at: [24, 14], name: { en: 'Doctor Neumann' }, look: { skin: 0, hair: '#4a4a4a', shirt: '#2a2a3a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'Coughs from coal dust, burns from the furnaces.' }, { en: 'And typhus, when the wells turn foul.' }] },
    { at: [28, 14], name: { en: 'Clerk Ida' }, look: { skin: 0, hair: '#c9a24a', shirt: '#3a5a6a', robe: true, style: 'long' },
      lines: [{ en: 'I copy Krupp\'s letters to buyers abroad.' }, { en: 'Russia, Egypt, Japan: everyone wants steel and guns.' }] },
    { at: [4, 17], name: { en: 'Puddler\'s wife Grete' }, look: { skin: 0, hair: '#8a5a2a', shirt: '#5a6a7a', robe: true, style: 'bun' },
      lines: [{ en: 'Krupp built these houses for his workers.' }, { en: 'Good houses. But if you strike, you lose the house too.' }] },
    { at: [8, 17], name: { en: 'Apprentice Willi' }, look: { skin: 1, hair: '#4a3020', shirt: '#6a5a3a', style: 'short' },
      lines: [{ en: 'I learn to read the drawings of machines.' }, { en: 'Everything here begins on paper.' }] },
    { at: [14, 17], name: { en: 'Retired weaver Anton' }, look: { skin: 1, hair: '#d0d0d0', shirt: '#4a5a3a', style: 'short' },
      lines: [{ en: 'I wove linen by hand in a village near here.' }, { en: 'Machine cloth ended my trade, so my sons went to the mines.' }] }
  ],
  signs: [
    { x: 17, y: 2, text: { en: 'FRIED. KRUPP CAST STEEL WORKS · Railway wheels, rails, axles and guns.' } },
    { x: 28, y: 6, text: { en: 'ESSEN STATION · Coal trains to the Rhine ports. Passenger trains to Cologne and Berlin.' } },
    { x: 23, y: 16, text: { en: 'WORKERS\' HOUSING · Built by the Krupp firm for its workers and their families.' } }
  ],
  finds: [
    { clueAt: [29, 9], at: [29, 6], decor: 'fossil', clue: { en: 'From this note, walk 3 steps north, toward the station.' },
      text: { en: 'A lump of coal with a fossil fern pressed into it! Coal is made of plants from forests that grew about 300 million years ago.' } }
  ],
  scraps: [[30, 1], [1, 20], [1, 6]],
  smudges: [[12, 9], [22, 15]],
  quest: {
    stat: 'reg',
    title: { en: 'The Lost Drawing' },
    giver: {
      x: 9, y: 4, name: { en: 'Ernst' }, role: { en: 'Krupp draftsman' },
      look: { skin: 1, hair: '#5a4a3a', shirt: '#3a3a4a', pants: '#2a2a2a', hat: '#2a2a2a', style: 'short' },
      lines: [
        { en: 'I copy machine drawings for the works. Britain invented the steam engine, the railway and the Bessemer converter. Others learned from British drawings, workers and machines.' },
        { en: 'The Void\'s shades stole my drawing of our Bessemer converter! Ask the bridge keeper by the river. He sees everyone who crosses.' }
      ],
      wait: { en: 'The bridge keeper stands by the Ruhr bridge, at the south end of town.' },
      thanks: { en: 'My drawing! Ideas, machines and skilled workers moved from country to country. That is how industry spread. Thank you!' }
    },
    contact: {
      x: 22, y: 18, name: { en: 'Matthias' }, role: { en: 'Bridge keeper' },
      look: { skin: 1, hair: '#6a5a3a', shirt: '#4a5a6a', pants: '#3a3a3a', hat: '#2a2a2a', style: 'short' },
      lines: [
        { en: 'Coal barges once carried the Ruhr\'s coal down this river. Now the railways carry most of it.' },
        { en: 'A shade ran over my bridge with a roll of paper. It dropped it on the south bank, just east of the wheat field.' }
      ]
    },
    action: {
      type: 'find', at: [28, 20],
      hint: { en: 'Cross the Ruhr bridge, then go east past the wheat' },
      found: { en: 'There it is, in the grass past the wheat: the drawing of the Bessemer converter, damp but whole.' },
      item: { icon: '📐', name: { en: 'A drawing of a Bessemer converter' } }
    }
  },
  challenge: {
    at: [14, 6], type: 'route', stat: 'pla',
    // stops in time order: the west end of the station street (Britain) -> the west street (Belgium) -> by the minster
    // (France) -> the east street (German states) -> the south-east street (US) -> the workers' housing (Russia and Japan)
    spots: [[2, 6], [9, 9], [13, 12], [22, 9], [29, 15], [24, 16]],
    title: { en: 'How industry spread' },
    intro: { en: 'The Void scrambled the story of [[industrialization|industrialization]]. Walk to each stop in order, from first to last, and see how industry spread from Britain across the world.' },
    items: [
      { icon: '🇬🇧', t: { en: '1760s–1830s, Britain: coal, steam and cotton mills; Britain bans exporting its textile machines' } },
      { icon: '🇧🇪', t: { en: '1810s–1830s, Belgium: a British-born industrialist builds ironworks; the continent\'s first steam railway opens in 1835' } },
      { icon: '🇫🇷', t: { en: '1830s–1850s, France: ironworks and railways grow, more slowly, beside many small workshops' } },
      { icon: '🇩🇪', t: { en: '1840s–1870s, German states: the Zollverein, railways, Ruhr coal and Krupp steel' } },
      { icon: '🇺🇸', t: { en: '1860s–1890s, United States: after the Civil War, railroads and steel make it the largest industrial economy by 1900' } },
      { icon: '🏭', t: { en: '1870s–1890s, Japan and Russia: governments lead, with Japan\'s Meiji factories and Russia\'s Trans-Siberian Railway' } }
    ],
    why: { en: 'Not yet. Industry began in Britain, spread first to nearby Belgium and France, then the German states, then the US, and last to Russia and Japan, where governments led the way.' },
    success: { en: 'The route holds! Industry spread in waves from Britain. Later starters, like Germany, Russia and Japan, used tariffs and [[state-led industrialization|state support]] to catch up.' }
  },
  boss: {
    at: [30, 20], stat: 'hei', need: 3,
    name: { en: 'The Void' },
    appear: { en: 'The Void waits on the far bank of the Ruhr, in the south-east corner. Smoke drifts toward it.' },
    taunt: { en: 'Machines go where they please. No one chose who got rich and who got poor.' },
    win: { en: 'The smoke clears over the Ruhr. The chronicle page of industry\'s spread is yours.' },
    questions: [
      {
        stim: { title: { en: 'Share of world manufacturing output (percent)' }, rows: [[{ en: 'Country' }, { en: '1750' }, { en: '1900' }], [{ en: 'China' }, { en: '32.8' }, { en: '6.2' }], [{ en: 'India' }, { en: '24.5' }, { en: '1.7' }], [{ en: 'Britain' }, { en: '1.9' }, { en: '18.5' }], [{ en: 'United States' }, { en: '0.1' }, { en: '23.6' }]], src: { en: 'Estimates by the economic historian Paul Bairoch' } },
        q: { en: 'Which development best explains the change shown in the table?' },
        choices: [{ en: 'Industrialization in the West and decline in Asia' }, { en: 'Asian states building the first steam factories' }, { en: 'A worldwide drop in the demand for cloth' }, { en: 'European countries giving up all of their colonies' }],
        answer: 0,
        why: { en: 'Machines and fossil fuels let Britain, then the US and others, outproduce Asia\'s hand workshops. India\'s share collapsed under British competition and rule.' }
      },
      {
        stim: { text: { en: '"It is a very common clever device that when anyone has attained the summit of greatness, he kicks away the ladder by which he has climbed up, in order to deprive others of the means of climbing up after him."' }, src: { en: 'Friedrich List, German economist, The National System of Political Economy, 1841' } },
        q: { en: 'List\'s ideas most directly supported which policy in industrializing Germany?' },
        choices: [{ en: 'Protective tariffs for new industries' }, { en: 'Ending all railway building' }, { en: 'Free trade with no tariffs at all' }, { en: 'Buying all manufactured goods from Britain' }],
        answer: 0,
        why: { en: 'List argued that young industries need protection from British competition until they can stand on their own.' }
      },
      {
        stim: { text: { en: 'Before 1750, much of the world went shopping for cloth in India. Over about a hundred years, instead of exporting cloth, a manufactured good, India became an exporter of cotton, a raw material.' }, src: { en: 'Adapted from "Imperialism and Deindustrialization in India" by Whitney Howarth, OER Project' } },
        q: { en: 'The process described is best called...' },
        choices: [{ en: 'deindustrialization' }, { en: 'state-led industrialization' }, { en: 'the Columbian Exchange' }, { en: 'industrial growth in India' }],
        answer: 0,
        why: { en: 'India lost manufacturing and became a supplier of raw materials to British mills.' }
      },
      {
        stim: { text: { en: '"The need of a constantly expanding market for its products chases the bourgeoisie over the whole surface of the globe. It must nestle everywhere, settle everywhere, establish connexions everywhere."' }, src: { en: 'Karl Marx and Friedrich Engels, The Communist Manifesto, 1848 (English translation, 1888)' } },
        q: { en: 'The passage best describes which effect of industrialization?' },
        choices: [{ en: 'Industrial economies sought markets worldwide' }, { en: 'Factory owners stayed out of all foreign trade' }, { en: 'Trade between continents came to an end' }, { en: 'Workers took control of every factory' }],
        answer: 0,
        why: { en: 'Industrial producers needed raw materials and buyers worldwide, tying distant regions into one industrial economy.' }
      },
      {
        stim: { text: { en: 'British capitalists funded railroads in southern Russia, so Russian wheat could be shipped from the port of Odessa to Britain. British financiers also built railroads and ports in Argentina. Coal fed the machines, but wheat fed the workers.' }, src: { en: 'Adapted from "The Global Transformations of the Industrial Revolution" by Bennet Sherry, OER Project' } },
        q: { en: 'The passage best supports which claim?' },
        choices: [{ en: 'Industry changed farming in distant regions too' }, { en: 'Britain grew all its own food by 1890' }, { en: 'Railways were built only inside Britain' }, { en: 'Russia and Argentina built most factories in the world' }],
        answer: 0,
        why: { en: 'Industrial Britain needed food for its workers. British money turned Russian and Argentine farms into export wheat producers.' }
      },
      {
        stim: { title: { en: 'Two later industrializers' }, rows: [[{ en: 'Country' }, { en: 'Key steps' }], [{ en: 'Japan' }, { en: '1868 Meiji Restoration; 1872 state silk mill at Tomioka and first railway; 1901 state Yawata steelworks' }], [{ en: 'Russia' }, { en: '1861 serfs freed; 1891 Trans-Siberian Railway begun; 1890s foreign loans and state support' }]], src: { en: 'Dates of well-known events' } },
        q: { en: 'The table best supports which comparison?' },
        choices: [{ en: 'In both, the state led industry' }, { en: 'Both industrialized before Britain did' }, { en: 'Both refused all foreign technology' }, { en: 'Neither built railways before 1900' }],
        answer: 0,
        why: { en: 'Japan and Russia started late. Their governments built railways, factories and steelworks to catch up with the West.' }
      },
      {
        stim: { text: { en: 'In the 1820s and 1830s, Muhammad Ali, ruler of Egypt, built state cotton mills and arms factories. By the 1840s most had closed, and Egypt grew raw cotton for European mills.' }, src: { en: 'Summary of well-established facts' } },
        q: { en: 'Egypt\'s experience is most similar to which other case?' },
        choices: [{ en: 'India becoming a supplier of raw cotton' }, { en: 'Britain\'s rise as the first industrial nation' }, { en: 'Germany\'s rise as a steel power' }, { en: 'Belgium\'s early railway building' }],
        answer: 0,
        why: { en: 'Like India, Egypt ended up exporting raw cotton to industrial Europe instead of making its own cloth.' }
      },
      {
        stim: { text: { en: 'In 1789, Samuel Slater, a young British mill worker, sailed to the United States. He had memorized the designs of British spinning machines, which Britain would not let anyone export.' }, src: { en: 'Summary of well-established facts' } },
        q: { en: 'Slater\'s story best illustrates how...' },
        choices: [{ en: 'know-how spread despite British bans' }, { en: 'Britain gladly shared its machines abroad' }, { en: 'the US industrialized before Britain' }, { en: 'factories were first invented in America' }],
        answer: 0,
        why: { en: 'Britain banned exporting machines and, until 1825, skilled workers leaving. Workers carried the knowledge abroad anyway.' }
      }
    ]
  },
  learned: [
    { en: '[[industrialization|Industrialization]] spread from Britain to Belgium and France, then the German states (Zollverein, railways, coal and steel), the United States, and Russia and Japan.' },
    { en: 'Later starters used [[tariff|tariffs]], [[protectionism|protection]] and [[state-led industrialization|state support]]. Germany built [[heavy industry|heavy industry]]; Russia and Japan relied on their governments.' },
    { en: 'Industry also shrank in some places: India and Egypt went from making cloth to exporting [[raw material|raw cotton]], a process called [[deindustrialization|deindustrialization]].' }
  ],
  reflect: {
    q: { en: 'AP practice: Explain one way industrialization spread beyond Britain in the period 1750 to 1900, or one way it harmed industry elsewhere.' },
    starter: { en: 'One way industrialization spread beyond Britain was' }
  }
};
