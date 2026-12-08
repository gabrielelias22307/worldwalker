/* HISTORYWALKER · Episode 5.6 · Industrialization: Government's Role (AP World Topic 5.6, c. 1750–1900)
   Tomioka, Japan, in 1872, the year the Meiji government opened the Tomioka Silk Mill: a state-built model factory
   with French machines and French experts, where young women trained and then carried the methods home. Compared
   with Muhammad Ali's state factories in Egypt and the Qing Self-Strengthening Movement in China.
   Content source: OER Project, World History AP, Unit 5 "Revolutions", Lesson 5.6 "Industrialization: Government's
   Role from 1750 to 1900 CE" (driving question: "How did the economic strategies of different states and empires shape
   their development and impact the world?"), and the articles "Meiji Restoration: Japan's Industrial Revolution" and
   "Muhammad Ali: Egypt's Industrial Revolution" by Trevor Getz (OER Project), plus the lesson's graphic biography
   "Iwasaki Yatarō". Facts here come from those readings and the AP course framework for Topic 5.6: Perry's warships
   (1853), the Meiji takeover (1868), defensive modernization, heavy taxes, Japan's lack of raw materials; Ali's
   conscript army, forced cotton growing, state factories (first for uniforms), and the three explanations for their
   failure (leadership and debt, no coal, unequal tariffs), the Suez shares (1875) and British occupation (1882).
   Well-established dates added from standard references: Tomioka (1872, Paul Brunat, French machines), the end of
   the domains (1871), the Iwakura Mission (1871–1873), the Tokyo–Yokohama railway (1872), Jiangnan Arsenal (1865),
   the sale of state enterprises in the 1880s (Nagasaki shipyard to Mitsubishi; Tomioka to Mitsui in 1893).
   Reading stands: the Charter Oath (April 1868), article 5, in its common English translation (translations vary),
   and an adapted reading from Getz's Egypt article. The Qing material is told in adapted readings only.
   English only, AP level. Forced labor in Egypt and the hard lives of later silk-mill workers are told plainly. */
window.EPISODE = {
  id: '5.6',
  realm: 5,
  sol: 'AP 5.6',
  style: 'japan',
  weather: { sky: 'leaves', time: 'day' },
  title: { en: 'Industrialization: Government\'s Role' },
  place: { en: 'Tomioka, Japan, 1872' },
  intro: [
    { en: 'The Void is jamming the reels of the Tomioka Silk Mill. People are forgetting who built it, and why!' },
    { en: 'Talk to the 4 people, read the 2 sources on the lecterns, catch the thief who stole the mill\'s ledger, then wake the time stone.' }
  ],
  scenes: {
    at: [138.89, 36.26],
    year: 1872,
    start: [
      { en: 'In 1872, a brick silk mill rises among the mulberry fields of Tomioka, in central Japan.' },
      { en: 'It has French steam-powered machines, a French director, and hundreds of young Japanese women learning to run them.' },
      { en: 'Britain\'s industry grew from private investors. Here, someone else is in charge. Who, and why?' }
    ],
    guess: {
      q: { en: 'Who paid to build the Tomioka Silk Mill?' },
      choices: [{ t: { en: '🏛️ The Japanese government' }, ok: true }, { t: { en: '🏦 A British company' } }],
      why: { en: 'The Meiji government! It built Tomioka as a model factory, to show Japanese owners and workers how modern silk reeling was done.' }
    },
    page: { en: 'Silk was Japan\'s biggest export. Selling it abroad paid for the machines, ships and weapons the new government wanted.' },
    next: {
      q: { en: 'Industry was creating huge new companies and banks around the world. Would that change how business worked?' },
      choices: [{ t: { en: '🏢 Yes, giant corporations grew' }, ok: true }, { t: { en: '🧺 No, business stayed small' } }],
      why: { en: 'Corporations, stock markets and banks that worked across borders grew fast in the late 1800s. That is topic 5.7.' }
    }
  },
  start: [14, 8],
  map: [
    'MMMMMMMMTTTTTTTTTTTTTTTTTTTMMMMM',
    'M..tttttt..HHHH....tttttt.HHH..M',
    'T..tttttt..hhdh..x.tttttt.hdh..T',
    'TllllllllllllllllllllllllllllllT',
    'T.WWWWWWWWWWlWWWWWWWWWWWWWWW.l.T',
    'T.WllllllllllllllllllllllllW.l.T',
    'T.WlRRRRRRRRlllRRRRRRRRRRRlW.l.T',
    'T.WlDDDDdDDDlllDDDDDDdDDDDlW.lxT',
    'T.WllllllllllllllllllllllllW.l.T',
    'T.WlXXXlRRRRRRRRRRRRRRRRRllW.l.T',
    'T.WlXdXlhhhhhdhhhhhhhdhhhllW.l.T',
    'T.WllllllllllllllllllllllllW.l.T',
    'T.WlRRRllRRRRllllllRRRRRlllW.l.T',
    'T.WlhdhllhhdhllllllhhdhhlllW.l.T',
    'T.WllllllllllllllllllllllllW.l.T',
    'T.WWWWWWWWWWWWlWWWWWWWWWWWWW.l.T',
    'TllllllllllllllllllllllllllllllT',
    'TlRRRlRRRlmmmllxlRRRlRRRlmmmlTlT',
    'TlhdhlhdhllllllllhdhlhdhlllllllT',
    'TssssssssssssssssssssssssssssssT',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~'
  ],
  words: {
    'meiji restoration': { en: 'the 1868 overthrow of the Tokugawa shogun; reformers ruled in the name of Emperor Meiji and remade Japan\'s government, army and economy' },
    'defensive modernization': { en: 'adopting Western industry, technology and institutions in order to resist Western power and stay independent' },
    'state-sponsored industry': { en: 'factories, mines, railways or shipyards built, paid for or protected by the government' },
    'model factory': { en: 'a factory built to show others how to make goods with new machines and methods, so they can copy it' },
    'unequal treaty': { en: 'a treaty forced on a weaker country, giving foreign powers special rights such as low tariffs' },
    'tariff': { en: 'a tax on imported goods, often used to protect a country\'s own industries' },
    'monopoly': { en: 'complete control of a product or trade by one seller, such as a state' },
    'self-strengthening movement': { en: 'Qing China\'s reforms from the 1860s to the 1890s that adopted Western weapons and machines while keeping the Confucian order' },
    'zaibatsu': { en: 'the giant family-run business groups of modern Japan, such as Mitsubishi and Mitsui, closely tied to the government' },
    'raw silk': { en: 'silk thread reeled from silkworm cocoons, before it is woven into cloth' }
  },
  npcs: [
    {
      x: 14, y: 11, name: { en: 'Haru' }, role: { en: 'Trainee silk reeler, age 16' },
      look: { skin: 1, hair: '#1a1a1a', shirt: '#8a3a4a', robe: true, style: 'bun' },
      lines: [
        { en: 'I came from far away to learn to reel [[raw silk|silk]] the French way. My father was a samurai. He says Japan needs us.' },
        { en: 'The government built this mill, bought French machines and hired French experts. It is a [[model factory|model factory]].' },
        { en: 'Steam heats the water for the cocoons and turns the reels. This hall reels more silk than a whole village by hand.' },
        { en: 'When we are trained, we go home to teach in new mills. The state wants Japanese owners to copy this one.' }
      ],
      ask: {
        stat: 'hei',
        q: { en: 'Why did the Meiji government build the Tomioka mill?' },
        choices: [
          { ok: true, t: { en: 'To train workers and spread modern methods' }, why: { en: 'Yes. It was a model factory. Trained women carried the methods to new mills, and silk exports grew.' } },
          { t: { en: 'To make silk only for the emperor\'s court' }, why: { en: 'No. Most of the silk was for export, to earn money from abroad.' } },
          { t: { en: 'To stop Japan from trading with the West' }, why: { en: 'No. The mill was built to sell more silk to Western buyers.' } },
          { t: { en: 'Because private Japanese could not own businesses' }, why: { en: 'No. Private firms existed. The state built the mill to show them the way, and later sold it to a private company.' } }
        ]
      }
    },
    {
      x: 20, y: 3, name: { en: 'Kenzō' }, role: { en: 'Government official, former samurai' },
      look: { skin: 1, hair: '#1a1a1a', shirt: '#2a2a3a', pants: '#2a2a2a', hat: '#1a1a1a', style: 'short' },
      lines: [
        { en: 'In 1853, American warships sailed into Tokyo Bay. They forced the shogun to open our ports and sign [[unequal treaty|unequal treaties]].' },
        { en: 'We watched Britain defeat China in the Opium Wars. In 1868 reformers overthrew the shogun, ruling in Emperor Meiji\'s name: the [[meiji restoration|Meiji Restoration]].' },
        { en: 'Our leaders say only industry can keep Japan free. Historians would call it [[defensive modernization|defensive modernization]].' },
        { en: 'So the state abolished the old domains, builds railways and a new army, and pays for it with heavy taxes on farmers.' }
      ],
      ask: {
        stat: 'loc',
        q: { en: 'Why did Meiji leaders push Japan to industrialize?' },
        choices: [
          { ok: true, t: { en: 'To make Japan strong enough to stay independent' }, why: { en: 'Yes. After Perry\'s warships and China\'s defeats, they believed only industrial and military strength could protect Japan.' } },
          { t: { en: 'Because Britain ordered Japan to build factories' }, why: { en: 'No. Japan\'s own leaders chose to industrialize, to resist Western power.' } },
          { t: { en: 'To give power back to the Tokugawa shogun' }, why: { en: 'No. The reformers overthrew the shogun in 1868.' } },
          { t: { en: 'To end all contact with Western countries' }, why: { en: 'No. They sent missions abroad and hired Western experts to learn from the West.' } }
        ]
      }
    },
    {
      x: 7, y: 8, name: { en: 'Émile' }, role: { en: 'French mechanic' },
      look: { skin: 0, hair: '#6a4a2a', shirt: '#3a4a6a', pants: '#2a2a2a', hat: '#2a2a2a', style: 'short' },
      lines: [
        { en: 'The French director, Monsieur Brunat, brought me here to set up the machines. France reels silk too, so we know this trade.' },
        { en: 'Fifty years ago my father worked in Egypt for Muhammad Ali. He too built state factories, at first to clothe his new army.' },
        { en: 'Ali forced peasants to grow cotton for the state, even in winter, and sold it to Britain to pay for the mills.' },
        { en: 'But Egypt had no coal, so many machines ran on animal power, and cheap British cloth undersold them. By the 1850s most had stopped.' }
      ],
      ask: {
        stat: 'pla',
        q: { en: 'What did Muhammad Ali\'s Egypt and Meiji Japan have in common?' },
        choices: [
          { ok: true, t: { en: 'The state itself built factories to gain strength' }, why: { en: 'Yes. In both, rulers used state power and money to build industry, mainly to stand up to stronger Western states.' } },
          { t: { en: 'Both had huge supplies of coal' }, why: { en: 'No. Egypt had no coal, and Japan lacked many raw materials.' } },
          { t: { en: 'Both became British colonies by 1880' }, why: { en: 'No. Britain occupied Egypt in 1882, but Japan stayed independent.' } },
          { t: { en: 'Both refused to hire foreign experts' }, why: { en: 'No. Both hired Europeans, like Brunat here and French advisers in Egypt.' } }
        ]
      }
    },
    {
      x: 10, y: 16, name: { en: 'Mr. Chen' }, role: { en: 'Chinese silk buyer from Yokohama' },
      look: { skin: 1, hair: '#1a1a1a', shirt: '#3a5a6a', robe: true, hat: '#1a1a1a', style: 'short' },
      lines: [
        { en: 'I buy raw silk for merchants in the port of Yokohama. Many Chinese work there as traders and go-betweens.' },
        { en: 'After the Opium Wars, Qing officials began the [[self-strengthening movement|Self-Strengthening Movement]] to build modern weapons.' },
        { en: 'Officials like Li Hongzhang built arsenals and shipyards, like the Jiangnan Arsenal in Shanghai, opened in 1865.' },
        { en: 'But the court would not change the old order, and much rested on a few provincial officials. Change comes slowly.' }
      ],
      ask: {
        stat: 'pla',
        q: { en: 'How did Qing self-strengthening differ from Meiji reform?' },
        choices: [
          { ok: true, t: { en: 'It copied Western arms but kept the old order' }, why: { en: 'Yes. The Qing adopted Western guns, ships and some factories, but left the Confucian political order in place. Japan remade its whole state.' } },
          { t: { en: 'It overthrew the emperor and built a republic' }, why: { en: 'No. The Qing dynasty ruled until 1912. Self-strengthening tried to save it.' } },
          { t: { en: 'It was a full plan led from the capital' }, why: { en: 'No. It depended on a few provincial officials, and conservatives at court resisted.' } },
          { t: { en: 'It rejected all Western technology' }, why: { en: 'No. It adopted Western weapons, steamships and machines.' } }
        ]
      }
    },
    {
      doc: true, x: 5, y: 3, icon: '📜',
      name: { en: 'The Charter Oath' }, role: { en: 'Primary source' },
      src: { en: 'The Charter Oath, issued in the name of Emperor Meiji, April 1868, article 5 (a common English translation)' },
      lines: [
        { en: '"Knowledge shall be sought throughout the world so as to strengthen the foundations of imperial rule."' },
        { en: 'Who and when: in 1868 the new Meiji government issued five promises in the young emperor\'s name. This is the last of them.' },
        { en: 'Context: since 1853, Western warships and unequal treaties had forced Japan open. Leaders feared Japan could be carved up like China.' },
        { en: 'What came next: the Iwakura Mission (1871–1873) toured the US and Europe. The state hired foreign experts and built model factories, like this mill.' }
      ],
      ask: {
        stat: 'loc',
        q: { en: 'Context: why did Meiji leaders want to seek knowledge "throughout the world"?' },
        choices: [
          { ok: true, t: { en: 'To make Japan strong against Western powers' }, why: { en: 'Yes. Learning Western science, industry and law was a way to "strengthen" the state and stay independent.' } },
          { t: { en: 'To convert Western nations to Shinto' }, why: { en: 'No. The goal was to bring knowledge into Japan, not to spread Japanese religion.' } },
          { t: { en: 'To prepare to close Japan\'s ports again' }, why: { en: 'No. Japan was opening further, sending students and officials abroad.' } },
          { t: { en: 'To weaken the emperor\'s power' }, why: { en: 'No. It says the aim is to "strengthen the foundations of imperial rule."' } }
        ]
      }
    },
    {
      doc: true, x: 30, y: 17, icon: '📖',
      name: { en: 'Egypt\'s Industrial Revolution' }, role: { en: 'Reading' },
      src: { en: 'Adapted from "Muhammad Ali: Egypt\'s Industrial Revolution" by Trevor Getz, OER Project' },
      lines: [
        { en: 'After a French invasion in 1798, Muhammad Ali took control of Egypt for the Ottoman Empire. By 1831 he ruled almost independently. He drafted peasants into a new army, hired European advisers and bought modern weapons.' },
        { en: 'He forced peasants to grow cotton, even in winter, and sold it to Britain. With the money, the state built factories, first for army uniforms. By the late 1840s, Egypt seemed on its way to becoming an industrial power.' },
        { en: 'Then the factories failed. Historians give three reasons: later rulers who borrowed heavily from European banks; no coal, so factories used costly animal power; and tariffs: Britain and France taxed imported cloth, but Ottoman rules stopped Egypt from taxing European goods.' },
        { en: 'What came next: deep in debt, Egypt sold its Suez Canal shares to Britain in 1875. In 1882 Britain occupied Egypt. Its industrialization and real independence were both over.' }
      ],
      ask: {
        stat: 'loc',
        q: { en: 'Causation: which cause of Egypt\'s failure came from outside Egypt?' },
        choices: [
          { ok: true, t: { en: 'Trade rules that protected British and French goods' }, why: { en: 'Yes. Britain and France taxed Egyptian cloth, while Egypt could not tax theirs, so cheap European goods won.' } },
          { t: { en: 'Peasants refusing to grow any cotton' }, why: { en: 'No. Peasants were forced to grow cotton, and exports rose.' } },
          { t: { en: 'Egypt having too much coal to use' }, why: { en: 'No. Egypt had no coal, which is a cause inside Egypt.' } },
          { t: { en: 'Muhammad Ali refusing to build factories' }, why: { en: 'No. He built many state factories.' } }
        ]
      }
    }
  ],
  houses: [
    { at: [13, 2], name: { en: 'Silk farmer Grandma Tane' }, look: { skin: 1, hair: '#d0d0d0', shirt: '#5a6a4a', robe: true, style: 'bun' },
      lines: [{ en: 'Silkworms eat only mulberry leaves. We pick them all day.' }, { en: 'The mill buys our cocoons. Prices are good this year.' }] },
    { at: [27, 2], name: { en: 'Farmer Gonbei' }, look: { skin: 2, hair: '#1a1a1a', shirt: '#6a5a3a', style: 'short' },
      lines: [{ en: 'They say the new land tax will be paid in money, not rice.' }, { en: 'In a bad year, where will we find the cash?' }] },
    { at: [8, 7], name: { en: 'Warehouse keeper Mr. Ono' }, look: { skin: 1, hair: '#3a3a3a', shirt: '#4a3a2a', style: 'short' },
      lines: [{ en: 'Dried cocoons are stored here, enough for a year of reeling.' }, { en: 'Silk only comes once or twice a year. The mill must never run dry.' }] },
    { at: [21, 7], name: { en: 'Brick maker Kichizō' }, look: { skin: 2, hair: '#1a1a1a', shirt: '#7a4a3a', style: 'short' },
      lines: [{ en: 'We were roof-tile makers. The French showed us how to fire bricks.' }, { en: 'Brick and iron, wood and tile: half French, half Japanese.' }] },
    { at: [5, 10], name: { en: 'Boiler man Sukeji' }, look: { skin: 2, hair: '#1a1a1a', shirt: '#3a3a3a', style: 'short' },
      lines: [{ en: 'The steam engine came all the way from France.' }, { en: 'Japan has few raw materials. Even good coal is hard to get here.' }] },
    { at: [13, 10], name: { en: 'Reeler Matsu' }, look: { skin: 1, hair: '#1a1a1a', shirt: '#6a4a7a', robe: true, style: 'bun' },
      lines: [{ en: 'Three hundred reels in one hall!' }, { en: 'Our silk is fine and even. Buyers in Lyon will want it.' }] },
    { at: [21, 10], name: { en: 'Inspector Mr. Abe' }, look: { skin: 1, hair: '#2a2a2a', shirt: '#2a2a3a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'I check every skein. Poor silk hurt Japan\'s name abroad.' }, { en: 'Good silk earns the money for railways and warships.' }] },
    { at: [5, 13], name: { en: 'Housekeeper Mrs. Kume' }, look: { skin: 1, hair: '#3a3a3a', shirt: '#4a5a6a', robe: true, style: 'bun' },
      lines: [{ en: 'Monsieur Brunat, the French director, lives here.' }, { en: 'The government pays foreign experts very well, for a few years.' }] },
    { at: [11, 13], name: { en: 'Trainee Yasu from Nagano' }, look: { skin: 1, hair: '#1a1a1a', shirt: '#4a6a5a', robe: true, style: 'long' },
      lines: [{ en: 'When I go home, I will teach at a new mill there.' }, { en: 'That is the plan: one model, copied everywhere.' }] },
    { at: [21, 13], name: { en: 'Dormitory matron Mrs. Ishii' }, look: { skin: 1, hair: '#7a7a7a', shirt: '#5a4a5a', robe: true, style: 'bun' },
      lines: [{ en: 'At first, families feared to send their daughters. A rumor said the foreigners drank blood.' }, { en: 'It was red wine. Officials sent their own daughters to prove it was safe.' }] },
    { at: [3, 18], name: { en: 'Innkeeper Mrs. Sato' }, look: { skin: 1, hair: '#1a1a1a', shirt: '#7a5a3a', robe: true, style: 'bun' },
      lines: [{ en: 'Officials from Tokyo stay here to see the mill.' }, { en: 'They come to look, and then go build more.' }] },
    { at: [7, 18], name: { en: 'Tofu seller Heikichi' }, look: { skin: 2, hair: '#1a1a1a', shirt: '#5a5a4a', style: 'short' },
      lines: [{ en: 'Hundreds of mill girls means good business for me.' }, { en: 'The town grows every month.' }] },
    { at: [18, 18], name: { en: 'Rickshaw puller Tatsu' }, look: { skin: 2, hair: '#1a1a1a', shirt: '#4a4a5a', style: 'short' },
      lines: [{ en: 'The rickshaw is new, invented in Japan only a few years ago.' }, { en: 'Some say railways will reach even here one day.' }] },
    { at: [22, 18], name: { en: 'Teacher Mr. Mori' }, look: { skin: 1, hair: '#2a2a2a', shirt: '#2a3a4a', style: 'short' },
      lines: [{ en: 'A new law this year says every child should go to school.' }, { en: 'A strong nation needs people who can read.' }] }
  ],
  signs: [
    { x: 17, y: 2, text: { en: 'MULBERRY FIELDS · Silkworms eat only mulberry leaves. Cocoons are sold to the mill.' } },
    { x: 30, y: 7, text: { en: 'TOMIOKA SILK MILL · Built by the Meiji government with French machines. Opened 1872.' } },
    { x: 15, y: 17, text: { en: 'TOMIOKA TOWN · Road east to Takasaki, Tokyo and the port of Yokohama.' } }
  ],
  finds: [
    { clueAt: [5, 19], at: [5, 17], decor: 'coinold', clue: { en: 'From this note, walk 2 steps north.' },
      text: { en: 'A new copper sen coin! In 1871 the Meiji government created a new national money, the yen. One sen is a hundredth of a yen.' } }
  ],
  scraps: [[1, 1], [30, 8], [1, 19]],
  smudges: [[10, 8], [25, 16]],
  quest: {
    stat: 'reg',
    title: { en: 'The Mill Ledger' },
    giver: {
      x: 24, y: 5, name: { en: 'Kin' }, role: { en: 'Head reeler and instructor' },
      look: { skin: 1, hair: '#1a1a1a', shirt: '#3a4a7a', robe: true, style: 'bun' },
      lines: [
        { en: 'The mill\'s ledger is gone! It records every cocoon bought and every skein shipped. The government in Tokyo reads every page.' },
        { en: 'The Void\'s Ink Thief tore it into three pieces. Ask the cart driver by the river, outside the south gate. He saw where it ran.' }
      ],
      wait: { en: 'The cart driver waits by the river in the southeast, past the town houses. Leave by the south gate.' },
      thanks: { en: 'The ledger is whole! Power, workers and roads: the state planned them all to build industry fast.' }
    },
    contact: {
      x: 29, y: 18, name: { en: 'Sakichi' }, role: { en: 'Cart driver' },
      look: { skin: 2, hair: '#1a1a1a', shirt: '#5a4a3a', pants: '#3a3a3a', hat: '#c9a24a', style: 'short' },
      lines: [
        { en: 'An inky shadow ran past my cart, laughing. It hid the pieces in three places that show how this mill works.' },
        { en: 'Where the mill gets its power, where its workers live and learn, and where its silk leaves for the world.' }
      ]
    },
    action: {
      type: 'chase',
      at: [16, 19],
      hops: [[24, 14], [6, 16]],
      name: { en: 'The Ink Thief' },
      taunt: { en: 'The Ink Thief hisses: "Three pieces, three parts of the state\'s plan. Find them if you can."' },
      clues: [
        { t: { en: 'Piece 1 is where the mill gets its power: the engine house with the tall chimney, at the west end of the reeling hall.' },
          zones: [{ x: 3, y: 11, w: 4, h: 1 }],
          noBy: [{ x: 8, y: 11, w: 18, h: 1, t: { en: 'This is the reeling hall. The steam comes from the engine house at its west end.' } }],
          found: { en: 'Piece 1, at the engine house! The government imported a French steam engine, technology Japan could not yet make.' } },
        { t: { en: 'Piece 2 is where the trainees live and learn, before they go home to teach others. Look at the dormitories in the south of the mill.' },
          zones: [{ x: 9, y: 14, w: 4, h: 1 }, { x: 19, y: 14, w: 5, h: 1 }],
          noBy: [{ x: 3, y: 14, w: 4, h: 1, t: { en: 'This is the French director\'s house. The workers\' dormitories are farther east.' } }],
          found: { en: 'Piece 2, at the dormitories! The state trained young women here so they could spread the methods across Japan.' } },
        { t: { en: 'Piece 3 is where the silk leaves for the port of Yokohama and the world. Find the road just outside the south gate.' },
          zones: [{ x: 12, y: 16, w: 5, h: 1 }],
          noBy: [{ x: 11, y: 3, w: 3, h: 1, t: { en: 'This road goes north into the hills. The road to Yokohama leaves from the south gate.' } }],
          found: { en: 'Piece 3, on the road south! Silk exports paid for the machines, railways and warships the state wanted.' } }
      ],
      win: { en: 'Caught on the riverbank! The Ink Thief drops the last page and melts into the water. Kin\'s ledger is whole.' },
      item: { icon: '📒', name: { en: 'The Tomioka mill ledger' } }
    }
  },
  challenge: {
    at: [17, 14], type: 'carry', stat: 'pla',
    title: { en: 'Which state did it?' },
    intro: { en: 'The Void mixed up the policies of three states that tried to industrialize from the top down. Carry each card to Meiji Japan, Muhammad Ali\'s Egypt, or Qing China.' },
    zones: [
      { bin: 'japan', x: 19, y: 5, w: 5, h: 1 },
      { bin: 'egypt', x: 23, y: 19, w: 5, h: 1 },
      { bin: 'qing', x: 2, y: 16, w: 5, h: 1 }
    ],
    bins: [
      { id: 'japan', icon: '🗾', label: { en: 'Meiji Japan' }, sub: { en: 'from 1868' } },
      { id: 'egypt', icon: '🌾', label: { en: 'Muhammad Ali\'s Egypt' }, sub: { en: 'ruled 1805–1848' } },
      { id: 'qing', icon: '🐉', label: { en: 'Qing China' }, sub: { en: 'Self-Strengthening, 1860s–1890s' } }
    ],
    items: [
      { bin: 'japan', t: { en: 'Built model factories like Tomioka, then sold most to private companies.' }, why: { en: 'Meiji Japan. In the 1880s the state sold many factories, mines and shipyards to firms like Mitsui and Mitsubishi.' } },
      { bin: 'japan', t: { en: 'Sent leaders on a long tour of the US and Europe to study them.' }, why: { en: 'Meiji Japan. The Iwakura Mission (1871–1873) studied Western governments, schools and industry.' } },
      { bin: 'japan', t: { en: 'Abolished the old domains and built a strong central state.' }, why: { en: 'Meiji Japan. In 1871 the domains of the old lords became prefectures run from Tokyo.' } },
      { bin: 'egypt', t: { en: 'Forced peasants to grow cotton for the state to sell abroad.' }, why: { en: 'Egypt. Muhammad Ali\'s state controlled cotton and sold it to Britain to pay for factories.' } },
      { bin: 'egypt', t: { en: 'Built state factories, at first to make uniforms for a new army.' }, why: { en: 'Egypt. Ali\'s factories served his conscript army, his main tool of power.' } },
      { bin: 'egypt', t: { en: 'Had no coal, so many factories ran on animal power.' }, why: { en: 'Egypt. Animal power was costlier and less efficient than coal and steam.' } },
      { bin: 'qing', t: { en: 'Provincial officials built arsenals and shipyards, like the Jiangnan Arsenal.' }, why: { en: 'Qing China. Officials such as Li Hongzhang led Self-Strengthening projects in their own provinces.' } },
      { bin: 'qing', t: { en: 'Adopted Western guns and steamships but kept the Confucian order.' }, why: { en: 'Qing China. The aim was to use Western tools to defend the old order, not to replace it.' } },
      { bin: 'qing', t: { en: 'Conservatives at court blocked wider reform; Japan defeated it in 1895.' }, why: { en: 'Qing China. Limited reform left China weaker than Japan in the war of 1894–1895.' } }
    ],
    success: { en: 'Every policy is home. All three states tried to industrialize from the top, but resources, outside pressure and political choices led to very different results.' }
  },
  boss: {
    at: [30, 1], stat: 'hei', need: 3,
    name: { en: 'The Void' },
    appear: { en: 'The Void hides in the far northeast corner, past the farmhouses. The mulberry leaves wither as you come near.' },
    taunt: { en: 'Governments build factories? Ridiculous. Industry just happens by itself.' },
    win: { en: 'The reels spin again. The chronicle page of the state\'s role in industry is yours.' },
    questions: [
      {
        stim: { text: { en: '"Knowledge shall be sought throughout the world so as to strengthen the foundations of imperial rule."' }, src: { en: 'The Charter Oath, issued in the name of Emperor Meiji, 1868 (English translation)' } },
        q: { en: 'This article best reflects which Meiji goal?' },
        choices: [{ en: 'Borrowing Western knowledge to strengthen the state' }, { en: 'Keeping Japan closed to all foreigners' }, { en: 'Restoring the full power of the old Tokugawa shogun' }, { en: 'Spreading Shinto to the Americas' }],
        answer: 0,
        why: { en: 'Meiji leaders sought Western science, industry and institutions to make Japan strong and keep it independent.' }
      },
      {
        stim: { text: { en: 'In 1853, four American warships under Commodore Perry sailed into Tokyo Bay to force Japan to accept trade. Japan\'s leaders saw China being torn apart by European powers, and they worried the same could happen to Japan if it did not modernize.' }, src: { en: 'Adapted from "Meiji Restoration: Japan\'s Industrial Revolution" by Trevor Getz, OER Project' } },
        q: { en: 'The passage best explains which motive for Meiji industrialization?' },
        choices: [{ en: 'Defending Japan against Western imperialism' }, { en: 'Spreading Japanese religion to the cities of Europe' }, { en: 'Copying China\'s refusal to trade' }, { en: 'Helping the shogun keep power' }],
        answer: 0,
        why: { en: 'This is defensive modernization: industrialize and build a modern army so Japan would not suffer China\'s fate.' }
      },
      {
        stim: { title: { en: 'Some Meiji government actions' }, rows: [[{ en: 'Year' }, { en: 'Action' }], [{ en: '1871' }, { en: 'Old domains abolished; new national currency, the yen' }], [{ en: '1872' }, { en: 'Tomioka Silk Mill opens; first railway, Tokyo to Yokohama' }], [{ en: '1873' }, { en: 'Army of drafted soldiers; land tax paid in money' }]], src: { en: 'Dates of Meiji reforms' } },
        q: { en: 'Which pattern does the table best show?' },
        choices: [{ en: 'Rapid change directed by the central government' }, { en: 'Slow change led only by private merchants' }, { en: 'A return to rule by local lords' }, { en: 'Industry built and owned mainly by foreign companies' }],
        answer: 0,
        why: { en: 'In a few years the Meiji state reshaped money, transport, industry, the army and taxes from the top down.' }
      },
      {
        stim: { text: { en: 'Britain and France placed taxes on imported cloth to protect their own factories. But Ottoman rules, which applied to Egypt, did not allow Egypt to tax European goods. Egyptian factories could not match the low prices of European cloth.' }, src: { en: 'Adapted from "Muhammad Ali: Egypt\'s Industrial Revolution" by Trevor Getz, OER Project' } },
        q: { en: 'The passage best explains why Egypt\'s industrialization...' },
        choices: [{ en: 'struggled against unequal trade rules' }, { en: 'succeeded faster and more fully than Britain\'s' }, { en: 'depended on cheap coal from Egypt' }, { en: 'was blocked by Japanese competition' }],
        answer: 0,
        why: { en: 'Egypt could not protect its new factories with tariffs, while European states protected theirs. Cheap European goods won.' }
      },
      {
        stim: { title: { en: 'Two state-led industrial drives' }, rows: [[{ en: 'Feature' }, { en: 'Muhammad Ali\'s Egypt' }, { en: 'Meiji Japan' }], [{ en: 'Who led it' }, { en: 'The ruler and his state' }, { en: 'The central government' }], [{ en: 'Main export' }, { en: 'Cotton' }, { en: 'Silk' }], [{ en: 'By 1900' }, { en: 'Occupied by Britain since 1882' }, { en: 'Independent; defeated China in 1895' }]], src: { en: 'Summary of OER Project readings on Egypt and Japan' } },
        q: { en: 'Which claim does the table best support?' },
        choices: [{ en: 'Similar state-led strategies had very different results' }, { en: 'Both states industrialized without any help from their governments' }, { en: 'Both states became colonies of Britain' }, { en: 'Egypt and Japan exported the same goods' }],
        answer: 0,
        why: { en: 'Both rulers used the state to industrialize and paid with a cash-crop export, but Egypt fell under British control while Japan became a power.' }
      },
      {
        stim: { text: { en: 'From the 1860s, Qing officials such as Li Hongzhang built arsenals, shipyards and some factories. Conservative officials at court opposed wider changes. In 1894–1895, Japan defeated China\'s navy and army.' }, src: { en: 'Summary of the Self-Strengthening Movement, 1861–1895' } },
        q: { en: 'Which best explains the limited success of self-strengthening?' },
        choices: [{ en: 'It added Western weapons without wider reform' }, { en: 'It refused to build any modern weapons' }, { en: 'It was copied directly from the Meiji reforms in Japan' }, { en: 'It ended the Qing dynasty in the 1860s' }],
        answer: 0,
        why: { en: 'The Qing bought and built modern arms, but the old political and economic order stayed largely in place.' }
      },
      {
        stim: { text: { en: 'In the 1880s, the Meiji government sold many factories, mines and shipyards it had built to private companies. Mitsubishi, founded by Iwasaki Yatarō, a former low-ranking samurai, bought the government shipyard at Nagasaki. Tomioka was later sold to the Mitsui company.' }, src: { en: 'Summary of Meiji industrial policy' } },
        q: { en: 'These sales help explain the rise of...' },
        choices: [{ en: 'large business groups closely tied to the state' }, { en: 'small family workshops replacing the big factories' }, { en: 'state ownership of all Japanese industry' }, { en: 'foreign control of Japan\'s shipyards' }],
        answer: 0,
        why: { en: 'Firms like Mitsubishi and Mitsui grew into the zaibatsu, giant business groups with close government ties.' }
      },
      {
        stim: { text: { en: 'Muhammad Ali drafted Egyptian peasants into a new army. He hired European advisers and bought modern weapons. His first state factories made uniforms for his soldiers.' }, src: { en: 'Adapted from "Muhammad Ali: Egypt\'s Industrial Revolution" by Trevor Getz, OER Project' } },
        q: { en: 'The passage suggests Ali\'s industrial program was mainly aimed at...' },
        choices: [{ en: 'building military power' }, { en: 'raising peasants\' wages' }, { en: 'ending trade with Britain' }, { en: 'returning Egypt to French rule' }],
        answer: 0,
        why: { en: 'Like the Meiji leaders and the Qing self-strengtheners, Ali industrialized above all to build a strong army and state.' }
      }
    ]
  },
  learned: [
    { en: 'After the [[meiji restoration|Meiji Restoration]] (1868), Japan\'s government led industrialization itself: [[model factory|model factories]] like Tomioka, railways, a new army, and [[defensive modernization|defensive modernization]].' },
    { en: 'Muhammad Ali\'s Egypt also built [[state-sponsored industry|state industry]] on forced cotton growing, but debt, no coal and unequal [[tariff|tariffs]] ended it; Britain occupied Egypt in 1882.' },
    { en: 'Qing China\'s [[self-strengthening movement|Self-Strengthening Movement]] built arsenals and shipyards but kept the old order, and Japan defeated China in 1895.' }
  ],
  reflect: {
    q: { en: 'AP practice: Compare the role of the state in industrialization in Meiji Japan and in Egypt or Qing China.' },
    starter: { en: 'In both Meiji Japan and' }
  }
};
