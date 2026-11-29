/* HISTORYWALKER · Episode 5.1 · The Enlightenment (AP World Topic 5.1, c. 1750–1900)
   Paris in 1765: the year the last ten volumes of Diderot's banned Encyclopédie came out. Salons, cafés, booksellers
   and the public sphere, and the limits of Enlightenment "universal" rights (slavery, women).
   Content source: OER Project, World History AP, Unit 5 "Revolutions", Lesson 5.1 "The Enlightenment", and the article
   "The Enlightenment" by Amy Elizabeth Robinson (OER Project). Facts here come from that reading and the lesson's
   driving question, and from the AP course framework for Topic 5.1. The Kant, Hobsbawm and Rousseau lines are those
   quoted in the article.
   Reading stands: John Locke, Second Treatise of Government (1690), chapter 2, section 6; Jean-Jacques Rousseau,
   The Social Contract (1762), book 1, chapter 1 (both public domain, standard English translations).
   English only, AP level. */
window.EPISODE = {
  id: '5.1',
  realm: 5,
  sol: 'AP 5.1',
  style: 'europe',
  weather: { sky: 'clear', time: 'day' },
  title: { en: 'The Enlightenment' },
  place: { en: 'Paris, France, 1765' },
  intro: [
    { en: 'The Void is blurring the ideas of Paris. Reason, rights and the social contract are fading from people\'s minds!' },
    { en: 'Talk to the 4 people, read the 2 sources on the lecterns, find a forbidden book, then wake the time stone.' }
  ],
  scenes: {
    at: [2.35, 48.86],
    year: 1765,
    start: [
      { en: 'In 1765, Paris is the busiest marketplace of ideas in Europe.' },
      { en: 'In salons, cafés and bookshops, people argue about reason, rights and who should rule.' },
      { en: 'Historians call this the Enlightenment: an era named not for its battles, but for its ideas.' }
    ],
    guess: {
      q: { en: 'The Encyclopédie set out to gather all human knowledge. In 1759 the French king banned it. What happened next?' },
      choices: [{ t: { en: '📚 It kept being printed and sold' }, ok: true }, { t: { en: '🔥 Every copy was burned' } }],
      why: { en: 'It kept going! Its editors worked on in secret, and the last ten volumes of text came out in 1765. Bans could not stop the spread of ideas.' }
    },
    page: { en: 'Kant summed up the Enlightenment in two words in 1784: "Dare to know!"' },
    next: {
      q: { en: 'Twenty-five years later, in 1789, the French Revolution began. Did these ideas help cause it?' },
      choices: [{ t: { en: '🔥 Yes, they gave people reasons to rebel' }, ok: true }, { t: { en: '🤷 No, ideas never change anything' } }],
      why: { en: 'Enlightenment ideas about rights and the social contract shaped the revolutions of the Atlantic world. That is the next page: 5.2.' }
    }
  },
  start: [15, 7],
  map: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'T..,....T........T........,....T',
    'T.RRRR..QQQQ..l..DDDDDDDDD..x..T',
    'T.hdhh..hhdh..l..DDDDdDDDD.....T',
    'TllllllllllllllllllllllllllllllT',
    'T.mmm...QQQ...l...RRR...QQQQ...T',
    'T.......hdh...l...hdh...hhdh...T',
    'T..x..........l..............,.T',
    'T.....T...T...l.......T........T',
    'TllllllllllllllllllllllllllllllT',
    'T~~~~~~~B~~~~~~~~~~~~~B~~~~~~~~T',
    'T~~~~~~~B~~~~~~~~~~~~~B~~~~~~~~T',
    'TllllllllllllllllllllllllllllllT',
    'T.RRRR..QQQ.......DDDDDDD..RRR.T',
    'T.hhdh..hdh.......DDDDDDD..hdh.T',
    'T.................DDDdDDD.....xT',
    'TllllllllllllllllllllllllllllllT',
    'T.mmm.mmm.....l......,....T....T',
    'T.RRR..QQQQ...l...RRRR.........T',
    'T.hdh..hhdh...l...hhdh....,....T',
    'T..,....T.....l...........T....T',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'
  ],
  words: {
    'enlightenment': { en: 'a movement of ideas in the 1600s and 1700s that used reason and observation to question tradition, religion and absolute rule' },
    'philosophe': { en: 'a French word for the thinkers and writers of the Enlightenment' },
    'natural law': { en: 'the idea that the world, and human society, follow rules that reason can discover' },
    'natural rights': { en: 'rights every person has by birth, such as life, liberty and property, which no government gives and no government may take' },
    'social contract': { en: 'the idea that people agree to form a government, and that a government gets its power from the consent of the governed' },
    'separation of powers': { en: 'splitting government into branches (making laws, carrying them out, judging) so no one holds all the power' },
    'religious toleration': { en: 'letting people of different faiths live and worship freely' },
    'public sphere': { en: 'places like cafés, salons, newspapers and libraries where ordinary people discuss public questions' },
    'salon': { en: 'a regular gathering in a private home where writers, thinkers and guests talk about new ideas' },
    'abolition': { en: 'ending slavery by law' },
    'absolute monarchy': { en: 'rule by a king or queen whose power has no legal limits' }
  },
  npcs: [
    {
      x: 16, y: 3, name: { en: 'Marie' }, role: { en: 'Salon maid' },
      look: { skin: 0, hair: '#8a5a2a', shirt: '#4a6a8a', robe: true, style: 'bun' },
      lines: [
        { en: 'I serve at Madame Geoffrin\'s [[salon|salon]] every Monday and Wednesday. Writers, artists and visiting foreigners argue here until dark.' },
        { en: 'They call themselves [[philosophe|philosophes]]. They say reason and observation, not tradition, should guide how we live and how we are ruled.' },
        { en: 'They admire Isaac Newton. In 1687 his Principia showed that simple laws explain the motion of the planets. If nature has laws, they ask, does society have a [[natural law|natural law]] too?' },
        { en: 'Ideas do not stay in this room. Letters, novels, newspapers and travel books carry them across the ocean, to the colonies and beyond.' }
      ],
      ask: {
        stat: 'mov',
        q: { en: 'Why did Newton\'s science matter so much to Enlightenment thinkers?' },
        choices: [
          { ok: true, t: { en: 'It suggested reason could find laws for society too' }, why: { en: 'Yes. If simple laws explained the planets, thinkers hoped reason could also discover natural laws of government and society.' } },
          { t: { en: 'It proved that kings ruled by the will of God' }, why: { en: 'No. Newton studied physics and astronomy. Enlightenment thinkers used his method to question old claims, like divine right.' } },
          { t: { en: 'It ended all debate between science and religion' }, why: { en: 'No. Many philosophes stayed religious, and the debates went on. What they took from Newton was the method: reason and observation.' } },
          { t: { en: 'It came from the salons of 1760s Paris' }, why: { en: 'No. Newton\'s Principia was published in England in 1687, long before these salons. The salons spread and debated such ideas.' } }
        ]
      }
    },
    {
      x: 12, y: 6, name: { en: 'Antoine' }, role: { en: 'Bookseller' },
      look: { skin: 1, hair: '#3a2a1a', shirt: '#5a3a2a', pants: '#2a2a2a', style: 'short' },
      lines: [
        { en: 'I sell books the king\'s censors dislike. In 1690 the Englishman John Locke wrote that people have [[natural rights|natural rights]]: life, liberty and property.' },
        { en: 'Locke said government is a contract between people and rulers, not a gift of God. If rulers break it, people may change their government. That is the [[social contract|social contract]].' },
        { en: 'In 1748 Montesquieu praised the [[separation of powers|separation of powers]]: one branch makes laws, one carries them out, one judges. Then no one becomes a tyrant.' },
        { en: 'Here in France the king is an [[absolute monarchy|absolute monarch]]. These ideas are dangerous. So I keep the best books under the counter.' }
      ],
      ask: {
        stat: 'hei',
        q: { en: 'According to the social contract, where does a government get its power?' },
        choices: [
          { ok: true, t: { en: 'From the consent of the people it governs' }, why: { en: 'Yes. People agree to form a government to protect their rights. If it fails, Locke said, they may change it.' } },
          { t: { en: 'From God, who chooses kings by birth' }, why: { en: 'No. That is the divine right of kings, the idea the social contract challenged.' } },
          { t: { en: 'From the army that keeps order' }, why: { en: 'No. Force can hold power, but the social contract says rightful power rests on the consent of the governed.' } },
          { t: { en: 'From the church that crowns the ruler' }, why: { en: 'No. Social contract thinkers moved the source of power from heaven and church to the people.' } }
        ]
      }
    },
    {
      x: 5, y: 7, name: { en: 'Hélène' }, role: { en: 'Café owner' },
      look: { skin: 1, hair: '#2b1d14', shirt: '#9a3a3a', robe: true, style: 'long' },
      lines: [
        { en: 'Welcome to my café! Anyone who buys a coffee may read the newspapers and join the argument. Shopkeepers, lawyers, students, even a few women.' },
        { en: 'Cafés, salons, public lectures and new lending libraries: together they make a [[public sphere|public sphere]], where ordinary people discuss public questions.' },
        { en: 'Voltaire is the favorite here. He mocks the powerful with jokes and satire, and he calls for [[religious toleration|religious toleration]] and free speech.' },
        { en: 'One historian later called it "a new cultural style of open-mindedness, investigation, and satire." Not a set of rules. An attitude.' }
      ],
      ask: {
        stat: 'mov',
        q: { en: 'How did cafés, salons and newspapers help the Enlightenment spread?' },
        choices: [
          { ok: true, t: { en: 'They gave people new places to share and debate ideas' }, why: { en: 'Yes. This public sphere let ideas move beyond scholars, from one café table and one newspaper to the next.' } },
          { t: { en: 'They were run by the king to teach his laws' }, why: { en: 'No. The king\'s censors often tried to stop these ideas. Cafés and salons were mostly private businesses and homes.' } },
          { t: { en: 'They were open only to nobles and bishops' }, why: { en: 'No. Their novelty was that merchants, lawyers and other ordinary people could join in.' } },
          { t: { en: 'They replaced the printing press' }, why: { en: 'No. They worked together with printing: people read newspapers and books in cafés and talked about them.' } }
        ]
      }
    },
    {
      x: 16, y: 13, name: { en: 'Jean-Baptiste' }, role: { en: 'Sailor from Saint-Domingue' },
      look: { skin: 4, hair: '#120c08', shirt: '#e0d8c0', pants: '#3a3a4a', style: 'short' },
      lines: [
        { en: 'I am a free sailor from Saint-Domingue, France\'s richest colony. Its sugar and coffee are grown by enslaved Africans. Hundreds of thousands of them.' },
        { en: 'The philosophes speak of rights for all men. But Locke himself held shares in the Royal African Company, a slave-trading company.' },
        { en: 'Rousseau wrote that the words "slave" and "right" contradict each other. Quakers say the same. Some call for [[abolition|abolition]].' },
        { en: 'So whose rights do these thinkers mean? Many did not mean women, the enslaved or colonized peoples. Others will take their words and claim the rights for themselves.' }
      ],
      ask: {
        stat: 'pla',
        q: { en: 'What was one limit of Enlightenment ideas about rights in the 1700s?' },
        choices: [
          { ok: true, t: { en: 'Many thinkers left out women and the enslaved' }, why: { en: 'Yes. Rights were called universal, but in practice many thinkers left out women, enslaved people and the colonized. Those groups later used the same words to claim rights.' } },
          { t: { en: 'No thinker ever criticized slavery' }, why: { en: 'No. Rousseau, Quakers and others did. The problem was that many others, like Locke, profited from it.' } },
          { t: { en: 'The ideas never reached the colonies' }, why: { en: 'No. Books, letters and sailors carried them across the Atlantic, where they shaped later revolutions.' } },
          { t: { en: 'The ideas were only about science, not rights' }, why: { en: 'No. Rights, government and religion were at the heart of Enlightenment debates.' } }
        ]
      }
    },
    {
      doc: true, x: 5, y: 15, icon: '📜',
      name: { en: 'Locke: The State of Nature' }, role: { en: 'Primary source' },
      src: { en: 'John Locke, Second Treatise of Government, 1690, chapter 2, section 6' },
      lines: [
        { en: '"The state of nature has a law of nature to govern it, which obliges every one: and reason, which is that law, teaches all mankind, who will but consult it, that being all equal and independent, no one ought to harm another in his life, health, liberty, or possessions."' },
        { en: 'Who and when: John Locke, an English philosopher, wrote this in 1690, two years after England\'s Glorious Revolution replaced King James II with William and Mary and strengthened Parliament.' },
        { en: 'Why it mattered: Locke says reason shows that all people are equal and have rights before any government exists. Governments are made to protect those rights. If a government breaks the contract, people may change it.' },
        { en: 'What came next: Locke\'s ideas echo in the American Declaration of Independence (1776) and the French Declaration of the Rights of Man (1789). Yet Locke also invested in the slave trade. His "all mankind" had limits in practice.' }
      ],
      ask: {
        stat: 'hei',
        q: { en: 'Sourcing: which historical situation best helps explain Locke\'s argument?' },
        choices: [
          { ok: true, t: { en: 'England had just limited its king\'s power' }, why: { en: 'Yes. The Glorious Revolution of 1688 replaced a king and strengthened Parliament. Locke explained why people could rightfully do that.' } },
          { t: { en: 'France had just become a republic' }, why: { en: 'No. France stayed an absolute monarchy until the revolution of 1789, a century later.' } },
          { t: { en: 'The Mongols had just conquered Europe' }, why: { en: 'No. The Mongols never conquered western Europe, and their empire was long gone by 1690.' } },
          { t: { en: 'Newton had just disproved all religion' }, why: { en: 'No. Newton was deeply religious. His work inspired the search for natural laws, not the end of faith.' } }
        ]
      }
    },
    {
      doc: true, x: 28, y: 7, icon: '📖',
      name: { en: 'Rousseau: Born Free' }, role: { en: 'Primary source' },
      src: { en: 'Jean-Jacques Rousseau, The Social Contract, 1762, book 1, chapter 1' },
      lines: [
        { en: '"Man is born free; and everywhere he is in chains."' },
        { en: 'Who and when: Jean-Jacques Rousseau, born in Geneva, published The Social Contract in 1762. The book was banned in France and in Geneva, and he had to flee.' },
        { en: 'His argument: rightful government comes from an agreement among the people, guided by the "general will," what is best for the whole community. Laws are legitimate only if the people, together, could agree to them.' },
        { en: 'What came next: French revolutionaries in 1789 quoted Rousseau often. His ideas about the people as the source of power, popular sovereignty, spread across the Atlantic world.' }
      ],
      ask: {
        stat: 'loc',
        q: { en: 'By "everywhere he is in chains," Rousseau most likely meant that...' },
        choices: [
          { ok: true, t: { en: 'people live under rules they never agreed to' }, why: { en: 'Yes. Rousseau argued that most governments were not based on the people\'s agreement. His book explains what a rightful government would be.' } },
          { t: { en: 'every person in Europe was enslaved' }, why: { en: 'No. He was speaking about political freedom: people born free, but living under unjust rule.' } },
          { t: { en: 'prisons in Geneva were too crowded' }, why: { en: 'No. The "chains" are a metaphor for unjust government, not real prisons.' } },
          { t: { en: 'kings should rule with even more power' }, why: { en: 'No. Rousseau argued the opposite: power belongs to the people as a whole.' } }
        ]
      }
    }
  ],
  houses: [
    { at: [3, 3], name: { en: 'Clockmaker Pierre' }, look: { skin: 1, hair: '#7a7a7a', shirt: '#4a4a3a', style: 'short' },
      lines: [{ en: 'The philosophes say the universe runs like one of my clocks.' }, { en: 'Some say God wound it up and lets it run by its own laws.' }] },
    { at: [10, 3], name: { en: 'Student Luc' }, look: { skin: 0, hair: '#5a3a1a', shirt: '#3a5a7a', style: 'short' },
      lines: [{ en: 'At the university we still read the old masters.' }, { en: 'In the cafés, we read Voltaire. Guess which we argue about more.' }] },
    { at: [9, 6], name: { en: 'Seamstress Jeanne' }, look: { skin: 2, hair: '#2b1d14', shirt: '#8a4a6a', robe: true, style: 'bun' },
      lines: [{ en: 'They talk about the rights of man.' }, { en: 'I wonder when someone will write about the rights of woman.' }] },
    { at: [19, 6], name: { en: 'Engraver Claude' }, look: { skin: 1, hair: '#4a3020', shirt: '#5a6a3a', style: 'short' },
      lines: [{ en: 'I cut the plates for the Encyclopédie: looms, mills, glassworks.' }, { en: 'It shows how ordinary trades really work. Knowledge for everyone.' }] },
    { at: [26, 6], name: { en: 'Banker Madame Duval' }, look: { skin: 0, hair: '#9a9a9a', shirt: '#2a4a3a', robe: true, style: 'bun' },
      lines: [{ en: 'Colonial sugar and coffee pay for much of this city\'s wealth.' }, { en: 'Few here like to ask who grows them.' }] },
    { at: [4, 14], name: { en: 'Priest Father Henri' }, look: { skin: 1, hair: '#2a2a2a', shirt: '#1a1a1a', robe: true, style: 'short' },
      lines: [{ en: 'Some philosophes attack the Church. Many others are believers.' }, { en: 'They argue about faith. They do not all reject it.' }] },
    { at: [28, 14], name: { en: 'Judge\'s clerk Bernard' }, look: { skin: 1, hair: '#5a4a3a', shirt: '#3a3a5a', robe: true, style: 'short' },
      lines: [{ en: 'Montesquieu was a judge before he was a writer.' }, { en: 'He studied the laws of many lands, even Persia and China.' }] },
    { at: [21, 3], name: { en: 'Salon cook Babette' }, look: { skin: 2, hair: '#3a2a1a', shirt: '#e0d8c0', robe: true, style: 'bun' },
      lines: [{ en: 'Madame Geoffrin feeds her guests well, then lets them argue.' }, { en: 'She keeps the talk lively, and stops it before it gets them arrested.' }] },
    { at: [9, 14], name: { en: 'Glassblower Simon' }, look: { skin: 1, hair: '#4a3a2a', shirt: '#7a5a3a', style: 'short' },
      lines: [{ en: 'I make lenses for telescopes and microscopes.' }, { en: 'The philosophes say: look closely, measure, and test. Observation, not old authority.' }] },
    { at: [21, 15], name: { en: 'Librarian Monsieur Roux' }, look: { skin: 0, hair: '#d0d0d0', shirt: '#2a2a4a', robe: true, style: 'short' },
      lines: [{ en: 'New lending libraries let people borrow books they could never buy.' }, { en: 'More readers, more questions. That worries the censors.' }] },
    { at: [3, 19], name: { en: 'Washerwoman Margot' }, look: { skin: 2, hair: '#5a3a2a', shirt: '#6a8a9a', robe: true, style: 'bun' },
      lines: [{ en: 'Bread costs more every year, and we still pay the most taxes.' }, { en: 'The nobles and the clergy pay almost nothing. Is that natural law?' }] },
    { at: [9, 19], name: { en: 'Wigmaker Paul' }, look: { skin: 1, hair: '#e0e0d0', shirt: '#5a4a6a', style: 'short' },
      lines: [{ en: 'I powder the wigs of the gentlemen who go to the salons.' }, { en: 'They talk of equality while I fix their curls. Funny, no?' }] },
    { at: [20, 19], name: { en: 'Printer\'s wife Agnès' }, look: { skin: 1, hair: '#6a4a2a', shirt: '#6a5a3a', robe: true, style: 'long' },
      lines: [{ en: 'When the censors come, we hide the forbidden pages.' }, { en: 'Some books are printed in Amsterdam or Geneva and smuggled in.' }] }
  ],
  signs: [
    { x: 28, y: 2, text: { en: 'SALON OF MADAME GEOFFRIN · Mondays: artists. Wednesdays: writers and philosophes.' } },
    { x: 3, y: 7, text: { en: 'CAFÉ · Coffee, chocolate and today\'s newspapers.' } },
    { x: 30, y: 15, text: { en: 'ROYAL LIBRARY · Open to scholars. Books banned by the king\'s censors are not on these shelves.' } }
  ],
  finds: [
    { clueAt: [7, 8], at: [7, 3], decor: 'feather', clue: { en: 'From this note, walk 5 steps north, toward the salon street.' },
      text: { en: 'A writer\'s quill pen, dropped on the way to a printer. Pamphlets printed abroad were smuggled into Paris; censors could not stop ideas from crossing borders.' } }
  ],
  scraps: [[1, 1], [30, 8], [1, 20]],
  smudges: [[12, 12], [20, 9]],
  quest: {
    stat: 'reg',
    title: { en: 'The Forbidden Volume' },
    giver: {
      x: 20, y: 17, name: { en: 'Louis' }, role: { en: 'Law student' },
      look: { skin: 1, hair: '#3a2a1a', shirt: '#2a4a6a', pants: '#2a2a2a', style: 'short' },
      lines: [
        { en: 'The last ten volumes of the Encyclopédie are finally out! Diderot and his writers kept working for years after the king banned it in 1759.' },
        { en: 'I paid for my volume, and the Void\'s shades snatched it on the way home! Ask the printer\'s apprentice by the market. Apprentices see every book that moves in this city.' }
      ],
      wait: { en: 'The apprentice works south of the market, near the bottom of the main street.' },
      thanks: { en: 'My Encyclopédie! Articles on law, religion, science and the trades, all questioned by reason. Banned, and still read all over Europe. Thank you!' }
    },
    contact: {
      x: 11, y: 20, name: { en: 'Mathieu' }, role: { en: 'Printer\'s apprentice' },
      look: { skin: 2, hair: '#2b1d14', shirt: '#6a5a3a', pants: '#3a3a3a', style: 'short' },
      lines: [
        { en: 'Forbidden books travel hidden in crates of ordinary goods. Censors miss most of them.' },
        { en: 'I saw a shade drop a big leather volume in the far southeast corner, past the last house on the south street.' }
      ]
    },
    action: {
      type: 'find', at: [29, 19],
      hint: { en: 'The far southeast corner, past the last house' },
      found: { en: 'There it is, in the grass behind the houses: a heavy volume of the Encyclopédie, a little muddy but whole.' },
      item: { icon: '📕', name: { en: 'A volume of the Encyclopédie' } }
    }
  },
  challenge: {
    at: [13, 15], type: 'carry', stat: 'hei',
    title: { en: 'Whose idea is it?' },
    intro: { en: 'The Void mixed up the ideas of four great thinkers. Carry each card to the thinker who argued it: Locke, Montesquieu, Rousseau or Voltaire.' },
    zones: [
      { bin: 'locke', x: 11, y: 13, w: 3, h: 2 },
      { bin: 'mont', x: 16, y: 7, w: 3, h: 2 },
      { bin: 'rous', x: 24, y: 7, w: 3, h: 2 },
      { bin: 'volt', x: 22, y: 19, w: 3, h: 2 }
    ],
    bins: [
      { id: 'locke', icon: '🛡️', label: { en: 'John Locke' }, sub: { en: 'England, 1690' } },
      { id: 'mont', icon: '⚖️', label: { en: 'Montesquieu' }, sub: { en: 'France, 1748' } },
      { id: 'rous', icon: '🤝', label: { en: 'Jean-Jacques Rousseau' }, sub: { en: 'Geneva and France, 1762' } },
      { id: 'volt', icon: '🖋️', label: { en: 'Voltaire' }, sub: { en: 'France, 1700s' } }
    ],
    items: [
      { bin: 'locke', t: { en: 'People have natural rights: life, liberty and property.' }, why: { en: 'Locke. In his Second Treatise (1690) he argued governments exist to protect these natural rights.' } },
      { bin: 'locke', t: { en: 'If a government breaks its contract, people may change it.' }, why: { en: 'Locke. He defended England\'s Glorious Revolution of 1688 with this idea.' } },
      { bin: 'mont', t: { en: 'Split government into branches so no one holds all power.' }, why: { en: 'Montesquieu. The Spirit of the Laws (1748) praised the separation of powers.' } },
      { bin: 'mont', t: { en: 'Each branch of government should check the others.' }, why: { en: 'Montesquieu. Checks and balances keep any one branch from becoming a tyrant.' } },
      { bin: 'rous', t: { en: 'Man is born free, and everywhere he is in chains.' }, why: { en: 'Rousseau, the first line of The Social Contract (1762).' } },
      { bin: 'rous', t: { en: 'Laws should follow the general will of the whole people.' }, why: { en: 'Rousseau. Power belongs to the people together: popular sovereignty.' } },
      { bin: 'volt', t: { en: 'People of every faith should be free to worship.' }, why: { en: 'Voltaire. He was a famous champion of religious toleration.' } },
      { bin: 'volt', t: { en: 'Use satire and jokes to mock the abuses of the powerful.' }, why: { en: 'Voltaire. His satire, like Candide (1759), made fun of church and state abuses.' } }
    ],
    success: { en: 'Every idea is home. Natural rights, the separation of powers, popular sovereignty and toleration: tools that revolutionaries would soon pick up.' }
  },
  boss: {
    at: [30, 1], stat: 'hei', need: 3,
    name: { en: 'The Void' },
    appear: { en: 'The Void waits in the northeast corner, past the salon. Ideas grow dim as you come near.' },
    taunt: { en: 'Dare to know? Why bother? It is easier when someone else decides for you.' },
    win: { en: 'The Void fades. The chronicle page of the Enlightenment glows in your hands.' },
    questions: [
      {
        stim: { text: { en: '"The state of nature has a law of nature to govern it, which obliges every one: and reason, which is that law, teaches all mankind ... that being all equal and independent, no one ought to harm another in his life, health, liberty, or possessions."' }, src: { en: 'John Locke, Second Treatise of Government, 1690' } },
        q: { en: 'Locke\'s argument most directly challenged which idea?' },
        choices: [{ en: 'That kings rule by divine right' }, { en: 'That trade should be free of taxes' }, { en: 'That science explains nature' }, { en: 'That people should own property' }],
        answer: 0,
        why: { en: 'If all people are equal and have rights by nature, rulers do not get their power from God. Their power comes from the people, to protect those rights.' }
      },
      {
        stim: { text: { en: '"Man is born free; and everywhere he is in chains."' }, src: { en: 'Jean-Jacques Rousseau, The Social Contract, 1762' } },
        q: { en: 'Which later development is most directly connected to the ideas in this book?' },
        choices: [{ en: 'Revolutions claiming power for the people' }, { en: 'Stronger absolute monarchies in Europe' }, { en: 'The end of printing in France' }, { en: 'The spread of the Mongol Empire' }],
        answer: 0,
        why: { en: 'Rousseau said rightful power comes from the people. French revolutionaries after 1789 quoted him often.' }
      },
      {
        stim: { text: { en: 'The Enlightenment was named not for its battles, but for its ideas. Its thinkers were most active in Europe and European settler colonies, but they were connected to networks across the globe, through novels, newspapers and travel literature.' }, src: { en: 'Adapted from "The Enlightenment" by Amy Elizabeth Robinson, OER Project' } },
        q: { en: 'The passage best supports which claim?' },
        choices: [{ en: 'Print and travel spread ideas far from Europe' }, { en: 'The Enlightenment began with a great war' }, { en: 'Enlightenment ideas stayed inside France' }, { en: 'Only kings could read the new books' }],
        answer: 0,
        why: { en: 'Books, newspapers and travel linked thinkers in many places. Ideas moved across the oceans with goods and people.' }
      },
      {
        stim: { text: { en: 'In 1784, the German philosopher Immanuel Kant wrote that an enlightened understanding should begin with one command: "Dare to know!"' }, src: { en: 'Quoted in "The Enlightenment" by Amy Elizabeth Robinson, OER Project' } },
        q: { en: '"Dare to know!" best expresses which Enlightenment value?' },
        choices: [{ en: 'Using one\'s own reason, not just tradition' }, { en: 'Obeying the king without question' }, { en: 'Keeping knowledge for priests alone' }, { en: 'Returning to the old ways of farming' }],
        answer: 0,
        why: { en: 'Enlightenment thinkers urged people to think for themselves and test ideas with reason and observation.' }
      },
      {
        stim: { title: { en: 'Some Enlightenment works' }, rows: [[{ en: 'Year' }, { en: 'Work' }], [{ en: '1687' }, { en: 'Newton, Principia (laws of motion)' }], [{ en: '1690' }, { en: 'Locke, Two Treatises of Government' }], [{ en: '1748' }, { en: 'Montesquieu, The Spirit of the Laws' }], [{ en: '1762' }, { en: 'Rousseau, The Social Contract' }]], src: { en: 'Dates of first publication' } },
        q: { en: 'Which best explains why the works in the table came after Newton\'s?' },
        choices: [{ en: 'Thinkers hoped to find natural laws for society too' }, { en: 'Newton ordered them to write about government' }, { en: 'Kings asked for books that praised absolute rule' }, { en: 'Printing was invented only after 1687' }],
        answer: 0,
        why: { en: 'Newton showed nature follows laws reason can find. Political thinkers hoped to find natural laws of government and society in the same way.' }
      },
      {
        stim: { text: { en: '"Men are born and remain free and equal in rights."' }, src: { en: 'Declaration of the Rights of Man and of the Citizen, France, 1789, Article 1' } },
        q: { en: 'The writers of this declaration were most influenced by...' },
        choices: [{ en: 'Enlightenment ideas of natural rights' }, { en: 'the divine right of kings' }, { en: 'the rules of the Catholic Church' }, { en: 'the Mandate of Heaven' }],
        answer: 0,
        why: { en: 'The idea that people are born with equal rights comes from Enlightenment thinkers like Locke and Rousseau.' }
      },
      {
        stim: { text: { en: '"I do not wish them [women] to have power over men; but over themselves."' }, src: { en: 'Mary Wollstonecraft, A Vindication of the Rights of Woman, 1792' } },
        q: { en: 'Wollstonecraft\'s argument best shows that...' },
        choices: [{ en: 'some used Enlightenment ideas to claim women\'s rights' }, { en: 'all Enlightenment thinkers already included women' }, { en: 'women had won the vote across Europe by 1792' }, { en: 'Enlightenment thinkers rejected reason' }],
        answer: 0,
        why: { en: 'Many thinkers left women out of "the rights of man." Wollstonecraft used the same ideas of reason and rights to argue that women deserved them too.' }
      },
      {
        stim: { text: { en: 'John Locke wrote that all people are equal and have natural rights. In the 1690s he also held shares in the Royal African Company, which traded enslaved Africans.' }, src: { en: 'Based on "The Enlightenment" by Amy Elizabeth Robinson, OER Project' } },
        q: { en: 'This contrast best illustrates which limit of the Enlightenment?' },
        choices: [{ en: 'Its "universal" rights were not applied to all' }, { en: 'Its thinkers had no interest in trade' }, { en: 'Its ideas were never written down' }, { en: 'Its thinkers all opposed private property' }],
        answer: 0,
        why: { en: 'Rights were described as belonging to all, but in practice many thinkers excluded enslaved people. Abolitionists later turned these ideas against slavery.' }
      }
    ]
  },
  learned: [
    { en: 'The [[enlightenment|Enlightenment]] used reason and observation to question tradition, religion and [[absolute monarchy|absolute monarchy]]. Newton\'s laws inspired a search for [[natural law|natural laws]] of society.' },
    { en: 'Locke ([[natural rights|natural rights]], the [[social contract|social contract]]), Montesquieu ([[separation of powers|separation of powers]]), Rousseau (popular sovereignty) and Voltaire ([[religious toleration|toleration]]) gave revolutionaries their ideas.' },
    { en: 'Salons, cafés and print made a [[public sphere|public sphere]]. Rights were called universal but often excluded women and the enslaved, who later claimed them.' }
  ],
  reflect: {
    q: { en: 'AP practice: Explain one way Enlightenment ideas challenged existing political or religious authority in the 1700s.' },
    starter: { en: 'One way Enlightenment ideas challenged existing authority was' }
  }
};
