/* ============================================================================
   BOOKBRIDGE – DIGITAL PUBLIC LIBRARY AND BOOK EXCHANGE
   Pure Vanilla JavaScript (ES6+) · LocalStorage Demo Backend
   Zero Python, PHP, Node.js, or external database required.
============================================================================ */

(function () {
  'use strict';

  const STORAGE_KEY = 'bookbridge_state_v1';
  const READER_PREF_KEY = 'bookbridge_reader_prefs_v1';

  const GENRES = [
    'Fiction',
    'Science Fiction',
    'Fantasy',
    'Mystery and Thriller',
    'Romance',
    'Biography and Autobiography',
    'Self-Development',
    'Computer Science and Technology',
    'Mathematics and Science',
    'History and Literature'
  ];

  // Curated color palettes per genre (harmonious blue, violet, slate, ivory, muted accents)
  const GENRE_PALETTES = {
    'Fiction': [
      ['#1E3A8A', '#3B82F6', '#F8FAFC'],
      ['#1D4ED8', '#6366F1', '#EFF6FF'],
      ['#312E81', '#818CF8', '#EEF2FF'],
      ['#0F172A', '#38BDF8', '#F1F5F9'],
      ['#1E40AF', '#60A5FA', '#F8FAFC']
    ],
    'Science Fiction': [
      ['#0B193C', '#2563EB', '#E0F2FE'],
      ['#1E1B4B', '#7C3AED', '#EDE9FE'],
      ['#0F2942', '#0EA5E9', '#E0F2FE'],
      ['#172554', '#8B5CF6', '#F5F3FF'],
      ['#0C4A6E', '#38BDF8', '#F0F9FF']
    ],
    'Fantasy': [
      ['#3B0764', '#A855F7', '#FAF5FF'],
      ['#4C1D95', '#8B5CF6', '#F5F3FF'],
      ['#2E1065', '#6366F1', '#EEF2FF'],
      ['#312E81', '#A78BFA', '#F5F3FF'],
      ['#1E1B4B', '#C084FC', '#FAF5FF']
    ],
    'Mystery and Thriller': [
      ['#111827', '#4B5563', '#F3F4F6'],
      ['#1E293B', '#64748B', '#F1F5F9'],
      ['#0F172A', '#6D28D9', '#EDE9FE'],
      ['#18181B', '#3B82F6', '#DBEAFE'],
      ['#1F2937', '#818CF8', '#E0E7FF']
    ],
    'Romance': [
      ['#5B21B6', '#C4B5FD', '#FAF5FF'],
      ['#6D28D9', '#DDD6FE', '#FFFFFF'],
      ['#4338CA', '#A5B4FC', '#EEF2FF'],
      ['#701A75', '#E879F9', '#FDF4FF'],
      ['#3730A3', '#C084FC', '#F5F3FF']
    ],
    'Biography and Autobiography': [
      ['#1E3A8A', '#93C5FD', '#F8FAFC'],
      ['#0F172A', '#60A5FA', '#EFF6FF'],
      ['#334155', '#94A3B8', '#F8FAFC'],
      ['#1E40AF', '#A78BFA', '#F5F3FF'],
      ['#172554', '#3B82F6', '#EFF6FF']
    ],
    'Self-Development': [
      ['#1E40AF', '#34D399', '#ECFDF5'],
      ['#3730A3', '#38BDF8', '#F0F9FF'],
      ['#4C1D95', '#60A5FA', '#EFF6FF'],
      ['#0F766E', '#5EEAD4', '#F0FDFA'],
      ['#1D4ED8', '#A78BFA', '#F5F3FF']
    ],
    'Computer Science and Technology': [
      ['#0F172A', '#2563EB', '#DBEAFE'],
      ['#111827', '#7C3AED', '#EDE9FE'],
      ['#1E293B', '#0EA5E9', '#E0F2FE'],
      ['#172554', '#6366F1', '#EEF2FF'],
      ['#0C4A6E', '#60A5FA', '#EFF6FF']
    ],
    'Mathematics and Science': [
      ['#1E3A8A', '#818CF8', '#EEF2FF'],
      ['#0F2942', '#3B82F6', '#EFF6FF'],
      ['#2E1065', '#38BDF8', '#F0F9FF'],
      ['#1E1B4B', '#2DD4BF', '#F0FDFA'],
      ['#312E81', '#60A5FA', '#EFF6FF']
    ],
    'History and Literature': [
      ['#1E293B', '#93C5FD', '#F8FAFC'],
      ['#312E81', '#CBD5E1', '#F8FAFC'],
      ['#1E3A5F', '#A5B4FC', '#EEF2FF'],
      ['#27272A', '#A78BFA', '#F5F3FF'],
      ['#0F172A', '#94A3B8', '#F1F5F9']
    ]
  };

  // Exactly 100 books (10 books per each of the 10 genres)
  const SEED_BOOKS = [
    // Genre 1: Fiction (1-10)
    [1, 'The Guide', 'R. K. Narayan', 'Fiction', 1958, 'A witty and poignant tale of Raju, a charismatic tour guide in Malgudi whose transformation into a reluctant spiritual figure tests truth and identity.', false, 'https://openlibrary.org/search?q=The+Guide+R.+K.+Narayan'],
    [2, 'The Alchemist', 'Paulo Coelho', 'Fiction', 1988, 'Santiago, an Andalusian shepherd boy, journeys to the Egyptian pyramids following a recurring dream about finding worldly treasure.', false, 'https://openlibrary.org/search?q=The+Alchemist+Paulo+Coelho'],
    [3, 'The Great Gatsby', 'F. Scott Fitzgerald', 'Fiction', 1925, 'Nick Carraway observes the dazzling wealth, illusion, and heartbreak surrounding mysterious millionaire Jay Gatsby on Long Island.', true, 'https://www.gutenberg.org/ebooks/64317'],
    [4, 'Pride and Prejudice', 'Jane Austen', 'Fiction', 1813, 'Elizabeth Bennet and Mr. Darcy navigate class expectations, sharp wit, and misunderstandings in Regency-era England.', true, 'https://www.gutenberg.org/ebooks/1342'],
    [5, 'Jane Eyre', 'Charlotte Brontë', 'Fiction', 1847, 'An orphaned governess seeks independence, moral clarity, and love while confronting dark secrets at Thornfield Hall.', true, 'https://www.gutenberg.org/ebooks/1260'],
    [6, 'The Old Man and the Sea', 'Ernest Hemingway', 'Fiction', 1952, 'Aging Cuban fisherman Santiago ventures far out into the Gulf Stream in an epic battle of endurance with a giant marlin.', false, 'https://openlibrary.org/search?q=The+Old+Man+and+the+Sea+Hemingway'],
    [7, 'Animal Farm', 'George Orwell', 'Fiction', 1945, 'Farm animals overthrow their human owner in pursuit of equality, only to witness power slowly corrupt their newfound revolution.', false, 'https://openlibrary.org/search?q=Animal+Farm+George+Orwell'],
    [8, 'Little Women', 'Louisa May Alcott', 'Fiction', 1868, 'The four March sisters—Meg, Jo, Beth, and Amy—grow from childhood into womanhood during the American Civil War.', true, 'https://www.gutenberg.org/ebooks/514'],
    [9, 'The Kite Runner', 'Khaled Hosseini', 'Fiction', 2003, 'A moving story of friendship, betrayal, and redemption stretching from 1970s Kabul to contemporary California.', false, 'https://openlibrary.org/search?q=The+Kite+Runner+Khaled+Hosseini'],
    [10, 'The Book Thief', 'Markus Zusak', 'Fiction', 2005, 'In wartime Germany, young Liesel Meminger finds solace in stealing books and sharing stories amid unimaginable upheaval.', false, 'https://openlibrary.org/search?q=The+Book+Thief+Markus+Zusak'],

    // Genre 2: Science Fiction (11-20)
    [11, 'Dune', 'Frank Herbert', 'Science Fiction', 1965, 'Paul Atreides arrives on the desert planet Arrakis, source of the galaxy’s most vital spice, amid political betrayal and prophecy.', false, 'https://openlibrary.org/search?q=Dune+Frank+Herbert'],
    [12, 'Foundation', 'Isaac Asimov', 'Science Fiction', 1951, 'Mathematician Hari Seldon uses psychohistory to foresee the fall of the Galactic Empire and establishes a sanctuary to preserve knowledge.', false, 'https://openlibrary.org/search?q=Foundation+Isaac+Asimov'],
    [13, '1984', 'George Orwell', 'Science Fiction', 1949, 'Winston Smith rebels quietly against an omnipresent surveillance state led by Big Brother in a stark dystopian future.', false, 'https://openlibrary.org/search?q=1984+George+Orwell'],
    [14, 'Fahrenheit 451', 'Ray Bradbury', 'Science Fiction', 1953, 'Fireman Guy Montag, tasked with burning outlawed books, begins to question censorship and intellectual conformity.', false, 'https://openlibrary.org/search?q=Fahrenheit+451+Ray+Bradbury'],
    [15, 'The Time Machine', 'H. G. Wells', 'Science Fiction', 1895, 'A Victorian inventor builds a device to travel forward to the year 802,701 AD, discovering humanity split into two distinct species.', true, 'https://www.gutenberg.org/ebooks/35'],
    [16, 'Twenty Thousand Leagues Under the Sea', 'Jules Verne', 'Science Fiction', 1870, 'Professor Aronnax embarks on an extraordinary underwater voyage aboard the enigmatic Captain Nemo’s submarine, the Nautilus.', true, 'https://www.gutenberg.org/ebooks/164'],
    [17, 'The Martian', 'Andy Weir', 'Science Fiction', 2011, 'Stranded alone on Mars after a dust storm, botanist Mark Watney relies on engineering ingenuity and humor to survive.', false, 'https://openlibrary.org/search?q=The+Martian+Andy+Weir'],
    [18, "Ender's Game", 'Orson Scott Card', 'Science Fiction', 1985, 'Gifted young strategist Ender Wiggin trains at an orbital Battle School to prepare Earth against an impending alien threat.', false, 'https://openlibrary.org/search?q=Enders+Game+Orson+Scott+Card'],
    [19, 'Brave New World', 'Aldous Huxley', 'Science Fiction', 1932, 'In a technologically engineered future society of conditioned happiness, a visitor challenges the cost of losing human freedom.', false, 'https://openlibrary.org/search?q=Brave+New+World+Aldous+Huxley'],
    [20, 'Journey to the Center of the Earth', 'Jules Verne', 'Science Fiction', 1864, 'Professor Lidenbrock leads his nephew and a guide into an Icelandic volcano toward a hidden subterranean world.', true, 'https://www.gutenberg.org/ebooks/18857'],

    // Genre 3: Fantasy (21-30)
    [21, 'The Hobbit', 'J. R. R. Tolkien', 'Fantasy', 1937, 'Comfort-loving Bilbo Baggins is swept into a quest with Gandalf and thirteen dwarves to reclaim treasure from Smaug.', false, 'https://openlibrary.org/search?q=The+Hobbit+Tolkien'],
    [22, 'The Lord of the Rings', 'J. R. R. Tolkien', 'Fantasy', 1954, 'An epic fellowship crosses Middle-earth to destroy the One Ring and prevent the return of the Dark Lord Sauron.', false, 'https://openlibrary.org/search?q=The+Lord+of+the+Rings+Tolkien'],
    [23, "Harry Potter and the Philosopher's Stone", 'J. K. Rowling', 'Fantasy', 1997, 'On his eleventh birthday, Harry Potter discovers he is a wizard and begins his first year of magic and friendship at Hogwarts.', false, 'https://openlibrary.org/search?q=Harry+Potter+Philosophers+Stone'],
    [24, 'The Chronicles of Narnia', 'C. S. Lewis', 'Fantasy', 1950, 'Four siblings step through a wardrobe into a wintry magical realm ruled by a noble lion and shadowed by ancient prophecy.', false, 'https://openlibrary.org/search?q=The+Chronicles+of+Narnia+C.+S.+Lewis'],
    [25, "Alice's Adventures in Wonderland", 'Lewis Carroll', 'Fantasy', 1865, 'Alice tumbles down a rabbit hole into a whimsical dreamland filled with riddles, curious tea parties, and surreal characters.', true, 'https://www.gutenberg.org/ebooks/11'],
    [26, 'The Wonderful Wizard of Oz', 'L. Frank Baum', 'Fantasy', 1900, 'Swept away by a cyclone, Dorothy travels the Yellow Brick Road with newfound companions to seek the Wizard of Oz.', true, 'https://www.gutenberg.org/ebooks/55'],
    [27, 'Percy Jackson and the Lightning Thief', 'Rick Riordan', 'Fantasy', 2005, 'Modern teenager Percy learns he is a demigod and undertakes a cross-country quest to recover Zeus’s stolen master bolt.', false, 'https://openlibrary.org/search?q=Lightning+Thief+Rick+Riordan'],
    [28, 'The Name of the Wind', 'Patrick Rothfuss', 'Fantasy', 2007, 'The legendary musician and arcanist Kvothe recounts his extraordinary youth, tragedy, and pursuit of hidden knowledge.', false, 'https://openlibrary.org/search?q=The+Name+of+the+Wind+Rothfuss'],
    [29, 'Eragon', 'Christopher Paolini', 'Fantasy', 2002, 'A farm boy discovers a polished blue stone in the forest that hatches into a dragon, thrusting him into an ancient rebellion.', false, 'https://openlibrary.org/search?q=Eragon+Christopher+Paolini'],
    [30, 'A Game of Thrones', 'George R. R. Martin', 'Fantasy', 1996, 'Noble houses vie for control of the Iron Throne across Westeros as long seasons shift and forgotten dangers awaken.', false, 'https://openlibrary.org/search?q=A+Game+of+Thrones+George+R.+R.+Martin'],

    // Genre 4: Mystery and Thriller (31-40)
    [31, 'Sherlock Holmes', 'Arthur Conan Doyle', 'Mystery and Thriller', 1892, 'The definitive collection of deductive investigations led by Sherlock Holmes and Dr. John Watson from 221B Baker Street.', true, 'https://www.gutenberg.org/ebooks/1661'],
    [32, 'The Hound of the Baskervilles', 'Arthur Conan Doyle', 'Mystery and Thriller', 1902, 'Holmes investigates the eerie legend of a spectral hound haunting the foggy moors around Baskerville Hall.', true, 'https://www.gutenberg.org/ebooks/2852'],
    [33, 'Murder on the Orient Express', 'Agatha Christie', 'Mystery and Thriller', 1934, 'Snowbound aboard a luxury sleeper train, detective Hercule Poirot must identify a killer hidden among twelve passengers.', false, 'https://openlibrary.org/search?q=Murder+on+the+Orient+Express'],
    [34, 'And Then There Were None', 'Agatha Christie', 'Mystery and Thriller', 1939, 'Ten strangers invited to a remote island house find themselves accused of past crimes as a nursery rhyme comes darkly to life.', false, 'https://openlibrary.org/search?q=And+Then+There+Were+None'],
    [35, 'The Girl with the Dragon Tattoo', 'Stieg Larsson', 'Mystery and Thriller', 2005, 'Journalist Mikael Blomkvist and brilliant hacker Lisbeth Salander investigate a forty-year-old disappearance inside a powerful family.', false, 'https://openlibrary.org/search?q=The+Girl+with+the+Dragon+Tattoo'],
    [36, 'Gone Girl', 'Gillian Flynn', 'Mystery and Thriller', 2012, 'When Amy Dunne vanishes on her fifth wedding anniversary, media scrutiny and unsettling clues transform marriage into a puzzle.', false, 'https://openlibrary.org/search?q=Gone+Girl+Gillian+Flynn'],
    [37, 'The Da Vinci Code', 'Dan Brown', 'Mystery and Thriller', 2003, 'A Louvre curator’s murder sets symbologist Robert Langdon racing across Paris and London decoding Renaissance clues.', false, 'https://openlibrary.org/search?q=The+Da+Vinci+Code+Dan+Brown'],
    [38, 'The Silent Patient', 'Alex Michaelides', 'Mystery and Thriller', 2019, 'Psychotherapist Theo Faber becomes determined to uncover why a celebrated painter stopped speaking after a shocking crime.', false, 'https://openlibrary.org/search?q=The+Silent+Patient'],
    [39, 'Rebecca', 'Daphne du Maurier', 'Mystery and Thriller', 1938, 'A young bride arrives at the coastal estate Manderley, haunted by the enduring memory of her husband’s late first wife.', false, 'https://openlibrary.org/search?q=Rebecca+Daphne+du+Maurier'],
    [40, 'The Woman in White', 'Wilkie Collins', 'Mystery and Thriller', 1859, 'A nocturnal encounter with a mysterious woman in white draws Walter Hartright into a Victorian conspiracy of identity and inheritance.', true, 'https://www.gutenberg.org/ebooks/583'],

    // Genre 5: Romance (41-50)
    [41, 'Romeo and Juliet', 'William Shakespeare', 'Romance', 1597, 'Shakespeare’s timeless tragedy of two star-crossed lovers whose devotion challenges an ancient feud between Verona families.', true, 'https://www.gutenberg.org/ebooks/1513'],
    [42, 'Wuthering Heights', 'Emily Brontë', 'Romance', 1847, 'On the windswept Yorkshire moors, the tempestuous bond between Heathcliff and Catherine Earnshaw reshapes two generations.', true, 'https://www.gutenberg.org/ebooks/768'],
    [43, 'Sense and Sensibility', 'Jane Austen', 'Romance', 1811, 'Sisters Elinor and Marianne Dashwood balance prudence and passion as they seek security and genuine affection.', true, 'https://www.gutenberg.org/ebooks/161'],
    [44, 'Emma', 'Jane Austen', 'Romance', 1815, 'Spirited and well-meaning Emma Woodhouse indulges in matchmaking for her friends while overlooking her own heart.', true, 'https://www.gutenberg.org/ebooks/158'],
    [45, 'Me Before You', 'Jojo Moyes', 'Romance', 2012, 'Louisa Clark takes a caregiving role for Will Traynor, sparking a heartfelt relationship that transforms both of their outlooks.', false, 'https://openlibrary.org/search?q=Me+Before+You+Jojo+Moyes'],
    [46, 'The Notebook', 'Nicholas Sparks', 'Romance', 1996, 'An elderly man reads daily from a faded journal recounting an enduring summer romance spanning decades.', false, 'https://openlibrary.org/search?q=The+Notebook+Nicholas+Sparks'],
    [47, 'Jane Eyre', 'Charlotte Brontë', 'Romance', 1847, 'Archival Romance edition highlighting the emotional depth and resilience of Jane Eyre and Edward Rochester at Thornfield.', true, 'https://www.gutenberg.org/ebooks/1260'],
    [48, 'The Fault in Our Stars', 'John Green', 'Romance', 2012, 'Hazel and Augustus meet at a support group and forge an unforgettable bond defined by wit, curiosity, and devotion.', false, 'https://openlibrary.org/search?q=The+Fault+in+Our+Stars+John+Green'],
    [49, 'Persuasion', 'Jane Austen', 'Romance', 1817, 'Eight years after ending an engagement, Anne Elliot encounters Captain Wentworth again in this graceful tale of second chances.', true, 'https://www.gutenberg.org/ebooks/105'],
    [50, "The Time Traveler's Wife", 'Audrey Niffenegger', 'Romance', 2003, 'Clare and Henry build a love story stretched across unpredictable leaps in time, testing patience and memory.', false, 'https://openlibrary.org/search?q=The+Time+Travelers+Wife'],

    // Genre 6: Biography and Autobiography (51-60)
    [51, 'Wings of Fire', 'A. P. J. Abdul Kalam', 'Biography and Autobiography', 1999, 'India’s Missile Man and former President shares his humble beginnings in Rameswaram and journey through aerospace science.', false, 'https://openlibrary.org/search?q=Wings+of+Fire+APJ+Abdul+Kalam'],
    [52, 'The Diary of a Young Girl', 'Anne Frank', 'Biography and Autobiography', 1947, 'Anne Frank’s candid, luminous diary written while hiding in Amsterdam, bearing witness to hope and humanity.', false, 'https://openlibrary.org/search?q=The+Diary+of+a+Young+Girl+Anne+Frank'],
    [53, 'Long Walk to Freedom', 'Nelson Mandela', 'Biography and Autobiography', 1994, 'Nelson Mandela’s autobiography chronicling childhood, activism, twenty-seven years of imprisonment, and South Africa’s reconciliation.', false, 'https://openlibrary.org/search?q=Long+Walk+to+Freedom+Mandela'],
    [54, 'Steve Jobs', 'Walter Isaacson', 'Biography and Autobiography', 2011, 'A candid portrait of the Apple co-founder whose creative drive reshaped computing, music, telephony, and animation.', false, 'https://openlibrary.org/search?q=Steve+Jobs+Walter+Isaacson'],
    [55, 'Becoming', 'Michelle Obama', 'Biography and Autobiography', 2018, 'Former First Lady Michelle Obama reflects on family, education, public service, and discovering her authentic voice.', false, 'https://openlibrary.org/search?q=Becoming+Michelle+Obama'],
    [56, 'My Experiments with Truth', 'Mahatma Gandhi', 'Biography and Autobiography', 1927, 'Mohandas K. Gandhi’s reflective autobiography detailing his ethical awakening, nonviolent philosophy, and public struggles.', true, 'https://openlibrary.org/search?q=My+Experiments+with+Truth+Gandhi'],
    [57, 'I Am Malala', 'Malala Yousafzai', 'Biography and Autobiography', 2013, 'The youngest Nobel laureate shares her family’s stand for girls’ education and courage in the Swat Valley.', false, 'https://openlibrary.org/search?q=I+Am+Malala'],
    [58, 'Playing It My Way', 'Sachin Tendulkar', 'Biography and Autobiography', 2014, 'Cricket icon Sachin Tendulkar recounts his twenty-four-year international career, dedication, and memorable matches.', false, 'https://openlibrary.org/search?q=Playing+It+My+Way+Sachin+Tendulkar'],
    [59, 'The Story of My Life', 'Helen Keller', 'Biography and Autobiography', 1903, 'Helen Keller’s remarkable memoir on learning language with teacher Anne Sullivan and advocating for accessibility.', true, 'https://www.gutenberg.org/ebooks/2397'],
    [60, 'Einstein: His Life and Universe', 'Walter Isaacson', 'Biography and Autobiography', 2007, 'An insightful biography exploring how Albert Einstein’s imagination and scientific nonconformity changed modern physics.', false, 'https://openlibrary.org/search?q=Einstein+His+Life+and+Universe+Isaacson'],

    // Genre 7: Self-Development (61-70)
    [61, 'Atomic Habits', 'James Clear', 'Self-Development', 2018, 'A practical framework explaining how tiny daily behavioral improvements compound into lasting personal and professional change.', false, 'https://openlibrary.org/search?q=Atomic+Habits+James+Clear'],
    [62, 'The Power of Positive Thinking', 'Norman Vincent Peale', 'Self-Development', 1952, 'Classic guidance on building confidence, resilience, and constructive optimism in everyday decision making.', false, 'https://openlibrary.org/search?q=The+Power+of+Positive+Thinking'],
    [63, 'Think and Grow Rich', 'Napoleon Hill', 'Self-Development', 1937, 'Draws from decades of interviews to outline principles of goal clarity, persistence, and disciplined achievement.', false, 'https://openlibrary.org/search?q=Think+and+Grow+Rich+Napoleon+Hill'],
    [64, 'How to Win Friends and Influence People', 'Dale Carnegie', 'Self-Development', 1936, 'Enduring advice on empathetic listening, respectful communication, and building authentic relationships.', false, 'https://openlibrary.org/search?q=How+to+Win+Friends+and+Influence+People'],
    [65, 'The 7 Habits of Highly Effective People', 'Stephen Covey', 'Self-Development', 1989, 'A principle-centered roadmap moving from personal responsibility to effective teamwork and continuous renewal.', false, 'https://openlibrary.org/search?q=7+Habits+Stephen+Covey'],
    [66, 'Deep Work', 'Cal Newport', 'Self-Development', 2016, 'Strategies for cultivating distraction-free focus to produce valuable intellectual work in an always-connected world.', false, 'https://openlibrary.org/search?q=Deep+Work+Cal+Newport'],
    [67, 'The Power of Now', 'Eckhart Tolle', 'Self-Development', 1997, 'Reflections on mindfulness and presence, encouraging readers to step free from anxious thoughts about past and future.', false, 'https://openlibrary.org/search?q=The+Power+of+Now+Eckhart+Tolle'],
    [68, 'Mindset', 'Carol S. Dweck', 'Self-Development', 2006, 'Psychologist Carol Dweck compares fixed and growth mindsets, showing how embracing challenge fosters lifelong learning.', false, 'https://openlibrary.org/search?q=Mindset+Carol+Dweck'],
    [69, 'Ikigai', 'Héctor García and Francesc Miralles', 'Self-Development', 2016, 'An exploration of the Japanese philosophy of purpose, community, and gentle habits associated with longevity in Okinawa.', false, 'https://openlibrary.org/search?q=Ikigai+Hector+Garcia'],
    [70, 'The Psychology of Money', 'Morgan Housel', 'Self-Development', 2020, 'Nineteen short stories demonstrating how behavior, patience, and temperament matter more than formulas in financial life.', false, 'https://openlibrary.org/search?q=The+Psychology+of+Money+Morgan+Housel'],

    // Genre 8: Computer Science and Technology (71-80)
    [71, 'Clean Code', 'Robert C. Martin', 'Computer Science and Technology', 2008, 'Essential craftsmanship practices for writing readable, maintainable, well-tested software modules and APIs.', false, 'https://openlibrary.org/search?q=Clean+Code+Robert+Martin'],
    [72, 'Introduction to Algorithms', 'Thomas H. Cormen and others', 'Computer Science and Technology', 1990, 'The landmark academic reference covering data structures, graph algorithms, dynamic programming, and complexity analysis.', false, 'https://openlibrary.org/search?q=Introduction+to+Algorithms+Cormen'],
    [73, 'The Pragmatic Programmer', 'Andrew Hunt and David Thomas', 'Computer Science and Technology', 1999, 'Timeless engineering habits covering debugging, orthogonal design, automation, and adaptable software architecture.', false, 'https://openlibrary.org/search?q=The+Pragmatic+Programmer'],
    [74, 'Artificial Intelligence: A Modern Approach', 'Stuart Russell and Peter Norvig', 'Computer Science and Technology', 1995, 'Comprehensive university text exploring intelligent agents, search, logic, probabilistic reasoning, and machine learning.', false, 'https://openlibrary.org/search?q=Artificial+Intelligence+A+Modern+Approach'],
    [75, 'Computer Networking: A Top-Down Approach', 'James Kurose and Keith Ross', 'Computer Science and Technology', 2000, 'An accessible exploration of Internet protocols, starting from web applications down through transport and link layers.', false, 'https://openlibrary.org/search?q=Computer+Networking+Top+Down+Approach'],
    [76, 'Operating System Concepts', 'Abraham Silberschatz and others', 'Computer Science and Technology', 1983, 'Foundational guide to processes, threads, scheduling, deadlocks, memory management, and file system design.', false, 'https://openlibrary.org/search?q=Operating+System+Concepts+Silberschatz'],
    [77, 'Database System Concepts', 'Abraham Silberschatz and others', 'Computer Science and Technology', 1986, 'Core textbook covering relational modeling, SQL queries, normalization, transactions, indexing, and recovery.', false, 'https://openlibrary.org/search?q=Database+System+Concepts+Silberschatz'],
    [78, 'Python Crash Course', 'Eric Matthes', 'Computer Science and Technology', 2015, 'A hands-on introduction to Python fundamentals followed by practical projects in visualization, games, and web apps.', false, 'https://openlibrary.org/search?q=Python+Crash+Course+Eric+Matthes'],
    [79, 'Head First Java', 'Kathy Sierra and Bert Bates', 'Computer Science and Technology', 2003, 'Visually engaging guide to object-oriented programming, Java collections, concurrency, and design patterns.', false, 'https://openlibrary.org/search?q=Head+First+Java'],
    [80, 'The C Programming Language', 'Brian W. Kernighan and Dennis M. Ritchie', 'Computer Science and Technology', 1978, 'The concise, legendary handbook authored by C’s creator, shaping generations of systems programmers.', false, 'https://openlibrary.org/search?q=The+C+Programming+Language+Kernighan+Ritchie'],

    // Genre 9: Mathematics and Science (81-90)
    [81, 'A Brief History of Time', 'Stephen Hawking', 'Mathematics and Science', 1988, 'Cosmologist Stephen Hawking explains black holes, the Big Bang, spacetime, and quantum theory for curious readers.', false, 'https://openlibrary.org/search?q=A+Brief+History+of+Time+Hawking'],
    [82, 'The Grand Design', 'Stephen Hawking and Leonard Mlodinow', 'Mathematics and Science', 2010, 'Examines how modern physics and M-theory address fundamental questions about the origin and laws of our universe.', false, 'https://openlibrary.org/search?q=The+Grand+Design+Hawking'],
    [83, 'The Selfish Gene', 'Richard Dawkins', 'Mathematics and Science', 1976, 'Reframes evolutionary biology from the gene’s perspective, clarifying cooperation, adaptation, and cultural memes.', false, 'https://openlibrary.org/search?q=The+Selfish+Gene+Richard+Dawkins'],
    [84, 'Cosmos', 'Carl Sagan', 'Mathematics and Science', 1980, 'A poetic voyage through fifteen billion years of cosmic evolution, celebrating scientific inquiry and humanity’s place in space.', false, 'https://openlibrary.org/search?q=Cosmos+Carl+Sagan'],
    [85, 'The Origin of Species', 'Charles Darwin', 'Mathematics and Science', 1859, 'Darwin’s foundational scientific treatise introducing evolution by natural selection with meticulous natural observations.', true, 'https://www.gutenberg.org/ebooks/1228'],
    [86, "Surely You're Joking, Mr. Feynman!", 'Richard Feynman', 'Mathematics and Science', 1985, 'Playful anecdotes from Nobel physicist Richard Feynman revealing lifelong curiosity about locks, drums, and quantum puzzles.', false, 'https://openlibrary.org/search?q=Surely+Youre+Joking+Mr+Feynman'],
    [87, 'The Man Who Knew Infinity', 'Robert Kanigel', 'Mathematics and Science', 1991, 'The moving biography of Srinivasa Ramanujan and his historic mathematical collaboration with G. H. Hardy at Cambridge.', false, 'https://openlibrary.org/search?q=The+Man+Who+Knew+Infinity'],
    [88, 'Mathematics: Its Content, Methods and Meaning', 'A. D. Aleksandrov and others', 'Mathematics and Science', 1956, 'A sweeping survey by renowned mathematicians illuminating analysis, algebra, topology, and geometry with clarity.', false, 'https://openlibrary.org/search?q=Mathematics+Its+Content+Methods+and+Meaning'],
    [89, 'The Joy of x', 'Steven Strogatz', 'Mathematics and Science', 2012, 'An inviting tour through everyday mathematics—from arithmetic and algebra to calculus and infinity—using witty analogies.', false, 'https://openlibrary.org/search?q=The+Joy+of+x+Steven+Strogatz'],
    [90, 'The Elegant Universe', 'Brian Greene', 'Mathematics and Science', 1999, 'Traces the quest to unify general relativity and quantum mechanics through the intriguing framework of string theory.', false, 'https://openlibrary.org/search?q=The+Elegant+Universe+Brian+Greene'],

    // Genre 10: History and Literature (91-100)
    [91, 'Malgudi Days', 'R. K. Narayan', 'History and Literature', 1943, 'Thirty-two affectionate short stories capturing everyday joys, quirks, and struggles in the fictional town of Malgudi.', false, 'https://openlibrary.org/search?q=Malgudi+Days+R.+K.+Narayan'],
    [92, 'The Discovery of India', 'Jawaharlal Nehru', 'History and Literature', 1946, 'Written during imprisonment in 1944, Nehru surveys Indian philosophy, history, culture, and pluralism across millennia.', false, 'https://openlibrary.org/search?q=The+Discovery+of+India+Nehru'],
    [93, 'India After Gandhi', 'Ramachandra Guha', 'History and Literature', 2007, 'An authoritative modern history tracing the democratic institutions, social movements, and resilience of independent India.', false, 'https://openlibrary.org/search?q=India+After+Gandhi+Ramachandra+Guha'],
    [94, 'The Story of My Experiments with Truth', 'Mahatma Gandhi', 'History and Literature', 1927, 'Literature & History archival edition examining Gandhi’s narrative prose and moral reflection during the independence era.', true, 'https://openlibrary.org/search?q=The+Story+of+My+Experiments+with+Truth+Gandhi'],
    [95, 'The Iliad', 'Homer', 'History and Literature', -750, 'Ancient Greek epic poem recounting wrath, honor, and humanity during the pivotal weeks of the Trojan War.', true, 'https://www.gutenberg.org/ebooks/6130'],
    [96, 'The Odyssey', 'Homer', 'History and Literature', -725, 'Odysseus’s ten-year voyage home to Ithaca across perilous seas, testing cleverness, loyalty, and endurance.', true, 'https://www.gutenberg.org/ebooks/1727'],
    [97, 'The Great Indian Novel', 'Shashi Tharoor', 'History and Literature', 1989, 'A satirical literary retelling of modern Indian political history woven seamlessly onto the framework of the Mahabharata.', false, 'https://openlibrary.org/search?q=The+Great+Indian+Novel+Shashi+Tharoor'],
    [98, 'Train to Pakistan', 'Khushwant Singh', 'History and Literature', 1956, 'Set in the border village of Mano Majra in 1947, this gripping novel humanizes the tragedy and compassion of Partition.', false, 'https://openlibrary.org/search?q=Train+to+Pakistan+Khushwant+Singh'],
    [99, 'The White Tiger', 'Aravind Adiga', 'History and Literature', 2008, 'A sharply satirical epistolary novel exposing inequality, ambition, and social mobility in modernizing India.', false, 'https://openlibrary.org/search?q=The+White+Tiger+Aravind+Adiga'],
    [100, 'The God of Small Things', 'Arundhati Roy', 'History and Literature', 1997, 'Set in Kerala, this lyrical Booker Prize winner follows twins Estha and Rahel navigating memory, loss, and family rules.', false, 'https://openlibrary.org/search?q=The+God+of+Small+Things+Arundhati+Roy']
  ];

  // Genuine public-domain opening excerpts for legal reading preview
  const PUBLIC_DOMAIN_EXCERPTS = {
    'Pride and Prejudice': [
      'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.',
      'However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.',
      '"My dear Mr. Bennet," said his lady to him one day, "have you heard that Netherfield Park is let at last?" Mr. Bennet replied that he had not.'
    ],
    'The Great Gatsby': [
      'In my younger and more vulnerable years my father gave me some advice that I’ve been turning over in my mind ever since.',
      '"Whenever you feel like criticizing any one," he told me, "just remember that all the people in this world haven’t had the advantages that you’ve had."'
    ],
    'The Time Machine': [
      'The Time Traveller (for so it will be convenient to speak of him) was expounding a recondite matter to us. His grey eyes shone and twinkled, and his usually pale face was flushed and animated.',
      '"You must follow me carefully. I shall have to controvert one or two ideas that are almost universally accepted. The geometry, for instance, they taught you at school is founded on a misconception."'
    ],
    "Alice's Adventures in Wonderland": [
      'Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do: once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it.',
      'Suddenly a White Rabbit with pink eyes ran close by her. There was nothing so very remarkable in that; nor did Alice think it so very much out of the way to hear the Rabbit say to itself, "Oh dear! Oh dear! I shall be late!"'
    ],
    'Sherlock Holmes': [
      'To Sherlock Holmes she is always the woman. I have seldom heard him mention her under any other name. In his eyes she eclipses and predominates the whole of her sex.',
      'It was not that he felt any emotion akin to love for Irene Adler. All emotions, and that one particularly, were abhorrent to his cold, precise but admirably balanced mind.'
    ],
    'Romeo and Juliet': [
      'Two households, both alike in dignity, in fair Verona, where we lay our scene, from ancient grudge break to new mutiny, where civil blood makes civil hands unclean.',
      'From forth the fatal loins of these two foes a pair of star-cross’d lovers take their life; whose misadventured piteous overthrows do with their death bury their parents’ strife.'
    ]
  };

  /* --------------------------------------------------------------------------
     DATE & FORMAT HELPERS
  -------------------------------------------------------------------------- */
  function isoDate(offsetDays = 0) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().slice(0, 10);
  }

  function addDaysToISO(dateStr, days) {
    const d = new Date(dateStr + 'T00:00:00');
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function daysBetweenToday(dateStr) {
    const target = new Date(dateStr + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.round((target - today) / 86400000);
  }

  function formatYear(year) {
    return year < 0 ? `${Math.abs(year)} BCE` : String(year);
  }

  function formatDisplayDate(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr + 'T00:00:00');
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid(prefix) {
    return `${prefix}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  }

  /* --------------------------------------------------------------------------
     UNIQUE SVG BOOK COVER GENERATOR (100 distinct covers, zero broken links)
  -------------------------------------------------------------------------- */
  function wrapSvgText(text, maxChars) {
    const words = String(text || '').split(/\s+/);
    const lines = [];
    let current = '';
    for (const w of words) {
      if ((current + ' ' + w).trim().length <= maxChars) {
        current = (current + ' ' + w).trim();
      } else {
        if (current) lines.push(current);
        current = w;
      }
      if (lines.length === 3) break;
    }
    if (current && lines.length < 3) lines.push(current);
    if (lines.length === 3 && words.join(' ').length > lines.join(' ').length) {
      lines[2] = lines[2].replace(/[.,;:!?]*$/, '') + '…';
    }
    return lines;
  }

  function generateBookCoverSVG(book) {
    if (book.customCover) {
      return `<img src="${escapeHtml(book.customCover)}" alt="Cover of ${escapeHtml(book.title)}" referrerpolicy="no-referrer" />`;
    }
    const idNum = Number(book.id) || 1;
    const palettes = GENRE_PALETTES[book.genre] || GENRE_PALETTES['Fiction'];
    const [bg, accent, ink] = palettes[(idNum - 1) % palettes.length];
    const motif = (idNum + book.genre.length) % 10;
    const rot = (idNum * 17) % 360;
    const safeTitleLines = wrapSvgText(book.title, 15);
    const safeAuthor = escapeHtml(String(book.author).split(' and ')[0]);
    const yearStr = escapeHtml(formatYear(book.year));
    const numLabel = `#${String(idNum).padStart(3, '0')}`;
    const shortGenre = escapeHtml(book.genre.split(' ')[0]);

    let art = '';
    switch (motif) {
      case 0:
        art = `<circle cx="150" cy="215" r="76" fill="none" stroke="${accent}" stroke-width="1.6" opacity="0.55"/>
               <circle cx="150" cy="215" r="52" fill="${accent}" opacity="0.18"/>
               <circle cx="150" cy="215" r="24" fill="none" stroke="${ink}" stroke-width="1.4" opacity="0.65"/>`;
        break;
      case 1:
        art = `<path d="M55 290 V200 A95 95 0 0 1 245 200 V290 Z" fill="${accent}" opacity="0.22"/>
               <path d="M85 290 V215 A65 65 0 0 1 215 215 V290 Z" fill="none" stroke="${ink}" stroke-width="1.4" opacity="0.5"/>`;
        break;
      case 2:
        art = `<polygon points="150,150 225,225 150,300 75,225" fill="none" stroke="${accent}" stroke-width="2" opacity="0.55"/>
               <polygon points="150,175 200,225 150,275 100,225" fill="${accent}" opacity="0.24"/>`;
        break;
      case 3:
        art = `<line x1="35" y1="175" x2="265" y2="275" stroke="${accent}" stroke-width="2" opacity="0.5"/>
               <line x1="35" y1="215" x2="265" y2="315" stroke="${ink}" stroke-width="1" opacity="0.35"/>
               <rect x="65" y="180" width="60" height="60" fill="${accent}" opacity="0.24" transform="rotate(${rot % 45} 95 210)"/>`;
        break;
      case 4:
        art = `<rect x="40" y="170" width="220" height="120" fill="${accent}" opacity="0.16"/>
               <line x1="40" y1="190" x2="260" y2="190" stroke="${ink}" stroke-width="1.2" opacity="0.4"/>
               <circle cx="195" cy="238" r="34" fill="${accent}" opacity="0.42"/>`;
        break;
      case 5:
        art = `<path d="M25 275 Q95 190 155 245 T275 195 L275 310 L25 310 Z" fill="${accent}" opacity="0.28"/>
               <path d="M25 295 Q115 230 190 270 T275 240" fill="none" stroke="${ink}" stroke-width="1.3" opacity="0.45"/>`;
        break;
      case 6:
        art = `<g transform="translate(150,225)" opacity="0.55" stroke="${accent}" stroke-width="1.4" fill="none">
                 <ellipse rx="84" ry="26" transform="rotate(0)"/>
                 <ellipse rx="84" ry="26" transform="rotate(45)"/>
                 <ellipse rx="84" ry="26" transform="rotate(90)"/>
                 <ellipse rx="84" ry="26" transform="rotate(135)"/>
               </g>`;
        break;
      case 7:
        art = `<rect x="34" y="160" width="46" height="130" fill="${accent}" opacity="0.16"/>
               <rect x="92" y="185" width="46" height="105" fill="${accent}" opacity="0.28"/>
               <rect x="150" y="165" width="46" height="125" fill="${accent}" opacity="0.4"/>
               <rect x="208" y="200" width="46" height="90" fill="${accent}" opacity="0.2"/>`;
        break;
      case 8:
        art = `<circle cx="150" cy="220" r="58" fill="${accent}" opacity="0.28"/>
               <circle cx="176" cy="204" r="46" fill="${bg}"/>
               <circle cx="176" cy="204" r="46" fill="none" stroke="${ink}" stroke-width="1" opacity="0.25"/>`;
        break;
      default:
        art = `<rect x="46" y="160" width="208" height="132" rx="4" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.55"/>
               <line x1="76" y1="196" x2="224" y2="196" stroke="${ink}" stroke-width="1.2" opacity="0.4"/>
               <circle cx="150" cy="236" r="24" fill="${accent}" opacity="0.32"/>
               <line x1="76" y1="274" x2="224" y2="274" stroke="${ink}" stroke-width="1.2" opacity="0.4"/>`;
    }

    const titleTspans = safeTitleLines.map((line, i) =>
      `<tspan x="28" dy="${i === 0 ? 0 : 28}">${escapeHtml(line)}</tspan>`
    ).join('');

    return `
      <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Book cover: ${escapeHtml(book.title)} by ${escapeHtml(book.author)}">
        <defs>
          <linearGradient id="sp-${idNum}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#000000" stop-opacity="0.34"/>
            <stop offset="6%" stop-color="#000000" stop-opacity="0.06"/>
            <stop offset="10%" stop-color="#ffffff" stop-opacity="0.08"/>
            <stop offset="14%" stop-color="#000000" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <rect width="300" height="400" fill="${bg}"/>
        ${art}
        <rect x="20" y="20" width="260" height="360" fill="none" stroke="${ink}" stroke-width="0.9" opacity="0.22"/>
        <text x="28" y="44" fill="${ink}" opacity="0.72" font-family="IBM Plex Mono, monospace" font-size="11">${shortGenre} · ${yearStr}</text>
        <text x="272" y="44" text-anchor="end" fill="${ink}" opacity="0.55" font-family="IBM Plex Mono, monospace" font-size="10">${numLabel}</text>
        <text x="28" y="88" fill="${ink}" font-family="Fraunces, Georgia, serif" font-weight="600" font-size="23">${titleTspans}</text>
        <line x1="28" y1="334" x2="272" y2="334" stroke="${ink}" stroke-width="0.8" opacity="0.25"/>
        <text x="28" y="360" fill="${ink}" opacity="0.9" font-family="Plus Jakarta Sans, sans-serif" font-weight="500" font-size="12.5">${safeAuthor}</text>
        <rect width="300" height="400" fill="url(#sp-${idNum})"/>
      </svg>`;
  }

  /* --------------------------------------------------------------------------
     SEED INITIAL APPLICATION STATE
  -------------------------------------------------------------------------- */
  function buildSeedState() {
    const books = SEED_BOOKS.map(([id, title, author, genre, year, description, publicDomain, sourceUrl]) => {
      const gIdx = GENRES.indexOf(genre) + 1;
      return {
        id,
        isbn: `978-0-9${String(gIdx).padStart(2, '0')}${String(id).padStart(3, '0')}-${(id * 7) % 10}`,
        callNo: `BB-${String(gIdx).padStart(2, '0')}.${String(id).padStart(3, '0')}`,
        title,
        author,
        genre,
        year,
        pages: 180 + ((id * 37) % 410),
        description,
        status: 'Available',
        publicDomain,
        sourceUrl,
        addedDate: isoDate(-(120 - id))
      };
    });

    // Reflect pre-seeded borrowed books on catalog status
    const markStatus = (bookId, status) => {
      const b = books.find(x => x.id === bookId);
      if (b) b.status = status;
    };
    markStatus(2, 'Borrowed');
    markStatus(11, 'Borrowed');
    markStatus(61, 'Borrowed');
    markStatus(71, 'Borrowed');
    markStatus(33, 'Reserved for Exchange');
    markStatus(51, 'Borrowed');

    const users = [
      {
        id: 'MEM-1001',
        name: 'Ananya Rao',
        email: 'ananya.r@bookbridge.edu',
        phone: '9876543210',
        password: 'Member@123',
        role: 'Member',
        joinedDate: isoDate(-180)
      },
      {
        id: 'MEM-1002',
        name: 'Rohan Kulkarni',
        email: 'rohan.k@bookbridge.edu',
        phone: '9845011223',
        password: 'Member@123',
        role: 'Member',
        joinedDate: isoDate(-145)
      },
      {
        id: 'MEM-1003',
        name: 'Kavya Menon',
        email: 'kavya.m@bookbridge.edu',
        phone: '9739088776',
        password: 'Member@123',
        role: 'Member',
        joinedDate: isoDate(-92)
      },
      {
        id: 'LIB-2001',
        name: 'Dr. Meera Nair',
        email: 'meera.n@bookbridge.edu',
        phone: '9900112233',
        password: 'Library@123',
        role: 'Librarian',
        joinedDate: isoDate(-360)
      },
      {
        id: 'ADM-3001',
        name: 'Vikram Deshmukh',
        email: 'admin@bookbridge.edu',
        phone: '9880099887',
        password: 'Admin@123',
        role: 'Administrator',
        joinedDate: isoDate(-420)
      }
    ];

    // Seed active borrow & renewal records (including an overdue item and an exchanged library book)
    const borrows = [
      {
        id: 'BRW-501',
        bookId: 61,
        bookTitle: 'Atomic Habits',
        userId: 'MEM-1001',
        userName: 'Ananya Rao',
        userEmail: 'ananya.r@bookbridge.edu',
        userPhone: '9876543210',
        borrowDate: isoDate(-12),
        dueDate: isoDate(2),
        returnDate: null,
        libraryReturnDate: isoDate(2),
        renewalCount: 0,
        maxRenewals: 2,
        renewalStatus: 'Eligible',
        linkedExchangeId: null,
        status: 'Borrowed',
        approvedBy: 'Dr. Meera Nair'
      },
      {
        id: 'BRW-502',
        bookId: 71,
        bookTitle: 'Clean Code',
        userId: 'MEM-1001',
        userName: 'Ananya Rao',
        userEmail: 'ananya.r@bookbridge.edu',
        userPhone: '9876543210',
        borrowDate: isoDate(-21),
        dueDate: isoDate(-4), // Overdue example!
        returnDate: null,
        libraryReturnDate: isoDate(-4),
        renewalCount: 1,
        maxRenewals: 2,
        renewalStatus: 'Eligible',
        linkedExchangeId: null,
        status: 'Borrowed',
        approvedBy: 'Dr. Meera Nair'
      },
      {
        id: 'BRW-503',
        bookId: 11,
        bookTitle: 'Dune',
        userId: 'MEM-1001',
        userName: 'Ananya Rao',
        userEmail: 'ananya.r@bookbridge.edu',
        userPhone: '9876543210',
        borrowDate: isoDate(-10),
        dueDate: isoDate(4),
        returnDate: null,
        libraryReturnDate: isoDate(18),
        renewalCount: 0,
        maxRenewals: 2,
        renewalStatus: 'Pending Approval',
        requestedNewDueDate: isoDate(18),
        renewalReason: 'Preparing seminar presentation chapters.',
        linkedExchangeId: 'EXC-901',
        status: 'Borrowed',
        approvedBy: 'Dr. Meera Nair'
      },
      {
        id: 'BRW-504',
        bookId: 2,
        bookTitle: 'The Alchemist',
        userId: 'MEM-1002',
        userName: 'Rohan Kulkarni',
        userEmail: 'rohan.k@bookbridge.edu',
        userPhone: '9845011223',
        borrowDate: isoDate(-5),
        dueDate: isoDate(9),
        returnDate: null,
        libraryReturnDate: isoDate(9),
        renewalCount: 0,
        maxRenewals: 2,
        renewalStatus: 'Eligible',
        linkedExchangeId: null,
        status: 'Borrowed',
        approvedBy: 'Dr. Meera Nair'
      },
      {
        id: 'BRW-505',
        bookId: 51,
        bookTitle: 'Wings of Fire',
        userId: 'MEM-1003',
        userName: 'Kavya Menon',
        userEmail: 'kavya.m@bookbridge.edu',
        userPhone: '9739088776',
        borrowDate: isoDate(-1),
        dueDate: isoDate(13),
        returnDate: null,
        libraryReturnDate: isoDate(13),
        renewalCount: 0,
        maxRenewals: 2,
        renewalStatus: 'Eligible',
        linkedExchangeId: null,
        status: 'Pending Approval',
        approvedBy: null
      },
      {
        id: 'BRW-490',
        bookId: 4,
        bookTitle: 'Pride and Prejudice',
        userId: 'MEM-1001',
        userName: 'Ananya Rao',
        userEmail: 'ananya.r@bookbridge.edu',
        userPhone: '9876543210',
        borrowDate: isoDate(-42),
        dueDate: isoDate(-28),
        returnDate: isoDate(-29),
        libraryReturnDate: isoDate(-28),
        renewalCount: 1,
        maxRenewals: 2,
        renewalStatus: 'Renewed',
        linkedExchangeId: null,
        status: 'Returned',
        approvedBy: 'Dr. Meera Nair'
      }
    ];

    const renewalHistory = [
      {
        id: 'REN-301',
        borrowId: 'BRW-502',
        bookId: 71,
        bookTitle: 'Clean Code',
        userId: 'MEM-1001',
        userName: 'Ananya Rao',
        userEmail: 'ananya.r@bookbridge.edu',
        userPhone: '9876543210',
        oldDueDate: isoDate(-11),
        newDueDate: isoDate(-4),
        libraryReturnDate: isoDate(-4),
        reason: 'Lab code review reference',
        exchangeRef: '—',
        status: 'Approved',
        processedBy: 'Dr. Meera Nair',
        processedDate: isoDate(-12)
      },
      {
        id: 'REN-302',
        borrowId: 'BRW-503',
        bookId: 11,
        bookTitle: 'Dune',
        userId: 'MEM-1001',
        userName: 'Ananya Rao',
        userEmail: 'ananya.r@bookbridge.edu',
        userPhone: '9876543210',
        oldDueDate: isoDate(4),
        newDueDate: isoDate(18),
        libraryReturnDate: isoDate(18),
        reason: 'Preparing seminar presentation chapters.',
        exchangeRef: 'EXC-901',
        status: 'Pending Approval',
        processedBy: 'Awaiting Librarian',
        processedDate: isoDate(-1)
      },
      {
        id: 'REN-295',
        borrowId: 'BRW-490',
        bookId: 4,
        bookTitle: 'Pride and Prejudice',
        userId: 'MEM-1001',
        userName: 'Ananya Rao',
        userEmail: 'ananya.r@bookbridge.edu',
        userPhone: '9876543210',
        oldDueDate: isoDate(-35),
        newDueDate: isoDate(-28),
        libraryReturnDate: isoDate(-28),
        reason: 'Literary critique essay',
        exchangeRef: '—',
        status: 'Approved',
        processedBy: 'Dr. Meera Nair',
        processedDate: isoDate(-36)
      }
    ];

    // Community exchange shelf listings (user-owned personal books)
    const exchangeListings = [
      {
        id: 'LST-101',
        ownerId: 'MEM-1002',
        ownerName: 'Rohan Kulkarni',
        ownerEmail: 'rohan.k@bookbridge.edu',
        ownerPhone: '9845011223',
        title: 'The Psychology of Money',
        author: 'Morgan Housel',
        genre: 'Self-Development',
        year: 2020,
        condition: 'Like New',
        description: 'Clean hardcover copy with zero annotations. Open to exchanging for sci-fi classics or CS textbooks.',
        customCover: null,
        listedDate: isoDate(-8),
        status: 'Available'
      },
      {
        id: 'LST-102',
        ownerId: 'MEM-1003',
        ownerName: 'Kavya Menon',
        ownerEmail: 'kavya.m@bookbridge.edu',
        ownerPhone: '9739088776',
        title: 'Murder on the Orient Express',
        author: 'Agatha Christie',
        genre: 'Mystery and Thriller',
        year: 1934,
        condition: 'Good',
        description: 'Well-kept paperback mystery edition. Happy to exchange for Indian literature or fantasy novels.',
        customCover: null,
        listedDate: isoDate(-5),
        status: 'Available'
      },
      {
        id: 'LST-103',
        ownerId: 'MEM-1001',
        ownerName: 'Ananya Rao',
        ownerEmail: 'ananya.r@bookbridge.edu',
        ownerPhone: '9876543210',
        title: 'Cosmos',
        author: 'Carl Sagan',
        genre: 'Mathematics and Science',
        year: 1980,
        condition: 'Very Good',
        description: 'Illustrated edition with complete essays. Willing to swap for Biography or History titles.',
        customCover: null,
        listedDate: isoDate(-6),
        status: 'Available'
      },
      {
        id: 'LST-104',
        ownerId: 'MEM-1002',
        ownerName: 'Rohan Kulkarni',
        ownerEmail: 'rohan.k@bookbridge.edu',
        ownerPhone: '9845011223',
        title: 'Deep Work',
        author: 'Cal Newport',
        genre: 'Self-Development',
        year: 2016,
        condition: 'Like New',
        description: 'Barely used paperback; ideal for exam season productivity.',
        customCover: null,
        listedDate: isoDate(-3),
        status: 'Available'
      }
    ];

    const exchanges = [
      {
        id: 'EXC-901',
        offeredBookTitle: 'Cosmos',
        requestedBookTitle: 'Dune',
        linkedLibraryBookId: 11,
        fromUserId: 'MEM-1001',
        fromUserName: 'Ananya Rao',
        fromUserEmail: 'ananya.r@bookbridge.edu',
        fromUserPhone: '9876543210',
        toUserId: 'MEM-1002',
        toUserName: 'Rohan Kulkarni',
        toUserEmail: 'rohan.k@bookbridge.edu',
        toUserPhone: '9845011223',
        exchangeDate: isoDate(-2),
        libraryReturnDate: isoDate(18),
        notes: 'Swap agreed near Central Library Hall. Both parties verify Dune must return to library desk by the due date.',
        peerStatus: 'Accepted',
        librarianStatus: 'Pending Approval',
        status: 'Awaiting Librarian'
      },
      {
        id: 'EXC-902',
        offeredBookTitle: 'Murder on the Orient Express',
        requestedBookTitle: 'The Psychology of Money',
        linkedLibraryBookId: 33,
        fromUserId: 'MEM-1003',
        fromUserName: 'Kavya Menon',
        fromUserEmail: 'kavya.m@bookbridge.edu',
        fromUserPhone: '9739088776',
        toUserId: 'MEM-1002',
        toUserName: 'Rohan Kulkarni',
        toUserEmail: 'rohan.k@bookbridge.edu',
        toUserPhone: '9845011223',
        exchangeDate: isoDate(2),
        libraryReturnDate: isoDate(16),
        notes: 'Proposed 14-day exchange window with return to Circulation Desk.',
        peerStatus: 'Pending',
        librarianStatus: 'Pending',
        status: 'Pending Peer Review'
      },
      {
        id: 'EXC-888',
        offeredBookTitle: 'Malgudi Days',
        requestedBookTitle: 'The Hobbit',
        linkedLibraryBookId: 21,
        fromUserId: 'MEM-1001',
        fromUserName: 'Ananya Rao',
        fromUserEmail: 'ananya.r@bookbridge.edu',
        fromUserPhone: '9876543210',
        toUserId: 'MEM-1003',
        toUserName: 'Kavya Menon',
        toUserEmail: 'kavya.m@bookbridge.edu',
        toUserPhone: '9739088776',
        exchangeDate: isoDate(-34),
        libraryReturnDate: isoDate(-20),
        notes: 'Completed swap; library copy checked back in on time.',
        peerStatus: 'Accepted',
        librarianStatus: 'Returned to Library',
        status: 'Returned to Library'
      }
    ];

    const notifications = [
      {
        id: 'NTF-1',
        userId: 'MEM-1001',
        title: 'Overdue Notice: Clean Code',
        message: 'Loan BRW-502 was due on ' + formatDisplayDate(isoDate(-4)) + '. Please return it or submit a renewal request with the Circulation Desk.',
        date: isoDate(-1),
        read: false
      },
      {
        id: 'NTF-2',
        userId: 'MEM-1001',
        title: 'Upcoming Due Date: Atomic Habits',
        message: 'Due in 2 days (' + formatDisplayDate(isoDate(2)) + '). Renewals are open if no exchange hold is placed.',
        date: isoDate(0),
        read: false
      },
      {
        id: 'NTF-3',
        userId: 'MEM-1001',
        title: 'Exchange Return Date Logged',
        message: 'Exchange EXC-901 involving Dune has a mandatory library return date of ' + formatDisplayDate(isoDate(18)) + '.',
        date: isoDate(-2),
        read: true
      },
      {
        id: 'NTF-4',
        userId: 'LIB-2001',
        title: 'Pending Circulation Queue',
        message: '1 borrow request, 1 renewal request (EXC-901), and 1 exchange awaiting desk verification.',
        date: isoDate(0),
        read: false
      }
    ];

    const readingHistory = [
      { userId: 'MEM-1001', bookId: 4, bookTitle: 'Pride and Prejudice', page: 4, totalPages: 6, lastRead: isoDate(-2) },
      { userId: 'MEM-1001', bookId: 81, bookTitle: 'A Brief History of Time', page: 2, totalPages: 6, lastRead: isoDate(-5) },
      { userId: 'MEM-1001', bookId: 15, bookTitle: 'The Time Machine', page: 3, totalPages: 6, lastRead: isoDate(-9) }
    ];

    const contactMessages = [
      {
        id: 'MSG-1',
        name: 'Siddharth Verma',
        email: 'siddharth.v@college.edu',
        subject: 'Renewal Support',
        message: 'Could I extend my exam reference copy of Introduction to Algorithms by 7 extra days?',
        date: isoDate(-3)
      }
    ];

    return {
      books,
      users,
      borrows,
      renewalHistory,
      exchangeListings,
      exchanges,
      notifications,
      readingHistory,
      bookmarks: {
        'MEM-1001_4': [2, 4],
        'MEM-1001_15': [3]
      },
      readingPositions: {
        'MEM-1001_4': 4,
        'MEM-1001_81': 2,
        'MEM-1001_15': 3
      },
      contactMessages,
      currentUserId: null
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.books) && parsed.books.length > 0 && Array.isArray(parsed.users)) {
          return parsed;
        }
      }
    } catch (err) {
      console.warn('Could not load saved BookBridge state:', err);
    }
    const fresh = buildSeedState();
    saveState(fresh);
    return fresh;
  }

  function saveState(nextState = state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch (err) {
      console.warn('LocalStorage write failed:', err);
    }
  }

  function loadReaderPrefs() {
    try {
      const raw = localStorage.getItem(READER_PREF_KEY);
      if (raw) return JSON.parse(raw);
    } catch (err) {}
    return { theme: 'light', fontSize: 18 };
  }

  function saveReaderPrefs() {
    try {
      localStorage.setItem(READER_PREF_KEY, JSON.stringify(readerPrefs));
    } catch (err) {}
  }

  let state = loadState();
  let readerPrefs = loadReaderPrefs();
  let currentAppView = 'dashboard';
  let activeLibrarianTab = 'books';
  let activeExchangeTab = 'browse';

  const publicFilter = { query: '', genre: 'ALL', availability: 'ALL', sort: 'catalog', page: 1, perPage: 20 };
  const appFilter = { query: '', genre: 'ALL', availability: 'ALL', sort: 'catalog', page: 1, perPage: 20 };

  let activeReaderBookId = null;
  let activeReaderPage = 1;
  let activeReaderTotalPages = 6;

  /* --------------------------------------------------------------------------
     TOAST & MODAL HELPERS
  -------------------------------------------------------------------------- */
  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast ${type === 'success' ? 'toast-success' : type === 'error' ? 'toast-error' : ''}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3600);
  }

  function openModal(title, bodyHtml) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    document.getElementById('modal-backdrop').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    document.getElementById('modal-backdrop').hidden = true;
    document.getElementById('modal-body').innerHTML = '';
    if (document.getElementById('reader-overlay').hidden) {
      document.body.style.overflow = '';
    }
  }

  function currentUser() {
    if (!state.currentUserId) return null;
    return state.users.find(u => u.id === state.currentUserId) || null;
  }

  function pushNotification(userId, title, message) {
    state.notifications.unshift({
      id: uid('NTF'),
      userId,
      title,
      message,
      date: isoDate(0),
      read: false
    });
  }

  function notifyStaff(title, message) {
    state.users
      .filter(u => u.role === 'Librarian' || u.role === 'Administrator')
      .forEach(u => pushNotification(u.id, title, message));
  }

  /* --------------------------------------------------------------------------
     SHELL SWITCHING (PUBLIC / AUTH / APP)
  -------------------------------------------------------------------------- */
  function showShell(name) {
    document.getElementById('public-shell').hidden = name !== 'public';
    document.getElementById('auth-shell').hidden = name !== 'auth';
    document.getElementById('app-shell').hidden = name !== 'app';
    if (name === 'public') {
      renderPublicOverview();
      renderPublicGenres();
      renderPublicBooks();
    } else if (name === 'app') {
      const user = currentUser();
      if (!user) {
        showShell('auth');
        return;
      }
      syncSidebarUser(user);
      navigateAppView(currentAppView);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openAuthScreen(mode = 'login') {
    showShell('auth');
    switchAuthTab(mode);
  }

  function switchAuthTab(mode) {
    const isLogin = mode === 'login';
    document.querySelectorAll('[data-auth-tab]').forEach(btn => {
      const active = btn.dataset.authTab === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.getElementById('login-form').hidden = !isLogin;
    document.getElementById('register-form').hidden = isLogin;
    document.getElementById('login-error').textContent = '';
    document.getElementById('register-error').textContent = '';
  }

  function syncSidebarUser(user) {
    document.getElementById('sidebar-avatar').textContent = user.name.charAt(0).toUpperCase();
    document.getElementById('sidebar-user-name').textContent = user.name;
    document.getElementById('sidebar-user-role').textContent = user.role;
    document.getElementById('topbar-user-id').textContent = user.id;

    const isLib = user.role === 'Librarian' || user.role === 'Administrator';
    const isAdmin = user.role === 'Administrator';
    document.getElementById('staff-nav-divider').hidden = !isLib;
    document.getElementById('nav-librarian').hidden = !isLib;
    document.getElementById('nav-admin').hidden = !isAdmin;
    updateNotifBadge();
  }

  function updateNotifBadge() {
    const user = currentUser();
    const badge = document.getElementById('sidebar-notif-count');
    if (!user || !badge) return;
    const unread = state.notifications.filter(n => n.userId === user.id && !n.read).length;
    badge.textContent = String(unread);
    badge.hidden = unread === 0;
  }

  /* --------------------------------------------------------------------------
     SHARED CATALOG FILTERING & CARD RENDERER
  -------------------------------------------------------------------------- */
  function getFilteredBooks(filterObj) {
    const q = filterObj.query.trim().toLowerCase();
    let list = state.books.filter(book => {
      if (filterObj.genre !== 'ALL' && book.genre !== filterObj.genre) return false;
      if (filterObj.availability === 'Available' && book.status !== 'Available') return false;
      if (filterObj.availability === 'Unavailable' && book.status === 'Available') return false;
      if (q) {
        const hay = `${book.title} ${book.author} ${book.genre} ${book.isbn} ${book.callNo}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    switch (filterObj.sort) {
      case 'title-asc': list.sort((a, b) => a.title.localeCompare(b.title)); break;
      case 'title-desc': list.sort((a, b) => b.title.localeCompare(a.title)); break;
      case 'author-asc': list.sort((a, b) => a.author.localeCompare(b.author)); break;
      case 'year-desc': list.sort((a, b) => b.year - a.year); break;
      case 'year-asc': list.sort((a, b) => a.year - b.year); break;
      default: list.sort((a, b) => a.id - b.id);
    }
    return list;
  }

  function statusClass(status) {
    if (status === 'Available') return 'status-available';
    if (status === 'Pending Approval' || status === 'Reserved for Exchange') return 'status-pending';
    return 'status-borrowed';
  }

  function renderBookCardHtml(book) {
    const sClass = statusClass(book.status);
    const canBorrow = book.status === 'Available';
    return `
      <article class="book-card">
        <div class="book-cover-wrap" data-book-action="details" data-book-id="${book.id}" role="button" tabindex="0" aria-label="View details for ${escapeHtml(book.title)}">
          ${generateBookCoverSVG(book)}
        </div>
        <div class="book-card-body">
          <div class="book-meta-line">
            <span>${escapeHtml(book.genre)}</span>
            <span aria-hidden="true">·</span>
            <span class="tabular-nums">${escapeHtml(formatYear(book.year))}</span>
          </div>
          <h3 class="book-title">${escapeHtml(book.title)}</h3>
          <p class="book-author">${escapeHtml(book.author)}</p>
          <p class="book-desc">${escapeHtml(book.description)}</p>
          <div class="book-status-row">
            <span class="${sClass}">${escapeHtml(book.status)}</span>
            <span class="status-id">#${String(book.id).padStart(3, '0')}</span>
          </div>
        </div>
        <div class="book-actions-grid">
          <button type="button" class="btn btn-primary btn-sm" data-book-action="read" data-book-id="${book.id}">Read Online</button>
          <button type="button" class="btn btn-secondary btn-sm" data-book-action="details" data-book-id="${book.id}">View Details</button>
          <button type="button" class="btn ${canBorrow ? 'btn-secondary' : 'btn-ghost'} btn-sm" data-book-action="borrow" data-book-id="${book.id}" ${canBorrow ? '' : 'disabled'}>
            ${canBorrow ? 'Borrow' : 'Unavailable'}
          </button>
          <button type="button" class="btn btn-purple btn-sm" data-book-action="exchange" data-book-id="${book.id}">Exchange</button>
        </div>
      </article>`;
  }

  function renderPaginationHtml(totalItems, filterObj, prefix) {
    if (totalItems === 0) return '';
    const showingAll = filterObj.perPage >= totalItems;
    const totalPages = showingAll ? 1 : Math.ceil(totalItems / filterObj.perPage);
    const startIdx = (filterObj.page - 1) * filterObj.perPage + 1;
    const endIdx = Math.min(totalItems, filterObj.page * filterObj.perPage);

    let btns = '';
    if (!showingAll && totalPages > 1) {
      btns += `<button type="button" class="page-btn" data-pg-prefix="${prefix}" data-pg="${filterObj.page - 1}" ${filterObj.page <= 1 ? 'disabled' : ''}>Prev</button>`;
      for (let i = 1; i <= totalPages; i++) {
        btns += `<button type="button" class="page-btn ${i === filterObj.page ? 'active' : ''}" data-pg-prefix="${prefix}" data-pg="${i}">${i}</button>`;
      }
      btns += `<button type="button" class="page-btn" data-pg-prefix="${prefix}" data-pg="${filterObj.page + 1}" ${filterObj.page >= totalPages ? 'disabled' : ''}>Next</button>`;
    }

    const toggleAllBtn = totalItems > 20
      ? `<button type="button" class="page-btn" data-pg-prefix="${prefix}" data-pg-toggle="all">${showingAll ? 'Show 20 / page' : `Show All ${totalItems}`}</button>`
      : '';

    return `
      <span class="pagination-info tabular-nums">Showing ${showingAll ? `1–${totalItems}` : `${startIdx}–${endIdx}`} of ${totalItems} books</span>
      <div class="pagination-controls">${btns}${toggleAllBtn}</div>`;
  }

  /* --------------------------------------------------------------------------
     PUBLIC HOME PAGE RENDERING
  -------------------------------------------------------------------------- */
  function renderPublicOverview() {
    document.getElementById('home-stat-total').textContent = String(state.books.length);
    document.getElementById('home-stat-available').textContent = String(state.books.filter(b => b.status === 'Available').length);
    document.getElementById('home-stat-exchanges').textContent = String(state.exchanges.filter(e => e.status !== 'Returned to Library' && e.status !== 'Rejected').length);
    document.getElementById('footer-year').textContent = String(new Date().getFullYear());
  }

  function renderPublicGenres() {
    const grid = document.getElementById('public-genre-grid');
    if (!grid) return;
    grid.innerHTML = GENRES.map((genre, i) => {
      const count = state.books.filter(b => b.genre === genre).length;
      return `
        <button type="button" class="genre-tile ${publicFilter.genre === genre ? 'active' : ''}" data-public-genre="${escapeHtml(genre)}">
          <span class="genre-tile-num">${String(i + 1).padStart(2, '0')}</span>
          <span class="genre-tile-name">${escapeHtml(genre)}</span>
          <span class="genre-tile-count tabular-nums">${count} volumes</span>
        </button>`;
    }).join('');

    const select = document.getElementById('public-genre-filter');
    if (select && select.options.length <= 1) {
      GENRES.forEach(g => {
        const opt = document.createElement('option');
        opt.value = g;
        opt.textContent = g;
        select.appendChild(opt);
      });
    }
    if (select) select.value = publicFilter.genre;
  }

  function renderPublicBooks() {
    const list = getFilteredBooks(publicFilter);
    const total = list.length;
    const maxPage = Math.max(1, Math.ceil(total / publicFilter.perPage));
    if (publicFilter.page > maxPage) publicFilter.page = maxPage;

    const start = (publicFilter.page - 1) * publicFilter.perPage;
    const slice = list.slice(start, start + publicFilter.perPage);

    document.getElementById('public-catalog-count').textContent = `Showing ${total} of ${state.books.length} catalog volumes.`;

    const grid = document.getElementById('public-books-grid');
    if (slice.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><h3>No matching books found</h3><p>Try clearing your search or selecting another genre.</p></div>`;
    } else {
      grid.innerHTML = slice.map(renderBookCardHtml).join('');
    }
    document.getElementById('public-pagination').innerHTML = renderPaginationHtml(total, publicFilter, 'public');
  }

  /* --------------------------------------------------------------------------
     BOOK DETAILS, BORROW, RENEWAL & EXCHANGE MODALS
  -------------------------------------------------------------------------- */
  function openBookDetailsModal(bookId) {
    const book = state.books.find(b => b.id === Number(bookId));
    if (!book) return;
    const activeLoan = state.borrows.find(br => br.bookId === book.id && br.status !== 'Returned' && br.status !== 'Rejected');
    const canBorrow = book.status === 'Available';

    const loanHtml = activeLoan ? `
      <div class="info-banner" style="margin:14px 0 0;">
        <strong>Circulation Status:</strong> ${escapeHtml(activeLoan.status)} · Borrower: ${escapeHtml(activeLoan.userName)} (${escapeHtml(activeLoan.userId)}) · Due: <span class="tabular-nums">${formatDisplayDate(activeLoan.dueDate)}</span>
        ${activeLoan.linkedExchangeId ? `<br><strong>Linked Exchange (${escapeHtml(activeLoan.linkedExchangeId)}):</strong> Mandatory Library Return Date is <span class="tabular-nums">${formatDisplayDate(activeLoan.libraryReturnDate)}</span>.` : ''}
      </div>` : '';

    const html = `
      <div class="detail-split">
        <div class="detail-cover">${generateBookCoverSVG(book)}</div>
        <div>
          <p style="margin:0 0 4px;font-size:0.8rem;color:var(--purple-700);font-weight:600;">${escapeHtml(book.genre)}</p>
          <h3 style="margin:0;font-family:var(--font-display);font-size:1.55rem;line-height:1.2;">${escapeHtml(book.title)}</h3>
          <p style="margin:6px 0 12px;color:var(--ink-secondary);font-weight:500;">by ${escapeHtml(book.author)}</p>
          <p style="margin:0;font-size:0.9rem;line-height:1.65;color:var(--ink-secondary);">${escapeHtml(book.description)}</p>
          <dl class="detail-dl">
            <div><dt>Publication Year</dt><dd class="tabular-nums">${escapeHtml(formatYear(book.year))}</dd></div>
            <div><dt>Catalog Status</dt><dd class="${statusClass(book.status)}">${escapeHtml(book.status)}</dd></div>
            <div><dt>ISBN</dt><dd class="tabular-nums">${escapeHtml(book.isbn)}</dd></div>
            <div><dt>Shelf Call Number</dt><dd class="tabular-nums">${escapeHtml(book.callNo)}</dd></div>
            <div><dt>Length</dt><dd class="tabular-nums">${book.pages} pages</dd></div>
            <div><dt>Reading Access</dt><dd>${book.publicDomain ? 'Public Domain Excerpt' : 'Authorized Preview'}</dd></div>
          </dl>
          <p style="margin:0;font-size:0.8rem;color:var(--ink-muted);">
            Official reading source: <a href="${escapeHtml(book.sourceUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--blue-700);text-decoration:underline;">${book.publicDomain ? 'Project Gutenberg / Public Archive' : 'Open Library Reference'}</a>
          </p>
          ${loanHtml}
        </div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" data-modal-book-action="read" data-book-id="${book.id}">Read Online</button>
        <button type="button" class="btn btn-secondary" data-modal-book-action="borrow" data-book-id="${book.id}" ${canBorrow ? '' : 'disabled'}>${canBorrow ? 'Borrow Book' : 'Currently Unavailable'}</button>
        <button type="button" class="btn btn-purple" data-modal-book-action="exchange" data-book-id="${book.id}">Propose Exchange</button>
      </div>`;
    openModal('Book Details', html);
  }

  function requireAuth(promptMsg) {
    const user = currentUser();
    if (!user) {
      showToast(promptMsg || 'Please sign in to continue.');
      closeModal();
      openAuthScreen('login');
      return null;
    }
    return user;
  }

  function openBorrowModal(bookId) {
    const user = requireAuth('Sign in to borrow books from BookBridge.');
    if (!user) return;
    const book = state.books.find(b => b.id === Number(bookId));
    if (!book || book.status !== 'Available') {
      showToast('This book is currently unavailable for borrowing.', 'error');
      return;
    }

    const html = `
      <form id="borrow-submit-form" data-book-id="${book.id}">
        <p style="margin:0 0 14px;font-size:0.875rem;color:var(--ink-secondary);">
          Confirm your borrower details and loan duration for <strong>${escapeHtml(book.title)}</strong> by ${escapeHtml(book.author)}.
        </p>
        <dl class="detail-dl" style="margin-top:0;">
          <div><dt>Full Name</dt><dd>${escapeHtml(user.name)}</dd></div>
          <div><dt>User ID</dt><dd class="tabular-nums">${escapeHtml(user.id)}</dd></div>
          <div><dt>Email</dt><dd>${escapeHtml(user.email)}</dd></div>
          <div><dt>Phone</dt><dd class="tabular-nums">${escapeHtml(user.phone)}</dd></div>
        </dl>
        <div class="form-row-2">
          <div class="field">
            <label for="borrow-days">Loan Duration</label>
            <select id="borrow-days">
              <option value="14" selected>14 days (Standard)</option>
              <option value="21">21 days (Extended Academic)</option>
            </select>
          </div>
          <div class="field">
            <label for="borrow-due-preview">Calculated Due / Return Date</label>
            <input type="text" id="borrow-due-preview" class="tabular-nums" value="${isoDate(14)}" readonly />
          </div>
        </div>
        <p class="info-banner" style="margin:6px 0 0;">
          Borrow requests go to the Librarian Desk for approval. Up to <strong>2 renewals</strong> are permitted if no exchange return deadline conflicts.
        </p>
        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn btn-primary">Submit Borrow Request</button>
        </div>
      </form>`;
    openModal('Borrow Book Request', html);

    const daysSel = document.getElementById('borrow-days');
    const dueInput = document.getElementById('borrow-due-preview');
    daysSel.addEventListener('change', () => {
      dueInput.value = isoDate(Number(daysSel.value));
    });
    document.getElementById('borrow-submit-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const days = Number(daysSel.value);
      const due = isoDate(days);
      const newBorrow = {
        id: uid('BRW'),
        bookId: book.id,
        bookTitle: book.title,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        userPhone: user.phone,
        borrowDate: isoDate(0),
        dueDate: due,
        returnDate: null,
        libraryReturnDate: due,
        renewalCount: 0,
        maxRenewals: 2,
        renewalStatus: 'Eligible',
        linkedExchangeId: null,
        status: 'Pending Approval',
        approvedBy: null
      };
      state.borrows.unshift(newBorrow);
      book.status = 'Pending Approval';
      pushNotification(user.id, 'Borrow Request Submitted', `Request ${newBorrow.id} for "${book.title}" is pending Librarian approval. Scheduled due date: ${formatDisplayDate(due)}.`);
      notifyStaff('New Borrow Request', `${user.name} (${user.id}) requested "${book.title}" due ${formatDisplayDate(due)}.`);
      saveState();
      closeModal();
      showToast(`Borrow request submitted for "${book.title}".`, 'success');
      refreshCurrentView();
    });
  }

  function openRenewalModal(borrowId) {
    const user = requireAuth();
    if (!user) return;
    const br = state.borrows.find(x => x.id === borrowId);
    if (!br) return;
    const linkedEx = br.linkedExchangeId ? state.exchanges.find(ex => ex.id === br.linkedExchangeId) : null;
    const baseDate = daysBetweenToday(br.dueDate) < 0 ? isoDate(0) : br.dueDate;
    const proposedDate = addDaysToISO(baseDate, 14);

    const html = `
      <form id="renewal-submit-form">
        <p style="margin:0 0 12px;font-size:0.875rem;color:var(--ink-secondary);">
          Request a renewal extension for <strong>${escapeHtml(br.bookTitle)}</strong> (${escapeHtml(br.id)}). Complete borrower details and library return date are logged for verification.
        </p>
        <dl class="detail-dl" style="margin-top:0;">
          <div><dt>Borrower Full Name</dt><dd>${escapeHtml(br.userName)}</dd></div>
          <div><dt>User ID</dt><dd class="tabular-nums">${escapeHtml(br.userId)}</dd></div>
          <div><dt>Email Address</dt><dd>${escapeHtml(br.userEmail)}</dd></div>
          <div><dt>Phone Number</dt><dd class="tabular-nums">${escapeHtml(br.userPhone)}</dd></div>
          <div><dt>Original Borrow Date</dt><dd class="tabular-nums">${formatDisplayDate(br.borrowDate)}</dd></div>
          <div><dt>Current Due Date</dt><dd class="tabular-nums">${formatDisplayDate(br.dueDate)}</dd></div>
          <div><dt>Renewals Used</dt><dd class="tabular-nums">${br.renewalCount} of ${br.maxRenewals}</dd></div>
          <div><dt>Linked Exchange</dt><dd class="tabular-nums">${br.linkedExchangeId ? escapeHtml(br.linkedExchangeId) : 'None'}</dd></div>
        </dl>

        ${linkedEx ? `
          <div class="alert-banner" style="background:var(--purple-50);border-color:var(--purple-100);color:var(--purple-700);">
            <span><strong>Exchange Return Obligation:</strong> This book is part of exchange <strong>${escapeHtml(linkedEx.id)}</strong> between ${escapeHtml(linkedEx.fromUserName)} and ${escapeHtml(linkedEx.toUserName)}. Updating renewal will coordinate a mandatory return date to the central library desk.</span>
          </div>` : ''}

        <div class="form-row-2">
          <div class="field">
            <label for="renew-new-due">Requested New Due Date (+14 days)</label>
            <input type="date" id="renew-new-due" class="tabular-nums" value="${proposedDate}" min="${addDaysToISO(isoDate(0), 1)}" required />
          </div>
          <div class="field">
            <label for="renew-lib-return">Mandatory Library Return Date</label>
            <input type="date" id="renew-lib-return" class="tabular-nums" value="${proposedDate}" min="${addDaysToISO(isoDate(0), 1)}" required />
          </div>
        </div>

        <div class="field">
          <label for="renew-reason">Reason for Renewal</label>
          <select id="renew-reason">
            <option value="Continuing coursework / project study">Continuing coursework / project study</option>
            <option value="Preparing seminar presentation chapters">Preparing seminar presentation chapters</option>
            <option value="Coordinating exchanged copy return with partner">Coordinating exchanged copy return with partner</option>
            <option value="Additional reading time required">Additional reading time required</option>
          </select>
        </div>

        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn btn-primary">Submit Renewal Request</button>
        </div>
      </form>`;
    openModal('Renew Book & Verify Library Return Date', html);

    const newDueEl = document.getElementById('renew-new-due');
    const libRetEl = document.getElementById('renew-lib-return');
    newDueEl.addEventListener('change', () => { libRetEl.value = newDueEl.value; });

    document.getElementById('renewal-submit-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const newDue = newDueEl.value;
      const libReturn = libRetEl.value;
      const reason = document.getElementById('renew-reason').value;
      br.renewalStatus = 'Pending Approval';
      br.requestedNewDueDate = newDue;
      br.renewalReason = reason;
      br.libraryReturnDate = libReturn;

      state.renewalHistory.unshift({
        id: uid('REN'),
        borrowId: br.id,
        bookId: br.bookId,
        bookTitle: br.bookTitle,
        userId: br.userId,
        userName: br.userName,
        userEmail: br.userEmail,
        userPhone: br.userPhone,
        oldDueDate: br.dueDate,
        newDueDate: newDue,
        libraryReturnDate: libReturn,
        reason,
        exchangeRef: br.linkedExchangeId || '—',
        status: 'Pending Approval',
        processedBy: 'Awaiting Librarian',
        processedDate: isoDate(0)
      });

      pushNotification(user.id, 'Renewal Request Sent', `Renewal requested for "${br.bookTitle}" until ${formatDisplayDate(newDue)} (Library return date: ${formatDisplayDate(libReturn)}).`);
      notifyStaff('Renewal Approval Needed', `${br.userName} (${br.userId}) requested renewal for "${br.bookTitle}" to ${formatDisplayDate(newDue)}.`);
      saveState();
      closeModal();
      showToast('Renewal request submitted to Librarian Desk.', 'success');
      refreshCurrentView();
    });
  }

  function openExchangeModal(preselectedBookId = null, preselectedListingId = null) {
    const user = requireAuth('Sign in to propose a book exchange.');
    if (!user) return;
    const targetBook = preselectedBookId ? state.books.find(b => b.id === Number(preselectedBookId)) : null;
    const targetListing = preselectedListingId ? state.exchangeListings.find(l => l.id === preselectedListingId) : null;
    const myListings = state.exchangeListings.filter(l => l.ownerId === user.id && l.status === 'Available');
    const otherUsers = state.users.filter(u => u.id !== user.id && u.role === 'Member');
    const defaultPartner = targetListing
      ? state.users.find(u => u.id === targetListing.ownerId)
      : otherUsers[0];

    const requestedTitle = targetListing ? targetListing.title : (targetBook ? targetBook.title : '');
    const html = `
      <form id="exchange-request-form">
        <p style="margin:0 0 12px;font-size:0.875rem;color:var(--ink-secondary);">
          Propose a peer-to-peer exchange. Every exchange involving a library-held copy requires an explicit <strong>Return Date to Library</strong>.
        </p>
        <dl class="detail-dl" style="margin-top:0;">
          <div><dt>Your Name</dt><dd>${escapeHtml(user.name)}</dd></div>
          <div><dt>Your User ID</dt><dd class="tabular-nums">${escapeHtml(user.id)}</dd></div>
          <div><dt>Your Email</dt><dd>${escapeHtml(user.email)}</dd></div>
          <div><dt>Your Phone</dt><dd class="tabular-nums">${escapeHtml(user.phone)}</dd></div>
        </dl>

        <div class="form-row-2">
          <div class="field">
            <label for="exc-offered">Book You Offer</label>
            ${myListings.length > 0
              ? `<select id="exc-offered">${myListings.map(l => `<option value="${escapeHtml(l.title)}">${escapeHtml(l.title)} (${escapeHtml(l.condition)})</option>`).join('')}</select>`
              : `<input type="text" id="exc-offered" required placeholder="Enter title you are offering" />`}
          </div>
          <div class="field">
            <label for="exc-requested">Book You Request</label>
            <input type="text" id="exc-requested" required value="${escapeHtml(requestedTitle)}" placeholder="Enter title to receive" />
          </div>
        </div>

        <div class="field">
          <label for="exc-partner">Exchange Partner</label>
          <select id="exc-partner" required>
            ${otherUsers.map(u => `<option value="${escapeHtml(u.id)}" ${defaultPartner && defaultPartner.id === u.id ? 'selected' : ''}>${escapeHtml(u.name)} (${escapeHtml(u.id)} · ${escapeHtml(u.phone)})</option>`).join('')}
          </select>
        </div>

        <div class="form-row-2">
          <div class="field">
            <label for="exc-date">Exchange Handover Date</label>
            <input type="date" id="exc-date" class="tabular-nums" value="${isoDate(2)}" min="${isoDate(0)}" required />
          </div>
          <div class="field">
            <label for="exc-lib-return">Mandatory Return Date to Library</label>
            <input type="date" id="exc-lib-return" class="tabular-nums" value="${isoDate(16)}" min="${isoDate(1)}" required />
          </div>
        </div>

        <div class="field">
          <label for="exc-notes">Handover Notes &amp; Conditions</label>
          <textarea id="exc-notes" rows="2" placeholder="Meeting spot (e.g. Library Main Lobby) and copy condition note..."></textarea>
        </div>

        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn btn-purple">Send Exchange Request</button>
        </div>
      </form>`;
    openModal('Send Book Exchange Request', html);

    const exDateEl = document.getElementById('exc-date');
    const retDateEl = document.getElementById('exc-lib-return');
    exDateEl.addEventListener('change', () => {
      if (exDateEl.value) retDateEl.value = addDaysToISO(exDateEl.value, 14);
    });

    document.getElementById('exchange-request-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const partnerId = document.getElementById('exc-partner').value;
      const partner = state.users.find(u => u.id === partnerId);
      const offeredTitle = document.getElementById('exc-offered').value.trim();
      const reqTitle = document.getElementById('exc-requested').value.trim();
      if (!offeredTitle || !reqTitle || !partner) {
        showToast('Please fill all exchange fields.', 'error');
        return;
      }

      const newEx = {
        id: uid('EXC'),
        offeredBookTitle: offeredTitle,
        requestedBookTitle: reqTitle,
        linkedLibraryBookId: targetBook ? targetBook.id : null,
        fromUserId: user.id,
        fromUserName: user.name,
        fromUserEmail: user.email,
        fromUserPhone: user.phone,
        toUserId: partner.id,
        toUserName: partner.name,
        toUserEmail: partner.email,
        toUserPhone: partner.phone,
        exchangeDate: exDateEl.value,
        libraryReturnDate: retDateEl.value,
        notes: document.getElementById('exc-notes').value.trim() || 'Handover scheduled at Central Library Desk.',
        peerStatus: 'Pending',
        librarianStatus: 'Pending',
        status: 'Pending Peer Review'
      };
      state.exchanges.unshift(newEx);

      // Cross-link active loan if exchanging a currently borrowed library book
      if (targetBook) {
        const linkedBorrow = state.borrows.find(b => b.bookId === targetBook.id && b.userId === user.id && b.status === 'Borrowed');
        if (linkedBorrow) {
          linkedBorrow.linkedExchangeId = newEx.id;
          linkedBorrow.libraryReturnDate = newEx.libraryReturnDate;
        }
      }

      pushNotification(partner.id, 'New Exchange Request', `${user.name} wants to swap "${offeredTitle}" for "${reqTitle}". Return to library by ${formatDisplayDate(newEx.libraryReturnDate)}.`);
      pushNotification(user.id, 'Exchange Proposal Sent', `Sent exchange ${newEx.id} to ${partner.name}. Library return date set to ${formatDisplayDate(newEx.libraryReturnDate)}.`);
      saveState();
      closeModal();
      showToast(`Exchange request ${newEx.id} sent to ${partner.name}.`, 'success');
      refreshCurrentView();
    });
  }

  function openExchangeDetailsModal(exId) {
    const ex = state.exchanges.find(x => x.id === exId);
    if (!ex) return;
    const html = `
      <dl class="detail-dl" style="margin-top:0;">
        <div><dt>Exchange ID</dt><dd class="tabular-nums">${escapeHtml(ex.id)}</dd></div>
        <div><dt>Overall Status</dt><dd class="${ex.status === 'Returned to Library' ? 'status-available' : 'status-pending'}">${escapeHtml(ex.status)}</dd></div>
        <div><dt>Offered Book</dt><dd>${escapeHtml(ex.offeredBookTitle)}</dd></div>
        <div><dt>Requested Book</dt><dd>${escapeHtml(ex.requestedBookTitle)}</dd></div>
        <div><dt>Exchange Handover Date</dt><dd class="tabular-nums">${formatDisplayDate(ex.exchangeDate)}</dd></div>
        <div><dt>Mandatory Return Date to Library</dt><dd class="tabular-nums" style="color:var(--purple-700);font-weight:700;">${formatDisplayDate(ex.libraryReturnDate)}</dd></div>
        <div><dt>Initiated By</dt><dd>${escapeHtml(ex.fromUserName)} (${escapeHtml(ex.fromUserId)})<span class="table-sub">${escapeHtml(ex.fromUserEmail)} · ${escapeHtml(ex.fromUserPhone)}</span></dd></div>
        <div><dt>Exchange Partner</dt><dd>${escapeHtml(ex.toUserName)} (${escapeHtml(ex.toUserId)})<span class="table-sub">${escapeHtml(ex.toUserEmail)} · ${escapeHtml(ex.toUserPhone)}</span></dd></div>
        <div><dt>Peer Decision</dt><dd>${escapeHtml(ex.peerStatus)}</dd></div>
        <div><dt>Librarian Approval</dt><dd>${escapeHtml(ex.librarianStatus)}</dd></div>
      </dl>
      <p style="margin:0;font-size:0.875rem;color:var(--ink-secondary);"><strong>Handover Notes:</strong> ${escapeHtml(ex.notes)}</p>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" data-action="close-modal">Close</button>
      </div>`;
    openModal('Exchange Details & Return Schedule', html);
  }

  /* --------------------------------------------------------------------------
     DIGITAL READING MODE
  -------------------------------------------------------------------------- */
  function buildReaderPages(book) {
    const excerpt = PUBLIC_DOMAIN_EXCERPTS[book.title] || null;
    const pages = [
      {
        label: 'Title & Edition Notes',
        heading: book.title,
        paragraphs: [
          `By ${book.author} · Published ${formatYear(book.year)} · ${book.genre}`,
          book.description,
          `Catalog Reference: ${book.callNo} · ISBN: ${book.isbn} · Approximately ${book.pages} pages in the complete print edition.`,
          book.publicDomain
            ? 'Rights Status: This classic work is in the public domain. Opening text excerpt is displayed below alongside a verified direct link to the complete edition.'
            : 'Rights Status: Protected work. BookBridge displays an authorized editorial study preview and links directly to legitimate library catalogs with no unauthorized PDF downloads.'
        ]
      },
      {
        label: excerpt ? 'Chapter I · Public Domain Opening' : 'Chapter I · Editorial Context',
        heading: excerpt ? 'Opening Passage' : `Introducing ${book.title}`,
        paragraphs: excerpt
          ? excerpt
          : [
              `${book.author}’s "${book.title}" stands as an influential title in the ${book.genre} collection at BookBridge. First released in ${formatYear(book.year)}, it continues to invite readers to reflect on the human questions at the center of its narrative.`,
              'This structured reading preview helps you inspect key themes, vocabulary, and chapter structure before placing a physical borrow request or joining a reader exchange.'
            ]
      },
      {
        label: 'Section 02 · Themes & Structure',
        heading: 'Core Ideas to Explore',
        paragraphs: [
          `Throughout ${book.title}, readers notice careful pacing and purposeful structure typical of notable ${book.genre} works. Pay attention to how the opening premises establish expectations that evolve steadily across each section.`,
          'When reading for coursework or a book club exchange, consider keeping short page bookmarks on passages that capture turning points, recurring motifs, or key technical definitions.'
        ]
      },
      {
        label: 'Section 03 · Reader Study Guide',
        heading: 'Questions for Reflection',
        paragraphs: [
          `1. What central conflict or question drives "${book.title}" from its opening pages?`,
          `2. How does ${book.author} shape tone and perspective to suit the traditions of ${book.genre}?`,
          '3. Which ideas in this volume connect most strongly to other titles inside the BookBridge catalog?'
        ]
      },
      {
        label: 'Section 04 · Borrow & Exchange Notes',
        heading: 'Circulation & Renewal Reminder',
        paragraphs: [
          'If you wish to study the full printed edition, submit a Borrow Request from the catalog card. Standard loans run 14 days and may be renewed up to 2 times through the Renewal panel.',
          'Remember: if you exchange a library-held book with another registered member, both users must honor the recorded Mandatory Return Date to the Central Library Desk.'
        ]
      },
      {
        label: 'Section 05 · Legitimate Full-Text Source',
        heading: 'Continue Reading Legally',
        paragraphs: [
          book.publicDomain
            ? 'You can access the complete legal public-domain transcription via Project Gutenberg or open archive repositories using the verified link below.'
            : 'Because this title remains under copyright protection, please borrow a physical/digital copy from your local public library or preview the authorized edition via Open Library.',
          'Thank you for supporting authors, translators, and public digital libraries.'
        ]
      }
    ];
    return pages;
  }

  function getReaderUserKey() {
    const u = currentUser();
    return `${u ? u.id : 'GUEST'}_${activeReaderBookId}`;
  }

  function openReader(bookId) {
    const book = state.books.find(b => b.id === Number(bookId));
    if (!book) return;
    closeModal();
    activeReaderBookId = book.id;
    const pages = buildReaderPages(book);
    activeReaderTotalPages = pages.length;

    const savedPos = state.readingPositions[getReaderUserKey()] || 1;
    activeReaderPage = Math.min(Math.max(1, savedPos), activeReaderTotalPages);

    document.getElementById('reader-book-title').textContent = book.title;
    document.getElementById('reader-book-author').textContent = book.author;
    document.getElementById('reader-overlay').hidden = false;
    document.getElementById('reader-bookmarks-drawer').hidden = true;
    document.body.style.overflow = 'hidden';

    applyReaderPrefs();
    renderReaderPage();
    recordReadingHistory(book, activeReaderPage, activeReaderTotalPages);
  }

  function applyReaderPrefs() {
    const overlay = document.getElementById('reader-overlay');
    overlay.classList.remove('theme-light', 'theme-sepia', 'theme-dark');
    overlay.classList.add(`theme-${readerPrefs.theme}`);
    document.querySelectorAll('[data-reader-theme]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.readerTheme === readerPrefs.theme);
    });
    document.getElementById('reader-page-content').style.fontSize = `${readerPrefs.fontSize}px`;
    document.getElementById('reader-font-val').textContent = `${readerPrefs.fontSize}px`;
  }

  function renderReaderPage() {
    const book = state.books.find(b => b.id === activeReaderBookId);
    if (!book) return;
    const pages = buildReaderPages(book);
    const pg = pages[activeReaderPage - 1];
    const pct = Math.round((activeReaderPage / activeReaderTotalPages) * 100);

    document.getElementById('reader-page-content').innerHTML = `
      <p class="reader-chapter-label">${escapeHtml(pg.label)}</p>
      <h2>${escapeHtml(pg.heading)}</h2>
      ${pg.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('')}
      <div class="reader-source-note">
        ${book.publicDomain
          ? `Legal public-domain access: <a href="${escapeHtml(book.sourceUrl)}" target="_blank" rel="noopener noreferrer">Open full public-domain edition</a>.`
          : `Authorized library reference: <a href="${escapeHtml(book.sourceUrl)}" target="_blank" rel="noopener noreferrer">View preview &amp; availability on Open Library</a>.`}
      </div>`;

    document.getElementById('reader-page-num').textContent = String(activeReaderPage);
    document.getElementById('reader-page-total').textContent = String(activeReaderTotalPages);
    document.getElementById('reader-progress-pct').textContent = `${pct}%`;
    document.getElementById('reader-progress-fill').style.width = `${pct}%`;
    document.getElementById('reader-prev-btn').disabled = activeReaderPage <= 1;
    document.getElementById('reader-next-btn').disabled = activeReaderPage >= activeReaderTotalPages;

    const bmKey = getReaderUserKey();
    const list = state.bookmarks[bmKey] || [];
    const marked = list.includes(activeReaderPage);
    document.getElementById('reader-bookmark-btn').classList.toggle('active', marked);
    document.getElementById('reader-bookmark-label').textContent = marked ? 'Bookmarked' : 'Bookmark';

    state.readingPositions[bmKey] = activeReaderPage;
    recordReadingHistory(book, activeReaderPage, activeReaderTotalPages);
    saveState();
    renderBookmarksDrawer();
  }

  function recordReadingHistory(book, page, totalPages) {
    const user = currentUser();
    if (!user) return;
    const idx = state.readingHistory.findIndex(h => h.userId === user.id && h.bookId === book.id);
    const entry = { userId: user.id, bookId: book.id, bookTitle: book.title, page, totalPages, lastRead: isoDate(0) };
    if (idx >= 0) state.readingHistory.splice(idx, 1);
    state.readingHistory.unshift(entry);
  }

  function renderBookmarksDrawer() {
    const bmKey = getReaderUserKey();
    const list = (state.bookmarks[bmKey] || []).slice().sort((a, b) => a - b);
    const el = document.getElementById('reader-bookmarks-items');
    if (list.length === 0) {
      el.innerHTML = `<p style="font-size:0.8125rem;color:var(--r-muted);font-family:var(--font-sans);">No bookmarks saved for this title yet.</p>`;
      return;
    }
    el.innerHTML = list.map(p => `
      <div class="bm-item">
        <button type="button" class="reader-btn" data-jump-bm="${p}">Page ${p}</button>
        <button type="button" class="reader-btn reader-btn-sq" data-del-bm="${p}" aria-label="Remove bookmark">×</button>
      </div>`).join('');
  }

  function closeReader() {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    document.getElementById('reader-overlay').hidden = true;
    document.body.style.overflow = '';
    activeReaderBookId = null;
    if (!document.getElementById('app-shell').hidden) refreshCurrentView();
  }

  /* --------------------------------------------------------------------------
     DASHBOARD VIEWS & ROLE GATING
  -------------------------------------------------------------------------- */
  const VIEW_TITLES = {
    dashboard: 'Dashboard',
    books: 'All Books',
    genres: 'Genres',
    'reader-list': 'Read Online',
    borrowed: 'My Borrowed Books',
    exchange: 'Book Exchange',
    renewal: 'Renewal Center',
    notifications: 'Notifications',
    profile: 'My Profile',
    librarian: 'Librarian Desk',
    admin: 'Admin Console'
  };

  function navigateAppView(view) {
    const user = currentUser();
    if (!user) return openAuthScreen('login');

    // Strict role gating
    if (view === 'librarian' && user.role !== 'Librarian' && user.role !== 'Administrator') {
      showToast('Access denied: Librarian or Administrator role required.', 'error');
      view = 'dashboard';
    }
    if (view === 'admin' && user.role !== 'Administrator') {
      showToast('Access denied: Administrator role required.', 'error');
      view = 'dashboard';
    }

    currentAppView = view;
    document.getElementById('topbar-view-title').textContent = VIEW_TITLES[view] || 'Dashboard';
    document.querySelectorAll('[data-app-view]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.appView === view);
    });
    closeMobileSidebar();
    refreshCurrentView();
  }

  function refreshCurrentView() {
    updateNotifBadge();
    const vp = document.getElementById('app-viewport');
    if (!vp) return;
    switch (currentAppView) {
      case 'dashboard': renderDashboardView(vp); break;
      case 'books': renderAllBooksView(vp); break;
      case 'genres': renderGenresView(vp); break;
      case 'reader-list': renderReaderListView(vp); break;
      case 'borrowed': renderBorrowedView(vp); break;
      case 'exchange': renderExchangeView(vp); break;
      case 'renewal': renderRenewalView(vp); break;
      case 'notifications': renderNotificationsView(vp); break;
      case 'profile': renderProfileView(vp); break;
      case 'librarian': renderLibrarianView(vp); break;
      case 'admin': renderAdminView(vp); break;
      default: renderDashboardView(vp);
    }
  }

  function renderDashboardView(vp) {
    const user = currentUser();
    const totalBooks = state.books.length;
    const availBooks = state.books.filter(b => b.status === 'Available').length;
    const myActiveBorrows = state.borrows.filter(b => b.userId === user.id && b.status !== 'Returned' && b.status !== 'Rejected');
    const myOverdue = myActiveBorrows.filter(b => b.status === 'Borrowed' && daysBetweenToday(b.dueDate) < 0);
    const myExchanges = state.exchanges.filter(e => (e.fromUserId === user.id || e.toUserId === user.id) && e.status !== 'Returned to Library' && e.status !== 'Rejected');
    const upcomingRenewals = myActiveBorrows
      .slice()
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      .slice(0, 4);
    const recentBooks = state.books.slice().sort((a, b) => b.id - a.id).slice(0, 4);
    const history = state.readingHistory.filter(h => h.userId === user.id).slice(0, 5);

    vp.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">Welcome back, ${escapeHtml(user.name)}</h1>
          <p class="view-subtitle">${escapeHtml(user.role)} · ID ${escapeHtml(user.id)} · Central Digital Library Overview</p>
        </div>
        <div class="action-row">
          <button type="button" class="btn btn-primary btn-sm" data-goto-view="books">Browse All Books</button>
          <button type="button" class="btn btn-purple btn-sm" data-goto-view="exchange">Book Exchange</button>
        </div>
      </div>

      ${myOverdue.length > 0 ? `
        <div class="alert-banner">
          <span><strong>Overdue Alert:</strong> You have ${myOverdue.length} overdue book${myOverdue.length > 1 ? 's' : ''} (${myOverdue.map(o => escapeHtml(o.bookTitle)).join(', ')}). Please renew or return to avoid holds.</span>
          <button type="button" class="btn btn-danger btn-sm" data-goto-view="renewal">Open Renewal Center</button>
        </div>` : ''}

      <div class="stats-row">
        <div class="stat-tile"><span class="stat-label">Total Books</span><span class="stat-val stat-val-blue">${totalBooks}</span></div>
        <div class="stat-tile"><span class="stat-label">Available Books</span><span class="stat-val stat-val-green">${availBooks}</span></div>
        <div class="stat-tile"><span class="stat-label">My Borrowed Books</span><span class="stat-val stat-val-amber">${myActiveBorrows.length}</span></div>
        <div class="stat-tile"><span class="stat-label">Exchange Requests</span><span class="stat-val stat-val-purple">${myExchanges.length}</span></div>
        <div class="stat-tile"><span class="stat-label">Overdue Items</span><span class="stat-val ${myOverdue.length ? 'stat-val-red' : ''}">${myOverdue.length}</span></div>
      </div>

      <div class="two-col-grid">
        <section class="panel">
          <div class="panel-header">
            <h2 class="panel-title">Upcoming Renewal &amp; Return Dates</h2>
            <button type="button" class="text-link" data-goto-view="renewal">Manage renewals</button>
          </div>
          ${upcomingRenewals.length === 0 ? `<div class="empty-state"><p>No active borrowed books yet.</p><button type="button" class="btn btn-primary btn-sm" data-goto-view="books">Borrow a Book</button></div>` : `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Book</th><th>Due / Return Date</th><th>Status</th><th></th></tr></thead>
              <tbody>
                ${upcomingRenewals.map(br => {
                  const diff = daysBetweenToday(br.dueDate);
                  const cls = diff < 0 ? 'status-overdue' : (diff <= 3 ? 'status-borrowed' : 'status-available');
                  const note = diff < 0 ? `${Math.abs(diff)}d overdue` : `${diff}d left`;
                  return `<tr>
                    <td><strong>${escapeHtml(br.bookTitle)}</strong><span class="table-sub tabular-nums">${escapeHtml(br.id)}${br.linkedExchangeId ? ` · Exchange ${escapeHtml(br.linkedExchangeId)}` : ''}</span></td>
                    <td class="tabular-nums">${formatDisplayDate(br.libraryReturnDate || br.dueDate)}<span class="table-sub ${cls}">${note}</span></td>
                    <td><span class="${br.renewalStatus === 'Pending Approval' ? 'status-pending' : cls}">${escapeHtml(br.renewalStatus === 'Pending Approval' ? 'Renewal Pending' : br.status)}</span></td>
                    <td><button type="button" class="btn btn-secondary btn-sm" data-open-renew="${escapeHtml(br.id)}" ${br.status !== 'Borrowed' || br.renewalStatus === 'Pending Approval' || br.renewalCount >= br.maxRenewals ? 'disabled' : ''}>Renew</button></td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>`}
        </section>

        <section class="panel">
          <div class="panel-header">
            <h2 class="panel-title">Reading History</h2>
            <button type="button" class="text-link" data-goto-view="reader-list">Open reader</button>
          </div>
          ${history.length === 0 ? `<p style="font-size:0.875rem;color:var(--ink-muted);">Open any title in Reading Mode to track progress here.</p>` : `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Title</th><th>Progress</th><th></th></tr></thead>
              <tbody>
                ${history.map(h => {
                  const pct = Math.round((h.page / h.totalPages) * 100);
                  return `<tr>
                    <td><strong>${escapeHtml(h.bookTitle)}</strong><span class="table-sub tabular-nums">Last read ${formatDisplayDate(h.lastRead)}</span></td>
                    <td class="tabular-nums">${pct}%</td>
                    <td><button type="button" class="btn btn-primary btn-sm" data-book-action="read" data-book-id="${h.bookId}">Resume</button></td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>`}
        </section>
      </div>

      <section class="panel">
        <div class="panel-header">
          <h2 class="panel-title">Recently Added Books</h2>
          <button type="button" class="text-link" data-goto-view="books">View all ${totalBooks}</button>
        </div>
        <div class="books-grid">${recentBooks.map(renderBookCardHtml).join('')}</div>
      </section>`;
  }

  function renderAllBooksView(vp) {
    const list = getFilteredBooks(appFilter);
    const total = list.length;
    const maxPage = Math.max(1, Math.ceil(total / appFilter.perPage));
    if (appFilter.page > maxPage) appFilter.page = maxPage;
    const start = (appFilter.page - 1) * appFilter.perPage;
    const slice = list.slice(start, start + appFilter.perPage);

    vp.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">All Books</h1>
          <p class="view-subtitle tabular-nums">Showing ${total} of ${state.books.length} catalog volumes across 10 genres.</p>
        </div>
      </div>

      <div class="filter-toolbar">
        <div class="search-field">
          <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="search" id="app-search" value="${escapeHtml(appFilter.query)}" placeholder="Search by title, author, genre, or ISBN..." />
        </div>
        <select id="app-genre-filter">
          <option value="ALL">All Genres (10)</option>
          ${GENRES.map(g => `<option value="${escapeHtml(g)}" ${appFilter.genre === g ? 'selected' : ''}>${escapeHtml(g)}</option>`).join('')}
        </select>
        <select id="app-availability-filter">
          <option value="ALL" ${appFilter.availability === 'ALL' ? 'selected' : ''}>All Statuses</option>
          <option value="Available" ${appFilter.availability === 'Available' ? 'selected' : ''}>Available</option>
          <option value="Unavailable" ${appFilter.availability === 'Unavailable' ? 'selected' : ''}>Borrowed / Reserved</option>
        </select>
        <select id="app-sort">
          <option value="catalog" ${appFilter.sort === 'catalog' ? 'selected' : ''}>Catalog Order (#1–100)</option>
          <option value="title-asc" ${appFilter.sort === 'title-asc' ? 'selected' : ''}>Title (A–Z)</option>
          <option value="title-desc" ${appFilter.sort === 'title-desc' ? 'selected' : ''}>Title (Z–A)</option>
          <option value="author-asc" ${appFilter.sort === 'author-asc' ? 'selected' : ''}>Author (A–Z)</option>
          <option value="year-desc" ${appFilter.sort === 'year-desc' ? 'selected' : ''}>Newest First</option>
          <option value="year-asc" ${appFilter.sort === 'year-asc' ? 'selected' : ''}>Oldest First</option>
        </select>
        <button type="button" class="btn btn-secondary btn-sm" id="app-reset-filters">Reset</button>
      </div>

      <div class="books-grid">
        ${slice.length === 0 ? `<div class="empty-state" style="grid-column:1/-1;"><h3>No books match your filters</h3></div>` : slice.map(renderBookCardHtml).join('')}
      </div>
      <div class="pagination-bar">${renderPaginationHtml(total, appFilter, 'app')}</div>`;

    document.getElementById('app-search').addEventListener('input', (e) => {
      appFilter.query = e.target.value;
      appFilter.page = 1;
      renderAllBooksView(vp);
      const inp = document.getElementById('app-search');
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });
    document.getElementById('app-genre-filter').addEventListener('change', (e) => {
      appFilter.genre = e.target.value; appFilter.page = 1; renderAllBooksView(vp);
    });
    document.getElementById('app-availability-filter').addEventListener('change', (e) => {
      appFilter.availability = e.target.value; appFilter.page = 1; renderAllBooksView(vp);
    });
    document.getElementById('app-sort').addEventListener('change', (e) => {
      appFilter.sort = e.target.value; appFilter.page = 1; renderAllBooksView(vp);
    });
    document.getElementById('app-reset-filters').addEventListener('click', () => {
      Object.assign(appFilter, { query: '', genre: 'ALL', availability: 'ALL', sort: 'catalog', page: 1 });
      renderAllBooksView(vp);
    });
  }

  function renderGenresView(vp) {
    vp.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">Genre Collections</h1>
          <p class="view-subtitle">Browse all 10 curated collections — 10 essential works in each discipline.</p>
        </div>
      </div>
      <div class="genre-index-grid" style="margin-bottom:28px;">
        ${GENRES.map((g, i) => {
          const count = state.books.filter(b => b.genre === g).length;
          const avail = state.books.filter(b => b.genre === g && b.status === 'Available').length;
          return `
            <button type="button" class="genre-tile" data-app-genre-jump="${escapeHtml(g)}">
              <span class="genre-tile-num">${String(i + 1).padStart(2, '0')}</span>
              <span class="genre-tile-name">${escapeHtml(g)}</span>
              <span class="genre-tile-count tabular-nums">${count} books · ${avail} available</span>
            </button>`;
        }).join('')}
      </div>
      ${GENRES.map(g => {
        const items = state.books.filter(b => b.genre === g).slice(0, 4);
        return `
          <section class="panel">
            <div class="panel-header">
              <h2 class="panel-title">${escapeHtml(g)}</h2>
              <button type="button" class="text-link" data-app-genre-jump="${escapeHtml(g)}">View all ${state.books.filter(b => b.genre === g).length}</button>
            </div>
            <div class="books-grid">${items.map(renderBookCardHtml).join('')}</div>
          </section>`;
      }).join('')}`;
  }

  function renderReaderListView(vp) {
    const publicDomainBooks = state.books.filter(b => b.publicDomain);
    const otherSample = state.books.filter(b => !b.publicDomain).slice(0, 8);
    vp.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">Read Online</h1>
          <p class="view-subtitle">Open any title in distraction-free Light, Sepia, or Dark Black mode with bookmarks and saved progress.</p>
        </div>
      </div>
      <div class="info-banner">
        <strong>Legal Reading Notice:</strong> Public-domain classics feature genuine opening excerpts and direct Project Gutenberg links. Copyrighted editions display authorized study previews and Open Library links with zero unauthorized PDFs.
      </div>
      <section class="panel">
        <div class="panel-header"><h2 class="panel-title">Public Domain Classics (${publicDomainBooks.length})</h2></div>
        <div class="books-grid">${publicDomainBooks.map(renderBookCardHtml).join('')}</div>
      </section>
      <section class="panel">
        <div class="panel-header"><h2 class="panel-title">Authorized Study Previews</h2></div>
        <div class="books-grid">${otherSample.map(renderBookCardHtml).join('')}</div>
      </section>`;
  }

  function renderBorrowedView(vp) {
    const user = currentUser();
    const active = state.borrows.filter(b => b.userId === user.id && b.status !== 'Returned' && b.status !== 'Rejected');
    const history = state.borrows.filter(b => b.userId === user.id && (b.status === 'Returned' || b.status === 'Rejected'));

    vp.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">My Borrowed Books</h1>
          <p class="view-subtitle">Track borrow dates, due dates, mandatory library return dates, and full borrowing history.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-goto-view="books">Borrow Another Book</button>
      </div>

      <section class="panel">
        <div class="panel-header"><h2 class="panel-title">Active &amp; Pending Loans (${active.length})</h2></div>
        ${active.length === 0 ? `<div class="empty-state"><h3>No active loans</h3><p>Explore the 100-book catalog to borrow your next read.</p><button type="button" class="btn btn-primary btn-sm" data-goto-view="books">Explore Books</button></div>` : `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Loan / Book</th><th>Borrow Date</th><th>Due Date</th><th>Library Return Date</th><th>Renewals</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${active.map(br => {
                const diff = daysBetweenToday(br.dueDate);
                const overdue = br.status === 'Borrowed' && diff < 0;
                return `<tr>
                  <td><strong>${escapeHtml(br.bookTitle)}</strong><span class="table-sub tabular-nums">${escapeHtml(br.id)}${br.linkedExchangeId ? ` · Exchange ${escapeHtml(br.linkedExchangeId)}` : ''}</span></td>
                  <td class="tabular-nums">${formatDisplayDate(br.borrowDate)}</td>
                  <td class="tabular-nums">${formatDisplayDate(br.dueDate)}${overdue ? `<span class="table-sub status-overdue">${Math.abs(diff)}d overdue</span>` : ''}</td>
                  <td class="tabular-nums">${formatDisplayDate(br.libraryReturnDate || br.dueDate)}</td>
                  <td class="tabular-nums">${br.renewalCount}/${br.maxRenewals}</td>
                  <td><span class="${overdue ? 'status-overdue' : (br.status === 'Pending Approval' ? 'status-pending' : 'status-available')}">${overdue ? 'Overdue' : escapeHtml(br.status)}</span></td>
                  <td>
                    <div class="action-row">
                      <button type="button" class="btn btn-secondary btn-sm" data-open-renew="${escapeHtml(br.id)}" ${br.status !== 'Borrowed' || br.renewalStatus === 'Pending Approval' || br.renewalCount >= br.maxRenewals ? 'disabled' : ''}>Renew</button>
                      <button type="button" class="btn btn-primary btn-sm" data-return-loan="${escapeHtml(br.id)}" ${br.status !== 'Borrowed' ? 'disabled' : ''}>Return</button>
                    </div>
                  </td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>`}
      </section>

      <section class="panel">
        <div class="panel-header"><h2 class="panel-title">Borrowing History (${history.length})</h2></div>
        ${history.length === 0 ? `<p style="color:var(--ink-muted);font-size:0.875rem;">No returned books recorded yet.</p>` : `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Loan / Book</th><th>Borrow Date</th><th>Due Date</th><th>Returned Date</th><th>Status</th></tr></thead>
            <tbody>
              ${history.map(br => `<tr>
                <td><strong>${escapeHtml(br.bookTitle)}</strong><span class="table-sub tabular-nums">${escapeHtml(br.id)}</span></td>
                <td class="tabular-nums">${formatDisplayDate(br.borrowDate)}</td>
                <td class="tabular-nums">${formatDisplayDate(br.dueDate)}</td>
                <td class="tabular-nums">${formatDisplayDate(br.returnDate)}</td>
                <td><span class="${br.status === 'Returned' ? 'status-available' : 'status-overdue'}">${escapeHtml(br.status)}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>`}
      </section>`;
  }

  function renderRenewalView(vp) {
    const user = currentUser();
    const isStaff = user.role === 'Librarian' || user.role === 'Administrator';
    const eligibleLoans = state.borrows.filter(b =>
      (isStaff || b.userId === user.id) && b.status === 'Borrowed'
    );
    const history = state.renewalHistory.filter(r => isStaff || r.userId === user.id);

    vp.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">Renewal Center</h1>
          <p class="view-subtitle">Complete renewal process with borrower details, extended due dates, and mandatory library return dates for exchanged books.</p>
        </div>
      </div>

      <section class="panel">
        <div class="panel-header"><h2 class="panel-title">Active Borrowed Books &amp; Renewal Eligibility (${eligibleLoans.length})</h2></div>
        ${eligibleLoans.length === 0 ? `<p style="font-size:0.875rem;color:var(--ink-muted);">No currently borrowed books eligible for renewal.</p>` : `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Book &amp; Loan ID</th><th>Borrower User Details</th><th>Borrow / Due Date</th><th>Exchange &amp; Library Return Date</th><th>Renewals</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${eligibleLoans.map(br => {
                const diff = daysBetweenToday(br.dueDate);
                const overdue = diff < 0;
                const canRenew = br.renewalStatus !== 'Pending Approval' && br.renewalCount < br.maxRenewals;
                return `<tr>
                  <td><strong>${escapeHtml(br.bookTitle)}</strong><span class="table-sub tabular-nums">${escapeHtml(br.id)}</span></td>
                  <td><strong>${escapeHtml(br.userName)}</strong> (${escapeHtml(br.userId)})<span class="table-sub">${escapeHtml(br.userEmail)} · ${escapeHtml(br.userPhone)}</span></td>
                  <td class="tabular-nums">From: ${formatDisplayDate(br.borrowDate)}<span class="table-sub ${overdue ? 'status-overdue' : ''}">Due: ${formatDisplayDate(br.dueDate)}${overdue ? ` (${Math.abs(diff)}d late)` : ''}</span></td>
                  <td class="tabular-nums">${br.linkedExchangeId ? `<strong>${escapeHtml(br.linkedExchangeId)}</strong><span class="table-sub" style="color:var(--purple-700);">Return to Library: ${formatDisplayDate(br.libraryReturnDate)}</span>` : `Standard Return:<span class="table-sub">${formatDisplayDate(br.libraryReturnDate || br.dueDate)}</span>`}</td>
                  <td class="tabular-nums">${br.renewalCount} / ${br.maxRenewals}</td>
                  <td><span class="${br.renewalStatus === 'Pending Approval' ? 'status-pending' : (overdue ? 'status-overdue' : 'status-available')}">${escapeHtml(br.renewalStatus)}</span></td>
                  <td><button type="button" class="btn btn-primary btn-sm" data-open-renew="${escapeHtml(br.id)}" ${canRenew ? '' : 'disabled'}>${br.renewalStatus === 'Pending Approval' ? 'Pending' : 'Request Renewal'}</button></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>`}
      </section>

      <section class="panel">
        <div class="panel-header"><h2 class="panel-title">Complete Renewal History Ledger (${history.length})</h2></div>
        ${history.length === 0 ? `<p style="font-size:0.875rem;color:var(--ink-muted);">No renewal records logged yet.</p>` : `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Renewal ID</th><th>Book</th><th>User Details</th><th>Old → New Due Date</th><th>Library Return Date</th><th>Exchange</th><th>Status</th><th>Processed By</th></tr></thead>
            <tbody>
              ${history.map(r => `<tr>
                <td class="tabular-nums"><strong>${escapeHtml(r.id)}</strong><span class="table-sub">${formatDisplayDate(r.processedDate)}</span></td>
                <td>${escapeHtml(r.bookTitle)}</td>
                <td>${escapeHtml(r.userName)} (${escapeHtml(r.userId)})<span class="table-sub">${escapeHtml(r.userEmail)} · ${escapeHtml(r.userPhone)}</span></td>
                <td class="tabular-nums">${formatDisplayDate(r.oldDueDate)} → <strong>${formatDisplayDate(r.newDueDate)}</strong></td>
                <td class="tabular-nums" style="color:var(--purple-700);font-weight:600;">${formatDisplayDate(r.libraryReturnDate)}</td>
                <td class="tabular-nums">${escapeHtml(r.exchangeRef || '—')}</td>
                <td><span class="${r.status === 'Approved' ? 'status-available' : (r.status === 'Rejected' ? 'status-overdue' : 'status-pending')}">${escapeHtml(r.status)}</span></td>
                <td>${escapeHtml(r.processedBy)}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>`}
      </section>`;
  }

  function renderExchangeView(vp) {
    const user = currentUser();
    const otherListings = state.exchangeListings.filter(l => l.ownerId !== user.id);
    const myListings = state.exchangeListings.filter(l => l.ownerId === user.id);
    const myRequests = state.exchanges.filter(e => e.fromUserId === user.id || e.toUserId === user.id || user.role !== 'Member');

    let tabHtml = '';
    if (activeExchangeTab === 'browse') {
      tabHtml = otherListings.length === 0
        ? `<div class="empty-state"><h3>No community listings yet</h3><p>Upload your own book to start an exchange.</p></div>`
        : `<div class="exchange-grid">${otherListings.map(l => `
          <article class="exchange-card">
            <div class="exchange-card-cover">${l.customCover ? `<img src="${escapeHtml(l.customCover)}" alt="${escapeHtml(l.title)}" referrerpolicy="no-referrer" />` : generateBookCoverSVG({ id: l.id.charCodeAt(4) + 12, title: l.title, author: l.author, genre: l.genre, year: l.year })}</div>
            <div class="exchange-card-body">
              <div class="book-meta-line"><span>${escapeHtml(l.genre)}</span>·<span>${escapeHtml(l.condition)}</span></div>
              <h3 class="book-title">${escapeHtml(l.title)}</h3>
              <p class="book-author">${escapeHtml(l.author)}</p>
              <p class="book-desc">${escapeHtml(l.description)}</p>
              <p style="margin:6px 0 0;font-size:0.75rem;color:var(--ink-muted);">Owner: <strong>${escapeHtml(l.ownerName)}</strong> (${escapeHtml(l.ownerId)})</p>
              <div style="margin-top:auto;padding-top:10px;">
                <button type="button" class="btn btn-purple btn-sm btn-block" data-propose-listing="${escapeHtml(l.id)}">Send Exchange Request</button>
              </div>
            </div>
          </article>`).join('')}</div>`;
    } else if (activeExchangeTab === 'upload') {
      tabHtml = `
        <form id="upload-exchange-form" class="card-surface" style="max-width:680px;">
          <h3 class="form-heading">Upload a Personal Book for Exchange</h3>
          <div class="form-row-2">
            <div class="field"><label for="exu-title">Book Title</label><input type="text" id="exu-title" required placeholder="e.g. Ikigai" /></div>
            <div class="field"><label for="exu-author">Author</label><input type="text" id="exu-author" required placeholder="Héctor García" /></div>
          </div>
          <div class="form-row-2">
            <div class="field"><label for="exu-genre">Genre</label><select id="exu-genre">${GENRES.map(g => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join('')}</select></div>
            <div class="field"><label for="exu-year">Publication Year</label><input type="number" id="exu-year" value="2020" min="-1000" max="2030" /></div>
          </div>
          <div class="form-row-2">
            <div class="field"><label for="exu-condition">Condition</label><select id="exu-condition"><option value="Like New">Like New</option><option value="Very Good">Very Good</option><option value="Good">Good</option><option value="Fair">Fair</option></select></div>
            <div class="field"><label for="exu-cover-file">Book Cover Image (optional)</label><input type="file" id="exu-cover-file" accept="image/*" /></div>
          </div>
          <div class="field"><label for="exu-desc">Short Description &amp; Exchange Preferences</label><textarea id="exu-desc" rows="3" required placeholder="Describe edition condition and what genres you would like in return..."></textarea></div>
          <button type="submit" class="btn btn-purple">Add Book to Exchange Shelf</button>
        </form>
        ${myListings.length > 0 ? `
          <div class="panel" style="margin-top:20px;">
            <div class="panel-header"><h3 class="panel-title">My Listed Books (${myListings.length})</h3></div>
            <div class="exchange-grid">${myListings.map(l => `
              <article class="exchange-card">
                <div class="exchange-card-cover">${l.customCover ? `<img src="${escapeHtml(l.customCover)}" alt="${escapeHtml(l.title)}" />` : generateBookCoverSVG({ id: l.title.length + 30, title: l.title, author: l.author, genre: l.genre, year: l.year })}</div>
                <div class="exchange-card-body">
                  <div class="book-meta-line"><span>${escapeHtml(l.genre)}</span>·<span>${escapeHtml(l.condition)}</span></div>
                  <h3 class="book-title">${escapeHtml(l.title)}</h3>
                  <p class="book-author">${escapeHtml(l.author)}</p>
                  <button type="button" class="btn btn-secondary btn-sm" style="margin-top:auto;" data-del-listing="${escapeHtml(l.id)}">Remove Listing</button>
                </div>
              </article>`).join('')}</div>
          </div>` : ''}`;
    } else {
      tabHtml = myRequests.length === 0
        ? `<div class="empty-state"><h3>No exchange history yet</h3></div>`
        : `<div class="panel"><div class="table-wrap"><table class="data-table">
            <thead><tr><th>Exchange ID</th><th>Books Swapped</th><th>Participants</th><th>Exchange Date</th><th>Return to Library</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${myRequests.map(ex => {
                const isRecipient = ex.toUserId === user.id && ex.peerStatus === 'Pending';
                return `<tr>
                  <td class="tabular-nums"><strong>${escapeHtml(ex.id)}</strong></td>
                  <td><strong>${escapeHtml(ex.offeredBookTitle)}</strong><span class="table-sub">↔ ${escapeHtml(ex.requestedBookTitle)}</span></td>
                  <td>${escapeHtml(ex.fromUserName)}<span class="table-sub">with ${escapeHtml(ex.toUserName)}</span></td>
                  <td class="tabular-nums">${formatDisplayDate(ex.exchangeDate)}</td>
                  <td class="tabular-nums" style="color:var(--purple-700);font-weight:600;">${formatDisplayDate(ex.libraryReturnDate)}</td>
                  <td><span class="${ex.status === 'Returned to Library' ? 'status-available' : (ex.status === 'Rejected' ? 'status-overdue' : 'status-pending')}">${escapeHtml(ex.status)}</span></td>
                  <td><div class="action-row">
                    <button type="button" class="btn btn-secondary btn-sm" data-view-exchange="${escapeHtml(ex.id)}">Details</button>
                    ${isRecipient ? `<button type="button" class="btn btn-primary btn-sm" data-ex-decide="${escapeHtml(ex.id)}" data-ex-verdict="accept">Accept</button><button type="button" class="btn btn-danger btn-sm" data-ex-decide="${escapeHtml(ex.id)}" data-ex-verdict="reject">Reject</button>` : ''}
                  </div></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table></div></div>`;
    }

    vp.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">Book Exchange</h1>
          <p class="view-subtitle">List personal books, send swap requests, and track mandatory return dates to the central library desk.</p>
        </div>
        <button type="button" class="btn btn-purple btn-sm" data-open-new-exchange="true">New Exchange Request</button>
      </div>
      <div class="tab-strip">
        <button type="button" class="tab-btn ${activeExchangeTab === 'browse' ? 'active' : ''}" data-ex-tab="browse">Community Shelf (${otherListings.length})</button>
        <button type="button" class="tab-btn ${activeExchangeTab === 'upload' ? 'active' : ''}" data-ex-tab="upload">Upload My Book (${myListings.length})</button>
        <button type="button" class="tab-btn ${activeExchangeTab === 'history' ? 'active' : ''}" data-ex-tab="history">Requests &amp; History (${myRequests.length})</button>
      </div>
      ${tabHtml}`;

    const uploadForm = document.getElementById('upload-exchange-form');
    if (uploadForm) {
      uploadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fileInput = document.getElementById('exu-cover-file');
        const finalize = (dataUrl) => {
          state.exchangeListings.unshift({
            id: uid('LST'),
            ownerId: user.id,
            ownerName: user.name,
            ownerEmail: user.email,
            ownerPhone: user.phone,
            title: document.getElementById('exu-title').value.trim(),
            author: document.getElementById('exu-author').value.trim(),
            genre: document.getElementById('exu-genre').value,
            year: Number(document.getElementById('exu-year').value) || 2020,
            condition: document.getElementById('exu-condition').value,
            description: document.getElementById('exu-desc').value.trim(),
            customCover: dataUrl || null,
            listedDate: isoDate(0),
            status: 'Available'
          });
          saveState();
          showToast('Your book was uploaded to the exchange shelf.', 'success');
          renderExchangeView(vp);
        };
        if (fileInput.files && fileInput.files[0]) {
          const reader = new FileReader();
          reader.onload = () => finalize(reader.result);
          reader.readAsDataURL(fileInput.files[0]);
        } else {
          finalize(null);
        }
      });
    }
  }

  function renderNotificationsView(vp) {
    const user = currentUser();
    const list = state.notifications.filter(n => n.userId === user.id);
    vp.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">Notifications</h1>
          <p class="view-subtitle">Overdue alerts, renewal updates, and book exchange notices.</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="mark-all-read-btn">Mark All Read</button>
      </div>
      <section class="panel" style="padding:8px 18px;">
        ${list.length === 0 ? `<div class="empty-state"><p>You are all caught up.</p></div>` : `
        <div class="notif-list">
          ${list.map(n => `
            <div class="notif-item ${n.read ? '' : 'unread'}">
              <div>
                <p class="notif-title">${escapeHtml(n.title)}</p>
                <p class="notif-msg">${escapeHtml(n.message)}</p>
              </div>
              <span class="notif-time tabular-nums">${formatDisplayDate(n.date)}</span>
            </div>`).join('')}
        </div>`}
      </section>`;
    document.getElementById('mark-all-read-btn').addEventListener('click', () => {
      state.notifications.forEach(n => { if (n.userId === user.id) n.read = true; });
      saveState();
      updateNotifBadge();
      renderNotificationsView(vp);
      showToast('All notifications marked as read.', 'success');
    });
  }

  function renderProfileView(vp) {
    const user = currentUser();
    const totalBorrowed = state.borrows.filter(b => b.userId === user.id).length;
    const totalExchanged = state.exchanges.filter(e => e.fromUserId === user.id || e.toUserId === user.id).length;

    vp.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">My Profile</h1>
          <p class="view-subtitle">Update contact information used on borrowing slips, renewals, and exchange agreements.</p>
        </div>
      </div>
      <div class="two-col-grid">
        <form id="profile-update-form" class="panel">
          <h2 class="panel-title" style="margin-bottom:16px;">Account Details</h2>
          <div class="form-row-2">
            <div class="field"><label>User ID</label><input type="text" class="tabular-nums" value="${escapeHtml(user.id)}" readonly /></div>
            <div class="field"><label>Role</label><input type="text" value="${escapeHtml(user.role)}" readonly /></div>
          </div>
          <div class="field"><label for="prof-name">Full Name</label><input type="text" id="prof-name" required value="${escapeHtml(user.name)}" /></div>
          <div class="form-row-2">
            <div class="field"><label for="prof-email">Email Address</label><input type="email" id="prof-email" required value="${escapeHtml(user.email)}" /></div>
            <div class="field"><label for="prof-phone">Phone Number</label><input type="tel" id="prof-phone" required value="${escapeHtml(user.phone)}" /></div>
          </div>
          <button type="submit" class="btn btn-primary">Save Profile Changes</button>
        </form>

        <section class="panel">
          <h2 class="panel-title" style="margin-bottom:16px;">Member Activity Summary</h2>
          <dl class="detail-dl" style="margin-top:0;">
            <div><dt>Member Since</dt><dd class="tabular-nums">${formatDisplayDate(user.joinedDate)}</dd></div>
            <div><dt>Total Borrow Records</dt><dd class="tabular-nums">${totalBorrowed}</dd></div>
            <div><dt>Exchange Transactions</dt><dd class="tabular-nums">${totalExchanged}</dd></div>
            <div><dt>Reading Entries</dt><dd class="tabular-nums">${state.readingHistory.filter(h => h.userId === user.id).length}</dd></div>
          </dl>
        </section>
      </div>`;

    document.getElementById('profile-update-form').addEventListener('submit', (e) => {
      e.preventDefault();
      user.name = document.getElementById('prof-name').value.trim();
      user.email = document.getElementById('prof-email').value.trim();
      user.phone = document.getElementById('prof-phone').value.trim();
      saveState();
      syncSidebarUser(user);
      showToast('Profile details updated.', 'success');
    });
  }

  /* --------------------------------------------------------------------------
     LIBRARIAN DESK & ADMINISTRATOR CONSOLE
  -------------------------------------------------------------------------- */
  function renderLibrarianView(vp) {
    const total = state.books.length;
    const avail = state.books.filter(b => b.status === 'Available').length;
    const borrowed = state.borrows.filter(b => b.status === 'Borrowed').length;
    const pendingBorrows = state.borrows.filter(b => b.status === 'Pending Approval');
    const pendingRenewals = state.renewalHistory.filter(r => r.status === 'Pending Approval');
    const pendingExchanges = state.exchanges.filter(e => e.status !== 'Returned to Library' && e.status !== 'Rejected');

    let tabBody = '';
    if (activeLibrarianTab === 'books') {
      tabBody = `
        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">Catalog Management (${state.books.length})</h2>
            <button type="button" class="btn btn-primary btn-sm" id="lib-add-book-btn">+ Add New Book</button>
          </div>
          <div class="table-wrap"><table class="data-table">
            <thead><tr><th>ID</th><th>Title &amp; Author</th><th>Genre</th><th>Year</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${state.books.slice().sort((a, b) => b.id - a.id).map(b => `<tr>
                <td class="tabular-nums">#${String(b.id).padStart(3, '0')}</td>
                <td><strong>${escapeHtml(b.title)}</strong><span class="table-sub">${escapeHtml(b.author)}</span></td>
                <td>${escapeHtml(b.genre)}</td>
                <td class="tabular-nums">${escapeHtml(formatYear(b.year))}</td>
                <td><span class="${statusClass(b.status)}">${escapeHtml(b.status)}</span></td>
                <td><div class="action-row">
                  <button type="button" class="btn btn-secondary btn-sm" data-lib-edit="${b.id}">Edit</button>
                  <button type="button" class="btn btn-danger btn-sm" data-lib-del="${b.id}">Delete</button>
                </div></td>
              </tr>`).join('')}
            </tbody>
          </table></div>
        </div>`;
    } else if (activeLibrarianTab === 'borrows') {
      tabBody = `
        <div class="panel">
          <div class="panel-header"><h2 class="panel-title">Borrow Approvals &amp; Returns</h2></div>
          <div class="table-wrap"><table class="data-table">
            <thead><tr><th>Loan / Book</th><th>Borrower Details</th><th>Due / Return Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${state.borrows.map(br => `<tr>
                <td><strong>${escapeHtml(br.bookTitle)}</strong><span class="table-sub tabular-nums">${escapeHtml(br.id)}</span></td>
                <td>${escapeHtml(br.userName)} (${escapeHtml(br.userId)})<span class="table-sub">${escapeHtml(br.userEmail)} · ${escapeHtml(br.userPhone)}</span></td>
                <td class="tabular-nums">${formatDisplayDate(br.dueDate)}${br.libraryReturnDate !== br.dueDate ? `<span class="table-sub">Lib Return: ${formatDisplayDate(br.libraryReturnDate)}</span>` : ''}</td>
                <td><span class="${br.status === 'Returned' ? 'status-available' : (br.status === 'Pending Approval' ? 'status-pending' : (br.status === 'Rejected' ? 'status-overdue' : 'status-borrowed'))}">${escapeHtml(br.status)}</span></td>
                <td><div class="action-row">
                  ${br.status === 'Pending Approval' ? `<button type="button" class="btn btn-primary btn-sm" data-lib-borrow="${escapeHtml(br.id)}" data-verdict="approve">Approve</button><button type="button" class="btn btn-danger btn-sm" data-lib-borrow="${escapeHtml(br.id)}" data-verdict="reject">Reject</button>` : ''}
                  ${br.status === 'Borrowed' ? `<button type="button" class="btn btn-secondary btn-sm" data-return-loan="${escapeHtml(br.id)}">Mark Returned</button>` : ''}
                </div></td>
              </tr>`).join('')}
            </tbody>
          </table></div>
        </div>`;
    } else if (activeLibrarianTab === 'renewals') {
      tabBody = `
        <div class="panel">
          <div class="panel-header"><h2 class="panel-title">Renewal Approval Queue (${pendingRenewals.length} Pending)</h2></div>
          <div class="table-wrap"><table class="data-table">
            <thead><tr><th>Renewal / Book</th><th>User Details</th><th>Old → New Due</th><th>Library Return Date</th><th>Exchange</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${state.renewalHistory.map(r => `<tr>
                <td><strong>${escapeHtml(r.bookTitle)}</strong><span class="table-sub tabular-nums">${escapeHtml(r.id)}</span></td>
                <td>${escapeHtml(r.userName)} (${escapeHtml(r.userId)})<span class="table-sub">${escapeHtml(r.userPhone)}</span></td>
                <td class="tabular-nums">${formatDisplayDate(r.oldDueDate)} → <strong>${formatDisplayDate(r.newDueDate)}</strong></td>
                <td class="tabular-nums" style="color:var(--purple-700);font-weight:600;">${formatDisplayDate(r.libraryReturnDate)}</td>
                <td class="tabular-nums">${escapeHtml(r.exchangeRef || '—')}</td>
                <td><span class="${r.status === 'Approved' ? 'status-available' : (r.status === 'Rejected' ? 'status-overdue' : 'status-pending')}">${escapeHtml(r.status)}</span></td>
                <td>${r.status === 'Pending Approval' ? `<div class="action-row">
                  <button type="button" class="btn btn-primary btn-sm" data-lib-renew="${escapeHtml(r.id)}" data-verdict="approve">Approve</button>
                  <button type="button" class="btn btn-danger btn-sm" data-lib-renew="${escapeHtml(r.id)}" data-verdict="reject">Reject</button>
                </div>` : escapeHtml(r.processedBy)}</td>
              </tr>`).join('')}
            </tbody>
          </table></div>
        </div>`;
    } else if (activeLibrarianTab === 'exchanges') {
      tabBody = `
        <div class="panel">
          <div class="panel-header"><h2 class="panel-title">Exchange Desk &amp; Return Verification</h2></div>
          <div class="table-wrap"><table class="data-table">
            <thead><tr><th>Exchange</th><th>Participants</th><th>Handover</th><th>Return to Library</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${state.exchanges.map(ex => `<tr>
                <td><strong>${escapeHtml(ex.offeredBookTitle)}</strong><span class="table-sub">↔ ${escapeHtml(ex.requestedBookTitle)} (${escapeHtml(ex.id)})</span></td>
                <td>${escapeHtml(ex.fromUserName)}<span class="table-sub">↔ ${escapeHtml(ex.toUserName)}</span></td>
                <td class="tabular-nums">${formatDisplayDate(ex.exchangeDate)}</td>
                <td class="tabular-nums" style="color:var(--purple-700);font-weight:600;">${formatDisplayDate(ex.libraryReturnDate)}</td>
                <td><span class="${ex.status === 'Returned to Library' ? 'status-available' : 'status-pending'}">${escapeHtml(ex.status)}</span></td>
                <td><div class="action-row">
                  ${ex.status === 'Awaiting Librarian' ? `<button type="button" class="btn btn-primary btn-sm" data-lib-ex="${escapeHtml(ex.id)}" data-verdict="approve">Approve Swap</button>` : ''}
                  ${ex.status === 'Active Exchange' || ex.status === 'Awaiting Librarian' ? `<button type="button" class="btn btn-purple btn-sm" data-lib-ex="${escapeHtml(ex.id)}" data-verdict="returned">Mark Returned to Library</button>` : ''}
                  <button type="button" class="btn btn-secondary btn-sm" data-view-exchange="${escapeHtml(ex.id)}">Details</button>
                </div></td>
              </tr>`).join('')}
            </tbody>
          </table></div>
        </div>`;
    } else {
      tabBody = `
        <div class="panel">
          <div class="panel-header"><h2 class="panel-title">Registered Library Users (${state.users.length})</h2></div>
          <div class="table-wrap"><table class="data-table">
            <thead><tr><th>User ID</th><th>Full Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Active Loans</th></tr></thead>
            <tbody>
              ${state.users.map(u => `<tr>
                <td class="tabular-nums"><strong>${escapeHtml(u.id)}</strong></td>
                <td>${escapeHtml(u.name)}</td>
                <td>${escapeHtml(u.email)}</td>
                <td class="tabular-nums">${escapeHtml(u.phone)}</td>
                <td>${escapeHtml(u.role)}</td>
                <td class="tabular-nums">${state.borrows.filter(b => b.userId === u.id && b.status === 'Borrowed').length}</td>
              </tr>`).join('')}
            </tbody>
          </table></div>
        </div>`;
    }

    vp.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">Librarian Desk</h1>
          <p class="view-subtitle">Manage catalog volumes, borrowing approvals, renewals, exchanges, returns, and member records.</p>
        </div>
      </div>
      <div class="stats-row stats-row-4">
        <div class="stat-tile"><span class="stat-label">Catalog Total</span><span class="stat-val stat-val-blue">${total}</span></div>
        <div class="stat-tile"><span class="stat-label">Available</span><span class="stat-val stat-val-green">${avail}</span></div>
        <div class="stat-tile"><span class="stat-label">Active Borrowed</span><span class="stat-val stat-val-amber">${borrowed}</span></div>
        <div class="stat-tile"><span class="stat-label">Pending Queue</span><span class="stat-val stat-val-purple">${pendingBorrows.length + pendingRenewals.length + pendingExchanges.length}</span></div>
      </div>
      <div class="tab-strip">
        <button type="button" class="tab-btn ${activeLibrarianTab === 'books' ? 'active' : ''}" data-lib-tab="books">Manage Books</button>
        <button type="button" class="tab-btn ${activeLibrarianTab === 'borrows' ? 'active' : ''}" data-lib-tab="borrows">Borrowing &amp; Returns (${pendingBorrows.length})</button>
        <button type="button" class="tab-btn ${activeLibrarianTab === 'renewals' ? 'active' : ''}" data-lib-tab="renewals">Renewals (${pendingRenewals.length})</button>
        <button type="button" class="tab-btn ${activeLibrarianTab === 'exchanges' ? 'active' : ''}" data-lib-tab="exchanges">Exchanges (${pendingExchanges.length})</button>
        <button type="button" class="tab-btn ${activeLibrarianTab === 'users' ? 'active' : ''}" data-lib-tab="users">Users (${state.users.length})</button>
      </div>
      ${tabBody}`;

    const addBtn = document.getElementById('lib-add-book-btn');
    if (addBtn) addBtn.addEventListener('click', () => openBookEditorModal(null));
  }

  function openBookEditorModal(bookId) {
    const existing = bookId ? state.books.find(b => b.id === Number(bookId)) : null;
    const html = `
      <form id="lib-book-form">
        <div class="form-row-2">
          <div class="field"><label for="bk-title">Title</label><input type="text" id="bk-title" required value="${existing ? escapeHtml(existing.title) : ''}" /></div>
          <div class="field"><label for="bk-author">Author</label><input type="text" id="bk-author" required value="${existing ? escapeHtml(existing.author) : ''}" /></div>
        </div>
        <div class="form-row-2">
          <div class="field"><label for="bk-genre">Genre</label><select id="bk-genre">${GENRES.map(g => `<option value="${escapeHtml(g)}" ${existing && existing.genre === g ? 'selected' : ''}>${escapeHtml(g)}</option>`).join('')}</select></div>
          <div class="field"><label for="bk-year">Publication Year</label><input type="number" id="bk-year" required value="${existing ? existing.year : 2024}" /></div>
        </div>
        <div class="form-row-2">
          <div class="field"><label for="bk-status">Availability Status</label><select id="bk-status">
            ${['Available', 'Borrowed', 'Pending Approval', 'Reserved for Exchange'].map(s => `<option value="${s}" ${existing && existing.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select></div>
          <div class="field"><label for="bk-pages">Page Count</label><input type="number" id="bk-pages" min="20" value="${existing ? existing.pages : 280}" /></div>
        </div>
        <div class="field"><label for="bk-desc">Short Description</label><textarea id="bk-desc" rows="3" required>${existing ? escapeHtml(existing.description) : ''}</textarea></div>
        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn btn-primary">${existing ? 'Save Changes' : 'Add to Catalog'}</button>
        </div>
      </form>`;
    openModal(existing ? `Edit Book #${existing.id}` : 'Add New Catalog Book', html);

    document.getElementById('lib-book-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (existing) {
        existing.title = document.getElementById('bk-title').value.trim();
        existing.author = document.getElementById('bk-author').value.trim();
        existing.genre = document.getElementById('bk-genre').value;
        existing.year = Number(document.getElementById('bk-year').value);
        existing.status = document.getElementById('bk-status').value;
        existing.pages = Number(document.getElementById('bk-pages').value) || 280;
        existing.description = document.getElementById('bk-desc').value.trim();
        showToast(`Updated "${existing.title}".`, 'success');
      } else {
        const nextId = state.books.reduce((m, b) => Math.max(m, b.id), 0) + 1;
        const title = document.getElementById('bk-title').value.trim();
        state.books.push({
          id: nextId,
          isbn: `978-0-999${String(nextId).padStart(3, '0')}-4`,
          callNo: `BB-NEW.${String(nextId).padStart(3, '0')}`,
          title,
          author: document.getElementById('bk-author').value.trim(),
          genre: document.getElementById('bk-genre').value,
          year: Number(document.getElementById('bk-year').value),
          pages: Number(document.getElementById('bk-pages').value) || 280,
          description: document.getElementById('bk-desc').value.trim(),
          status: document.getElementById('bk-status').value,
          publicDomain: false,
          sourceUrl: `https://openlibrary.org/search?q=${encodeURIComponent(title)}`,
          addedDate: isoDate(0)
        });
        showToast(`Added "${title}" (#${nextId}) to catalog.`, 'success');
      }
      saveState();
      closeModal();
      refreshCurrentView();
    });
  }

  function renderAdminView(vp) {
    const maxCount = Math.max(...GENRES.map(g => state.books.filter(b => b.genre === g).length), 1);
    vp.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">Administrator Console</h1>
          <p class="view-subtitle">Role administration, genre distribution analytics, contact inquiries, and demo data reset.</p>
        </div>
        <button type="button" class="btn btn-danger btn-sm" id="admin-reset-demo">Reset Demo Data</button>
      </div>

      <div class="two-col-grid">
        <section class="panel">
          <div class="panel-header"><h2 class="panel-title">Catalog Distribution Across 10 Genres</h2></div>
          <div class="chart-list">
            ${GENRES.map(g => {
              const count = state.books.filter(b => b.genre === g).length;
              const pct = Math.round((count / maxCount) * 100);
              return `<div class="chart-row">
                <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(g)}</span>
                <div class="chart-bar-track"><div class="chart-bar-fill" style="width:${pct}%"></div></div>
                <span class="tabular-nums" style="text-align:right;font-weight:600;">${count}</span>
              </div>`;
            }).join('')}
          </div>
        </section>

        <section class="panel">
          <div class="panel-header"><h2 class="panel-title">Contact Inquiries (${state.contactMessages.length})</h2></div>
          ${state.contactMessages.length === 0 ? `<p style="font-size:0.875rem;color:var(--ink-muted);">No contact form submissions yet.</p>` : `
          <div class="notif-list">
            ${state.contactMessages.map(m => `
              <div class="notif-item">
                <div>
                  <p class="notif-title">${escapeHtml(m.subject)} — ${escapeHtml(m.name)}</p>
                  <p class="notif-msg">${escapeHtml(m.message)}</p>
                  <span class="table-sub">${escapeHtml(m.email)}</span>
                </div>
                <span class="notif-time tabular-nums">${formatDisplayDate(m.date)}</span>
              </div>`).join('')}
          </div>`}
        </section>
      </div>

      <section class="panel">
        <div class="panel-header"><h2 class="panel-title">User Role Management</h2></div>
        <div class="table-wrap"><table class="data-table">
          <thead><tr><th>User ID</th><th>Full Name</th><th>Email</th><th>Assigned Role</th><th>Update Role</th></tr></thead>
          <tbody>
            ${state.users.map(u => `<tr>
              <td class="tabular-nums"><strong>${escapeHtml(u.id)}</strong></td>
              <td>${escapeHtml(u.name)}</td>
              <td>${escapeHtml(u.email)}</td>
              <td>${escapeHtml(u.role)}</td>
              <td>
                <select data-admin-role-select="${escapeHtml(u.id)}" aria-label="Change role for ${escapeHtml(u.name)}">
                  ${['Member', 'Librarian', 'Administrator'].map(r => `<option value="${r}" ${u.role === r ? 'selected' : ''}>${r}</option>`).join('')}
                </select>
              </td>
            </tr>`).join('')}
          </tbody>
        </table></div>
      </section>`;

    document.getElementById('admin-reset-demo').addEventListener('click', () => {
      const keepUserId = state.currentUserId;
      state = buildSeedState();
      state.currentUserId = state.users.some(u => u.id === keepUserId) ? keepUserId : 'ADM-3001';
      saveState();
      showToast('Demo catalog (100 books) and sample transactions restored.', 'success');
      refreshCurrentView();
    });
  }

  /* --------------------------------------------------------------------------
     MOBILE SIDEBAR HELPERS
  -------------------------------------------------------------------------- */
  function openMobileSidebar() {
    document.getElementById('app-sidebar').classList.add('open');
    document.getElementById('sidebar-backdrop').hidden = false;
  }

  function closeMobileSidebar() {
    document.getElementById('app-sidebar').classList.remove('open');
    document.getElementById('sidebar-backdrop').hidden = true;
  }

  /* --------------------------------------------------------------------------
     GLOBAL EVENT LISTENERS & DELEGATION
  -------------------------------------------------------------------------- */
  function bindEvents() {
    // Public mobile nav
    const pubToggle = document.getElementById('public-menu-toggle');
    const pubDrawer = document.getElementById('public-mobile-nav');
    pubToggle.addEventListener('click', () => {
      const next = !pubDrawer.hidden;
      pubDrawer.hidden = next;
      pubToggle.setAttribute('aria-expanded', String(!next));
    });
    pubDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      pubDrawer.hidden = true;
      pubToggle.setAttribute('aria-expanded', 'false');
    }));

    // Public catalog controls
    document.getElementById('public-search').addEventListener('input', (e) => {
      publicFilter.query = e.target.value; publicFilter.page = 1; renderPublicBooks();
    });
    document.getElementById('public-genre-filter').addEventListener('change', (e) => {
      publicFilter.genre = e.target.value; publicFilter.page = 1; renderPublicGenres(); renderPublicBooks();
    });
    document.getElementById('public-availability-filter').addEventListener('change', (e) => {
      publicFilter.availability = e.target.value; publicFilter.page = 1; renderPublicBooks();
    });
    document.getElementById('public-sort').addEventListener('change', (e) => {
      publicFilter.sort = e.target.value; publicFilter.page = 1; renderPublicBooks();
    });
    document.getElementById('public-reset-filters').addEventListener('click', () => {
      Object.assign(publicFilter, { query: '', genre: 'ALL', availability: 'ALL', sort: 'catalog', page: 1 });
      document.getElementById('public-search').value = '';
      document.getElementById('public-genre-filter').value = 'ALL';
      document.getElementById('public-availability-filter').value = 'ALL';
      document.getElementById('public-sort').value = 'catalog';
      renderPublicGenres();
      renderPublicBooks();
    });

    // Contact form
    document.getElementById('contact-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value;
      const message = document.getElementById('contact-message').value.trim();
      const fb = document.getElementById('contact-feedback');
      if (!name || !email.includes('@') || message.length < 6) {
        fb.style.color = 'var(--red-700)';
        fb.textContent = 'Please provide your name, a valid email, and a short message.';
        return;
      }
      state.contactMessages.unshift({ id: uid('MSG'), name, email, subject, message, date: isoDate(0) });
      saveState();
      e.target.reset();
      fb.style.color = 'var(--green-700)';
      fb.textContent = 'Thank you. Your message has been sent to the BookBridge Library Desk.';
      showToast('Contact message sent.', 'success');
    });

    // Auth tabs & password visibility
    document.querySelectorAll('[data-auth-tab]').forEach(btn => {
      btn.addEventListener('click', () => switchAuthTab(btn.dataset.authTab));
    });
    document.querySelectorAll('[data-toggle-pw]').forEach(btn => {
      btn.addEventListener('click', () => {
        const inp = document.getElementById(btn.dataset.togglePw);
        const show = inp.type === 'password';
        inp.type = show ? 'text' : 'password';
        btn.textContent = show ? 'Hide' : 'Show';
      });
    });

    // Demo login quick autofill
    document.querySelectorAll('[data-demo-login]').forEach(btn => {
      btn.addEventListener('click', () => {
        const map = {
          member: ['MEM-1001', 'Member', 'Member@123'],
          librarian: ['LIB-2001', 'Librarian', 'Library@123'],
          admin: ['ADM-3001', 'Administrator', 'Admin@123']
        };
        const [id, role, pw] = map[btn.dataset.demoLogin];
        document.getElementById('login-identifier').value = id;
        document.getElementById('login-role').value = role;
        document.getElementById('login-password').value = pw;
        document.getElementById('login-error').textContent = '';
      });
    });

    // Login form submit
    document.getElementById('login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const ident = document.getElementById('login-identifier').value.trim().toLowerCase();
      const role = document.getElementById('login-role').value;
      const pw = document.getElementById('login-password').value;
      const err = document.getElementById('login-error');

      if (!ident || !pw) {
        err.textContent = 'Please enter both email/user ID and password.';
        return;
      }
      const user = state.users.find(u =>
        (u.email.toLowerCase() === ident || u.id.toLowerCase() === ident) &&
        u.password === pw &&
        u.role === role
      );
      if (!user) {
        err.textContent = 'Invalid credentials or selected role mismatch. Try a sample account below.';
        return;
      }
      err.textContent = '';
      state.currentUserId = user.id;
      saveState();
      currentAppView = user.role === 'Librarian' ? 'librarian' : (user.role === 'Administrator' ? 'admin' : 'dashboard');
      showShell('app');
      showToast(`Signed in as ${user.name} (${user.role}).`, 'success');
    });

    // Register form submit
    document.getElementById('register-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('reg-name').value.trim();
      const email = document.getElementById('reg-email').value.trim();
      const phone = document.getElementById('reg-phone').value.trim();
      const userId = document.getElementById('reg-userid').value.trim().toUpperCase();
      const role = document.getElementById('reg-role').value;
      const pw = document.getElementById('reg-password').value;
      const confirm = document.getElementById('reg-confirm').value;
      const err = document.getElementById('register-error');

      if (name.length < 2) { err.textContent = 'Enter your full name.'; return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'Enter a valid email address.'; return; }
      if (!/^\d{10,}$/.test(phone.replace(/\D/g, ''))) { err.textContent = 'Enter a valid phone number (min 10 digits).'; return; }
      if (!userId) { err.textContent = 'Enter a User ID (e.g. MEM-1042).'; return; }
      if (pw.length < 6) { err.textContent = 'Password must be at least 6 characters.'; return; }
      if (pw !== confirm) { err.textContent = 'Passwords do not match.'; return; }
      if (state.users.some(u => u.email.toLowerCase() === email.toLowerCase() || u.id.toUpperCase() === userId)) {
        err.textContent = 'An account with this email or User ID already exists.';
        return;
      }

      const newUser = { id: userId, name, email, phone, password: pw, role, joinedDate: isoDate(0) };
      state.users.push(newUser);
      state.currentUserId = newUser.id;
      pushNotification(newUser.id, 'Welcome to BookBridge', `Your ${role} account (${userId}) is ready. Explore 100 books across 10 genres.`);
      saveState();
      err.textContent = '';
      currentAppView = role === 'Librarian' ? 'librarian' : (role === 'Administrator' ? 'admin' : 'dashboard');
      showShell('app');
      showToast(`Account created for ${name}!`, 'success');
    });

    // Sidebar controls
    document.getElementById('mobile-sidebar-btn').addEventListener('click', openMobileSidebar);
    document.getElementById('sidebar-close-btn').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebar-backdrop').addEventListener('click', closeMobileSidebar);
    document.getElementById('topbar-quick-home').addEventListener('click', () => showShell('public'));
    document.getElementById('logout-btn').addEventListener('click', () => {
      state.currentUserId = null;
      saveState();
      showShell('public');
      showToast('Logged out successfully.');
    });

    document.querySelectorAll('[data-app-view]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        navigateAppView(btn.dataset.appView);
      });
    });

    // Reader controls
    document.getElementById('reader-close-btn').addEventListener('click', closeReader);
    document.querySelectorAll('[data-reader-theme]').forEach(btn => {
      btn.addEventListener('click', () => {
        readerPrefs.theme = btn.dataset.readerTheme;
        saveReaderPrefs();
        applyReaderPrefs();
      });
    });
    document.getElementById('reader-font-dec').addEventListener('click', () => {
      readerPrefs.fontSize = Math.max(14, readerPrefs.fontSize - 2);
      saveReaderPrefs(); applyReaderPrefs();
    });
    document.getElementById('reader-font-inc').addEventListener('click', () => {
      readerPrefs.fontSize = Math.min(28, readerPrefs.fontSize + 2);
      saveReaderPrefs(); applyReaderPrefs();
    });
    document.getElementById('reader-prev-btn').addEventListener('click', () => {
      if (activeReaderPage > 1) { activeReaderPage--; renderReaderPage(); }
    });
    document.getElementById('reader-next-btn').addEventListener('click', () => {
      if (activeReaderPage < activeReaderTotalPages) { activeReaderPage++; renderReaderPage(); }
    });
    document.getElementById('reader-bookmark-btn').addEventListener('click', () => {
      const k = getReaderUserKey();
      const arr = state.bookmarks[k] || [];
      const idx = arr.indexOf(activeReaderPage);
      if (idx >= 0) {
        arr.splice(idx, 1);
        showToast(`Removed bookmark on page ${activeReaderPage}.`);
      } else {
        arr.push(activeReaderPage);
        showToast(`Bookmarked page ${activeReaderPage}.`, 'success');
      }
      state.bookmarks[k] = arr;
      saveState();
      renderReaderPage();
    });
    document.getElementById('reader-bookmarks-list-btn').addEventListener('click', () => {
      const d = document.getElementById('reader-bookmarks-drawer');
      d.hidden = !d.hidden;
    });
    document.getElementById('reader-bookmarks-close').addEventListener('click', () => {
      document.getElementById('reader-bookmarks-drawer').hidden = true;
    });
    document.getElementById('reader-fullscreen-btn').addEventListener('click', () => {
      const overlay = document.getElementById('reader-overlay');
      if (!document.fullscreenElement && overlay.requestFullscreen) {
        overlay.requestFullscreen().catch(() => showToast('Fullscreen view unavailable in embedded preview.'));
      } else if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    });

    // Modal closing
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!document.getElementById('modal-backdrop').hidden) closeModal();
        else if (!document.getElementById('reader-overlay').hidden) closeReader();
      }
    });

    // Global delegated click actions
    document.body.addEventListener('click', (e) => {
      const t = e.target.closest('button, a, [data-book-action]');
      if (!t) return;

      if (t.dataset.action === 'open-auth') {
        openAuthScreen(t.dataset.authMode || 'login');
      } else if (t.dataset.action === 'back-to-home' || t.dataset.action === 'go-home') {
        if (t.dataset.action === 'go-home') showShell('public');
        else showShell('public');
      } else if (t.dataset.action === 'close-modal') {
        closeModal();
      } else if (t.dataset.action === 'view-all-public-books') {
        publicFilter.genre = 'ALL';
        publicFilter.perPage = 100;
        publicFilter.page = 1;
        renderPublicGenres();
        renderPublicBooks();
        document.getElementById('catalog-preview').scrollIntoView({ behavior: 'smooth' });
      } else if (t.dataset.publicGenre) {
        publicFilter.genre = t.dataset.publicGenre;
        publicFilter.page = 1;
        renderPublicGenres();
        renderPublicBooks();
        document.getElementById('catalog-preview').scrollIntoView({ behavior: 'smooth' });
      } else if (t.dataset.pgPrefix) {
        const obj = t.dataset.pgPrefix === 'public' ? publicFilter : appFilter;
        if (t.dataset.pgToggle === 'all') {
          obj.perPage = obj.perPage >= 100 ? 20 : 100;
          obj.page = 1;
        } else if (t.dataset.pg) {
          obj.page = Number(t.dataset.pg);
        }
        if (t.dataset.pgPrefix === 'public') renderPublicBooks();
        else renderAllBooksView(document.getElementById('app-viewport'));
      } else if (t.dataset.bookAction) {
        const id = Number(t.dataset.bookId);
        if (t.dataset.bookAction === 'read') openReader(id);
        else if (t.dataset.bookAction === 'details') openBookDetailsModal(id);
        else if (t.dataset.bookAction === 'borrow') openBorrowModal(id);
        else if (t.dataset.bookAction === 'exchange') openExchangeModal(id, null);
      } else if (t.dataset.modalBookAction) {
        const id = Number(t.dataset.bookId);
        if (t.dataset.modalBookAction === 'read') openReader(id);
        else if (t.dataset.modalBookAction === 'borrow') openBorrowModal(id);
        else if (t.dataset.modalBookAction === 'exchange') openExchangeModal(id, null);
      } else if (t.dataset.gotoView) {
        navigateAppView(t.dataset.gotoView);
      } else if (t.dataset.appGenreJump) {
        appFilter.genre = t.dataset.appGenreJump;
        appFilter.page = 1;
        navigateAppView('books');
      } else if (t.dataset.openRenew) {
        openRenewalModal(t.dataset.openRenew);
      } else if (t.dataset.returnLoan) {
        const br = state.borrows.find(x => x.id === t.dataset.returnLoan);
        if (br) {
          br.status = 'Returned';
          br.returnDate = isoDate(0);
          const bk = state.books.find(b => b.id === br.bookId);
          if (bk) bk.status = 'Available';
          pushNotification(br.userId, 'Book Returned', `"${br.bookTitle}" (${br.id}) checked in on ${formatDisplayDate(isoDate(0))}.`);
          saveState();
          showToast(`"${br.bookTitle}" marked as returned.`, 'success');
          refreshCurrentView();
        }
      } else if (t.dataset.exTab) {
        activeExchangeTab = t.dataset.exTab;
        refreshCurrentView();
      } else if (t.dataset.openNewExchange) {
        openExchangeModal(null, null);
      } else if (t.dataset.proposeListing) {
        openExchangeModal(null, t.dataset.proposeListing);
      } else if (t.dataset.viewExchange) {
        openExchangeDetailsModal(t.dataset.viewExchange);
      } else if (t.dataset.delListing) {
        state.exchangeListings = state.exchangeListings.filter(l => l.id !== t.dataset.delListing);
        saveState();
        showToast('Listing removed.', 'success');
        refreshCurrentView();
      } else if (t.dataset.exDecide) {
        const ex = state.exchanges.find(x => x.id === t.dataset.exDecide);
        if (ex) {
          if (t.dataset.exVerdict === 'accept') {
            ex.peerStatus = 'Accepted';
            ex.librarianStatus = 'Pending Approval';
            ex.status = 'Awaiting Librarian';
            pushNotification(ex.fromUserId, 'Exchange Accepted', `${ex.toUserName} accepted ${ex.id}. Library return date: ${formatDisplayDate(ex.libraryReturnDate)}.`);
            notifyStaff('Exchange Ready for Desk Approval', `${ex.id} (${ex.offeredBookTitle} ↔ ${ex.requestedBookTitle}) accepted by both readers.`);
            showToast('Exchange accepted! Sent to Librarian Desk.', 'success');
          } else {
            ex.peerStatus = 'Rejected';
            ex.status = 'Rejected';
            pushNotification(ex.fromUserId, 'Exchange Declined', `${ex.toUserName} declined exchange request ${ex.id}.`);
            showToast('Exchange request declined.');
          }
          saveState();
          refreshCurrentView();
        }
      } else if (t.dataset.libTab) {
        activeLibrarianTab = t.dataset.libTab;
        refreshCurrentView();
      } else if (t.dataset.libEdit) {
        openBookEditorModal(Number(t.dataset.libEdit));
      } else if (t.dataset.libDel) {
        const bk = state.books.find(b => b.id === Number(t.dataset.libDel));
        if (bk) {
          state.books = state.books.filter(b => b.id !== bk.id);
          saveState();
          showToast(`Deleted "${bk.title}" from catalog.`);
          refreshCurrentView();
        }
      } else if (t.dataset.libBorrow) {
        const br = state.borrows.find(x => x.id === t.dataset.libBorrow);
        const user = currentUser();
        if (br && user) {
          const bk = state.books.find(b => b.id === br.bookId);
          if (t.dataset.verdict === 'approve') {
            br.status = 'Borrowed';
            br.approvedBy = user.name;
            if (bk) bk.status = 'Borrowed';
            pushNotification(br.userId, 'Borrow Approved', `Your loan ${br.id} for "${br.bookTitle}" is approved. Due date: ${formatDisplayDate(br.dueDate)}.`);
            showToast(`Approved borrow ${br.id}.`, 'success');
          } else {
            br.status = 'Rejected';
            if (bk) bk.status = 'Available';
            pushNotification(br.userId, 'Borrow Rejected', `Loan request ${br.id} for "${br.bookTitle}" was declined by the desk.`);
            showToast(`Rejected borrow ${br.id}.`);
          }
          saveState();
          refreshCurrentView();
        }
      } else if (t.dataset.libRenew) {
        const rn = state.renewalHistory.find(x => x.id === t.dataset.libRenew);
        const user = currentUser();
        if (rn && user) {
          const br = state.borrows.find(b => b.id === rn.borrowId);
          if (t.dataset.verdict === 'approve') {
            rn.status = 'Approved';
            rn.processedBy = user.name;
            rn.processedDate = isoDate(0);
            if (br) {
              br.dueDate = rn.newDueDate;
              br.libraryReturnDate = rn.libraryReturnDate;
              br.renewalCount = (br.renewalCount || 0) + 1;
              br.renewalStatus = 'Renewed';
            }
            pushNotification(rn.userId, 'Renewal Approved', `"${rn.bookTitle}" renewed until ${formatDisplayDate(rn.newDueDate)}. Return to library by ${formatDisplayDate(rn.libraryReturnDate)}.`);
            showToast(`Renewal ${rn.id} approved.`, 'success');
          } else {
            rn.status = 'Rejected';
            rn.processedBy = user.name;
            rn.processedDate = isoDate(0);
            if (br) br.renewalStatus = 'Rejected';
            pushNotification(rn.userId, 'Renewal Declined', `Renewal ${rn.id} for "${rn.bookTitle}" was declined. Return by original due date.`);
            showToast(`Renewal ${rn.id} rejected.`);
          }
          saveState();
          refreshCurrentView();
        }
      } else if (t.dataset.libEx) {
        const ex = state.exchanges.find(x => x.id === t.dataset.libEx);
        if (ex) {
          if (t.dataset.verdict === 'approve') {
            ex.librarianStatus = 'Approved';
            ex.status = 'Active Exchange';
            pushNotification(ex.fromUserId, 'Exchange Approved', `${ex.id} approved. Return to library by ${formatDisplayDate(ex.libraryReturnDate)}.`);
            pushNotification(ex.toUserId, 'Exchange Approved', `${ex.id} approved. Return to library by ${formatDisplayDate(ex.libraryReturnDate)}.`);
            showToast(`Approved exchange ${ex.id}.`, 'success');
          } else if (t.dataset.verdict === 'returned') {
            ex.librarianStatus = 'Returned to Library';
            ex.status = 'Returned to Library';
            if (ex.linkedLibraryBookId) {
              const bk = state.books.find(b => b.id === ex.linkedLibraryBookId);
              if (bk && bk.status === 'Reserved for Exchange') bk.status = 'Available';
            }
            showToast(`Marked exchange ${ex.id} returned to library.`, 'success');
          }
          saveState();
          refreshCurrentView();
        }
      } else if (t.dataset.jumpBm) {
        activeReaderPage = Number(t.dataset.jumpBm);
        renderReaderPage();
        document.getElementById('reader-bookmarks-drawer').hidden = true;
      } else if (t.dataset.delBm) {
        const k = getReaderUserKey();
        state.bookmarks[k] = (state.bookmarks[k] || []).filter(p => p !== Number(t.dataset.delBm));
        saveState();
        renderReaderPage();
      }
    });

    // Admin role dropdown change
    document.body.addEventListener('change', (e) => {
      if (e.target.dataset.adminRoleSelect) {
        const u = state.users.find(x => x.id === e.target.dataset.adminRoleSelect);
        if (u) {
          u.role = e.target.value;
          saveState();
          showToast(`Updated ${u.name}'s role to ${u.role}.`, 'success');
          if (u.id === state.currentUserId) syncSidebarUser(u);
          refreshCurrentView();
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     BOOT
  -------------------------------------------------------------------------- */
  function init() {
    bindEvents();
    if (state.currentUserId && currentUser()) {
      showShell('app');
    } else {
      showShell('public');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
