/* HISTORYWALKER · Episode 5.7 · Economic Developments and Innovations in the Industrial Age (AP World Topic 5.7, c. 1750–1900)
   Shanghai in 1880: the International Settlement on the Bund, the Hongkong and Shanghai Bank (founded 1865), trading houses,
   compradors, joint-stock and limited-liability companies, laissez-faire and free trade, and a treaty port opened by war.
   Content source: OER Project, World History AP, Unit 5 "Revolutions", Lesson 5.7 "Economic Developments and Innovations in
   the Industrial Age" (driving question: "How did industrialization change economic systems, and what were the impacts of
   these changes?"), and the article "The Emergence of Industrial Capitalism" by Eman M. Elshaikh (OER Project). Facts here
   come from that reading and the AP course framework for Topic 5.7: Adam Smith and capitalism, credit, banks and bills of
   exchange, the Bank of England's bonds, joint-stock companies (Song China, the Muslim world, then Europe from the 1500s),
   investors in the slave trade, capitalists reinvesting profits by 1750; and the CED's transnational businesses (HSBC),
   limited-liability corporations and laissez-faire. Shanghai facts (the 1842 treaty, the International Settlement, HSBC
   1865, the China Merchants' Steam Navigation Company 1872, the Suez Canal 1869, the Shanghai cable 1871, Britain's company
   laws of 1844, 1855 and 1862) are well-established facts, not from the article.
   Reading stands: Adam Smith, The Wealth of Nations (1776), book 1, chapter 2 (public domain), and an adapted reading from
   the Elshaikh article. The Void's questions also quote Smith (book 4, chapter 2) and the Treaty of Nanjing (1842), Article II.
   English only, AP level. The opium trade, unequal treaties and the slave trade's investors are told plainly. */
window.EPISODE = {
  id: '5.7',
  realm: 5,
  sol: 'AP 5.7',
  style: 'china',
  weather: { sky: 'clear', time: 'day' },
  title: { en: 'Economic Developments and Innovations' },
  place: { en: 'Shanghai, China, 1880' },
  intro: [
    { en: 'The Void is draining the banks of Shanghai! People are forgetting how money, shares and trade tie the world together.' },
    { en: 'Talk to the 4 people, read the 2 sources on the lecterns, help a cloth dealer pay a faraway mill, then wake the time stone.' }
  ],
  scenes: {
    at: [121.49, 31.24],
    year: 1880,
    start: [
      { en: 'In 1880, Shanghai is China\'s busiest port. Steamers from London, Bombay and San Francisco crowd the Huangpu River.' },
      { en: 'Along the riverfront, the Bund, foreign banks and trading houses stand a short walk from Chinese money shops.' },
      { en: 'Foreign residents run this International Settlement. War opened the port in 1842. How did money tie the world together here?' }
    ],
    guess: {
      q: { en: 'In 1865, merchants in Hong Kong and Shanghai started a new bank. Who owned it?' },
      choices: [{ t: { en: '📜 Shareholders who bought its shares' }, ok: true }, { t: { en: '👑 Queen Victoria\'s government' } }],
      why: { en: 'Shareholders! The Hongkong and Shanghai Bank was a private company, owned by investors who bought its shares. No government ran it.' }
    },
    page: { en: 'By 1880, a merchant in Shanghai could sell tea, insure the ship and be paid in London, all on paper.' },
    next: {
      q: { en: 'Industrial capitalism made some people very rich. Did workers simply accept it?' },
      choices: [{ t: { en: '✊ No, many organized and pushed back' }, ok: true }, { t: { en: '🤐 Yes, no one complained' } }],
      why: { en: 'Workers formed unions and went on strike, socialists challenged capitalism, and reformers pushed for new laws. That is topic 5.8.' }
    }
  },
  start: [18, 8],
  map: [
    '~~~~~~~~~~~~~~~~~~B~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~B~~~~~~~~~~~~~',
    'WllllllllllllllllllT,TT,Tlll~~~~',
    'WlQQQlRRRlQQQQlRRRlJJJJJJlllk~~~',
    'WlhdhlhhhlhhdhlhdhlJJdJJJllT~~~~',
    'Wlllllllllllllllllllllllllll~~~~',
    'WlRRRRlQQQllRRRllllJJJJJJlll~~~~',
    'WlhhdhlhhhllhdhllxlJJJdJJlllk~~~',
    'Wllllllllllllllllllllllllllx~~~~',
    'WlmmmlmmmlxlmmmllllJJJJJJllT~~~~',
    'WllllllllllllllllllJJdJJJlll~~~~',
    'Wlllllllllllllllllllllllllxlk~~~',
    'WlQQQlRRRRlQQQlRRRlJJJJJJlll~~~~',
    'WlhdhlhhdhlhhhlhdhlJJJJJJllT~~~~',
    'WllllllllllllllllllJJJdJJlll~~~~',
    'Wlllllllllllllllllllllllllllk~~~',
    'WWWWWWlWWWWWlRRRlllQQQQlllll~~~~',
    'WlQQQlllQQQWlhdhlllhhdhlllllk~~~',
    'WlhdhlllhdhWllllllllllllllll~~~~',
    'W.T,T.l.m.mWlllllllllllllllT~~~~',
    'WllllllllllWllllllllllllllll~~~~',
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWW~~~~'
  ],
  words: {
    'capitalism': { en: 'an economic system in which private people and companies own businesses and the means of production, and trade in markets for profit' },
    'capital': { en: 'money and goods used to start or grow a business, like a bank, a steamship line or a mill' },
    'shareholder': { en: 'a person who owns shares, small pieces of ownership in a company, and gets part of its profits' },
    'joint-stock company': { en: 'a business owned by many investors who buy shares and share its profits and risks' },
    'limited liability': { en: 'a rule that if a company fails, its investors lose only the money they put in, not their homes or other property' },
    'transnational business': { en: 'a company that works in many countries at once, like the Hongkong and Shanghai Bank (HSBC)' },
    'bill of exchange': { en: 'a paper order to pay a sum of money at another place or time; it let merchants pay across oceans without shipping coins' },
    'laissez-faire': { en: 'French for "let it be": the idea that government should leave markets and business mostly alone' },
    'free trade': { en: 'trade between countries with few or no tariffs or other limits' },
    'tariff': { en: 'a tax on goods brought in from another country' },
    'treaty port': { en: 'a Chinese port opened to foreign trade and residents by treaties forced on China after the Opium Wars' },
    'comprador': { en: 'a Chinese go-between who worked for a foreign firm or bank and dealt with Chinese merchants' },
    'mercantilism': { en: 'the older idea that a state grows rich by selling more than it buys, guarding trade with tariffs, monopolies and colonies' }
  },
  npcs: [
    {
      x: 23, y: 11, name: { en: 'Liang' }, role: { en: 'Bank shroff (coin checker)' },
      look: { skin: 1, hair: '#1b1410', shirt: '#2a3a5a', robe: true, style: 'short' },
      lines: [
        { en: 'I am a shroff at the Hongkong and Shanghai Bank. I ring every silver dollar on the counter to hear if it is real.' },
        { en: 'Merchants in Hong Kong and Shanghai founded this bank in 1865. It is owned by [[shareholder|shareholders]], not by any government.' },
        { en: 'It has offices in Hong Kong, Shanghai, Yokohama, Calcutta, Bombay and London. It is a [[transnational business|transnational business]].' },
        { en: 'A tea buyer here pays with a [[bill of exchange|bill of exchange]], a paper order to pay in London. No silver has to cross the sea.' }
      ],
      ask: {
        stat: 'mov',
        q: { en: 'What made the Hongkong and Shanghai Bank a transnational business?' },
        choices: [
          { ok: true, t: { en: 'It had offices in many countries' }, why: { en: 'Yes. With offices across Asia and in London, it moved money for trade between continents.' } },
          { t: { en: 'The British government owned and ran it' }, why: { en: 'No. It was a private company owned by shareholders, founded by merchants of several nations.' } },
          { t: { en: 'It lent money only inside Shanghai' }, why: { en: 'No. Its offices stretched from Japan and India to London. That reach is what made it transnational.' } },
          { t: { en: 'It was founded in London to rule China' }, why: { en: 'No. It was founded in Hong Kong and Shanghai, to finance trade, not to govern.' } }
        ]
      }
    },
    {
      x: 6, y: 10, name: { en: 'Widow Zhou' }, role: { en: 'Teahouse owner and shareholder' },
      look: { skin: 1, hair: '#2b1d14', shirt: '#7a3a4a', robe: true, style: 'bun' },
      lines: [
        { en: 'My late husband left me this teahouse and some shares. A share is a small piece of ownership in a company.' },
        { en: 'In 1872 Qing officials started the China Merchants\' Steam Navigation Company. Chinese merchants bought shares. Its steamers now compete with the foreign lines.' },
        { en: 'Many investors pool their money in a [[joint-stock company|joint-stock company]]. If it does well, each shareholder gets part of the profit.' },
        { en: 'In Britain, since 1855, [[limited liability|limited liability]] means that if a company fails, investors lose only what they put in, not their homes.' }
      ],
      ask: {
        stat: 'hei',
        q: { en: 'Why did joint-stock companies with limited liability attract so many investors?' },
        choices: [
          { ok: true, t: { en: 'Each investor risked only what they put in' }, why: { en: 'Yes. Pooling money spread the risk, and limited liability capped each investor\'s loss. Even small savers could invest.' } },
          { t: { en: 'The government promised every investor a profit' }, why: { en: 'No. Companies could fail, and shareholders could lose their money. What was limited was the size of the loss.' } },
          { t: { en: 'Only one rich family could own each company' }, why: { en: 'No. The point was the opposite: many investors, each owning a share.' } },
          { t: { en: 'Investors had to run the business themselves' }, why: { en: 'No. Shareholders owned the company, but hired managers usually ran it.' } }
        ]
      }
    },
    {
      x: 24, y: 5, name: { en: 'Edward' }, role: { en: 'Clerk at a British trading house' },
      look: { skin: 0, hair: '#8a6a3a', shirt: '#2a2a2a', pants: '#3a3a3a', hat: '#1a1a1a', style: 'short' },
      lines: [
        { en: 'I keep the books for a British trading house. We ship tea and silk to London and bring in cotton cloth and Indian opium.' },
        { en: 'My employers quote Adam Smith. In 1776 he argued that free markets, not kings, should guide trade. They call it [[laissez-faire|laissez-faire]].' },
        { en: 'Britain dropped many of its own [[tariff|tariffs]] in the 1840s. [[free trade|Free trade]], they say, makes every nation richer.' },
        { en: 'But Shanghai was opened by war. After the Opium War, treaties forced China to accept low tariffs and foreign settlements like this one.' }
      ],
      ask: {
        stat: 'pla',
        q: { en: 'What does Shanghai show about "free trade" in the 1800s?' },
        choices: [
          { ok: true, t: { en: 'Industrial powers often forced it on others' }, why: { en: 'Yes. Britain preached free trade, but in China it was imposed by war and unequal treaties, which also protected the opium trade.' } },
          { t: { en: 'China chose it after reading Adam Smith' }, why: { en: 'No. The Qing did not choose it. Treaties after the Opium War forced the ports open and limited China\'s tariffs.' } },
          { t: { en: 'It meant no foreign goods could enter China' }, why: { en: 'No. The opposite: treaties opened Chinese ports to foreign goods, including opium.' } },
          { t: { en: 'It ended the opium trade at once' }, why: { en: 'No. Opium from British India was still China\'s largest import in 1880.' } }
        ]
      }
    },
    {
      x: 26, y: 16, name: { en: 'Ah Fu' }, role: { en: 'Dock porter' },
      look: { skin: 2, hair: '#1b1410', shirt: '#5a6a7a', pants: '#3a3a2a', hat: '#c9a24a', style: 'short' },
      lines: [
        { en: 'I carry tea chests onto the steamers for a few coins a day. Ships come and go faster every year.' },
        { en: 'Since the Suez Canal opened in 1869, steamers reach London weeks sooner. Since 1871, a telegraph cable links Shanghai to Europe.' },
        { en: 'Merchants in London now learn Shanghai prices in a day, not months. Money and orders move by wire.' },
        { en: 'The profits go to [[shareholder|shareholders]] far away. We porters carry the loads, and our pay does not grow.' }
      ],
      ask: {
        stat: 'loc',
        q: { en: 'How did steamships, the canal and the telegraph change the global economy?' },
        choices: [
          { ok: true, t: { en: 'They tied distant markets together' }, why: { en: 'Yes. Faster ships and instant news let banks and firms buy, sell and lend across the world at once.' } },
          { t: { en: 'They made trade between Asia and Europe slower' }, why: { en: 'No. The Suez Canal cut thousands of miles from the voyage, and the telegraph carried news in a day.' } },
          { t: { en: 'They let porters own the shipping lines' }, why: { en: 'No. Shareholders and firms owned the lines. Porters still earned a few coins a day.' } },
          { t: { en: 'They ended the need for banks' }, why: { en: 'No. Faster trade needed more banking: loans, insurance and bills of exchange.' } }
        ]
      }
    },
    {
      doc: true, x: 19, y: 5, icon: '📜',
      name: { en: 'Smith: The Butcher and the Baker' }, role: { en: 'Primary source' },
      src: { en: 'Adam Smith, An Inquiry into the Nature and Causes of the Wealth of Nations, 1776, book 1, chapter 2' },
      lines: [
        { en: '"It is not from the benevolence of the butcher, the brewer, or the baker, that we expect our dinner, but from their regard to their own interest."' },
        { en: 'Who and when: Adam Smith, a Scottish Enlightenment philosopher, published The Wealth of Nations in 1776. He attacked [[mercantilism|mercantilism]], where states guarded trade with tariffs and monopolies.' },
        { en: 'His argument: when people pursue their own interest in free markets, competition turns it into goods and wealth for all. Government should mostly stay out of the market.' },
        { en: 'What came next: merchants and industrialists used his ideas to argue for [[laissez-faire|laissez-faire]] and [[free trade|free trade]]. Britain cut its tariffs in the 1840s. Critics asked who really gained.' }
      ],
      ask: {
        stat: 'hei',
        q: { en: 'Sourcing: which situation best helps explain Smith\'s argument?' },
        choices: [
          { ok: true, t: { en: 'States guarded trade with tariffs and monopolies' }, why: { en: 'Yes. Smith wrote against mercantilism. He argued that free markets, not state control, made nations rich.' } },
          { t: { en: 'Factories had already spread across China and India' }, why: { en: 'No. In 1776 industrialization had barely begun, even in Britain.' } },
          { t: { en: 'Marx had just called on workers to revolt' }, why: { en: 'No. The Communist Manifesto came in 1848, more than 70 years after Smith.' } },
          { t: { en: 'Britain had banned all private business' }, why: { en: 'No. Britain had many private merchants. Smith objected to monopolies and trade limits.' } }
        ]
      }
    },
    {
      doc: true, x: 12, y: 15, icon: '📖',
      name: { en: 'Pooling Risk, Building Capital' }, role: { en: 'Reading' },
      src: { en: 'Adapted from "The Emergence of Industrial Capitalism" by Eman M. Elshaikh, OER Project' },
      lines: [
        { en: 'Long sea voyages were risky. If ships sank, investors lost everything. Joint-stock companies spread the risk: many investors split the costs and shared the profits, and the company became its own legal body.' },
        { en: 'Joint-stock companies existed in Song China around 1000 CE and, in another form, in the Muslim world. From the 1500s and 1600s, the model spread from Europe around the world.' },
        { en: 'Banks grew to manage money on a huge scale. When England needed money to fight France, the Bank of England sold bonds. By 1750 some companies and individuals acted as capitalists: they hired wage workers, bought tools, mines and buildings, and reinvested profits in new machines.' }
      ],
      ask: {
        stat: 'loc',
        q: { en: 'Causation: according to the reading, why did joint-stock companies attract investors?' },
        choices: [
          { ok: true, t: { en: 'They spread the risk across many people' }, why: { en: 'Yes. No single investor carried the whole loss if a voyage failed.' } },
          { t: { en: 'They were owned and protected by the king' }, why: { en: 'No. They were owned by private investors and became separate legal bodies.' } },
          { t: { en: 'They were invented in Shanghai in 1880' }, why: { en: 'No. The reading traces them to Song China and the Muslim world, then Europe from the 1500s.' } },
          { t: { en: 'They promised that every voyage would succeed' }, why: { en: 'No. Voyages still failed. The company only spread the loss among many investors.' } }
        ]
      }
    }
  ],
  houses: [
    { at: [3, 4], name: { en: 'Tea taster Mr. Lu' }, look: { skin: 1, hair: '#6e6e6e', shirt: '#4a5a3a', robe: true, style: 'short' },
      lines: [{ en: 'I taste tea for foreign buyers. Tea and silk are Shanghai\'s great exports.' }, { en: 'Now India and Ceylon grow tea too. Our prices are falling.' }] },
    { at: [12, 4], name: { en: 'Printer Wei' }, look: { skin: 1, hair: '#1b1410', shirt: '#3a3a4a', robe: true, style: 'short' },
      lines: [{ en: 'I print the Shenbao, a Chinese newspaper started here in 1872.' }, { en: 'It prints silk and tea prices, and news that comes by telegraph.' }] },
    { at: [16, 4], name: { en: 'Silk reeler Ah Mei' }, look: { skin: 1, hair: '#1b1410', shirt: '#9a6a8a', robe: true, style: 'bun' },
      lines: [{ en: 'Raw silk from the villages is shipped to Lyon and London.' }, { en: 'Foreign firms want to build steam-powered silk mills here.' }] },
    { at: [21, 4], name: { en: 'Consulate guard Sergeant Hall' }, look: { skin: 0, hair: '#5a3a2a', shirt: '#8a2a2a', pants: '#2a2a2a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'Under the treaties, foreigners here are judged by their own consuls.' }, { en: 'We call it extraterritoriality. Many Chinese call it an insult.' }] },
    { at: [4, 7], name: { en: 'Tailor Gu' }, look: { skin: 1, hair: '#2b1d14', shirt: '#5a4a3a', robe: true, style: 'short' },
      lines: [{ en: 'Cheap cotton cloth from Manchester sells in every shop now.' }, { en: 'Hand weavers in the countryside feel it in their purses.' }] },
    { at: [13, 7], name: { en: 'Doctor Xu' }, look: { skin: 1, hair: '#8a8a8a', shirt: '#2a4a4a', robe: true, style: 'short' },
      lines: [{ en: 'Opium still pours in from British India. It is China\'s biggest import.' }, { en: 'I see families ruined by it. War forced this trade open.' }] },
    { at: [22, 7], name: { en: 'Trading house clerk Mr. Pike' }, look: { skin: 0, hair: '#3a2a1a', shirt: '#2a2a3a', pants: '#2a2a2a', style: 'short' },
      lines: [{ en: 'Our firm began by selling opium and buying tea.' }, { en: 'Now it runs steamships, insurance, docks and a cotton press.' }] },
    { at: [21, 10], name: { en: 'Bank messenger Tom' }, look: { skin: 0, hair: '#c9a24a', shirt: '#2a3a5a', pants: '#2a2a2a', style: 'short' },
      lines: [{ en: 'This bank was started by merchants here, not in London.' }, { en: 'In 1874 it made its first loan to the Qing government itself.' }] },
    { at: [3, 13], name: { en: 'Rickshaw puller Lao Zhang' }, look: { skin: 2, hair: '#1b1410', shirt: '#6a5a4a', pants: '#3a3a2a', style: 'short' },
      lines: [{ en: 'The rickshaw came here from Japan six years ago.' }, { en: 'I pull merchants all day for a few copper coins.' }] },
    { at: [8, 13], name: { en: 'Money shop owner Mrs. Shen' }, look: { skin: 1, hair: '#2b1d14', shirt: '#4a6a5a', robe: true, style: 'bun' },
      lines: [{ en: 'Chinese money shops lend to Chinese traders, as they did long before the foreigners came.' }, { en: 'Now we borrow from the foreign banks too. Money flows both ways.' }] },
    { at: [16, 13], name: { en: 'Insurance agent Mr. Ross' }, look: { skin: 0, hair: '#6a4a2a', shirt: '#3a4a3a', pants: '#2a2a2a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'Ships sink. Insurance spreads the cost of a loss among many.' }, { en: 'No merchant need risk his whole fortune on one cargo.' }] },
    { at: [22, 14], name: { en: 'Customs clerk Wu' }, look: { skin: 1, hair: '#1b1410', shirt: '#2a2a4a', robe: true, style: 'short' },
      lines: [{ en: 'This is the Imperial Maritime Customs. We collect China\'s tariffs on trade.' }, { en: 'Its head is an Irishman, Robert Hart, who serves the Qing emperor.' }] },
    { at: [14, 17], name: { en: 'Telegraph boy Xiao Li' }, look: { skin: 1, hair: '#1b1410', shirt: '#4a6a8a', style: 'short' },
      lines: [{ en: 'Since 1871 a cable under the sea links Shanghai to Europe.' }, { en: 'I run the messages from the wire to the trading houses.' }] },
    { at: [21, 17], name: { en: 'Warehouse keeper Mr. Olsen' }, look: { skin: 0, hair: '#d0c080', shirt: '#5a4a3a', pants: '#3a3a3a', style: 'short' },
      lines: [{ en: 'Bales of cotton cloth, chests of tea, crates of tin.' }, { en: 'Goods from India, Britain and America pass through this warehouse.' }] },
    { at: [3, 18], name: { en: 'Teacher Fang' }, look: { skin: 1, hair: '#8a8a8a', shirt: '#3a2a4a', robe: true, style: 'short' },
      lines: [{ en: 'Inside the old walls, life goes on the Chinese way.' }, { en: 'Some officials say China must learn Western methods to stay strong.' }] },
    { at: [9, 18], name: { en: 'Temple keeper Granny Bao' }, look: { skin: 1, hair: '#d0d0d0', shirt: '#7a5a3a', robe: true, style: 'bun' },
      lines: [{ en: 'Merchants pray here for good business.' }, { en: 'The banks on the Bund are new. Our money shops are old.' }] }
  ],
  signs: [
    { x: 17, y: 7, text: { en: 'NANJING ROAD · Shops, money changers and teahouses, from the Bund westward.' } },
    { x: 27, y: 8, text: { en: 'THE BUND · Banks, trading houses, consulates and the Customs House face the Huangpu River.' } },
    { x: 10, y: 9, text: { en: 'MONEY SHOPS · Silver taels and Mexican silver dollars changed here.' } },
    { x: 26, y: 11, text: { en: 'HONGKONG AND SHANGHAI BANKING CORPORATION · Founded 1865. Offices in Asia and London.' } }
  ],
  finds: [
    { clueAt: [13, 20], at: [16, 18], decor: 'coinold', clue: { en: 'From this note, walk 3 steps east and 2 steps north.' },
      text: { en: 'A Mexican silver dollar! Coins from Spain\'s old American mines were used all over China. Silver from the Americas had flowed to China for three hundred years.' } }
  ],
  scraps: [[1, 2], [24, 20], [2, 20]],
  smudges: [[10, 11], [22, 18]],
  quest: {
    stat: 'reg',
    title: { en: 'Payment for Manchester' },
    giver: {
      x: 14, y: 10, name: { en: 'Wang' }, role: { en: 'Cotton cloth dealer' },
      look: { skin: 1, hair: '#1b1410', shirt: '#3a5a7a', robe: true, hat: '#2a2a2a', style: 'short' },
      lines: [
        { en: 'I bought a cargo of Manchester cotton cloth. I must pay the mill in England before the mail steamer leaves tonight!' },
        { en: 'The Void\'s shades muddled my plans. Ask Lin, the comprador\'s runner, by the Customs House on the Bund. Compradors know how foreign money moves.' }
      ],
      wait: { en: 'Lin waits on the Bund, just south of the Customs House, the big building near the river.' },
      thanks: { en: 'Paid in London without moving one ounce of silver! Banks and paper are tying the world\'s markets together. Thank you!' }
    },
    contact: {
      x: 20, y: 15, name: { en: 'Lin' }, role: { en: 'Comprador\'s runner' },
      look: { skin: 1, hair: '#1b1410', shirt: '#6a4a2a', robe: true, style: 'short' },
      lines: [
        { en: 'A [[comprador|comprador]] is a Chinese go-between for a foreign firm or bank. My master vouches for Chinese clients at the foreign bank.' },
        { en: 'Mr. Bell, the purser of the mail steamer, carries payments to England. He waits on the dock by the river, east of the warehouse.' }
      ]
    },
    action: {
      type: 'trade',
      trader: {
        x: 27, y: 17, name: { en: 'Mr. Bell' }, role: { en: 'Purser of the mail steamer' },
        look: { skin: 0, hair: '#4a3a2a', shirt: '#1a2a4a', pants: '#1a1a2a', hat: '#1a1a2a', style: 'short' },
        lines: [{ en: 'We sail for London tonight, by way of the Suez Canal. I can carry a payment, but it must be safe, light, and good in London.' }]
      },
      q: { en: 'What should Wang send to pay the mill in Manchester? Bring it to me.' },
      choices: [
        { ok: true, at: [20, 11], icon: '📜', t: { en: 'A bill of exchange from the bank' },
          why: { en: 'Yes! A bill of exchange is a paper order to pay. The bank\'s London office pays the mill, and no silver crosses the sea.' } },
        { at: [7, 19], icon: '🪙', t: { en: 'A heavy chest of silver from a money shop' },
          why: { en: 'No. Silver is heavy, can be stolen or lost at sea, and its value in British money keeps changing. Banks solved this with paper.' } },
        { at: [12, 20], icon: '🧺', t: { en: 'Strings of copper cash coins' },
          why: { en: 'No. Copper cash is for small purchases in China. It is far too heavy, and a mill in England would not take it.' } }
      ],
      item: { icon: '📜', name: { en: 'A bill of exchange, payable in London' } }
    }
  },
  challenge: {
    at: [16, 15], type: 'claim', stat: 'mov',
    title: { en: 'How did finance change the world?' },
    intro: { en: 'The Void says money never changed the world economy! Pick one new institution. Back it up with how it worked and what it changed.' },
    options: [
      { icon: '🏦', name: { en: 'The Hongkong and Shanghai Bank' }, desc: { en: 'A bank founded by merchants in 1865' },
        result: { en: 'Yes! A transnational bank moved money for trade between Asia, Europe and America, and even lent to governments.' } },
      { icon: '📈', name: { en: 'Limited-liability companies' }, desc: { en: 'Allowed by British law from 1855' },
        result: { en: 'Yes! By capping each investor\'s risk, they raised huge sums from many savers for railways, mines and steamship lines.' } },
      { icon: '🏛️', name: { en: 'Stock exchanges' }, desc: { en: 'Like London\'s, where shares are bought and sold' },
        result: { en: 'Yes! Easy buying and selling of shares sent capital from savers in industrial countries to companies across the globe.' } }
    ],
    kinds: [
      { id: 'how', label: { en: 'How it worked' } },
      { id: 'effect', label: { en: 'What it changed' } }
    ],
    reasons: [
      { kind: 'how', fits: [0], t: { en: 'It took deposits and issued bills of exchange from offices in many countries' },
        why: { en: 'That is a transnational bank like HSBC, with offices from Yokohama to London.' } },
      { kind: 'how', fits: [1], t: { en: 'Many investors owned shares and could lose only what they put in' },
        why: { en: 'That is limited liability: shared ownership with a cap on each investor\'s loss.' } },
      { kind: 'how', fits: [2], t: { en: 'Buyers and sellers traded shares of many companies in one marketplace every day' },
        why: { en: 'That is a stock exchange, where ownership in companies changes hands.' } },
      { kind: 'how', fits: [], t: { en: 'The emperor owned it and set all its prices' },
        why: { en: 'Not true for any of these. All three were private institutions, run for profit.' } },
      { kind: 'effect', fits: [0], t: { en: 'Merchants could pay across oceans without shipping silver' },
        why: { en: 'Bills of exchange and branch offices let a bank pay in London for goods bought in Shanghai.' } },
      { kind: 'effect', fits: [1], t: { en: 'Even small savers dared to invest, so companies could raise far more money' },
        why: { en: 'With their homes safe, more people bought shares, and companies grew much larger.' } },
      { kind: 'effect', fits: [2], t: { en: 'Investors could quickly buy into, or sell out of, railways and mines on other continents' },
        why: { en: 'Stock markets let capital move fast, from London savers to faraway railways and mines.' } },
      { kind: 'effect', fits: [], t: { en: 'It cut the world\'s economies off from one another' },
        why: { en: 'Not true for any of these. Each one tied the world\'s economies more closely together.' } }
    ],
    mismatch: { en: 'That is true, but for a different institution.' },
    success: { en: 'Money is moving again! Banks, limited-liability companies and stock exchanges carried capital around the globe. They tied regions together, though not as equals.' }
  },
  boss: {
    at: [26, 20], stat: 'hei', need: 3,
    name: { en: 'The Void' },
    appear: { en: 'The Void waits at the south end of the Bund, by the river. Coins go dull as you come near.' },
    taunt: { en: 'Banks? Shares? Paper? It is all just numbers. Nothing real ever changed.' },
    win: { en: 'The Bund shines again. The chronicle page of industrial capitalism is yours.' },
    questions: [
      {
        stim: { text: { en: '"It is not from the benevolence of the butcher, the brewer, or the baker, that we expect our dinner, but from their regard to their own interest."' }, src: { en: 'Adam Smith, The Wealth of Nations, 1776' } },
        q: { en: 'In the 1800s, Smith\'s ideas were most often used to support...' },
        choices: [{ en: 'laissez-faire policies and free trade' }, { en: 'high tariffs to protect home industry' }, { en: 'government ownership of all factories' }, { en: 'workers\' unions and strikes' }],
        answer: 0,
        why: { en: 'Smith argued that self-interest in free markets benefits society. Industrialists used this to oppose tariffs and government control.' }
      },
      {
        stim: { title: { en: 'British company laws' }, rows: [[{ en: 'Year' }, { en: 'Law' }], [{ en: '1844' }, { en: 'Joint Stock Companies Act: companies may form by simply registering' }], [{ en: '1855' }, { en: 'Limited Liability Act: investors risk only what they put in' }], [{ en: '1862' }, { en: 'Companies Act: the rules joined in one law' }]], src: { en: 'Acts of the British Parliament' } },
        q: { en: 'Taken together, these laws most directly encouraged...' },
        choices: [{ en: 'more people to invest in companies' }, { en: 'the end of private business in Britain' }, { en: 'workers to form labor unions' }, { en: 'the Crown to control all trade' }],
        answer: 0,
        why: { en: 'Easier registration and limited risk made it safer and simpler to invest, so capital poured into new companies.' }
      },
      {
        stim: { title: { en: 'Some early offices of the Hongkong and Shanghai Bank' }, rows: [[{ en: 'Office' }, { en: 'Opened' }], [{ en: 'Hong Kong and Shanghai' }, { en: '1865' }], [{ en: 'London' }, { en: '1865' }], [{ en: 'Yokohama, Japan' }, { en: '1866' }], [{ en: 'Calcutta and Bombay, India' }, { en: '1867, 1869' }]], src: { en: 'Dates of opening' } },
        q: { en: 'The table best illustrates which development of the industrial age?' },
        choices: [{ en: 'The rise of transnational businesses' }, { en: 'A decline in trade between Asia and Europe' }, { en: 'Banks owned and run by one government' }, { en: 'The end of trade with Japan' }],
        answer: 0,
        why: { en: 'Within four years the bank worked in China, Japan, India and Britain: a business across many nations.' }
      },
      {
        stim: { text: { en: '"British Subjects, with their families and establishments, shall be allowed to reside, for the purpose of carrying on their mercantile pursuits, without molestation or restraint," at five ports, Shanghai among them.' }, src: { en: 'Treaty of Nanjing, ending the First Opium War, 1842, Article II' } },
        q: { en: 'This treaty best shows that foreign trade in Shanghai...' },
        choices: [{ en: 'was opened by British military force' }, { en: 'began when China invited British banks' }, { en: 'had no connection to war' }, { en: 'was limited to Chinese merchants' }],
        answer: 0,
        why: { en: 'Britain won the Opium War and forced China to open ports like Shanghai. "Free" trade here was imposed by war.' }
      },
      {
        stim: { text: { en: '"If a foreign country can supply us with a commodity cheaper than we ourselves can make it, better buy it of them with some part of the produce of our own industry, employed in a way in which we have some advantage."' }, src: { en: 'Adam Smith, The Wealth of Nations, 1776' } },
        q: { en: 'Smith is arguing against...' },
        choices: [{ en: 'mercantilist limits on imports' }, { en: 'trade between nations' }, { en: 'countries specializing in what they do best' }, { en: 'private ownership of property' }],
        answer: 0,
        why: { en: 'Mercantilists blocked imports with tariffs. Smith said buy cheaper foreign goods and specialize: free trade.' }
      },
      {
        stim: { text: { en: 'In 1872, Qing officials led by Li Hongzhang set up the China Merchants\' Steam Navigation Company. Officials supervised it, merchants ran it, and Chinese investors bought its shares. Its steamers competed with British lines on China\'s coasts and rivers.' }, src: { en: 'Summary of China\'s Self-Strengthening Movement, 1870s' } },
        q: { en: 'This company best shows that in the late 1800s...' },
        choices: [{ en: 'some states copied new business forms' }, { en: 'China refused all Western technology' }, { en: 'only Europeans formed joint-stock companies' }, { en: 'steamships were banned in China' }],
        answer: 0,
        why: { en: 'The Qing borrowed the steamship and the shareholder company to compete with foreign firms in its own waters.' }
      },
      {
        stim: { title: { en: 'Shanghai and the world' }, rows: [[{ en: 'Year' }, { en: 'Event' }], [{ en: '1865' }, { en: 'Hongkong and Shanghai Bank founded' }], [{ en: '1869' }, { en: 'Suez Canal opens, shortening the sea route from Europe to Asia' }], [{ en: '1871' }, { en: 'Telegraph cable links Shanghai to Europe' }]], src: { en: 'Dates of founding and opening' } },
        q: { en: 'Taken together, these developments most likely...' },
        choices: [{ en: 'tied Asian ports into a global economy' }, { en: 'made Shanghai far less important to world trade' }, { en: 'ended Europe\'s interest in Asia' }, { en: 'replaced money with barter' }],
        answer: 0,
        why: { en: 'Banking, faster ships and instant news linked Shanghai\'s markets closely with London\'s.' }
      },
      {
        stim: { text: { en: 'Many joint-stock companies also invested in the slave trade. By the 1700s, the trade in enslaved Africans was supported by investors, banks and insurance.' }, src: { en: 'Adapted from "The Emergence of Industrial Capitalism" by Eman M. Elshaikh, OER Project' } },
        q: { en: 'The passage best supports which claim?' },
        choices: [{ en: 'Finance also served slavery and empire' }, { en: 'Banks refused to touch the slave trade' }, { en: 'Joint-stock companies only built factories' }, { en: 'Insurance was invented to end slavery' }],
        answer: 0,
        why: { en: 'The same tools that funded trade and industry, shares, banks and insurance, also funded the slave trade.' }
      }
    ]
  },
  learned: [
    { en: 'Industrial [[capitalism|capitalism]] needed huge sums of [[capital|capital]]. [[joint-stock company|Joint-stock companies]], [[limited liability|limited liability]], stock exchanges and banks pooled savings and spread risk.' },
    { en: '[[transnational business|Transnational businesses]] like the Hongkong and Shanghai Bank (1865) moved money across oceans with tools like the [[bill of exchange|bill of exchange]], helped by steamships and the telegraph.' },
    { en: 'Adam Smith\'s [[laissez-faire|laissez-faire]] and [[free trade|free trade]] ideas guided industrial powers, but in [[treaty port|treaty ports]] like Shanghai, "free" trade was opened by war.' }
  ],
  reflect: {
    q: { en: 'AP practice: Explain one way new financial institutions or businesses changed the global economy in the 1800s.' },
    starter: { en: 'One way new financial institutions or businesses changed the global economy was' }
  }
};
