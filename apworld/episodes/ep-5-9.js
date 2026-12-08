/* HISTORYWALKER · Episode 5.9 · Society and the Industrial Age (AP World Topic 5.9, c. 1750–1900)
   New York City in 1890, the Lower East Side: the year Jacob Riis published How the Other Half Lives. Tenements,
   immigrants, sweatshops, child labor, the new middle class, women's wage work, and the reformers who pushed back.
   Content source: OER Project, World History AP, Unit 5 "Revolutions", Lesson 5.9 "Society and the Industrial Age"
   (driving question: "How did industrialization reshape social hierarchies and impact standards of living?"), and its
   three articles: "Class Structure" by Malcolm F. Purinton, "Changing Gender Roles" by Bridgette Byrd O'Connor, and
   "Child Labor and Reform Movements" by Eman M. Elshaikh (OER Project). Facts here come from those readings and the AP
   course framework for Topic 5.9: the proletariat and the bourgeoisie, class-consciousness, the middle class copying
   upper-class ways and preaching self-discipline, industrialists marrying into old elites, separate spheres, women
   in factory work and the fight for the vote, child labor (Matthew Crabtree's 1832 testimony, Lewis Hine, the NCLC),
   and why child labor declined in the West but not in colonies.
   Reading stands: Jacob Riis, How the Other Half Lives (1890), Introduction (public domain; checked word for word
   against the Project Gutenberg text), and the Declaration of Sentiments, Seneca Falls, New York, 1848 (public domain;
   checked against the National Park Service text). The wage figures in the Void's table are those Riis prints in his
   chapter "The Working Girls of New York" (from the Working Women's Society). Crabtree's words are given only as the
   OER article reports them (adapted), not as a quotation.
   English only, AP level. Child labor and poverty are told plainly and with care. Riis shared some prejudices of his
   time about immigrants; the episode quotes only his introduction and asks students to source him. */
window.EPISODE = {
  id: '5.9',
  realm: 5,
  sol: 'AP 5.9',
  style: 'europe',
  weather: { sky: 'clear', time: 'day' },
  title: { en: 'Society and the Industrial Age' },
  place: { en: 'New York City, United States, 1890' },
  intro: [
    { en: 'The Void is hiding the Lower East Side in fog. New York is forgetting how industry split its people into classes!' },
    { en: 'Talk to the 4 people, read the 2 sources on the lecterns, chase down a stolen survey, then wake the time stone.' }
  ],
  scenes: {
    at: [-73.99, 40.715],
    year: 1890,
    start: [
      { en: 'In 1890, New York is the largest city in the United States, and it is still growing fast.' },
      { en: 'Ships bring immigrants from Ireland, Germany, Italy and the Russian Empire. Many crowd into the tenements of the Lower East Side.' },
      { en: 'A few miles north, on Fifth Avenue, the richest families in the country live in marble mansions.' }
    ],
    guess: {
      q: { en: 'Industry made the United States richer. Did that wealth reach everyone equally?' },
      choices: [{ t: { en: '📊 No, the gap between rich and poor grew huge' }, ok: true }, { t: { en: '⚖️ Yes, everyone got about the same share' } }],
      why: { en: 'No. Factory owners and bankers grew very rich, a middle class grew, and many workers lived in crowded, unhealthy tenements.' }
    },
    page: { en: 'This year a police reporter, Jacob Riis, published How the Other Half Lives, with photographs of tenement life taken by flash.' },
    next: {
      q: { en: 'Industry changed Britain, the US and Europe. Did it change everywhere in the same way?' },
      choices: [{ t: { en: '🌏 No, places like India changed differently' }, ok: true }, { t: { en: '🔁 Yes, every place changed the same way' } }],
      why: { en: 'No. In India, British machine-made cloth hurt hand weavers, even as Bombay built its own mills. That is topic 5.10.' }
    }
  },
  start: [10, 9],
  map: [
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWW~~~',
    'Wl|lDDDDDDlxlQQQQlRRRRlXXXXXl~~~',
    'Wl|lDDdDDDlllhhdhlhdhhlXXdXXl~~~',
    'Wl|llllllllllllllllllllllllll~~~',
    'Wl|llllllllllllllllllllllllllkk~',
    'Wl|lRRRlQQQlRRRlQQQlRRRlQQQll~~~',
    'Wl|lRRRlQQQlRRRlQQQlRRRlQQQll~~~',
    'Wl|lhdhlhhhlhdhlhhhlhdhlhdhll~~~',
    'Wl|llllllllllllllllllllllllll~~~',
    'Wl|llllllllllllllllllllllllll~~~',
    'Wl|llmmlmmlmmllDDDDDDlRRRRRll~~~',
    'Wl|llllllllllllDDdDDDlhhdhhllkk~',
    'Wl|lllllllllllxllllllllllllll~~~',
    'Wl|llmmlmmlmmllllllllllllllll~~~',
    'Wl|llllllllllllllllllllllllxl~~~',
    'Wl|lRRRlXXXXlQQQlRRRlDDDDDDll~~~',
    'Wl|lhhhlXdXXlhdhlhhhlDDdDDDll~~~',
    'Wl|llllllllllllllllllllllllll~~~',
    'Wl|lQQQlRRRl::::::lQQQlRRRlllkk~',
    'Wl|lhdhlhhhl::::::lhdhlhhhlll~~~',
    'Wl|llllllllllllllllllllllllll~~~',
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWW~~~'
  ],
  words: {
    'tenement': { en: 'a crowded apartment building for poor families, often with dark rooms, little air and shared toilets' },
    'urbanization': { en: 'the growth of cities as people move from the countryside, or from other countries, to find work' },
    'working class': { en: 'people who earn wages by working with their hands, in factories, docks, shops or homes; Marx called them the proletariat' },
    'middle class': { en: 'clerks, managers, shopkeepers, doctors and lawyers who earned a steady income; Marx called owners and this group the bourgeoisie' },
    'class-consciousness': { en: 'the belief that you belong to a social and economic group, with interests shared with others like you' },
    'sweatshop': { en: 'a small, crowded workshop where people, often immigrants, work long hours for very low pay, usually paid by the piece' },
    'child labor': { en: 'children working for wages, often long hours in dangerous jobs' },
    'separate spheres': { en: 'the idea that men belong in public life (work, business, politics) and women in private life (home and family)' },
    'suffrage': { en: 'the right to vote' },
    'settlement house': { en: 'a center in a poor neighborhood where reformers lived and offered classes, child care and help to their neighbors' },
    'labor union': { en: 'a group of workers who join together to bargain with employers for better pay, hours and safety' }
  },
  npcs: [
    {
      x: 13, y: 17, name: { en: 'Rivka' }, role: { en: 'Garment worker, age 16' },
      look: { skin: 0, hair: '#2b1d14', shirt: '#6a5a7a', robe: true, style: 'bun' },
      lines: [
        { en: 'I came from the Russian Empire two years ago. Now I sew shirt sleeves in a [[sweatshop|sweatshop]], twelve hours a day, paid by the piece.' },
        { en: 'Factories and workshops want women and girls. We are paid far less than men, so bosses hire us first.' },
        { en: 'My wages help pay the rent. Many families here need every member to earn, even the children.' },
        { en: 'Some of the men have joined a [[labor union|union]]. A strike scares the bosses. Together we are not so easy to replace.' }
      ],
      ask: {
        stat: 'hei',
        q: { en: 'Why did many industrial employers hire women and girls?' },
        choices: [
          { ok: true, t: { en: 'They could pay them much lower wages' }, why: { en: 'Yes. Women and children were paid a fraction of men\'s wages, so employers saved money. Poor families needed the income.' } },
          { t: { en: 'Laws required one woman in every workshop' }, why: { en: 'No. No such law existed. Employers chose women and girls because their labor was cheap.' } },
          { t: { en: 'Women had won equal pay by 1890' }, why: { en: 'No. Women were paid far less than men for similar work. Equal pay laws came much later.' } },
          { t: { en: 'Men refused to work in any factory' }, why: { en: 'No. Men worked in factories, docks and building trades. Employers hired women because they cost less.' } }
        ]
      }
    },
    {
      x: 4, y: 11, name: { en: 'Tommaso' }, role: { en: 'Boy who makes paper flowers, age 10' },
      look: { skin: 1, hair: '#2a1a10', shirt: '#7a5a3a', pants: '#3a3a3a', style: 'short' },
      lines: [
        { en: 'At night my mother, my sisters and I make paper flowers at the kitchen table. We get a few cents for each gross.' },
        { en: 'In the day I sell them here, or carry bundles for the shops. Lots of kids on this street work like me.' },
        { en: 'This is [[child labor|child labor]]. In England, mill children worked fourteen hours a day sixty years ago. Here it goes on, in homes and shops.' },
        { en: 'New York has a law that keeps young children out of factories. But nobody inspects our kitchen. My teacher says I miss too much school.' }
      ],
      ask: {
        stat: 'pla',
        q: { en: 'Why were early child labor laws often weak?' },
        choices: [
          { ok: true, t: { en: 'Inspections were rare, and home work went unchecked' }, why: { en: 'Yes. Laws covered some factories, but inspectors were few, and work in homes, shops and streets was hard to police.' } },
          { t: { en: 'Children were not allowed to work at all' }, why: { en: 'No. Many children worked. The laws limited some jobs, mostly in factories.' } },
          { t: { en: 'Parents everywhere refused to send their children to work' }, why: { en: 'No. Many poor families needed their children\'s wages to pay rent and buy food.' } },
          { t: { en: 'Factories had already replaced all child workers' }, why: { en: 'No. Machines slowly replaced some child tasks, but child labor was still common in 1890.' } }
        ]
      }
    },
    {
      x: 22, y: 12, name: { en: 'Edith' }, role: { en: 'Typist and settlement volunteer' },
      look: { skin: 0, hair: '#8a5a2a', shirt: '#3a5a7a', robe: true, style: 'long' },
      lines: [
        { en: 'I type letters in an insurance office uptown. Offices, banks and department stores hire thousands of clerks now. We are the new [[middle class|middle class]].' },
        { en: 'Middle-class families copy the rich: pianos, dinner parties, summers by the sea. And they preach hard work and self-discipline.' },
        { en: 'Some blame the poor for drinking and gambling. At the [[settlement house|settlement house]] I see people working hard and still staying poor.' },
        { en: 'Women still cannot vote here. This year two [[suffrage|suffrage]] groups joined into one national association. And Wyoming became a state where women vote.' }
      ],
      ask: {
        stat: 'mov',
        q: { en: 'How did industrialization change the class structure of cities like New York?' },
        choices: [
          { ok: true, t: { en: 'A large new middle class of clerks and managers grew' }, why: { en: 'Yes. Industry and trade needed clerks, managers and professionals. This middle class grew between the rich elite and the working class.' } },
          { t: { en: 'All the old classes disappeared into one equal group' }, why: { en: 'No. Classes did not disappear. The gap between rich and poor grew wider.' } },
          { t: { en: 'Landowning nobles took over the factories' }, why: { en: 'No. Industrialists, bankers and merchants gained the most wealth, not old landed nobles.' } },
          { t: { en: 'Most city people went back to farming' }, why: { en: 'No. The opposite: people moved from farms and from abroad into cities for wage work.' } }
        ]
      }
    },
    {
      x: 21, y: 4, name: { en: 'Bridget' }, role: { en: 'Housemaid on Fifth Avenue' },
      look: { skin: 0, hair: '#a04a2a', shirt: '#2a2a3a', robe: true, style: 'bun' },
      lines: [
        { en: 'I came from Ireland. I am a maid in a Fifth Avenue mansion, uptown. The family owns railroads and banks.' },
        { en: 'They give balls for hundreds of guests. Their daughter may marry an English lord. New money and old titles, together.' },
        { en: 'On my day off I visit my sister down here. Her family of six shares two rooms. The distance between those houses is only a few miles.' },
        { en: 'People here say "us" and "them" now. When workers feel they share one fate, that is [[class-consciousness|class-consciousness]].' }
      ],
      ask: {
        stat: 'reg',
        q: { en: 'What does Bridget\'s story show about the industrial elite?' },
        choices: [
          { ok: true, t: { en: 'Industrialists gained wealth and joined old elites' }, why: { en: 'Yes. Owners of railroads, banks and factories grew very rich, and some married into old aristocratic families.' } },
          { t: { en: 'The rich lost their wealth to the workers' }, why: { en: 'No. The industrial rich gained wealth. Workers won some rights later, but the gap stayed wide.' } },
          { t: { en: 'Elite families did all their own housework' }, why: { en: 'No. Wealthy and middle-class homes hired servants, often immigrant women like Bridget.' } },
          { t: { en: 'The rich and the poor lived side by side, as equals' }, why: { en: 'No. Rich and poor lived in very different neighborhoods and very different conditions.' } }
        ]
      }
    },
    {
      doc: true, x: 26, y: 9, icon: '📷',
      name: { en: 'Riis: The Other Half' }, role: { en: 'Primary source' },
      src: { en: 'Jacob Riis, How the Other Half Lives: Studies among the Tenements of New York, 1890, Introduction' },
      lines: [
        { en: '"Long ago it was said that \'one half of the world does not know how the other half lives.\' That was true then. It did not know because it did not care."' },
        { en: '"To-day three-fourths of its people live in the tenements, and the nineteenth century drift of the population to the cities is sending ever-increasing multitudes to crowd them."' },
        { en: 'Who and when: Jacob Riis came from Denmark in 1870 and was poor for years. As a police reporter he walked these streets and photographed [[tenement|tenements]] by flash.' },
        { en: 'What came next: readers were shocked. New York tore down the worst block, Mulberry Bend, for a park, and a 1901 law demanded light, air and toilets in new tenements.' }
      ],
      ask: {
        stat: 'hei',
        q: { en: 'Sourcing: who was Riis most likely writing for, and why?' },
        choices: [
          { ok: true, t: { en: 'Better-off readers, to push them toward reform' }, why: { en: 'Yes. He wrote for the "half" that did not know or care, to make them see tenement life and demand change.' } },
          { t: { en: 'Tenement owners, to praise their buildings' }, why: { en: 'No. Riis blamed greedy landlords and crowded buildings for disease and misery.' } },
          { t: { en: 'Factory owners in England, to sell them new machines' }, why: { en: 'No. He wrote about New York, for American readers, as a reformer and journalist.' } },
          { t: { en: 'Tenement children, to teach them to read' }, why: { en: 'No. He wrote about the poor, mainly for middle- and upper-class readers.' } }
        ]
      }
    },
    {
      doc: true, x: 12, y: 3, icon: '📜',
      name: { en: 'Seneca Falls: Declaration of Sentiments' }, role: { en: 'Primary source' },
      src: { en: 'Declaration of Sentiments, Women\'s Rights Convention, Seneca Falls, New York, 1848' },
      lines: [
        { en: '"We hold these truths to be self-evident; that all men and women are created equal."' },
        { en: '"He has monopolized nearly all the profitable employments, and from those she is permitted to follow, she receives but a scanty remuneration."' },
        { en: 'Who and when: about 300 people met in Seneca Falls in 1848, led by Elizabeth Cady Stanton and Lucretia Mott. They copied the Declaration of Independence and added "and women."' },
        { en: 'What came next: the fight for [[suffrage|suffrage]] grew. By 1890 women in New York worked for wages by the thousands, but still could not vote. They won the vote in 1917.' }
      ],
      ask: {
        stat: 'loc',
        q: { en: 'Context: which ideas did the writers of this declaration build on?' },
        choices: [
          { ok: true, t: { en: 'Enlightenment ideas of natural rights' }, why: { en: 'Yes. They borrowed the words of the Declaration of Independence, built on Locke\'s natural rights, and applied them to women.' } },
          { t: { en: 'The divine right of kings' }, why: { en: 'No. They argued that rights come from nature, not from rulers chosen by God.' } },
          { t: { en: 'The ideal of separate spheres for women' }, why: { en: 'No. They challenged separate spheres, which kept women out of public and political life.' } },
          { t: { en: 'Confucian ideas of family order and duty' }, why: { en: 'No. They built on the American and Enlightenment language of equal rights.' } }
        ]
      }
    }
  ],
  houses: [
    { at: [6, 2], name: { en: 'Settlement worker Miss Hale' }, look: { skin: 0, hair: '#5a3a2a', shirt: '#3a4a6a', robe: true, style: 'bun' },
      lines: [{ en: 'We live here, among our neighbors, not uptown.' }, { en: 'Night classes in English, a kindergarten, a reading room. Come in.' }] },
    { at: [15, 2], name: { en: 'Landlord\'s agent Mr. Kane' }, look: { skin: 1, hair: '#4a4a4a', shirt: '#2a2a2a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'Rent is due on the first. Late, and you are out.' }, { en: 'The more families in a building, the more rent it pays.' }] },
    { at: [19, 2], name: { en: 'Seamstress Annie' }, look: { skin: 1, hair: '#2b1d14', shirt: '#7a5a6a', robe: true, style: 'long' },
      lines: [{ en: 'I sew at home for a shop on Broadway.' }, { en: 'They pay by the dozen. Faster fingers, more bread.' }] },
    { at: [25, 2], name: { en: 'Cigar roller Josef' }, look: { skin: 1, hair: '#3a2a1a', shirt: '#5a4a3a', style: 'short' },
      lines: [{ en: 'I roll cigars all day. The tobacco dust stays in my chest.' }, { en: 'Our union fought to keep cigar work out of the tenements.' }] },
    { at: [5, 7], name: { en: 'Grandmother Leah' }, look: { skin: 0, hair: '#d0d0d0', shirt: '#4a4a5a', robe: true, style: 'bun' },
      lines: [{ en: 'In our village we had a garden. Here, one window on an air shaft.' }, { en: 'But here my grandchildren go to school.' }] },
    { at: [13, 7], name: { en: 'Lodger Giuseppe' }, look: { skin: 2, hair: '#2a1a10', shirt: '#6a6a4a', style: 'short' },
      lines: [{ en: 'I pay a few cents a night to sleep on the floor.' }, { en: 'I send money home to Italy every month.' }] },
    { at: [21, 7], name: { en: 'Washerwoman Nora' }, look: { skin: 0, hair: '#a05a2a', shirt: '#6a8a9a', robe: true, style: 'bun' },
      lines: [{ en: 'One water tap in the yard for the whole building.' }, { en: 'Fever spreads fast when the water is dirty.' }] },
    { at: [25, 7], name: { en: 'Dock worker Sean' }, look: { skin: 0, hair: '#6a3a1a', shirt: '#4a5a3a', style: 'short' },
      lines: [{ en: 'I load ships by the day. No work, no pay.' }, { en: 'They call us unskilled. Try lifting a cotton bale right.' }] },
    { at: [17, 11], name: { en: 'Teacher Mrs. Kelly' }, look: { skin: 0, hair: '#3a2a1a', shirt: '#4a4a6a', robe: true, style: 'bun' },
      lines: [{ en: 'Sixty children in one room, from a dozen countries.' }, { en: 'School is how many of them climb out of the tenements.' }] },
    { at: [24, 11], name: { en: 'Shipping clerk Mr. Adler' }, look: { skin: 1, hair: '#4a3020', shirt: '#2a2a3a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'I keep the books for a shipping firm. A desk, a clean collar.' }, { en: 'My father peddled from a pushcart. I work with a pen.' }] },
    { at: [9, 16], name: { en: 'Sweatshop boss Mr. Gold' }, look: { skin: 1, hair: '#2a2a2a', shirt: '#3a3a3a', style: 'short' },
      lines: [{ en: 'The big clothing houses pay me by the piece. I pay my workers the same way.' }, { en: 'If my price is too high, another shop gets the work.' }] },
    { at: [14, 16], name: { en: 'Midwife Mrs. Rosen' }, look: { skin: 1, hair: '#5a4a3a', shirt: '#5a3a4a', robe: true, style: 'bun' },
      lines: [{ en: 'Too many babies here do not live to see five.' }, { en: 'Clean milk and clean water would save so many.' }] },
    { at: [23, 16], name: { en: 'Synagogue sexton Mr. Levin' }, look: { skin: 1, hair: '#3a3a3a', shirt: '#1a1a2a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'We built this synagogue three years ago, with immigrant pennies.' }, { en: 'Here people pray in the words they brought from home.' }] },
    { at: [5, 19], name: { en: 'Newsboy Mickey' }, look: { skin: 0, hair: '#c9a24a', shirt: '#5a5a3a', style: 'short' },
      lines: [{ en: 'Extra! Extra! I buy papers in the morning and sell them all day.' }, { en: 'If I don\'t sell them all, I lose money.' }] },
    { at: [20, 19], name: { en: 'Health inspector Dr. Moss' }, look: { skin: 0, hair: '#7a7a7a', shirt: '#2a3a4a', hat: '#1a1a1a', style: 'short' },
      lines: [{ en: 'Dark rooms, no air, one toilet for many families.' }, { en: 'Reform means laws, and inspectors to enforce them.' }] }
  ],
  signs: [
    { x: 11, y: 1, text: { en: 'TO UPTOWN · Broadway offices, department stores, and the mansions of Fifth Avenue.' } },
    { x: 14, y: 12, text: { en: 'PUBLIC SCHOOL · Free classes for every child. English taught here.' } },
    { x: 27, y: 14, text: { en: 'EAST RIVER PIERS · Ships, cargo and day work for dock laborers.' } }
  ],
  finds: [
    { clueAt: [28, 8], at: [28, 12], decor: 'coinold', clue: { en: 'From this note, walk 4 steps south along the river quay.' },
      text: { en: 'A penny! A newsboy\'s whole profit on a paper or two. Children\'s small earnings often paid part of a family\'s rent.' } }
  ],
  scraps: [[1, 1], [16, 18], [28, 5]],
  smudges: [[20, 14], [6, 20]],
  quest: {
    stat: 'reg',
    title: { en: 'The Torn Survey' },
    giver: {
      x: 7, y: 3, name: { en: 'Clara' }, role: { en: 'Settlement house volunteer' },
      look: { skin: 0, hair: '#4a3020', shirt: '#5a7a5a', pants: '#3a3a4a', style: 'bun' },
      lines: [
        { en: 'I spent a month counting this block: families, rooms, wages, and children at school. Facts change minds uptown.' },
        { en: 'The Void\'s Ink Thief tore my survey into three pieces! Sam the peddler sees everything. He sells from his pushcart on Hester Street.' }
      ],
      wait: { en: 'Sam sells from his pushcart in the market on Hester Street, south of here, past the tenement rows.' },
      thanks: { en: 'My survey is whole! School, work and faith: all three shape life here. Numbers like these helped win new housing laws.' }
    },
    contact: {
      x: 10, y: 12, name: { en: 'Sam' }, role: { en: 'Pushcart peddler' },
      look: { skin: 1, hair: '#2a2a2a', shirt: '#6a5a3a', pants: '#3a3a3a', hat: '#2a2a2a', style: 'short' },
      lines: [
        { en: 'Pots, pickles, buttons! Half the neighborhood shops at these carts. Many peddlers came from the same towns as their customers.' },
        { en: 'The inky thief ran by! It hid the pieces where tenement life happens: where children learn, where girls sew for pay, and where people pray.' }
      ]
    },
    action: {
      type: 'chase',
      at: [14, 19],
      hops: [[24, 20], [19, 20]],
      name: { en: 'The Ink Thief' },
      taunt: { en: 'Hee hee! Three pieces: a school, a sweatshop, a house of prayer. Who cares about the other half?' },
      clues: [
        { t: { en: 'Piece 1 is where immigrant children learn English. Find the public school on Hester Street.' },
          zones: [{ x: 15, y: 12, w: 5, h: 1 }],
          noBy: [{ x: 21, y: 17, w: 6, h: 1, t: { en: 'This is a synagogue. The public school is north of here, on Hester Street.' } }],
          found: { en: 'Piece 1, at the school! Free public schools gave immigrant children a way up, if they could stop working long enough to attend.' } },
        { t: { en: 'Piece 2 is where girls sew garments for a boss, paid by the piece. Find the sweatshop in the southwest.' },
          zones: [{ x: 8, y: 17, w: 4, h: 1 }],
          noBy: [{ x: 23, y: 3, w: 5, h: 1, t: { en: 'This is the cigar factory in the north. The garment sweatshop is in the southwest.' } }],
          found: { en: 'Piece 2, at the sweatshop! Low piece wages and long hours fell hardest on immigrant women and girls.' } },
        { t: { en: 'Piece 3 is where people pray in the words they brought from home. Find the synagogue in the southeast.' },
          zones: [{ x: 21, y: 17, w: 6, h: 1 }],
          noBy: [{ x: 4, y: 3, w: 6, h: 1, t: { en: 'This is the settlement house. The synagogue is in the southeast, past the garment shop.' } }],
          found: { en: 'Piece 3, at the synagogue! Immigrants built churches, synagogues and aid societies to keep their communities together.' } }
      ],
      win: { en: 'Caught! The Ink Thief drops the last piece and slips into the fog. Clara\'s survey is whole.' },
      item: { icon: '📋', name: { en: 'Clara\'s survey of the block' } }
    }
  },
  challenge: {
    at: [17, 9], type: 'carry', stat: 'pla',
    title: { en: 'Who lives which life?' },
    intro: { en: 'The Void mixed up the classes of industrial New York. Carry each card to the class it describes: [[working class|working class]], [[middle class|middle class]] or the industrial elite.' },
    zones: [
      { bin: 'work', x: 4, y: 8, w: 3, h: 2 },
      { bin: 'mid', x: 11, y: 8, w: 3, h: 2 },
      { bin: 'elite', x: 22, y: 8, w: 3, h: 2 }
    ],
    bins: [
      { id: 'work', icon: '🧵', label: { en: 'Working class' }, sub: { en: 'wages for hand work' } },
      { id: 'mid', icon: '🖋️', label: { en: 'Middle class' }, sub: { en: 'clerks, managers, professionals' } },
      { id: 'elite', icon: '🎩', label: { en: 'Industrial elite' }, sub: { en: 'owners of great fortunes' } }
    ],
    items: [
      { bin: 'work', t: { en: 'Sews shirts in a sweatshop, paid by the piece.' }, why: { en: 'Working class. Garment work was semi-skilled wage labor, much of it done by immigrant women and girls.' } },
      { bin: 'work', t: { en: 'Loads ships on the East River, hired by the day.' }, why: { en: 'Working class. Dock workers were called unskilled day laborers, though the work took real skill.' } },
      { bin: 'work', t: { en: 'Joins a union and strikes for a shorter workday.' }, why: { en: 'Working class. Workers formed unions and used strikes to bargain for pay, safety and hours.' } },
      { bin: 'mid', t: { en: 'Keeps the accounts in a downtown insurance office.' }, why: { en: 'Middle class. Offices, banks and stores created many new white-collar jobs.' } },
      { bin: 'mid', t: { en: 'Buys a piano and holds dinner parties like the rich.' }, why: { en: 'Middle class. Middle-class families copied upper-class ways: music, dinners and vacations.' } },
      { bin: 'mid', t: { en: 'Preaches that drink and laziness cause poverty.' }, why: { en: 'Middle class. Many middle-class reformers stressed self-discipline and blamed the poor for their hardships.' } },
      { bin: 'elite', t: { en: 'Owns railroads and lives in a Fifth Avenue mansion.' }, why: { en: 'Industrial elite. Owners of railroads, banks and factories gained the most from industry.' } },
      { bin: 'elite', t: { en: 'Marries a daughter to a British lord for his title.' }, why: { en: 'Industrial elite. New industrial fortunes and old aristocratic titles joined, blurring the line between them.' } },
      { bin: 'elite', t: { en: 'Gives a ball for hundreds while servants wait on them.' }, why: { en: 'Industrial elite. Great fortunes paid for grand houses, balls and many servants.' } }
    ],
    success: { en: 'Every life is in its place. Industry built a new class ladder: a huge working class, a growing middle class, and a small, very rich elite.' }
  },
  boss: {
    at: [27, 20], stat: 'hei', need: 3,
    name: { en: 'The Void' },
    appear: { en: 'The Void waits in the southeast corner, by the last pier. The fog off the river grows thick.' },
    taunt: { en: 'The other half? Why look? It is easier not to know, and not to care.' },
    win: { en: 'The fog lifts off the Lower East Side. The chronicle page of industrial society is yours.' },
    questions: [
      {
        stim: { text: { en: '"To-day three-fourths of its people live in the tenements, and the nineteenth century drift of the population to the cities is sending ever-increasing multitudes to crowd them."' }, src: { en: 'Jacob Riis, How the Other Half Lives, New York, 1890' } },
        q: { en: 'Which development best explains the conditions Riis describes?' },
        choices: [{ en: 'Migration to cities for industrial jobs' }, { en: 'A movement of city families back to farms' }, { en: 'Government limits on all immigration' }, { en: 'The end of factory work in the US' }],
        answer: 0,
        why: { en: 'Industry drew migrants from farms and from abroad into cities faster than decent housing could be built, so they crowded into tenements.' }
      },
      {
        stim: { text: { en: '"Long ago it was said that \'one half of the world does not know how the other half lives.\' That was true then. It did not know because it did not care."' }, src: { en: 'Jacob Riis, How the Other Half Lives, 1890' } },
        q: { en: 'Riis\'s main purpose in this passage was most likely to...' },
        choices: [{ en: 'push comfortable readers to care about the poor' }, { en: 'convince immigrants to leave New York' }, { en: 'praise the landlords for housing so many families' }, { en: 'argue that poverty could never be changed' }],
        answer: 0,
        why: { en: 'Riis wrote as a reformer. He wanted better-off readers to see tenement life and support housing reform.' }
      },
      {
        stim: { title: { en: 'Weekly pay in New York stores, about 1890' }, rows: [[{ en: 'Worker' }, { en: 'Pay per week' }], [{ en: 'Saleswoman' }, { en: '$2 to $4.50' }], [{ en: 'Cash-girl (days up to 16 hours in busy seasons)' }, { en: '$1.75' }], [{ en: 'Male clerk' }, { en: '$15' }]], src: { en: 'Figures from the Working Women\'s Society, printed in Jacob Riis, How the Other Half Lives, 1890' } },
        q: { en: 'The table best supports which claim?' },
        choices: [{ en: 'Women and girls were paid far less than men' }, { en: 'Women in stores earned more than male clerks' }, { en: 'Store work paid everyone about the same' }, { en: 'Girls in stores worked only short days' }],
        answer: 0,
        why: { en: 'Male clerks earned several times more. Employers hired women and girls in part because their labor was cheap.' }
      },
      {
        stim: { text: { en: '"We hold these truths to be self-evident; that all men and women are created equal."' }, src: { en: 'Declaration of Sentiments, Seneca Falls, New York, 1848' } },
        q: { en: 'The authors of this declaration most directly drew on...' },
        choices: [{ en: 'Enlightenment ideas of natural rights' }, { en: 'the ideal of separate spheres' }, { en: 'Marx\'s theory of class struggle and revolution' }, { en: 'the divine right of kings' }],
        answer: 0,
        why: { en: 'They rewrote the Declaration of Independence, adding "and women." They applied Enlightenment natural rights to women, challenging separate spheres.' }
      },
      {
        stim: { text: { en: 'In the later 1800s the aristocracy lost some of its security, while industrialists gained wealth and power in manufacturing, banking and trade. Some industrialists received titles or married into aristocratic families.' }, src: { en: 'Adapted from "Class Structure" by Malcolm F. Purinton, OER Project' } },
        q: { en: 'The passage best supports which claim about elites in industrial societies?' },
        choices: [{ en: 'Old and new elites began to merge' }, { en: 'Industrialists replaced all monarchs' }, { en: 'Aristocrats ran most of the factories' }, { en: 'The gap between rich and poor closed' }],
        answer: 0,
        why: { en: 'New industrial wealth and old titles joined through marriage and honors. The gap between the rich and the lower classes stayed extreme.' }
      },
      {
        stim: { text: { en: 'In 1832, Matthew Crabtree, age 22, told a British government official that he began factory work at age 8. He worked about 14 hours a day, up to 16 when trade was busy, and was often beaten for being late.' }, src: { en: 'Adapted from "Child Labor and Reform Movements" by Eman M. Elshaikh, OER Project' } },
        q: { en: 'Compared with Crabtree\'s England, child labor in New York in 1890 shows...' },
        choices: [{ en: 'continuity: children still worked in industrial cities' }, { en: 'change: child labor had ended in every industrial city' }, { en: 'change: only adults worked in American factories' }, { en: 'continuity: children in both places worked only on farms' }],
        answer: 0,
        why: { en: 'Sixty years later, children still worked long hours in industrial cities. Laws had begun to limit it, but enforcement was weak.' }
      },
      {
        stim: { text: { en: 'Raising the cost of child labor often worked best. Adult workers lobbied against it to protect their jobs. Machines replaced simple tasks children had done. Governments worried that working children grew into weak soldiers.' }, src: { en: 'Adapted from "Child Labor and Reform Movements" by Eman M. Elshaikh, OER Project' } },
        q: { en: 'The passage best supports which claim about the decline of child labor in the West?' },
        choices: [{ en: 'Economic and political pressures drove it' }, { en: 'Employers ended it on their own for moral reasons' }, { en: 'It ended as soon as the first law passed' }, { en: 'Children themselves voted to end it' }],
        answer: 0,
        why: { en: 'Unions, new machines and worried governments all made child labor less useful or more costly. Moral arguments mattered, but so did these pressures.' }
      },
      {
        stim: { text: { en: 'Child labor declined in the industrialized West. But it persisted or increased in agricultural and colonial societies, in informal work in India, indentured servitude in colonized Asia, and forced labor in Latin America.' }, src: { en: 'Adapted from "Child Labor and Reform Movements" by Eman M. Elshaikh, OER Project' } },
        q: { en: 'Which best explains the difference the passage describes?' },
        choices: [{ en: 'Reforms came first where workers had more political power' }, { en: 'Colonial governments had already banned all child labor by 1850' }, { en: 'Industrial states had no need for any workers' }, { en: 'Children in colonies did not need to earn wages' }],
        answer: 0,
        why: { en: 'In industrial states, unions, voters and reformers pushed laws through. Colonized and rural peoples had far less say over the rules they lived under.' }
      }
    ]
  },
  learned: [
    { en: 'Industry and [[urbanization|urbanization]] built a new class structure: a huge [[working class|working class]], a growing [[middle class|middle class]], and a very rich industrial elite that merged with old elites.' },
    { en: 'Women and children joined the wage workforce for low pay. [[child labor|Child labor]] and [[separate spheres|separate spheres]] were challenged by reformers, [[labor union|unions]] and the movement for women\'s [[suffrage|suffrage]].' },
    { en: 'Crowded [[tenement|tenements]] brought disease and misery. Reformers like Riis and [[settlement house|settlement houses]] pushed for housing, health and labor laws.' }
  ],
  reflect: {
    q: { en: 'AP practice: Explain one way industrialization changed social hierarchies in the period 1750 to 1900.' },
    starter: { en: 'One way industrialization changed social hierarchies was' }
  }
};
