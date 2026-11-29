/* HISTORYWALKER · Episode 5.3 · The Industrial Revolution Begins (AP World Topic 5.3, c. 1750–1900)
   Manchester in 1830, the year the Liverpool and Manchester Railway opened: cotton mills, steam engines, coal, canals,
   child labor, and the global links (American cotton grown by enslaved people, Indian cloth) behind them.
   Content source: OER Project, World History AP, Unit 5 "Revolutions", Lesson 5.3 "The Industrial Revolution Begins"
   (driving question: "What factors drove the expansion of industrial production and ultimately led to the Industrial
   Revolution?"), and the article "The Industrial Revolution" by Cynthia Stokes-Brown (OER Project). Facts here come
   from that reading and the AP course framework for Topic 5.3: fossil fuels, Newcomen's 1712 engine, Watt's engine
   (patent ran out in 1800), cotton and the move from homes to factories, steam locomotives in the early 1800s, Britain
   having cut most of its trees by the early 1700s, and the question "Why Britain?"
   Reading stands: an adapted reading from that article, and Friedrich Engels, The Condition of the Working Class in
   England (1845; 1887 English translation, public domain). The Tocqueville line in the Void's questions is from his
   1835 journey to England (public domain).
   English only, AP level. Child labor and slavery are told plainly and with care. */
window.EPISODE = {
  id: '5.3',
  realm: 5,
  sol: 'AP 5.3',
  style: 'europe',
  weather: { sky: 'drizzle', time: 'day' },
  title: { en: 'The Industrial Revolution Begins' },
  place: { en: 'Manchester, England, 1830' },
  intro: [
    { en: 'The Void is choking Manchester\'s mills with smoke. People are forgetting how, and why, the machines began here!' },
    { en: 'Talk to the 4 people, read the 2 sources on the lecterns, find fuel for a mill engine, then wake the time stone.' }
  ],
  scenes: {
    at: [-2.24, 53.48],
    year: 1830,
    start: [
      { en: 'In 1830, Manchester is the busiest factory town in the world. People call it "Cottonopolis."' },
      { en: 'Steam engines burn coal to spin and weave cotton in huge mills.' },
      { en: 'This year a new railway joins it to the port of Liverpool. How did all this begin, and why here?' }
    ],
    guess: {
      q: { en: 'Before about 1700, almost all the energy people used came from muscles, wind, water and wood. What changed?' },
      choices: [{ t: { en: '⛏️ People began burning coal on a huge scale' }, ok: true }, { t: { en: '☀️ People learned to use solar power' } }],
      why: { en: 'Coal! Fossil fuels store energy from ancient forests. Burning them in engines gave far more power than muscles or waterwheels.' }
    },
    page: { en: 'Moving spinning and weaving from homes to steam-powered factories was, one historian wrote, like "trading a bicycle for a jumbo jet."' },
    next: {
      q: { en: 'Britain was first. Would industry stay in Britain alone?' },
      choices: [{ t: { en: '🌍 No, it spread to other countries' }, ok: true }, { t: { en: '🔒 Yes, the secrets stayed in Britain' } }],
      why: { en: 'Britain guarded its designs, but they spread anyway: to Belgium, France, the German states, the United States, Russia and Japan. That is topic 5.4.' }
    }
  },
  start: [15, 12],
  map: [
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
    'WllxllllXXXXllllXXXXlllllXXXXllW',
    'WlllllllXXXXllllXXXXlllllXXXXllW',
    'WlllllllXXdXllllXXdXlllllXdXXllW',
    'WllllllllllllllllllllllllllllllW',
    'W~~~~~~~~~~~B~~~~~~~~~~~B~~~~~~W',
    'WllllllllllllllllllllllllllllllW',
    'WlRRRlRRRllllDDDDDDDlllllRRRlllW',
    'WlhdhlhdhllllDDDdDDDlllllhdhlllW',
    'WllllllllllllllllllllllllllllllW',
    'WlRRRlRRRlRRRlllllllllRRRlRRRllW',
    'WlhdhlhdhlhdhllllllllllhdhlhdhlW',
    'WllllllllllllllllllllllllllxlllW',
    'W------------------------------W',
    'WllllxlllllllllllllllllllllllllW',
    'WlRRRlRRRllJJJJlllRRRlRRRllllllW',
    'WlhdhlhdhllJJdJlllhdhlhdhllllllW',
    'WllllllllllllllllllllllllllllllW',
    'WllmmmlmmmlllllllllllllllllllllW',
    'WllllllllllllllllllllllllllllllW',
    'WllllllllllllllllllllllllllllllW',
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW'
  ],
  words: {
    'industrial revolution': { en: 'the shift, starting in Britain in the 1700s, from making goods by hand at home to making them with machines and fossil fuels in factories' },
    'fossil fuel': { en: 'a fuel formed from ancient plants or animals over millions of years, such as coal, oil and natural gas' },
    'steam engine': { en: 'a machine that burns fuel to boil water and uses the steam to make motion' },
    'factory system': { en: 'making goods in large buildings where workers run machines, with set hours and wages, instead of at home' },
    'textile': { en: 'cloth, or anything woven or knitted, like cotton or wool cloth' },
    'capital': { en: 'money and goods used to start or grow a business, like building a mill' },
    'enclosure': { en: 'fencing off common village land into private farms; it pushed many rural people to look for work in towns' },
    'urbanization': { en: 'the growth of cities as people move from the countryside to find work' },
    'child labor': { en: 'children working for wages, often long hours in dangerous jobs' },
    'raw material': { en: 'a natural material used to make goods, like raw cotton for cloth' }
  },
  npcs: [
    {
      x: 13, y: 3, name: { en: 'Hannah' }, role: { en: 'Mill worker, age 14' },
      look: { skin: 0, hair: '#8a5a2a', shirt: '#6a7a8a', robe: true, style: 'bun' },
      lines: [
        { en: 'My grandmother spun thread at home, at her own pace. I work in the mill, at the speed of the machines.' },
        { en: 'This is the [[factory system|factory system]]: hundreds of us, one huge building, one steam engine turning every machine. Bells tell us when to start and stop.' },
        { en: 'I started at nine. Many mill workers are children. We are small enough to crawl under the machines to fix threads, and we are paid less than men.' },
        { en: 'Twelve hours a day, six days a week. Cotton dust fills the air. People in Parliament are starting to ask questions about [[child labor|child labor]].' }
      ],
      ask: {
        stat: 'hei',
        q: { en: 'How did the factory system change work compared with spinning at home?' },
        choices: [
          { ok: true, t: { en: 'Machines and clocks now set the pace of work' }, why: { en: 'Yes. In factories, workers ran machines for wages, on fixed hours set by the owner, often including children.' } },
          { t: { en: 'Workers could now choose their own hours' }, why: { en: 'No. Home workers had more control of their time. Factory workers kept the mill\'s hours.' } },
          { t: { en: 'Children no longer had to work' }, why: { en: 'No. Children worked in many early mills, often for long hours and low pay.' } },
          { t: { en: 'Cloth was now made only by hand' }, why: { en: 'No. The opposite: machines, powered by water and then steam, did the spinning and weaving.' } }
        ]
      }
    },
    {
      x: 22, y: 2, name: { en: 'Thomas' }, role: { en: 'Engine man' },
      look: { skin: 1, hair: '#2a2a2a', shirt: '#4a3a2a', pants: '#2a2a2a', hat: '#1a1a1a', style: 'short' },
      lines: [
        { en: 'I keep the mill\'s [[steam engine|steam engine]] running. It burns coal, a [[fossil fuel|fossil fuel]] made from forests that grew hundreds of millions of years ago.' },
        { en: 'Britain cut down most of its trees by the early 1700s. Miners dug deeper for coal, and the deep mines flooded.' },
        { en: 'In 1712 Thomas Newcomen built a coal-powered steam engine to pump that water out. More than fifty years later James Watt, a Scottish instrument maker, designed a much better one.' },
        { en: 'With steam, a mill no longer needs a fast river. It can stand anywhere coal can reach, so mills crowd into towns like this one.' }
      ],
      ask: {
        stat: 'loc',
        q: { en: 'Why was the steam engine first built?' },
        choices: [
          { ok: true, t: { en: 'To pump water out of deep coal mines' }, why: { en: 'Yes. Newcomen\'s engine of 1712 pumped water from flooded mines. Later engines powered factories, trains and ships.' } },
          { t: { en: 'To pull trains between cities' }, why: { en: 'No. Steam locomotives came in the early 1800s, about a century after the first steam engines.' } },
          { t: { en: 'To spin cotton in Indian workshops' }, why: { en: 'No. The first steam engines worked in British coal mines.' } },
          { t: { en: 'To cut down Britain\'s forests faster' }, why: { en: 'No. The forests were mostly gone already. That is why Britain turned to coal.' } }
        ]
      }
    },
    {
      x: 12, y: 8, name: { en: 'Samuel' }, role: { en: 'Cotton broker\'s clerk' },
      look: { skin: 1, hair: '#4a3020', shirt: '#2a2a3a', pants: '#2a2a2a', hat: '#1a1a1a', style: 'short' },
      lines: [
        { en: 'I buy [[raw material|raw cotton]] at the Exchange. Not one cotton plant grows in England\'s cold, wet fields. It all comes from abroad.' },
        { en: 'Most of it comes from the southern United States, grown on plantations by enslaved African Americans. Cheap cotton for our mills rests on their forced labor.' },
        { en: 'For centuries, India made the finest cotton cloth in the world. British tariffs kept much Indian cloth out, and now our machines make cloth cheaper than Indian hand weavers can.' },
        { en: 'Profits from trade, and from the slave trade, built banks and paid for mills. Money to invest in business is called [[capital|capital]].' }
      ],
      ask: {
        stat: 'mov',
        q: { en: 'Which best describes how Manchester\'s mills were tied to the wider world?' },
        choices: [
          { ok: true, t: { en: 'They depended on cotton grown by enslaved people abroad' }, why: { en: 'Yes. British industry relied on imported raw cotton, much of it grown by enslaved people in the Americas, and sold cloth around the world.' } },
          { t: { en: 'They used only cotton grown in English fields' }, why: { en: 'No. Cotton does not grow in England\'s climate. All of it was imported.' } },
          { t: { en: 'They bought cloth from India to resell' }, why: { en: 'No. The mills made cloth themselves, and British cloth began to undersell Indian hand-made cloth.' } },
          { t: { en: 'They had no links to slavery or empire' }, why: { en: 'No. Slave-grown cotton and profits from Atlantic trade were closely tied to British industry.' } }
        ]
      }
    },
    {
      x: 10, y: 14, name: { en: 'Mary' }, role: { en: 'Railway ticket seller' },
      look: { skin: 1, hair: '#2b1d14', shirt: '#3a6a5a', robe: true, style: 'long' },
      lines: [
        { en: 'This year the Liverpool and Manchester Railway opened, the first line between two cities with trains pulled only by steam locomotives.' },
        { en: 'Cotton comes in from the port of Liverpool, and finished cloth goes out, faster and cheaper than by canal or road.' },
        { en: 'Why did all this start in Britain? People here argue about it. We have coal near rivers and canals, merchants with money to invest, and colonies that buy our cloth.' },
        { en: 'Parliament protects property and trade, and the navy guards the sea routes. Other places had coal too, like China. History is not only about one thing.' }
      ],
      ask: {
        stat: 'loc',
        q: { en: 'Which was one reason Britain industrialized first?' },
        choices: [
          { ok: true, t: { en: 'Coal near water, plus capital and colonial markets' }, why: { en: 'Yes. Accessible coal, capital from trade, colonial markets and raw materials, and a government that protected property all helped.' } },
          { t: { en: 'Britain was the only country with any coal' }, why: { en: 'No. Other places, like China, had coal. The question is why Britain used it first.' } },
          { t: { en: 'Britain\'s king banned all trade with other nations' }, why: { en: 'No. Britain traded worldwide. Its trade and navy were part of the story.' } },
          { t: { en: 'Britain had no farmers left by 1700' }, why: { en: 'No. Most Britons still farmed in 1700. Changes in farming, like enclosure, slowly freed workers for towns.' } }
        ]
      }
    },
    {
      doc: true, x: 20, y: 12, icon: '📖',
      name: { en: 'Why Britain?' }, role: { en: 'Reading' },
      src: { en: 'Adapted from "The Industrial Revolution" by Cynthia Stokes-Brown, OER Project' },
      lines: [
        { en: 'Before industrialization, people supplied their own energy, with help from animals, windmills and waterwheels. Little extra energy could be saved. In the 1700s people began using fossil fuels, which store huge amounts of energy.' },
        { en: 'Coal, oil and gas are not spread evenly around the world. Britain had cut most of its trees by the early 1700s, so it turned to coal. In 1712 Thomas Newcomen built a coal-powered steam engine to pump water from mines. James Watt later designed a better one. By 1900, engines burned ten times more efficiently than a hundred years earlier.' },
        { en: 'Steam engines moved spinning and weaving from homes into factories. Early in the 1800s the British invented steam locomotives and steamships. Britain had coal, but so did other places, like China. So why did industrialization start in Britain? Historians point to many causes working together.' }
      ],
      ask: {
        stat: 'loc',
        q: { en: 'Causation: according to the reading, why did Britain turn to coal?' },
        choices: [
          { ok: true, t: { en: 'It had cut down most of its forests' }, why: { en: 'Yes. With most trees gone by the early 1700s, Britain needed another fuel, and it had coal underground.' } },
          { t: { en: 'Coal was the only fuel that existed' }, why: { en: 'No. Wood, wind and water were used for centuries. Coal stored far more energy, and Britain\'s wood was running out.' } },
          { t: { en: 'China sold Britain cheap coal' }, why: { en: 'No. Britain mined its own coal. The reading notes China had coal too.' } },
          { t: { en: 'Steam engines could burn nothing else' }, why: { en: 'No. Coal came first: the steam engine was built to pump water out of coal mines.' } }
        ]
      }
    },
    {
      doc: true, x: 29, y: 19, icon: '📜',
      name: { en: 'Engels: The Great Towns' }, role: { en: 'Primary source' },
      src: { en: 'Friedrich Engels, The Condition of the Working Class in England, 1845 (English translation, 1887)' },
      lines: [
        { en: '"Every great city has one or more slums, where the working-class is crowded together."' },
        { en: 'Who and when: Friedrich Engels was the son of a German factory owner. He lived in Manchester and managed his family\'s cotton business. In 1845 he published a book about the lives of the city\'s workers.' },
        { en: 'What he saw: crowded, damp housing, dirty water and air, long hours and short lives. [[urbanization|Urbanization]] was so fast that cities could not build homes, sewers or clean water quickly enough.' },
        { en: 'What came next: three years later, Engels and Karl Marx wrote The Communist Manifesto. Others pushed for reform: laws limiting child labor, labor unions, and public health. That is topic 5.8.' }
      ],
      ask: {
        stat: 'hei',
        q: { en: 'Sourcing: what is most important to know about Engels\'s point of view?' },
        choices: [
          { ok: true, t: { en: 'He saw workers\' lives up close and wanted change' }, why: { en: 'Yes. He lived in Manchester and wrote to expose workers\' conditions. He later helped write The Communist Manifesto.' } },
          { t: { en: 'He was a mill worker who never left England' }, why: { en: 'No. Engels was the son of a German factory owner and managed his family\'s business in Manchester.' } },
          { t: { en: 'He wrote to praise the factory owners' }, why: { en: 'No. His book criticized the conditions that factory owners and fast growth created.' } },
          { t: { en: 'He wrote before any factories existed' }, why: { en: 'No. He wrote in 1845, when Manchester was full of mills.' } }
        ]
      }
    }
  ],
  houses: [
    { at: [10, 3], name: { en: 'Overseer Mr. Platt' }, look: { skin: 1, hair: '#5a4a3a', shirt: '#2a2a2a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'The bell rings at half past five. Late workers lose wages.' }, { en: 'The machines must never stop. Time is money.' }] },
    { at: [18, 3], name: { en: 'Spinner Martha' }, look: { skin: 0, hair: '#6a4a2a', shirt: '#7a6a5a', robe: true, style: 'bun' },
      lines: [{ en: 'One spinning machine does the work of many hand spinners.' }, { en: 'Cloth gets cheaper. Hand spinners in the villages lose their trade.' }] },
    { at: [26, 3], name: { en: 'Weaver Jack' }, look: { skin: 1, hair: '#3a2a1a', shirt: '#4a5a3a', style: 'short' },
      lines: [{ en: 'I wove by hand for twenty years. Now power looms do it faster.' }, { en: 'Some weavers broke machines in protest. It did not stop them.' }] },
    { at: [3, 8], name: { en: 'Lodger Patrick' }, look: { skin: 0, hair: '#a04a2a', shirt: '#5a5a3a', style: 'short' },
      lines: [{ en: 'I came from Ireland for work in the mills.' }, { en: 'Eight of us share two rooms here.' }] },
    { at: [7, 8], name: { en: 'Grandma Ellen' }, look: { skin: 0, hair: '#d0d0d0', shirt: '#4a4a5a', robe: true, style: 'bun' },
      lines: [{ en: 'I grew up on a farm. Then the common land was fenced off.' }, { en: 'That is [[enclosure|enclosure]]. My family came to town to find work.' }] },
    { at: [16, 8], name: { en: 'Exchange porter Will' }, look: { skin: 2, hair: '#2b1d14', shirt: '#3a3a4a', style: 'short' },
      lines: [{ en: 'Merchants meet here to buy cotton and sell cloth.' }, { en: 'News of prices from New Orleans and Bombay matters here.' }] },
    { at: [26, 8], name: { en: 'Shopkeeper Mrs. Hale' }, look: { skin: 1, hair: '#5a3a2a', shirt: '#7a4a4a', robe: true, style: 'long' },
      lines: [{ en: 'Cotton cloth is so cheap now that even poor families buy it.' }, { en: 'Before, most people wore rough wool or linen.' }] },
    { at: [3, 11], name: { en: 'Washerwoman Bridget' }, look: { skin: 0, hair: '#7a4a2a', shirt: '#6a8a9a', robe: true, style: 'bun' },
      lines: [{ en: 'The smoke turns the washing grey before it is dry.' }, { en: 'The river is black with dye from the mills.' }] },
    { at: [7, 11], name: { en: 'Brick maker Joe' }, look: { skin: 1, hair: '#3a2a1a', shirt: '#7a5a3a', style: 'short' },
      lines: [{ en: 'We cannot make bricks fast enough. The town grows every month.' }, { en: 'Houses go up back to back, with no space between.' }] },
    { at: [11, 11], name: { en: 'Doctor Kay' }, look: { skin: 0, hair: '#4a4a4a', shirt: '#2a2a3a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'Crowded houses and dirty water spread fever.' }, { en: 'Many children here do not live to see five.' }] },
    { at: [24, 11], name: { en: 'Canal clerk Peter' }, look: { skin: 1, hair: '#6a5a3a', shirt: '#3a5a6a', style: 'short' },
      lines: [{ en: 'Canals carried coal cheaply before the railway came.' }, { en: 'Cheap coal meant cheap power for the mills.' }] },
    { at: [28, 11], name: { en: 'Teacher Miss Grey' }, look: { skin: 0, hair: '#3a2a1a', shirt: '#4a4a6a', robe: true, style: 'long' },
      lines: [{ en: 'I teach mill children on Sundays, their only day off.' }, { en: 'Most of them cannot read yet.' }] },
    { at: [3, 16], name: { en: 'Railway navvy Dan' }, look: { skin: 1, hair: '#2a2a2a', shirt: '#5a4a3a', style: 'short' },
      lines: [{ en: 'I dug the railway cutting with a shovel.' }, { en: 'Steam pulls the trains, but people built every mile.' }] },
    { at: [7, 16], name: { en: 'Seamstress Alice' }, look: { skin: 1, hair: '#8a5a2a', shirt: '#8a4a6a', robe: true, style: 'bun' },
      lines: [{ en: 'Cheap factory cloth means more sewing work for me.' }, { en: 'Machines changed one trade and made more of another.' }] },
    { at: [13, 16], name: { en: 'Station master Mr. Booth' }, look: { skin: 0, hair: '#7a7a7a', shirt: '#1a2a4a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'Trains run on a timetable. Even the clocks must agree now.' }, { en: 'Liverpool to Manchester in under two hours!' }] },
    { at: [19, 16], name: { en: 'Pawnbroker Mr. Ash' }, look: { skin: 1, hair: '#5a4a3a', shirt: '#3a3a3a', style: 'short' },
      lines: [{ en: 'When wages are late, families pawn their Sunday clothes.' }, { en: 'They buy them back on payday. Every week.' }] },
    { at: [23, 16], name: { en: 'Inventor\'s son George' }, look: { skin: 0, hair: '#c9a24a', shirt: '#3a5a3a', style: 'short' },
      lines: [{ en: 'My father tinkers with looms every night.' }, { en: 'A good patent can make a family rich.' }] }
  ],
  signs: [
    { x: 3, y: 1, text: { en: 'COTTON MILLS · Steam-powered spinning. Hands wanted, ages 9 and up.' } },
    { x: 27, y: 12, text: { en: 'COTTON EXCHANGE · Raw cotton from the American South and Egypt. Finished cloth to the world.' } },
    { x: 5, y: 14, text: { en: 'LIVERPOOL AND MANCHESTER RAILWAY · Opened 1830. Trains pulled by steam locomotives.' } }
  ],
  finds: [
    { clueAt: [20, 20], at: [20, 18], decor: 'coinold', clue: { en: 'From this note, walk 2 steps north.' },
      text: { en: 'A worker\'s penny token! Some mills paid wages in tokens that could only be spent in the owner\'s own shop.' } }
  ],
  scraps: [[1, 1], [30, 1], [1, 20]],
  smudges: [[12, 9], [20, 17]],
  quest: {
    stat: 'reg',
    title: { en: 'Fuel for the Engine' },
    giver: {
      x: 23, y: 8, name: { en: 'Joseph' }, role: { en: 'Stoker' },
      look: { skin: 1, hair: '#2a2a2a', shirt: '#5a4a3a', pants: '#2a2a2a', style: 'short' },
      lines: [
        { en: 'I feed the fire under the engine of the north mill. The Void\'s shades emptied my fuel store, and the engine is slowing!' },
        { en: 'If it stops, every machine stops, and hundreds of workers lose a day\'s pay. Ask the canal boatman on the north bank. He knows where every load of fuel lands.' }
      ],
      wait: { en: 'The boatman works on the north bank of the canal, at the west end. Cross a canal bridge.' },
      thanks: { en: 'The engine roars again! Coal, steam and cotton: Manchester runs on all three. Thank you!' }
    },
    contact: {
      x: 3, y: 6, name: { en: 'Abel' }, role: { en: 'Canal boatman' },
      look: { skin: 1, hair: '#5a4a3a', shirt: '#4a5a6a', pants: '#3a3a3a', hat: '#2a2a2a', style: 'short' },
      lines: [
        { en: 'My boat brings loads up the canal every day. Canals cut the price of coal in half when they were built.' },
        { en: 'The engine keeper of the east mill will buy your fuel. He waits just east of his mill, on the north street.' }
      ]
    },
    action: {
      type: 'trade',
      trader: {
        x: 29, y: 3, name: { en: 'Ned' }, role: { en: 'Engine keeper' },
        look: { skin: 0, hair: '#3a2a1a', shirt: '#3a3a3a', pants: '#2a2a2a', hat: '#1a1a1a', style: 'short' },
        lines: [{ en: 'An engine this size eats tons of fuel a day. It needs a fuel that packs a lot of energy into a small load.' }]
      },
      q: { en: 'Which fuel will keep the mill engine running? Bring it to me.' },
      choices: [
        { ok: true, at: [2, 19], icon: '🛒', t: { en: 'A cart of coal from the canal wharf' },
          why: { en: 'Yes! Coal stores huge amounts of energy, and canals made it cheap. Coal powered Britain\'s engines.' } },
        { at: [16, 19], icon: '🪵', t: { en: 'A cart of firewood' },
          why: { en: 'No. Britain had cut most of its trees by the early 1700s. There was not enough wood to feed the engines. That is why it turned to coal.' } },
        { at: [25, 19], icon: '🌾', t: { en: 'A sack of grain' },
          why: { en: 'No. Grain feeds people and horses, the old sources of energy. A steam engine needs fuel to burn.' } }
      ],
      item: { icon: '⚙️', name: { en: 'A running mill engine' } }
    }
  },
  challenge: {
    at: [15, 19],
    type: 'levers', // in the world; the card version (combo) is the fallback
    // five levers: fuel (by the canal), money (by the Exchange), cotton (by the mills), workers (by the houses), government (by the railway)
    spots: [[14, 6], [20, 8], [5, 2], [5, 12], [26, 14]],
    stat: 'loc',
    title: { en: 'Why Britain first?' },
    intro: { en: 'The Void scrambled the causes of the [[industrial revolution|Industrial Revolution]]. Set the five levers the way they really were in Britain, then test them at the stone.' },
    switches: [
      { name: { en: 'Fuel' }, icon: '⛏️', start: 0,
        states: [{ en: 'Firewood from great forests' }, { en: 'Coal near rivers and canals' }] },
      { name: { en: 'Money to build mills' }, icon: '💷', start: 0,
        states: [{ en: 'Only the king pays for new businesses' }, { en: 'Merchants invest profits from trade and slavery' }] },
      { name: { en: 'Raw cotton' }, icon: '🌱', start: 0,
        states: [{ en: 'Grown in English fields' }, { en: 'Grown abroad, much of it by enslaved people' }] },
      { name: { en: 'Workers' }, icon: '👷', start: 0,
        states: [{ en: 'Nearly everyone must stay on the farms' }, { en: 'Enclosure and better farming free people for towns' }] },
      { name: { en: 'Government' }, icon: '🏛️', start: 0,
        states: [{ en: 'Bans new machines to protect old jobs' }, { en: 'Protects property, patents and sea trade' }] }
    ],
    results: {
      '1,1,1,1,1': { ok: true,
        t: { en: 'That is Britain around 1800: coal near water, capital from trade and slavery, imported cotton, workers free to move, and a government that protected property and trade.' },
        show: [{ icon: '⛏️', ok: true, t: { en: 'cheap coal' } }, { icon: '💷', ok: true, t: { en: 'capital to invest' } }, { icon: '🌱', ok: true, t: { en: 'imported cotton' } }, { icon: '👷', ok: true, t: { en: 'workers for towns' } }, { icon: '🏛️', ok: true, t: { en: 'property and trade protected' } }] },
      '0,1,1,1,1': { ok: false,
        t: { en: 'Fuel is off. Britain had cut most of its trees by the early 1700s. It turned to coal, often near rivers and canals.' },
        show: [{ icon: '⛏️', ok: false, t: { en: 'the forests were gone' } }] },
      '1,0,1,1,1': { ok: false,
        t: { en: 'Money is off. Private merchants and bankers built the mills with profits from trade, including the slave trade. The king did not fund them.' },
        show: [{ icon: '💷', ok: false, t: { en: 'private capital built the mills' } }] },
      '1,1,0,1,1': { ok: false,
        t: { en: 'Cotton is off. Cotton does not grow in England\'s climate. Britain imported it, much of it from slave plantations in the Americas.' },
        show: [{ icon: '🌱', ok: false, t: { en: 'cotton cannot grow in England' } }] },
      '1,1,1,0,1': { ok: false,
        t: { en: 'Workers are off. Changes in farming, like enclosure, meant fewer people were needed on the land, so many moved to towns for factory jobs.' },
        show: [{ icon: '👷', ok: false, t: { en: 'workers were freed for towns' } }] },
      '1,1,1,1,0': { ok: false,
        t: { en: 'Government is off. Parliament protected property and patents and the navy guarded trade. Some workers did break machines, but the government did not ban them.' },
        show: [{ icon: '🏛️', ok: false, t: { en: 'machines were protected, not banned' } }] }
    },
    otherwise: { ok: false, t: { en: 'More than one lever is off. Think like a historian: where did the energy, the money, the cotton and the workers come from, and what did the government protect?' } },
    success: { en: 'The mills hum again! No single cause made Britain first. Coal, capital, cotton, workers and government all worked together.' }
  },
  boss: {
    at: [30, 20], stat: 'hei', need: 3,
    name: { en: 'The Void' },
    appear: { en: 'The Void hides in the southeast corner, past the market. Smoke thickens as you come near.' },
    taunt: { en: 'Machines, coal, cities, chains. It all just happened. Why ask why?' },
    win: { en: 'The smoke lifts. The chronicle page of the Industrial Revolution is yours.' },
    questions: [
      {
        stim: { title: { en: 'Some key inventions' }, rows: [[{ en: 'Year' }, { en: 'Invention' }], [{ en: '1712' }, { en: 'Newcomen\'s steam engine pumps water from coal mines' }], [{ en: '1769' }, { en: 'Arkwright\'s water frame spins cotton thread' }], [{ en: '1769' }, { en: 'Watt patents a better steam engine' }], [{ en: '1830' }, { en: 'Liverpool and Manchester Railway opens' }]], src: { en: 'Dates of first use or patent' } },
        q: { en: 'Which pattern does the table best show?' },
        choices: [{ en: 'Steam power spread from mines to mills to railways' }, { en: 'Railways came first and led to steam engines' }, { en: 'Most inventions came from Asia' }, { en: 'Inventions stopped after 1769' }],
        answer: 0,
        why: { en: 'The steam engine began in coal mines, then powered mills, then pulled trains: each step built on the last.' }
      },
      {
        stim: { text: { en: 'Britain had cut most of its trees by the early 1700s. Miners dug deeper for coal, where flooding was a problem. In 1712, Thomas Newcomen built a coal-powered steam engine that pumped water from the mines.' }, src: { en: 'Adapted from "The Industrial Revolution" by Cynthia Stokes-Brown, OER Project' } },
        q: { en: 'The passage best supports which claim?' },
        choices: [{ en: 'A shortage of wood pushed Britain toward coal and steam' }, { en: 'Steam engines were first built to pull trains' }, { en: 'Britain\'s forests grew larger in the 1700s' }, { en: 'Coal mines in Britain were always dry' }],
        answer: 0,
        why: { en: 'With little wood left, Britain mined coal, and the need to pump flooded mines led to the steam engine.' }
      },
      {
        stim: { text: { en: '"From this foul drain the greatest stream of human industry flows out to fertilise the whole world. From this filthy sewer pure gold flows."' }, src: { en: 'Alexis de Tocqueville, a French visitor, writing about Manchester, 1835' } },
        q: { en: 'Tocqueville\'s description best shows that industrial Manchester...' },
        choices: [{ en: 'made great wealth amid terrible living conditions' }, { en: 'was a quiet farming village' }, { en: 'produced nothing for other countries' }, { en: 'had clean air and modern sewers' }],
        answer: 0,
        why: { en: 'He saw both sides: huge wealth and global trade ("pure gold"), and dirt, crowding and pollution ("foul drain").' }
      },
      {
        stim: { text: { en: '"Every great city has one or more slums, where the working-class is crowded together."' }, src: { en: 'Friedrich Engels, The Condition of the Working Class in England, 1845' } },
        q: { en: 'Which development best explains the conditions Engels describes?' },
        choices: [{ en: 'Fast urbanization as workers moved to factory towns' }, { en: 'People leaving cities to farm in the countryside' }, { en: 'Governments building too many new houses' }, { en: 'Factories moving out of Britain' }],
        answer: 0,
        why: { en: 'Workers poured into factory towns faster than homes, sewers and clean water could be built, so they crowded into slums.' }
      },
      {
        stim: { text: { en: 'At the start of the 1700s, British colonies in North America produced a lot of cotton. Spinning and weaving were done at home or with waterwheels and windmills. Steam engines moved textile work from homes to factories.' }, src: { en: 'Adapted from "The Industrial Revolution" by Cynthia Stokes-Brown, OER Project' } },
        q: { en: 'Based on the passage, how did steam engines change textile production?' },
        choices: [{ en: 'They moved work from homes into factories' }, { en: 'They moved work from factories into homes' }, { en: 'They ended the need for raw cotton' }, { en: 'They let cotton grow in Britain' }],
        answer: 0,
        why: { en: 'Steam powered many machines in one building, so spinning and weaving moved from homes into factories.' }
      },
      {
        stim: { text: { en: 'In 1793, when a British mission led by Lord Macartney visited China, the center of the global economy was in East and South Asia, not in Europe.' }, src: { en: 'Based on the OER Project lesson "Macartney\'s Expedition and the Global Economy"' } },
        q: { en: 'The Industrial Revolution most changed this situation by...' },
        choices: [{ en: 'shifting economic power toward industrial Europe' }, { en: 'making China the world\'s first industrial power' }, { en: 'ending all trade between Europe and Asia' }, { en: 'keeping Asia\'s share of world output the same' }],
        answer: 0,
        why: { en: 'Machines and fossil fuels let Britain, then other industrial states, produce far more, shifting global economic power toward Europe and later the US.' }
      },
      {
        stim: { text: { en: 'Britain had coal. But so did other places, such as China. Historians ask why industrialization started in Britain and not elsewhere.' }, src: { en: 'Adapted from "The Industrial Revolution" by Cynthia Stokes-Brown, OER Project' } },
        q: { en: 'Which is the best historical answer to that question?' },
        choices: [{ en: 'Several causes worked together in Britain' }, { en: 'Only Britain had coal and iron' }, { en: 'Britain was the only state with farms' }, { en: 'Chinese leaders banned all machines' }],
        answer: 0,
        why: { en: 'Coal near water, capital, colonies and markets, workers freed from farms and supportive government combined. No single cause explains it.' }
      },
      {
        stim: { title: { en: 'Where Manchester\'s cotton mills got their raw cotton, early 1800s' }, rows: [[{ en: 'Source' }, { en: 'Labor' }], [{ en: 'Southern United States (most)' }, { en: 'Enslaved African Americans' }], [{ en: 'Caribbean and Brazil' }, { en: 'Mostly enslaved workers' }], [{ en: 'England' }, { en: 'None: cotton does not grow there' }]], src: { en: 'Summary of the cotton trade, early 1800s' } },
        q: { en: 'The table best supports which claim?' },
        choices: [{ en: 'British industry depended on slave labor abroad' }, { en: 'British mills used only local cotton' }, { en: 'Slavery had ended everywhere by 1800' }, { en: 'Cotton was grown mostly by factory workers' }],
        answer: 0,
        why: { en: 'Britain could not grow cotton. Its mills ran on cotton grown mostly by enslaved people in the Americas.' }
      }
    ]
  },
  learned: [
    { en: 'The [[industrial revolution|Industrial Revolution]] began in Britain: [[fossil fuel|fossil fuels]] and [[steam engine|steam engines]] moved work from homes to the [[factory system|factory system]].' },
    { en: 'Why Britain first: coal near water, [[capital|capital]] from trade and slavery, imported cotton, workers freed by [[enclosure|enclosure]], and a government that protected property and trade.' },
    { en: 'Factories brought wealth, cheap cloth and railways, and also [[urbanization|crowded cities]], [[child labor|child labor]] and pollution, tied to slavery and empire abroad.' }
  ],
  reflect: {
    q: { en: 'AP practice: Explain one cause of the Industrial Revolution beginning in Britain.' },
    starter: { en: 'One cause of the Industrial Revolution beginning in Britain was' }
  }
};
