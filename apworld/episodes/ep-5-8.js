/* HISTORYWALKER · Episode 5.8 · Reactions to the Industrial Economy (AP World Topic 5.8, c. 1750–1900)
   Lowell, Massachusetts, in October 1836: the mill girls' turnout (strike) against a rise in the price of company board,
   their boardinghouses and their writing, and the wider answers to industrial work: unions, reform laws such as Britain's
   Factory Act of 1833, socialism and Marx, and state reforms outside the West (Qing Self-Strengthening, Ottoman Tanzimat).
   Content source: OER Project, World History AP, Unit 5 "Revolutions", Lesson 5.8 "Reactions to the Industrial Economy
   from 1750 to 1900 CE" (driving question: "What caused demands for change in industrial societies from 1750 to 1900 CE,
   and how did these demands shape society?"), and the articles "Rise of the Proletariat" by Rachael Hill and Eman M.
   Elshaikh and "Responses to Industrialization" by Rachael Hill (OER Project). Facts here come from those readings (the
   proletariat, women's pay and hours, unions and collective bargaining, reformers and revolutionaries, the Luddites, the
   Factory Act of 1833, barriers to unions in the colonies) and the AP course framework for Topic 5.8. The lesson's
   sourcing activity compares Ottoman and Qing sources. Lowell facts (the 1836 turnout of about 1,500 women, the Factory
   Girls' Association, the boardinghouse rules, the Lowell Offering 1840–1845, Sarah Bagley and Voice of Industry) are
   well-established facts of US labor history, not from the articles.
   Reading stands: the strikers' song as recorded by Harriet Hanson Robinson, Loom and Spindle (1898), and Karl Marx and
   Friedrich Engels, The Communist Manifesto (1848; Samuel Moore's 1888 English translation), both public domain.
   English only, AP level. Child labor, slavery and harsh working conditions are told plainly and with care. */
window.EPISODE = {
  id: '5.8',
  realm: 5,
  sol: 'AP 5.8',
  style: 'europe',
  weather: { sky: 'leaves', time: 'day' },
  title: { en: 'Reactions to the Industrial Economy' },
  place: { en: 'Lowell, Massachusetts, 1836' },
  intro: [
    { en: 'The Void is silencing the mill girls of Lowell! People are forgetting how workers answered the factory age.' },
    { en: 'Talk to the 4 people, read the 2 sources on the lecterns, find the lost handbills, then wake the time stone.' }
  ],
  scenes: {
    at: [-71.31, 42.64],
    year: 1836,
    start: [
      { en: 'In 1836, Lowell, Massachusetts, is America\'s model factory town, built by Boston investors on the Merrimack River.' },
      { en: 'Thousands of young women from New England farms tend the machines and live in company boardinghouses.' },
      { en: 'This October the companies raised the price of board. About 1,500 mill girls have walked out.' }
    ],
    guess: {
      q: { en: 'The mill girls called their strike a "turnout." What did the strikers do?' },
      choices: [{ t: { en: '🚶‍♀️ Walked out of the mills together' }, ok: true }, { t: { en: '🔨 Smashed the machines' } }],
      why: { en: 'They turned out: they left the mills together, marched and held meetings. Smashing machines was what the Luddites in England had done in the 1810s.' }
    },
    page: { en: 'One striker, 11-year-old Harriet Hanson, later remembered leading her whole room out of the mill.' },
    next: {
      q: { en: 'Factories made a new working class and a new middle class. Did family and city life change too?' },
      choices: [{ t: { en: '🏙️ Yes, deeply' }, ok: true }, { t: { en: '🏡 No, it stayed the same' } }],
      why: { en: 'New classes, crowded cities, new roles for women and children: industry changed daily life. That is topic 5.9.' }
    }
  },
  start: [15, 7],
  map: [
    '================================',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    'TllllllllllllllllllllllllllllllT',
    'TlXXXXllXXXXllXXXXllXXXXllXXXXlT',
    'TlXXdXllXXdXllXdXXllXXdXllXXXXlT',
    'TxlllllllllllllllllllllllllllllT',
    'T~~~~B~~~~~~~~~B~~~~~~~~~~B~~~~T',
    'TllllllllllllllllllllllllllllllT',
    'TlRRRRlRRRRllDDDDDllRRRRlRRRRllT',
    'TlhdhhlhhhhllDDdDDllhdhhlhhhhllT',
    'TllllllllllllllllllllllllllllllT',
    'TlQQQQlQQQQlxlmmmlmmmlQQQQlQQQQT',
    'TlhhdhlhhhhlllllllllllhhdhlhhhhT',
    'TllllllllllllllllllllllllllllllT',
    'TlRRRlRRRlllllDDDDDDllllRRRlRRRT',
    'TlhdhlhhhlllllDDdDDDllllhhhlhdhT',
    'TllllllllllllllllllllllllllllllT',
    'T~~~~~~~~~~~B~~~~~~~~~~B~~~~~~~T',
    'T.RR.RR.RRx...T..,....T...,..T.T',
    'T.hd.hh.hd....T.......,...T....T',
    'T........,.......,.....,.......T',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'
  ],
  words: {
    'factory system': { en: 'making goods in large buildings where workers run machines, with set hours and wages, instead of at home' },
    'turnout': { en: 'the Lowell mill workers\' word for a strike: walking out of the mills together' },
    'strike': { en: 'when workers stop work together to win better pay or conditions' },
    'labor union': { en: 'an organization of workers who join together to bargain with employers for better pay, hours and conditions' },
    'collective bargaining': { en: 'many workers making the same demands at once, through a union, instead of one by one' },
    'proletariat': { en: 'Marx\'s word for the working class: people who own nothing but their labor and sell it for wages' },
    'bourgeoisie': { en: 'Marx\'s word for the owners of factories, banks and other means of production' },
    'means of production': { en: 'the things used to make goods, like land, factories, machines and tools' },
    'socialism': { en: 'the idea that the community, not private owners, should own and control the means of production' },
    'communism': { en: 'Marx\'s goal: a society with no private ownership of the means of production and no classes, reached through revolution' },
    'reform': { en: 'changing laws or institutions step by step to improve them, not overthrowing them' },
    'luddite': { en: 'a member of a secret group of English workers in the 1810s who smashed new machines that threatened their jobs' },
    'paternalism': { en: 'when employers control workers\' lives "for their own good," like setting rules for where and how they live' },
    'self-strengthening': { en: 'Qing China\'s effort, from the 1860s, to build arsenals, shipyards and factories with Western technology while keeping Confucian rule' },
    'tanzimat': { en: 'Ottoman reforms from 1839 to 1876 that reorganized law, taxes, the army and schools on European models' }
  },
  npcs: [
    {
      x: 6, y: 5, name: { en: 'Lucy' }, role: { en: 'Weaver, age 17' },
      look: { skin: 0, hair: '#8a5a2a', shirt: '#5a6a8a', robe: true, style: 'bun' },
      lines: [
        { en: 'I came from a farm in New Hampshire. Here I earn cash wages of my own, paid every month.' },
        { en: 'Some girls send money home or pay for a brother\'s schooling. Some just like being free of the farm.' },
        { en: 'We work about twelve hours a day, six days a week. The bell wakes us before five and calls us back after every meal.' },
        { en: 'The [[factory system|factory system]] rules by the clock. Still, for a farm girl, wages are a kind of independence.' }
      ],
      ask: {
        stat: 'pla',
        q: { en: 'Why did many New England farm daughters go to work in the Lowell mills?' },
        choices: [
          { ok: true, t: { en: 'To earn cash wages and some independence' }, why: { en: 'Yes. Mill wages were among the best a young woman could earn, and they brought freedom from farm life, at the price of long hours.' } },
          { t: { en: 'Because the law forced them to leave home' }, why: { en: 'No. No law sent them. They chose to come, mostly for wages.' } },
          { t: { en: 'Because the mills offered short, easy hours' }, why: { en: 'No. Mill girls worked about twelve hours a day, six days a week, at the pace of the machines.' } },
          { t: { en: 'To learn to run their own factories' }, why: { en: 'No. Boston investors owned the mills. Women ran the machines; men were the overseers.' } }
        ]
      }
    },
    {
      x: 12, y: 10, name: { en: 'Abigail' }, role: { en: 'Spinner and turnout leader' },
      look: { skin: 0, hair: '#3a2a1a', shirt: '#7a3a3a', robe: true, style: 'long' },
      lines: [
        { en: 'This month the companies raised what we pay for room and board. It is a wage cut by another name.' },
        { en: 'So we [[turnout|turned out]]. About 1,500 of us walked out, marched through town and held meetings. We formed the Factory Girls\' Association.' },
        { en: 'Alone, one girl is easily replaced. Together, we bargain as one. That is the idea behind a [[labor union|labor union]].' },
        { en: 'Some call us unladylike. We say we are the daughters of free men, and we will not be treated as slaves.' }
      ],
      ask: {
        stat: 'hei',
        q: { en: 'Why did the mill girls act together instead of one by one?' },
        choices: [
          { ok: true, t: { en: 'A whole mill was hard to replace' }, why: { en: 'Yes. That is the power of collective action: owners could fire one girl, but not easily a whole mill.' } },
          { t: { en: 'The law required that strikes be large' }, why: { en: 'No. No law protected strikers then. Acting together was their only strength.' } },
          { t: { en: 'The owners asked them to choose leaders' }, why: { en: 'No. The owners opposed the turnout. Some leaders were fired.' } },
          { t: { en: 'Single workers were not allowed to quit' }, why: { en: 'No. A worker could quit alone, but she lost her job and changed nothing.' } }
        ]
      }
    },
    {
      x: 24, y: 5, name: { en: 'Thomas' }, role: { en: 'Machinist from Manchester' },
      look: { skin: 1, hair: '#4a3020', shirt: '#4a4a3a', pants: '#2a2a2a', hat: '#2a2a2a', style: 'short' },
      lines: [
        { en: 'I built looms in Manchester before I sailed here. In the 1810s the [[luddite|Luddites]] smashed machines there. The army crushed them.' },
        { en: 'In 1833 Parliament passed a Factory Act. No children under nine in textile mills, shorter hours for older children, and inspectors to check.' },
        { en: 'The mill owner Robert Owen wants more: shared ownership. People call it [[socialism|socialism]], the community owning the [[means of production|means of production]].' },
        { en: 'Some workers want [[reform|reform]] through new laws. Others want to replace the whole system. We argue about which road to take.' }
      ],
      ask: {
        stat: 'mov',
        q: { en: 'How did Britain\'s Factory Act of 1833 respond to industrial work?' },
        choices: [
          { ok: true, t: { en: 'It limited child labor in the mills' }, why: { en: 'Yes. It was Britain\'s first real government rule for the industrial workplace, a reform, not a revolution.' } },
          { t: { en: 'It banned all machines in British mills' }, why: { en: 'No. Machines stayed. The law limited the hours of children who worked at them.' } },
          { t: { en: 'It gave all workers the right to vote' }, why: { en: 'No. Most British workers could not vote until later in the century.' } },
          { t: { en: 'It made every mill owned by its workers' }, why: { en: 'No. That was a socialist dream. The Factory Act only set rules for owners.' } }
        ]
      }
    },
    {
      x: 2, y: 10, name: { en: 'Mrs. Hutchins' }, role: { en: 'Boardinghouse keeper' },
      look: { skin: 0, hair: '#9a9a9a', shirt: '#4a3a5a', robe: true, style: 'bun' },
      lines: [
        { en: 'I keep a company boardinghouse. The girls must be in by ten, and the company expects them at church on Sunday.' },
        { en: 'The owners call Lowell a moral factory town. It is also a way to keep close watch on their workers. Some call it [[paternalism|paternalism]].' },
        { en: 'When the companies raised the price of board, my girls paid more, and I was caught in the middle.' },
        { en: 'In the evenings the girls read and write. Some dream of printing their poems and essays in a magazine of their own.' }
      ],
      ask: {
        stat: 'reg',
        q: { en: 'Why did the Lowell companies run boardinghouses with strict rules?' },
        choices: [
          { ok: true, t: { en: 'To reassure parents and watch workers' }, why: { en: 'Yes. Strict rules made parents willing to send daughters, and let the companies watch their workforce.' } },
          { t: { en: 'Because the state ran all housing in Massachusetts' }, why: { en: 'No. The companies built and ran the boardinghouses themselves.' } },
          { t: { en: 'To let workers set their own hours' }, why: { en: 'No. Bells and curfews set the hours, at work and at home.' } },
          { t: { en: 'Because the workers owned the houses' }, why: { en: 'No. The companies owned them and charged the workers for board.' } }
        ]
      }
    },
    {
      doc: true, x: 19, y: 13, icon: '🎵',
      name: { en: 'The Turnout Song' }, role: { en: 'Primary source' },
      src: { en: 'Song of the striking mill workers, Lowell, 1836, as recorded by Harriet Hanson Robinson, Loom and Spindle, 1898' },
      lines: [
        { en: '"Oh! isn\'t it a pity, such a pretty girl as I / Should be sent to the factory to pine away and die? / Oh! I cannot be a slave, / I will not be a slave, / For I\'m so fond of liberty / That I cannot be a slave."' },
        { en: 'Who and when: Harriet Hanson Robinson went to work in the Lowell mills at ten and joined the 1836 turnout. In 1898, as an older woman and a campaigner for women\'s votes, she published a book about the mill girls.' },
        { en: 'Why it matters: the strikers used the language of liberty and slavery to claim the rights of free workers, in a country where millions were truly enslaved, many growing the cotton they spun.' },
        { en: 'What came next: Robinson wrote this down sixty years later. Memory can change details, so historians compare her book with newspapers and company records from the 1830s.' }
      ],
      ask: {
        stat: 'hei',
        q: { en: 'Sourcing: what should a historian keep in mind about this source?' },
        choices: [
          { ok: true, t: { en: 'A former striker recorded it decades later' }, why: { en: 'Yes. Robinson was there, which makes her valuable, but she wrote 60 years later, with her own purpose: honoring the mill girls.' } },
          { t: { en: 'The mill owners wrote it to mock the strike' }, why: { en: 'No. The strikers sang it, and a former striker recorded it.' } },
          { t: { en: 'It was a law passed by Congress in 1836' }, why: { en: 'No. It is a protest song, not a law.' } },
          { t: { en: 'It was printed in The Communist Manifesto' }, why: { en: 'No. The Manifesto came out in 1848 in Europe, and has nothing about Lowell.' } }
        ]
      }
    },
    {
      doc: true, x: 27, y: 16, icon: '📜',
      name: { en: 'The Communist Manifesto' }, role: { en: 'Primary source' },
      src: { en: 'Karl Marx and Friedrich Engels, The Communist Manifesto, 1848 (English translation by Samuel Moore, 1888)' },
      lines: [
        { en: '"The history of all hitherto existing society is the history of class struggles." ... "Working men of all countries, unite!"' },
        { en: 'Who and when: Karl Marx and Friedrich Engels, two German radicals, wrote it in 1848 for the Communist League, a small group of workers, as revolutions swept across Europe.' },
        { en: 'Their argument: the [[bourgeoisie|bourgeoisie]], who own the factories, exploit the [[proletariat|proletariat]], who own only their labor. Workers should overthrow capitalism and own property in common: [[communism|communism]].' },
        { en: 'What came next: few read it at first. Later, socialist parties and unions grew across Europe. Many chose reform through votes and laws instead of revolution.' }
      ],
      ask: {
        stat: 'loc',
        q: { en: 'Sourcing: what was the main purpose of The Communist Manifesto?' },
        choices: [
          { ok: true, t: { en: 'To urge workers to end capitalism' }, why: { en: 'Yes. It was a call to action, written for workers, urging revolution, not small reforms.' } },
          { t: { en: 'To ask factory owners for small raises' }, why: { en: 'No. Marx and Engels wanted to end the owners\' system, not bargain within it.' } },
          { t: { en: 'To praise free markets and Adam Smith' }, why: { en: 'No. It attacked capitalism, the system Smith had described.' } },
          { t: { en: 'To report mill wages to Parliament' }, why: { en: 'No. It was a political pamphlet, not a government report.' } }
        ]
      }
    }
  ],
  houses: [
    { at: [4, 4], name: { en: 'Overseer Mr. Clark' }, look: { skin: 0, hair: '#5a4a3a', shirt: '#2a2a2a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'I keep the weaving room running at full speed.' }, { en: 'Owners reward overseers whose rooms make the most cloth.' }] },
    { at: [10, 4], name: { en: 'Bobbin girl Betsy' }, look: { skin: 0, hair: '#c9a24a', shirt: '#6a8a6a', robe: true, style: 'bun' },
      lines: [{ en: 'I change the full bobbins. I am twelve, the youngest in my room.' }, { en: 'I get breaks between the changes, but never a day off but Sunday.' }] },
    { at: [15, 4], name: { en: 'Spinner Sophronia' }, look: { skin: 0, hair: '#6a4a2a', shirt: '#8a7a6a', robe: true, style: 'long' },
      lines: [{ en: 'Cotton dust fills the air. Many girls cough.' }, { en: 'The windows are kept shut so the damp air keeps the thread from breaking.' }] },
    { at: [22, 4], name: { en: 'Paymaster Mr. Fiske' }, look: { skin: 0, hair: '#7a7a7a', shirt: '#1a2a3a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'Wages are paid once a month, in cash.' }, { en: 'The board money goes straight back to the company.' }] },
    { at: [3, 9], name: { en: 'Weaver Mehitable' }, look: { skin: 0, hair: '#3a2a1a', shirt: '#6a5a8a', robe: true, style: 'bun' },
      lines: [{ en: 'I came to earn money for my brother\'s schooling.' }, { en: 'In a few years I will go home and marry.' }] },
    { at: [15, 9], name: { en: 'Sexton Mr. Ames' }, look: { skin: 0, hair: '#d0d0d0', shirt: '#1a1a1a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'The company built this church for its workers.' }, { en: 'The rules say the girls must keep the Sabbath.' }] },
    { at: [21, 9], name: { en: 'Boarder Eliza' }, look: { skin: 0, hair: '#5a3a1a', shirt: '#8a5a5a', robe: true, style: 'long' },
      lines: [{ en: 'Six of us share one room, two to a bed.' }, { en: 'Still, I never had money of my own before.' }] },
    { at: [4, 12], name: { en: 'Bookseller Mr. Gage' }, look: { skin: 0, hair: '#4a3a2a', shirt: '#3a4a3a', style: 'short' },
      lines: [{ en: 'The mill girls are my best customers.' }, { en: 'Some paste pages of poetry by their machines to learn by heart.' }] },
    { at: [24, 12], name: { en: 'Shopkeeper Mrs. Wood' }, look: { skin: 0, hair: '#6a4a2a', shirt: '#7a4a6a', robe: true, style: 'bun' },
      lines: [{ en: 'The girls spend their wages on bonnets and shawls.' }, { en: 'Some call it waste. I call it their own choice.' }] },
    { at: [3, 15], name: { en: 'Doctor Kimball' }, look: { skin: 0, hair: '#5a5a5a', shirt: '#2a2a3a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'I see coughs from the dust and tired eyes from the lamps.' }, { en: 'Most girls stay only a few years, then go home.' }] },
    { at: [16, 15], name: { en: 'Town clerk Mr. Hale' }, look: { skin: 0, hair: '#8a7a6a', shirt: '#2a3a4a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'Fifteen years ago this was farmland.' }, { en: 'Now Lowell has about 18,000 people, and this year it became a city.' }] },
    { at: [29, 15], name: { en: 'Teacher Miss Lane' }, look: { skin: 0, hair: '#3a2a1a', shirt: '#4a4a6a', robe: true, style: 'long' },
      lines: [{ en: 'Mill girls fill my evening classes.' }, { en: 'After twelve hours of work, they still want grammar and botany.' }] },
    { at: [3, 19], name: { en: 'Canal digger Michael' }, look: { skin: 0, hair: '#a04a2a', shirt: '#5a5a3a', style: 'short' },
      lines: [{ en: 'We Irish dug these canals by hand.' }, { en: 'We live here in the Acre, in shanties the town looks down on.' }] },
    { at: [9, 19], name: { en: 'Laundress Bridget' }, look: { skin: 0, hair: '#7a4a2a', shirt: '#6a8a9a', robe: true, style: 'bun' },
      lines: [{ en: 'I wash for the boardinghouses.' }, { en: 'Farm girls from New England get the mill jobs. Few go to the Irish, yet.' }] }
  ],
  signs: [
    { x: 1, y: 5, text: { en: 'NOTICE · The corporations have raised the price of board in the company houses.' } },
    { x: 12, y: 11, text: { en: 'MERRIMACK STREET · Shops, bookstores and dry goods.' } },
    { x: 10, y: 18, text: { en: 'THE ACRE · Homes of the Irish laborers who dug Lowell\'s canals.' } }
  ],
  finds: [
    { clueAt: [20, 20], at: [20, 18], decor: 'feather', clue: { en: 'From this note, walk 2 steps north.' },
      text: { en: 'A quill pen! Mill girls wrote letters home, poems and petitions. Their writing is one of the best sources historians have on early factory life.' } }
  ],
  scraps: [[1, 2], [30, 7], [1, 20]],
  smudges: [[10, 13], [18, 16]],
  quest: {
    stat: 'reg',
    title: { en: 'The Lost Handbills' },
    giver: {
      x: 20, y: 10, name: { en: 'Clarissa' }, role: { en: 'Mill girl' },
      look: { skin: 0, hair: '#2b1d14', shirt: '#3a6a5a', robe: true, style: 'bun' },
      lines: [
        { en: 'We wrote handbills calling every girl to tonight\'s meeting. Words are how we gather when the bells keep us apart.' },
        { en: 'The Void\'s shades snatched the stack! Ask Mr. Dolan, who tends the south canal. He sees everything that floats or blows past.' }
      ],
      wait: { en: 'Mr. Dolan works on the street just north of the south canal, at the west end of town.' },
      thanks: { en: 'Our handbills! Tonight we speak with one voice. Thank you!' }
    },
    contact: {
      x: 5, y: 16, name: { en: 'Mr. Dolan' }, role: { en: 'Canal tender' },
      look: { skin: 0, hair: '#5a3a2a', shirt: '#4a5a4a', pants: '#3a3a3a', hat: '#3a2a1a', style: 'short' },
      lines: [
        { en: 'I dug these canals with other Irish laborers. Water from the canals turns every mill wheel in Lowell.' },
        { en: 'A gust blew a stack of papers over the south canal. Cross the east bridge and look in the field near the southeast corner.' }
      ]
    },
    action: {
      type: 'find', at: [28, 20],
      hint: { en: 'Cross the south canal by the east bridge, then the southeast corner' },
      found: { en: 'There they are, caught in the weeds: a stack of handbills calling the mill girls to stand together.' },
      item: { icon: '📜', name: { en: 'The turnout handbills' } }
    }
  },
  challenge: {
    at: [15, 13], type: 'survey', stat: 'hei',
    // one post per source: the canal street (Lowell Offering), the river path by the mills (Voice of Industry),
    // Merrimack Street by the bridge (Communist Manifesto), the east street (Qing memorial)
    spots: [[8, 7], [21, 2], [13, 16], [26, 10]],
    title: { en: 'Who wrote it, and why?' },
    intro: { en: 'The Void tore the labels off four reactions to industrial work! Read the 4 posts in town: who wrote each, why, and for whom. Then answer at the time stone.' },
    table: {
      head: [{ en: 'Source' }, { en: 'Who wrote it' }, { en: 'Why (purpose)' }, { en: 'For whom (audience)' }],
      rows: [
        [{ en: 'The Lowell Offering, 1840–1845' }, { en: 'Women mill workers; started with a minister\'s help and praised by the mill owners' }, { en: 'To show that mill girls were educated, moral and respectable' }, { en: 'Readers across the United States and in Britain' }],
        [{ en: 'Voice of Industry, 1845–1848' }, { en: 'Labor reformers, including mill worker Sarah Bagley of the Lowell Female Labor Reform Association' }, { en: 'To demand a ten-hour workday and attack the companies\' power' }, { en: 'Fellow workers and Massachusetts lawmakers' }],
        [{ en: 'The Communist Manifesto, 1848' }, { en: 'Karl Marx and Friedrich Engels, German radicals' }, { en: 'To call on workers to overthrow capitalism' }, { en: 'Workers of every country' }],
        [{ en: 'A Self-Strengthening memorial, 1860s' }, { en: 'Qing officials such as Li Hongzhang' }, { en: 'To argue that China must build arsenals, shipyards and factories with Western machines' }, { en: 'The emperor and the Qing court' }]
      ],
      note: { en: 'HIPP: Historical situation, Intended audience, Purpose, Point of view. Based on OER Project Lesson 5.8, "Reactions to the Industrial Economy."' }
    },
    questions: [
      { q: { en: 'Which two sources came from Lowell mill workers but had different purposes?' },
        choices: [{ en: 'The Lowell Offering and Voice of Industry' }, { en: 'The Manifesto and the Qing memorial' }, { en: 'The Lowell Offering and the Manifesto' }, { en: 'Voice of Industry and the Qing memorial' }], answer: 0,
        why: { en: 'Both were written by Lowell workers. The Offering showed mill life as respectable; Voice of Industry demanded a ten-hour day.' } },
      { q: { en: 'Why might the mill owners praise the Lowell Offering but not Voice of Industry?' },
        choices: [{ en: 'The Offering made mill life look respectable' }, { en: 'Voice of Industry praised the owners too much' }, { en: 'The Offering called for revolution' }, { en: 'The owners wrote Voice of Industry themselves' }], answer: 0,
        why: { en: 'Point of view and purpose: the Offering helped the mills\' image, while Voice of Industry attacked the companies\' power. Sarah Bagley called the Offering a voice of the owners.' } },
      { q: { en: 'How did the Qing memorial\'s purpose differ from the Manifesto\'s?' },
        choices: [{ en: 'It aimed to strengthen the state' }, { en: 'It also called on workers to seize the factories' }, { en: 'It asked the Lowell girls to strike' }, { en: 'It rejected all Western machines' }], answer: 0,
        why: { en: 'Qing officials wrote to the emperor to make the state stronger with Western technology. Marx and Engels wrote to workers to overthrow the system.' } },
      { q: { en: 'Which source would best help a historian study workers\' demands for shorter hours?' },
        choices: [{ en: 'Voice of Industry' }, { en: 'The Lowell Offering' }, { en: 'The Qing memorial' }, { en: 'None of them' }], answer: 0,
        why: { en: 'Voice of Industry was written to win a ten-hour day, so it records those demands directly. The Offering avoided open protest.' } }
    ],
    success: { en: 'The labels are back! Workers, radicals and governments all reacted to industrial work, each with a purpose and an audience. Always ask: who wrote it, why, and for whom?' }
  },
  boss: {
    at: [30, 18], stat: 'hei', need: 3,
    name: { en: 'The Void' },
    appear: { en: 'The Void hides in the far southeast field, past the south canal. The mill bells fall silent as you come near.' },
    taunt: { en: 'Work, sleep, work. Why complain? Nothing workers do ever changes anything.' },
    win: { en: 'The bells ring again, and voices with them. The chronicle page of workers\' reactions is yours.' },
    questions: [
      {
        stim: { text: { en: '"Oh! I cannot be a slave, / I will not be a slave, / For I\'m so fond of liberty / That I cannot be a slave."' }, src: { en: 'Song of the striking Lowell mill workers, 1836, recorded by Harriet Hanson Robinson, 1898' } },
        q: { en: 'The strikers\' use of the word "slave" is best understood in the context of...' },
        choices: [{ en: 'debates over free labor versus slavery' }, { en: 'the end of slavery in the United States in 1836' }, { en: 'a law that made mill workers enslaved' }, { en: 'the Communist Manifesto\'s call for revolution' }],
        answer: 0,
        why: { en: 'In the 1830s slavery was legal in the American South. Northern wage workers insisted they were free, and claimed rights that free people should have.' }
      },
      {
        stim: { text: { en: '"Working men of all countries, unite!"' }, src: { en: 'Karl Marx and Friedrich Engels, The Communist Manifesto, 1848' } },
        q: { en: 'Marx and Engels most wanted workers to...' },
        choices: [{ en: 'unite across borders against capitalism' }, { en: 'compete with workers in other countries' }, { en: 'return to farming in the countryside' }, { en: 'support their own factory owners' }],
        answer: 0,
        why: { en: 'They saw workers everywhere as one class, the proletariat, who should join together to overthrow capitalism.' }
      },
      {
        stim: { title: { en: 'Britain\'s Factory Act of 1833 (textile mills)' }, rows: [[{ en: 'Who' }, { en: 'Rule' }], [{ en: 'Children under 9' }, { en: 'May not work in the mills' }], [{ en: 'Children 9 to 13' }, { en: 'At most 9 hours a day' }], [{ en: 'Teens 13 to 18' }, { en: 'At most 12 hours a day' }], [{ en: 'Factory inspectors' }, { en: 'Appointed to enforce the law' }]], src: { en: 'Factory Act, British Parliament, 1833' } },
        q: { en: 'The law in the table is best seen as an example of...' },
        choices: [{ en: 'a government reform of factory work' }, { en: 'a revolution that ended capitalism' }, { en: 'a laissez-faire policy toward business' }, { en: 'the Ottoman Tanzimat reforms' }],
        answer: 0,
        why: { en: 'Parliament stepped in to limit child labor: reform within the system. Laissez-faire would have left owners alone.' }
      },
      {
        stim: { text: { en: 'Unions used collective bargaining: many workers made the same demands at once. An employer could fire one worker, but could not easily fire all of them without stopping production.' }, src: { en: 'Adapted from "Rise of the Proletariat" by Rachael Hill and Eman M. Elshaikh, OER Project' } },
        q: { en: 'According to the passage, unions gained power because...' },
        choices: [{ en: 'a whole workforce was hard to replace' }, { en: 'governments ordered employers to obey unions' }, { en: 'each worker bargained alone with the owner' }, { en: 'factories no longer needed workers' }],
        answer: 0,
        why: { en: 'Acting together, workers could stop production. That threat gave them bargaining power that no single worker had.' }
      },
      {
        stim: { text: { en: 'In colonial Africa, rulers used laws and force to keep wages low and stop workers from organizing. Unions did not spread widely there until after World War II.' }, src: { en: 'Adapted from "Rise of the Proletariat" by Rachael Hill and Eman M. Elshaikh, OER Project' } },
        q: { en: 'Compared with workers in Britain in the late 1800s, workers in colonial Africa...' },
        choices: [{ en: 'faced greater barriers to forming unions' }, { en: 'had stronger unions and much higher wages' }, { en: 'were protected by the Factory Act' }, { en: 'had no wage labor at all' }],
        answer: 0,
        why: { en: 'Colonial rulers used force and law to block organizing, so unions came much later than in Britain.' }
      },
      {
        stim: { text: { en: 'In 1839 the Ottoman sultan\'s Edict of Gülhane promised all subjects security of life and property, fair taxes and a regular system of military service. Later Tanzimat reforms added new law codes, schools, railways and telegraphs.' }, src: { en: 'Summary of the Tanzimat reforms, Ottoman Empire, 1839–1876' } },
        q: { en: 'The Tanzimat reforms are best understood as an attempt to...' },
        choices: [{ en: 'strengthen the empire against Europe' }, { en: 'start a revolution of factory workers' }, { en: 'end all contact with Europe' }, { en: 'hand the empire over to Britain' }],
        answer: 0,
        why: { en: 'Facing stronger industrial states, Ottoman leaders reorganized law, taxes, the army and schools to keep the empire strong.' }
      },
      {
        stim: { text: { en: 'From the 1860s, Qing officials built arsenals and shipyards, like the Jiangnan Arsenal in Shanghai (1865), with Western machines. The court gave the effort little money, and conservative officials opposed it.' }, src: { en: 'Summary of the Self-Strengthening Movement, Qing China, 1860s–1890s' } },
        q: { en: 'Which best explains the limited success of the Self-Strengthening Movement?' },
        choices: [{ en: 'Weak support from the Qing court' }, { en: 'China had no coal or iron to use' }, { en: 'Britain gave China all of its factories' }, { en: 'Every Chinese worker joined a union' }],
        answer: 0,
        why: { en: 'Self-Strengthening depended on a few regional officials. Without strong backing from the court, it built some arsenals but did not industrialize China.' }
      },
      {
        stim: { title: { en: 'Two state responses to industrial power' }, rows: [[{ en: 'State' }, { en: 'Response' }], [{ en: 'Qing China, 1860s–1890s' }, { en: 'Regional officials build arsenals and shipyards; the court gives little support' }], [{ en: 'Meiji Japan, from 1868' }, { en: 'The central government builds railways, factories and a modern army, then sells many factories to private firms' }]], src: { en: 'Summary of the Self-Strengthening Movement and the Meiji Restoration' } },
        q: { en: 'Which best explains why Japan industrialized faster than Qing China?' },
        choices: [{ en: 'Japan\'s central government led it' }, { en: 'Japan refused all Western technology' }, { en: 'Qing China had far stronger labor unions' }, { en: 'Japan became a British colony' }],
        answer: 0,
        why: { en: 'In Japan the central government led and paid for industrialization. In China, efforts were scattered and lacked strong court support.' }
      }
    ]
  },
  learned: [
    { en: 'Workers answered the [[factory system|factory system]] by organizing: [[turnout|turnouts]] like Lowell\'s in 1836, then [[labor union|labor unions]], [[strike|strikes]] and petitions for a ten-hour day.' },
    { en: 'Some sought [[reform|reform]] through laws, like Britain\'s Factory Act of 1833. Marx and Engels called for revolution in The Communist Manifesto (1848), and [[socialism|socialism]] spread.' },
    { en: 'States outside the West reacted too: Qing [[self-strengthening|Self-Strengthening]] and the Ottoman [[tanzimat|Tanzimat]] borrowed Western industry to make the state stronger, with limited success.' }
  ],
  reflect: {
    q: { en: 'AP practice: Explain one way workers or governments responded to the industrial economy between 1750 and 1900.' },
    starter: { en: 'One way workers or governments responded to the industrial economy was' }
  }
};
