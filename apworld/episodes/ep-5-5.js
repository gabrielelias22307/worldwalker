/* HISTORYWALKER · Episode 5.5 · Technology of the Industrial Age (AP World Topic 5.5, c. 1750–1900)
   London in 1851: the Great Exhibition of the Works of Industry of All Nations in the Crystal Palace, Hyde Park.
   Steam engines, railways, steamships and the electric telegraph on show, and a look ahead to the second industrial
   revolution (steel, chemicals, electricity, oil) that was still to come.
   Content source: OER Project, World History AP, Unit 5 "Revolutions", Lesson 5.5 "Technology of the Industrial Age"
   (driving question: "How did industrial innovations transform economic production over time?"), and the article
   "Innovations and Innovators of the Industrial Revolution" by Malcolm F. Purinton (OER Project). Facts here come from
   that reading and the AP course framework for Topic 5.5: Watt improving the Newcomen engine and selling engines to
   mines, paper mills, ironworks and cotton mills with Matthew Boulton; Whitney's cotton gin (1794) and the growth of
   cotton and slavery in the US South (73,000 bales in 1800, 2,136,000 in 1850); Bessemer's steel process (1856);
   Edison's light bulb (1879) and lower Manhattan's electric light system (1882). The lesson's vocabulary: fossil fuel,
   infrastructure, innovation, locomotive.
   Reading stands: Prince Albert, speech at the Mansion House, London, 21 March 1850 (The Principal Speeches and
   Addresses of His Royal Highness the Prince Consort, 1862; public domain), and Karl Marx and Friedrich Engels,
   The Communist Manifesto (1848; Samuel Moore's 1888 English translation, public domain). Morse's 1844 telegraph
   message in the Void's questions is public domain.
   English only, AP level. Slavery and colonial plunder (the Koh-i-Noor) are told plainly and with care. */
window.EPISODE = {
  id: '5.5',
  realm: 5,
  sol: 'AP 5.5',
  style: 'europe',
  weather: { sky: 'clear', time: 'day' },
  title: { en: 'Technology of the Industrial Age' },
  place: { en: 'London, England, 1851' },
  intro: [
    { en: 'The Void is fogging the glass of the Crystal Palace. Visitors are forgetting what the machines inside can do!' },
    { en: 'Talk to the 4 people, read the 2 sources on the lecterns, get a telegram sent, then wake the time stone.' }
  ],
  scenes: {
    at: [-0.17, 51.50],
    year: 1851,
    start: [
      { en: 'In 1851, a palace of iron and glass stands in London\'s Hyde Park: the Crystal Palace.' },
      { en: 'Inside is the Great Exhibition, a world\'s fair of machines and goods from Britain, its empire and many other countries.' },
      { en: 'Steam engines, locomotives and telegraphs are on show. How were these inventions changing the way the world made and moved things?' }
    ],
    guess: {
      q: { en: 'In 1851, a letter from London to Liverpool took hours by train. How long did a telegraph message take?' },
      choices: [{ t: { en: '⚡ A few minutes' }, ok: true }, { t: { en: '🐎 About a day' } }],
      why: { en: 'Minutes! The electric telegraph sent signals along wires. For the first time, news could move faster than any person, horse or train.' }
    },
    page: { en: 'The Great Exhibition drew about six million visits in under six months. Many visitors came on cheap railway excursion trains.' },
    next: {
      q: { en: 'Industry was spreading. Would governments just watch, or help build it?' },
      choices: [{ t: { en: '🏛️ Some states built industry themselves' }, ok: true }, { t: { en: '🙈 Every state stayed out of it' } }],
      why: { en: 'In Meiji Japan, Muhammad Ali\'s Egypt and Qing China, governments tried to build industry from the top down. That is topic 5.6.' }
    }
  },
  start: [14, 11],
  map: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'T..,....T...l.....~~~~~~~~~~...T',
    'T.x.........l...~~~~~~~~~~~~~..T',
    'T....T......l..~~~~~~~~~~~~~~k.T',
    'T...........l...~~~~~~~~~~~~...T',
    'TllllllllllllllllllllllllllllllT',
    'T..T..x............T.......T...T',
    'T...QQQQQQQQQQQQQQQQQQQQQQQQ...T',
    'T...QQQQQQQQQQQQQQQQQQQQQQQQ...T',
    'T...QQQQQQQQQQQQQQQQQQQQQQQQ...T',
    'T...hhdhhhhhdhhhhhdhhhhhdhhh...T',
    'TllllllllllllllllllllllllllllllT',
    'T.T..T..T..T..l..T..T..T..T..x.T',
    'WllllllllllllllllllllllllllllllW',
    'WlQQQlQQQlQQQllxlllQQQlQQQlQQQlW',
    'WlhdhlhdhlhdhllllllhdhlhdhlhdhlW',
    'WllllllllllllllllllllllllllllllW',
    'WlmmmlmmmllllllllllRRRRlRRRllllW',
    'WllllllllllllllllllhhdhlhdhllllW',
    'WllllllllllllllllllllllllllllllW',
    'WllllllllllllllllllllllllllllllW',
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW'
  ],
  words: {
    'innovation': { en: 'a new idea, method or machine, or a new way of using an old one' },
    'fossil fuel': { en: 'a fuel formed from ancient plants or animals over millions of years, such as coal, oil and natural gas' },
    'steam engine': { en: 'a machine that burns fuel to boil water and uses the steam to make motion' },
    'locomotive': { en: 'an engine that pulls a train along a railway' },
    'steamship': { en: 'a ship driven by a steam engine instead of by wind or oars' },
    'telegraph': { en: 'a system that sends coded messages as electric signals along a wire' },
    'infrastructure': { en: 'the basic systems a society runs on, such as roads, railways, canals, ports and telegraph lines' },
    'steel': { en: 'a strong, hard metal made by removing most of the carbon and other impurities from iron' },
    'second industrial revolution': { en: 'a new wave of industry from about 1850 to 1900, based on steel, chemicals, electricity and oil' },
    'internal combustion engine': { en: 'an engine that burns fuel, such as gasoline made from oil, inside itself to make motion' }
  },
  npcs: [
    {
      x: 9, y: 11, name: { en: 'George' }, role: { en: 'Engine fitter, Machinery Court' },
      look: { skin: 1, hair: '#3a2a1a', shirt: '#4a3a2a', pants: '#2a2a2a', hat: '#1a1a1a', style: 'short' },
      lines: [
        { en: 'I keep the [[steam engine|steam engines]] running in the Machinery Court. Crowds come to watch them work.' },
        { en: 'Early engines were weak and wasteful, used mostly to pump water from mines. In the 1760s James Watt set out to improve them.' },
        { en: 'Watt and the manufacturer Matthew Boulton sold engines to mines, paper mills, ironworks and cotton mills.' },
        { en: 'With steam, a factory runs on coal, a [[fossil fuel|fossil fuel]]. It no longer needs a waterwheel, horses or wind.' }
      ],
      ask: {
        stat: 'loc',
        q: { en: 'How did Watt\'s improved steam engine change production?' },
        choices: [
          { ok: true, t: { en: 'Factories could run on coal power almost anywhere' }, why: { en: 'Yes. Mills no longer had to sit by fast rivers. Coal-fired engines powered mines, ironworks and mills across Britain.' } },
          { t: { en: 'Factories went back to using waterwheels' }, why: { en: 'No. The opposite: steam let factories stop relying on water, horses and wind.' } },
          { t: { en: 'Machines were now powered by electricity' }, why: { en: 'No. Electric power for factories came later, in the second industrial revolution.' } },
          { t: { en: 'Engines were used only to pump out mines' }, why: { en: 'No. That was the older use. Watt\'s engines spread to mills and ironworks.' } }
        ]
      }
    },
    {
      x: 26, y: 13, name: { en: 'Sarah' }, role: { en: 'Woollen mill worker, Yorkshire' },
      look: { skin: 0, hair: '#8a5a2a', shirt: '#6a5a7a', robe: true, style: 'bun' },
      lines: [
        { en: 'I came down from Yorkshire on a cheap excursion train with three hundred people from our town. We had never seen London!' },
        { en: 'By coach, the trip took a day or more and cost too much. The [[locomotive|locomotive]] brought us here in hours, for a few shillings.' },
        { en: 'Our mill gets its coal and wool by rail too, and sends its cloth out the same way. Cheaper transport means cheaper goods.' },
        { en: 'Railways even changed time. Towns along the lines now set their clocks to London time, so the timetables make sense.' }
      ],
      ask: {
        stat: 'mov',
        q: { en: 'Which was an effect of the railways?' },
        choices: [
          { ok: true, t: { en: 'Goods and people moved faster and cheaper' }, why: { en: 'Yes. Railways cut the cost and time of moving coal, raw materials, goods and people, and spread industry inland.' } },
          { t: { en: 'Travel became slower but much safer' }, why: { en: 'No. Trains were far faster than coaches or canal boats.' } },
          { t: { en: 'Only wealthy people could ever travel' }, why: { en: 'No. Cheap excursion and third-class tickets let many workers travel for the first time.' } },
          { t: { en: 'Each town kept its own separate time' }, why: { en: 'No. Railways pushed towns to use one standard time so timetables worked.' } }
        ]
      }
    },
    {
      x: 28, y: 4, name: { en: 'Owen' }, role: { en: 'Steamship stoker' },
      look: { skin: 1, hair: '#2a2a2a', shirt: '#3a4a5a', pants: '#2a2a2a', hat: '#2a2a3a', style: 'short' },
      lines: [
        { en: 'I shovel coal into the boilers of a [[steamship|steamship]]. Our engine turns a paddle wheel, wind or no wind.' },
        { en: 'In 1838 the steamship Great Western crossed the Atlantic in about fifteen days. Sailing ships often took far longer.' },
        { en: 'Steamships keep a timetable, so merchants know when cargo, mail and passengers will arrive.' },
        { en: 'But we burn coal all the way. Ports around the world now keep coal for ships. Britain\'s navy and empire guard those ports.' }
      ],
      ask: {
        stat: 'mov',
        q: { en: 'Why did steamships change global trade?' },
        choices: [
          { ok: true, t: { en: 'They ran on schedules, not on the wind' }, why: { en: 'Yes. Steam made sea travel faster and regular, so trade, mail and migration grew. Ships needed coaling ports, often tied to empire.' } },
          { t: { en: 'They needed no fuel at all' }, why: { en: 'No. Steamships burned huge amounts of coal and needed coaling stations.' } },
          { t: { en: 'They ended trade between Europe and Asia' }, why: { en: 'No. They made long-distance trade faster and cheaper.' } },
          { t: { en: 'They could only sail on rivers' }, why: { en: 'No. Steamships crossed the Atlantic by the 1830s and later every ocean.' } }
        ]
      }
    },
    {
      x: 18, y: 6, name: { en: 'Walter' }, role: { en: 'Cutler from Sheffield' },
      look: { skin: 0, hair: '#6a5a3a', shirt: '#5a4a3a', pants: '#3a3a3a', style: 'short' },
      lines: [
        { en: 'Sheffield sent its finest knives and tools to the Exhibition. We make them from [[steel|steel]], melted in small clay pots.' },
        { en: 'Steel is hard and strong, but it is slow and costly to make. So most rails, bridges and machines are made of iron.' },
        { en: 'Iron rails wear out and crack under heavy trains. Railways replace them again and again.' },
        { en: 'If anyone finds a cheap way to make steel in great amounts, it will change rails, ships, bridges, everything.' }
      ],
      ask: {
        stat: 'loc',
        q: { en: 'Why was steel used so little in 1851?' },
        choices: [
          { ok: true, t: { en: 'It was slow and costly to make' }, why: { en: 'Yes. Only in 1856 did Henry Bessemer patent a cheap, fast way to make steel. Cheap steel became a base of the second industrial revolution.' } },
          { t: { en: 'Nobody knew how to make any steel' }, why: { en: 'No. Steel had been made for centuries, in small amounts. The problem was cost.' } },
          { t: { en: 'Steel was weaker than iron' }, why: { en: 'No. Steel is stronger and harder than iron. That is why people wanted it.' } },
          { t: { en: 'Britain had no iron ore' }, why: { en: 'No. Britain had plenty of iron ore and coal. Making steel cheaply was the hard part.' } }
        ]
      }
    },
    {
      doc: true, x: 7, y: 2, icon: '📜',
      name: { en: 'Prince Albert: An Age of Transition' }, role: { en: 'Primary source' },
      src: { en: 'Prince Albert, speech at the Mansion House, London, 21 March 1850' },
      lines: [
        { en: '"We are living at a period of most wonderful transition, which tends rapidly to accomplish that great end, to which, indeed, all history points—the realization of the unity of mankind."' },
        { en: '"The distances which separated the different nations and parts of the globe are rapidly vanishing before the achievements of modern invention, and we can traverse them with incredible ease."' },
        { en: 'Who and when: Prince Albert, Queen Victoria\'s husband, led the planning of the Great Exhibition. He gave this speech to win support and money for it.' },
        { en: 'What came next: the Exhibition opened in May 1851. It showed off British industry, and also goods taken from Britain\'s empire, like India\'s Koh-i-Noor diamond.' }
      ],
      ask: {
        stat: 'hei',
        q: { en: 'Sourcing: what was Albert\'s purpose in this speech?' },
        choices: [
          { ok: true, t: { en: 'To win support for the Great Exhibition' }, why: { en: 'Yes. He was promoting the Exhibition, so he stressed progress and unity, not the costs of industry or empire.' } },
          { t: { en: 'To warn workers about factory dangers' }, why: { en: 'No. The speech celebrates "modern invention." It says nothing about workers\' conditions.' } },
          { t: { en: 'To call for an end to the railways' }, why: { en: 'No. He praised the inventions that made distances "vanish," like railways, steamships and the telegraph.' } },
          { t: { en: 'To argue that nations should stop trading' }, why: { en: 'No. He hoped invention and trade would bring nations closer together.' } }
        ]
      }
    },
    {
      doc: true, x: 29, y: 16, icon: '📖',
      name: { en: 'Marx and Engels: Productive Forces' }, role: { en: 'Primary source' },
      src: { en: 'Karl Marx and Friedrich Engels, The Communist Manifesto, 1848 (English translation, 1888)' },
      lines: [
        { en: '"The bourgeoisie, during its rule of scarce one hundred years, has created more massive and more colossal productive forces than have all preceding generations together."' },
        { en: '"Subjection of Nature\'s forces to man, machinery, application of chemistry to industry and agriculture, steam-navigation, railways, electric telegraphs ..."' },
        { en: 'Who and when: Marx and Engels were German radicals. The bourgeoisie means factory owners and merchants. Marx moved to London in 1849.' },
        { en: 'Why it matters: even these fierce critics of factory owners agreed that industrial technology had multiplied what people could produce.' }
      ],
      ask: {
        stat: 'hei',
        q: { en: 'Point of view: why is it striking that Marx and Engels praised these inventions?' },
        choices: [
          { ok: true, t: { en: 'They were harsh critics of the factory owners' }, why: { en: 'Yes. They wanted workers to overthrow the bourgeoisie, yet they admitted its technology was enormously productive.' } },
          { t: { en: 'They owned the railways and telegraphs' }, why: { en: 'No. Engels\'s family owned a cotton business, but neither owned railways. They wrote to rally workers.' } },
          { t: { en: 'They wrote to sell tickets to the Exhibition' }, why: { en: 'No. The Manifesto came out in 1848, three years before the Exhibition, as a call for revolution.' } },
          { t: { en: 'They thought machines did nothing new' }, why: { en: 'No. They wrote that these productive forces were greater than all earlier generations\' together.' } }
        ]
      }
    }
  ],
  houses: [
    { at: [6, 10], name: { en: 'Machinery Court guard Mr. Pike' }, look: { skin: 1, hair: '#5a4a3a', shirt: '#1a2a4a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'Steam from boilers outside drives the machines in here.' }, { en: 'Spinning frames, looms, printing presses, all moving at once!' }] },
    { at: [12, 10], name: { en: 'India Court guide Mr. Rao' }, look: { skin: 3, hair: '#1a1a1a', shirt: '#e0d0a0', style: 'short' },
      lines: [{ en: 'This court shows silks, muslins and jewels from India.' }, { en: 'India once led the world in cotton cloth. Now British mills undersell its weavers.' }] },
    { at: [18, 10], name: { en: 'Constable Hart' }, look: { skin: 0, hair: '#4a3a2a', shirt: '#1a1a3a', hat: '#1a1a2a', style: 'short' },
      lines: [{ en: 'I guard the Koh-i-Noor diamond. Britain took it from the Sikh kingdom of Punjab in 1849.' }, { en: 'Crowds queue for hours to see it.' }] },
    { at: [24, 10], name: { en: 'American exhibitor Mr. Hale' }, look: { skin: 1, hair: '#6a4a2a', shirt: '#3a4a3a', hat: '#2a2a2a', style: 'short' },
      lines: [{ en: 'Our reaping machine cuts wheat faster than a dozen men with scythes.' }, { en: 'Machines are changing farms, not only factories.' }] },
    { at: [3, 15], name: { en: 'Instrument maker Mrs. Bell' }, look: { skin: 0, hair: '#5a3a2a', shirt: '#4a4a6a', robe: true, style: 'long' },
      lines: [{ en: 'I make glass jars for electric batteries.' }, { en: 'The telegraph companies buy all I can make.' }] },
    { at: [7, 15], name: { en: 'Lodging-house keeper Mrs. Doyle' }, look: { skin: 0, hair: '#a04a2a', shirt: '#6a5a4a', robe: true, style: 'bun' },
      lines: [{ en: 'Every bed in London is full this summer.' }, { en: 'Visitors come from all over Britain, and from abroad.' }] },
    { at: [11, 15], name: { en: 'Newspaper seller Tom' }, look: { skin: 1, hair: '#3a2a1a', shirt: '#5a4a3a', style: 'short' },
      lines: [{ en: 'Telegraph news from the north, printed this morning!' }, { en: 'Steam presses print thousands of papers an hour.' }] },
    { at: [20, 15], name: { en: 'Glazier Mr. Fox' }, look: { skin: 0, hair: '#7a6a4a', shirt: '#6a6a5a', style: 'short' },
      lines: [{ en: 'I helped fit the glass of the Crystal Palace.' }, { en: 'Iron frames and glass panes, made in factories and bolted together. Built in months!' }] },
    { at: [24, 15], name: { en: 'Cabman Joe' }, look: { skin: 1, hair: '#2a2a2a', shirt: '#4a3a2a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'Horses still pull most traffic in London streets.' }, { en: 'The railways have not put us out of work. Not yet.' }] },
    { at: [28, 15], name: { en: 'Seamstress Ann' }, look: { skin: 1, hair: '#2b1d14', shirt: '#8a4a6a', robe: true, style: 'bun' },
      lines: [{ en: 'I sew fourteen hours a day for a shop.' }, { en: 'The Exhibition shows the machines. It does not show us.' }] },
    { at: [21, 18], name: { en: 'Telegraph messenger Billy' }, look: { skin: 1, hair: '#c9a24a', shirt: '#2a3a5a', hat: '#1a2a4a', style: 'short' },
      lines: [{ en: 'I run telegrams from the office to people\'s doors.' }, { en: 'The wire is fast. My legs are the slow part!' }] },
    { at: [25, 18], name: { en: 'Chemist\'s assistant Lucy' }, look: { skin: 0, hair: '#3a2a1a', shirt: '#4a6a5a', robe: true, style: 'long' },
      lines: [{ en: 'Gas made from coal lights the streets at night.' }, { en: 'Chemists say the black tar left over may hold new medicines and dyes.' }] }
  ],
  signs: [
    { x: 2, y: 2, text: { en: 'HYDE PARK · The Serpentine lake. Boats for hire.' } },
    { x: 6, y: 6, text: { en: 'THE GREAT EXHIBITION OF THE WORKS OF INDUSTRY OF ALL NATIONS · Opened 1 May 1851.' } },
    { x: 15, y: 14, text: { en: 'KNIGHTSBRIDGE · Cabs, lodgings and the telegraph office.' } },
    { x: 29, y: 12, text: { en: 'SHILLING DAYS · Most weekdays, entry costs one shilling, so working people can come.' } }
  ],
  finds: [
    { clueAt: [10, 1], at: [10, 3], decor: 'coinold', clue: { en: 'From this note, walk 2 steps south.' },
      text: { en: 'A dropped shilling! From late May, most weekdays cost a shilling to enter. Railway excursions brought workers from all over Britain.' } }
  ],
  scraps: [[1, 1], [30, 1], [1, 20]],
  smudges: [[20, 11], [8, 16]],
  quest: {
    stat: 'reg',
    title: { en: 'A Message by Wire' },
    giver: {
      x: 14, y: 16, name: { en: 'Henry' }, role: { en: 'Cotton merchant\'s clerk from Liverpool' },
      look: { skin: 1, hair: '#4a3020', shirt: '#2a2a3a', pants: '#2a2a2a', hat: '#1a1a1a', style: 'short' },
      lines: [
        { en: 'News just came that cotton prices are rising in New Orleans. My office in Liverpool must buy today, before everyone else hears!' },
        { en: 'A letter by train is too slow. I need the [[telegraph|telegraph]], but the Void jammed it. Ask the flower seller in the park, north of the palace. She sees everyone.' }
      ],
      wait: { en: 'The flower seller waits on the west side of the park, north of the Crystal Palace.' },
      thanks: { en: 'My telegram reached Liverpool in minutes! Information is money. The telegraph made markets around the world move faster.' }
    },
    contact: {
      x: 4, y: 6, name: { en: 'Kitty' }, role: { en: 'Flower seller' },
      look: { skin: 0, hair: '#8a5a2a', shirt: '#2a3a5a', hat: '#1a2a4a', robe: true, style: 'bun' },
      lines: [
        { en: 'The telegraph clerk was here at noon, grumbling. He stands outside his office in Knightsbridge, south of the park. His instrument has gone dead.' },
        { en: 'Bring him what a telegraph runs on. Think: what travels along the wire?' }
      ]
    },
    action: {
      type: 'trade',
      trader: {
        x: 20, y: 19, name: { en: 'Mr. Clarke' }, role: { en: 'Telegraph clerk' },
        look: { skin: 1, hair: '#5a4a3a', shirt: '#2a2a3a', pants: '#2a2a2a', hat: '#1a1a1a', style: 'short' },
        lines: [{ en: 'A telegraph sends coded pulses of electric current along a wire. My batteries ran down, and the Void spilled my spares.' }]
      },
      q: { en: 'What will get my telegraph working again? Bring it to me.' },
      choices: [
        { ok: true, at: [2, 16], icon: '🔋', t: { en: 'A crate of fresh battery jars' },
          why: { en: 'Yes! Batteries make the electric current that carries the signal. Electricity, not steam, powered the telegraph.' } },
        { at: [12, 20], icon: '⛏️', t: { en: 'A sack of coal' },
          why: { en: 'No. Coal fed steam engines and locomotives. A telegraph runs on electric current from batteries.' } },
        { at: [8, 6], icon: '🕊️', t: { en: 'A basket of carrier pigeons' },
          why: { en: 'No. Pigeons carried news for centuries, but the telegraph is far faster. The instrument needs electric current.' } }
      ],
      item: { icon: '📨', name: { en: 'A telegram sent to Liverpool' } }
    }
  },
  challenge: {
    at: [15, 19], type: 'carry', stat: 'pla',
    title: { en: 'First wave or second wave?' },
    intro: { en: 'The Void mixed up the past and the future. Carry each invention to the FIRST industrial revolution (on show here in 1851) or the [[second industrial revolution|SECOND]] (still to come).' },
    zones: [
      { bin: 'first', x: 5, y: 19, w: 3, h: 2 },
      { bin: 'second', x: 24, y: 19, w: 3, h: 2 }
    ],
    bins: [
      { id: 'first', icon: '🚂', label: { en: 'First industrial revolution' }, sub: { en: 'c. 1750–1850: coal, steam, iron, textiles' } },
      { id: 'second', icon: '💡', label: { en: 'Second industrial revolution' }, sub: { en: 'c. 1850–1900: steel, chemicals, electricity, oil' } }
    ],
    items: [
      { bin: 'first', t: { en: 'Watt\'s steam engine powers mills and mines.' }, why: { en: 'First. Watt improved the steam engine from the 1760s; it spread to mines and mills by the 1780s and 1790s.' } },
      { bin: 'first', t: { en: 'Spinning machines and power looms make cotton cloth in factories.' }, why: { en: 'First. Textile machines moved spinning and weaving from homes into factories in the late 1700s.' } },
      { bin: 'first', t: { en: 'Steam locomotives pull trains between cities.' }, why: { en: 'First. The Liverpool and Manchester Railway opened in 1830. By 1851 Britain had thousands of miles of track.' } },
      { bin: 'first', t: { en: 'The electric telegraph sends messages in minutes.' }, why: { en: 'First. Telegraph lines spread in the 1840s, often alongside railways. They were on show in 1851.' } },
      { bin: 'second', t: { en: 'The Bessemer process makes cheap steel for rails and skyscrapers.' }, why: { en: 'Second. Bessemer patented his process in 1856. Cheap steel built railways, bridges, ships and tall buildings.' } },
      { bin: 'second', t: { en: 'Chemists make new dyes and medicines from coal tar.' }, why: { en: 'Second. The first synthetic dye was made in 1856. Chemical industries grew fast, especially in Germany.' } },
      { bin: 'second', t: { en: 'Light bulbs and power stations bring electricity to cities.' }, why: { en: 'Second. Edison\'s long-lasting light bulb came in 1879, and lower Manhattan got an electric light system in 1882.' } },
      { bin: 'second', t: { en: 'Engines burn gasoline made from oil.' }, why: { en: 'Second. The oil industry grew after 1859, and internal combustion engines came in the late 1800s.' } }
    ],
    success: { en: 'Every invention is in its place. Coal and steam came first. Steel, chemicals, electricity and oil came next, and changed production again.' }
  },
  boss: {
    at: [30, 20], stat: 'hei', need: 3,
    name: { en: 'The Void' },
    appear: { en: 'The Void lurks in the far southeast corner of Knightsbridge. The air grows grey and still as you come near.' },
    taunt: { en: 'Engines, wires, rails. Just shiny toys. Nothing really changed.' },
    win: { en: 'The fog clears from the glass. The chronicle page of the industrial age\'s technology is yours.' },
    questions: [
      {
        stim: { text: { en: '"The distances which separated the different nations and parts of the globe are rapidly vanishing before the achievements of modern invention, and we can traverse them with incredible ease."' }, src: { en: 'Prince Albert, speech at the Mansion House, London, 1850' } },
        q: { en: 'Which innovations best explain the change Albert describes?' },
        choices: [{ en: 'Railways, steamships and the telegraph' }, { en: 'The printing press, the compass and the clock' }, { en: 'Windmills and waterwheels' }, { en: 'Caravels and the astrolabe' }],
        answer: 0,
        why: { en: 'Railways and steamships moved people and goods faster, and the telegraph sent news almost instantly.' }
      },
      {
        stim: { text: { en: '"What hath God wrought"' }, src: { en: 'The first message sent on Samuel Morse\'s telegraph line from Washington to Baltimore, 1844' } },
        q: { en: 'What was most new about the technology that sent this message?' },
        choices: [{ en: 'News could travel faster than any person or vehicle' }, { en: 'Messages could be written down on paper for the first time' }, { en: 'Letters could now be carried by railway' }, { en: 'Ships could sail against the wind' }],
        answer: 0,
        why: { en: 'Before the telegraph, news moved only as fast as a rider, ship or train. Electric signals separated communication from transportation.' }
      },
      {
        stim: { title: { en: 'Cotton grown in the United States' }, rows: [[{ en: 'Year' }, { en: 'Bales of cotton' }], [{ en: '1794' }, { en: 'Eli Whitney patents the cotton gin' }], [{ en: '1800' }, { en: '73,000' }], [{ en: '1850' }, { en: '2,136,000' }]], src: { en: 'Figures from "Innovations and Innovators of the Industrial Revolution" by Malcolm F. Purinton, OER Project' } },
        q: { en: 'Which was a major effect of the trend in the table?' },
        choices: [{ en: 'Slavery grew in the US South to supply cotton' }, { en: 'Cotton farming in the US South ended' }, { en: 'British mills stopped buying any American-grown cotton' }, { en: 'The cotton gin ended the need for field labor' }],
        answer: 0,
        why: { en: 'The gin cleaned cotton fast, so planters grew far more, and they forced more enslaved people to plant and pick it by hand.' }
      },
      {
        stim: { text: { en: 'In 1856, Henry Bessemer patented a process that blew air through melted iron to burn off impurities. It made high-quality steel cheaply and quickly. By the 1870s, steel was used for railroad tracks, skyscrapers, machine parts and farm tools.' }, src: { en: 'Adapted from "Innovations and Innovators of the Industrial Revolution" by Malcolm F. Purinton, OER Project' } },
        q: { en: 'The process described is best seen as part of...' },
        choices: [{ en: 'the second industrial revolution' }, { en: 'the Columbian Exchange of plants and animals' }, { en: 'the decline of global trade' }, { en: 'the end of the railway age' }],
        answer: 0,
        why: { en: 'Cheap steel, with chemicals, electricity and oil, drove a second wave of industrialization after about 1850.' }
      },
      {
        stim: { text: { en: 'In 1879, Thomas Edison made and sold a long-lasting electric light bulb. In 1882, lower Manhattan received an electric light system, and Edison set up companies to sell electric lights and power.' }, src: { en: 'Adapted from "Innovations and Innovators of the Industrial Revolution" by Malcolm F. Purinton, OER Project' } },
        q: { en: 'Compared with the first industrial revolution, this shows a shift toward...' },
        choices: [{ en: 'electricity as a new source of power' }, { en: 'wind and water as main sources of power' }, { en: 'producing goods only by hand' }, { en: 'factories closing in American cities' }],
        answer: 0,
        why: { en: 'The first industrial revolution ran on coal and steam. Electricity, and later oil, were the new energy of the second.' }
      },
      {
        stim: { title: { en: 'Crossing the Atlantic, Britain to New York' }, rows: [[{ en: 'Ship' }, { en: 'Usual time' }], [{ en: 'Sailing ship, 1830s' }, { en: 'about 4 to 6 weeks, depending on the wind' }], [{ en: 'Steamship Great Western, 1838' }, { en: 'about 15 days' }]], src: { en: 'Typical crossing times, westbound' } },
        q: { en: 'Which effect of the change in the table was most important for global trade?' },
        choices: [{ en: 'Faster, more regular shipping of goods and mail' }, { en: 'The end of all sailing ships on every ocean by 1840' }, { en: 'Less trade between Europe and the Americas' }, { en: 'Ships no longer needed any fuel' }],
        answer: 0,
        why: { en: 'Steamships were faster and kept schedules, so merchants could plan. Trade, mail and migration across oceans grew.' }
      },
      {
        stim: { text: { en: '"The bourgeoisie, during its rule of scarce one hundred years, has created more massive and more colossal productive forces than have all preceding generations together."' }, src: { en: 'Karl Marx and Friedrich Engels, The Communist Manifesto, 1848' } },
        q: { en: 'Marx and Engels\'s claim is best supported by which development?' },
        choices: [{ en: 'Machines and fossil fuels multiplying output' }, { en: 'A return to farming by hand' }, { en: 'Fewer goods being traded around the whole world' }, { en: 'Factories closing across Britain' }],
        answer: 0,
        why: { en: 'Steam engines, factory machines and railways let industrial societies produce far more than ever before.' }
      },
      {
        stim: { text: { en: 'James Watt partnered with the manufacturer Matthew Boulton. Over fifteen years they sold engines to mines, paper mills, ironworks and cotton mills. Factories could now use coal instead of relying on water wheels, horses or wind.' }, src: { en: 'Adapted from "Innovations and Innovators of the Industrial Revolution" by Malcolm F. Purinton, OER Project' } },
        q: { en: 'Which change in production does the passage best explain?' },
        choices: [{ en: 'Factories were no longer tied to rivers' }, { en: 'Factories began relying mainly on wind power' }, { en: 'Mines stopped using steam engines' }, { en: 'Production moved back into homes' }],
        answer: 0,
        why: { en: 'Coal-fired engines meant a factory did not need a fast river, so industry could grow in cities near coal and transport.' }
      }
    ]
  },
  learned: [
    { en: '[[steam engine|Steam engines]] burning coal, a [[fossil fuel|fossil fuel]], powered mines, mills, [[locomotive|locomotives]] and [[steamship|steamships]].' },
    { en: 'Railways, steamships and the [[telegraph|telegraph]] moved goods, people and news faster and cheaper, tying the world\'s economies closer together.' },
    { en: 'After about 1850, the [[second industrial revolution|second industrial revolution]] brought cheap [[steel|steel]], chemicals, electricity and oil.' }
  ],
  reflect: {
    q: { en: 'AP practice: Explain one way an industrial innovation changed how goods or information moved in the 1800s.' },
    starter: { en: 'One innovation that changed how goods or information moved was' }
  }
};
