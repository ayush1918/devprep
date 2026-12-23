/**
 * Extensible 19-stage "How to Become a Java Full Stack Developer" roadmap configuration.
 * Linked directly to existing DevPrep courses, lessons, quizzes, and interview question categories
 * so curriculum content is never duplicated and future stages/resources can be added declaratively.
 */
export const ROADMAP_PHASES = [
  'All',
  'Phase 1: Programming & Core Java',
  'Phase 2: DSA & Databases',
  'Phase 3: Modern Frontend',
  'Phase 4: Java Backend & Spring',
  'Phase 5: Cloud, Projects & Interviews'
];

export const JAVA_FULLSTACK_ROADMAP_STAGES = [
  {
    id: 'programming-fundamentals',
    stageNumber: 1,
    phase: 'Phase 1: Programming & Core Java',
    title: 'Programming Fundamentals',
    shortExplanation:
      'Build rock-solid coding logic, variable scoping, control flow, methods, Scanner I/O, and arrays before stepping into object-oriented design.',
    iconKey: 'terminal',
    estimatedHours: 14,
    prerequisiteStageIds: [],
    linkedCourseIds: [1],
    linkedLessonIds: [1013, 1014, 1015],
    linkedQuizIds: [],
    interviewTechs: ['Core Java'],
    topics: [
      {
        title: 'Programming Logic & Syntax Basics',
        subtopics: ['JDK / JRE / JVM flow', 'Keywords & Identifiers', 'Dry-run problem solving']
      },
      {
        title: 'Variables, Data Types & Operators',
        subtopics: ['8 Primitive types', 'Type widening & narrowing', 'Arithmetic, Logical & Ternary operators']
      },
      {
        title: 'Control Statements & Methods',
        subtopics: ['if-else & switch', 'for, while, do-while loops', 'Method parameters & return flow']
      },
      {
        title: 'Scanner Input & Arrays',
        subtopics: ['1D & 2D arrays', 'Array traversal & bounds', 'Basic String utility methods']
      }
    ],
    resources: [
      { label: 'DevPrep Module 1: Lang Fundamentals', type: 'internal', route: '/student/courses/1' },
      { label: 'Oracle Java Language Basics Tutorial', type: 'external', url: 'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/' }
    ],
    exercises: [
      {
        id: 'ex-pf-1',
        title: 'Prime, Palindrome & Fibonacci CLI',
        description: 'Write menu-driven methods using Scanner, loops, and conditional branching without String reversal shortcuts.',
        difficulty: 'Easy'
      },
      {
        id: 'ex-pf-2',
        title: 'Array Frequency & Second Largest Element',
        description: 'Find the second distinct maximum and element frequencies in an integer array in a single O(n) pass.',
        difficulty: 'Easy'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'Why do local variables in Java require explicit initialization before use while instance variables do not?',
        answer: 'Local variables live on the thread stack with no automatic default value, so the compiler rejects uninitialized reads to prevent garbage values. Instance and static fields receive defaults (0, false, null) during object/class allocation.'
      },
      {
        question: 'What is the difference between == on primitives vs == on reference variables?',
        answer: 'On primitives, == compares actual values; on object references, == compares memory addresses rather than internal object contents.'
      }
    ]
  },
  {
    id: 'core-java',
    stageNumber: 2,
    phase: 'Phase 1: Programming & Core Java',
    title: 'Core Java',
    shortExplanation:
      'Master OOPs, memory management, String internals, exception handling, Collections Framework, Generics, and Java 8+ functional programming.',
    iconKey: 'code',
    estimatedHours: 28,
    prerequisiteStageIds: ['programming-fundamentals'],
    linkedCourseIds: [1],
    linkedLessonIds: [1001, 1016, 1002, 1005, 1017, 1006, 1018, 1007, 1003, 1009, 1010, 1011, 1012],
    linkedQuizIds: [1],
    interviewTechs: ['Core Java'],
    topics: [
      {
        title: 'OOPs, Constructors & Casting',
        subtopics: ['Static vs Non-static & SIB/IIB', 'Constructor chaining (this/super)', 'Inheritance, Polymorphism, Abstraction & Encapsulation', 'Upcasting, Downcasting, Enum & Inner classes']
      },
      {
        title: 'Strings, Wrappers & Exception Handling',
        subtopics: ['Object class & String Constant Pool', 'StringBuilder vs StringBuffer', 'Autoboxing & Integer cache', 'try-catch-finally, throw/throws & custom exceptions']
      },
      {
        title: 'Collections Framework & Generics',
        subtopics: ['List, Set & Queue implementations', 'HashMap, LinkedHashMap, Hashtable & TreeMap', 'hashCode/equals contract', 'Iterator vs ListIterator & Generic bounds']
      },
      {
        title: 'Java 8+ Functional Features',
        subtopics: ['@FunctionalInterface & Lambdas', 'Consumer, Predicate, Comparator', 'Interface default methods & Stream pipelines']
      }
    ],
    resources: [
      { label: 'DevPrep Core Java Curriculum', type: 'internal', route: '/student/courses/1' },
      { label: 'Core Java OOP & Collections Quiz', type: 'internal', route: '/student/quizzes' },
      { label: 'Java SE 21 API Specification', type: 'external', url: 'https://docs.oracle.com/en/java/javase/21/docs/api/' }
    ],
    exercises: [
      {
        id: 'ex-cj-1',
        title: 'Employee Deduplication with hashCode & equals',
        description: 'Store Employee records in a HashSet and group employees by department into a TreeMap sorted by department name.',
        difficulty: 'Medium'
      },
      {
        id: 'ex-cj-2',
        title: 'Custom Checked & Unchecked Wallet Exceptions',
        description: 'Implement a BankAccount class throwing InsufficientBalanceException and safely iterating transaction history with ListIterator.',
        difficulty: 'Medium'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'Why must hashCode() and equals() always be overridden together?',
        answer: 'HashMap and HashSet locate buckets via hashCode() before checking equals(). Two equal objects with different hashCodes land in separate buckets, breaking lookups and uniqueness.'
      }
    ]
  },
  {
    id: 'advanced-java',
    stageNumber: 3,
    phase: 'Phase 1: Programming & Core Java',
    title: 'Advanced Java',
    shortExplanation:
      'Go beyond single-threaded apps with Java Multithreading, synchronization locks, ExecutorService, CompletableFuture, File I/O, and Servlets.',
    iconKey: 'cpu',
    estimatedHours: 16,
    prerequisiteStageIds: ['core-java'],
    linkedCourseIds: [2],
    linkedLessonIds: [1019, 2001, 2003, 2004, 2005, 2002],
    linkedQuizIds: [2],
    interviewTechs: ['Advanced Java'],
    topics: [
      {
        title: 'Thread Creation & Lifecycle',
        subtopics: ['Thread vs Runnable', 'start() vs run()', 'Thread states & Daemon threads', 'sleep(), join() & yield()']
      },
      {
        title: 'Locks & Inter-Thread Communication',
        subtopics: ['Race Conditions', 'Object-level vs Class-level lock', 'wait(), notify() & notifyAll()', 'volatile vs synchronized']
      },
      {
        title: 'Modern Concurrency & Web Foundations',
        subtopics: ['ExecutorService thread pools', 'CompletableFuture chaining', 'java.io / NIO File Handling', 'Servlet Lifecycle & Filters']
      }
    ],
    resources: [
      { label: 'DevPrep Advanced Java Track', type: 'internal', route: '/student/courses/2' },
      { label: 'Java Concurrency Assessment', type: 'internal', route: '/student/quizzes' }
    ],
    exercises: [
      {
        id: 'ex-aj-1',
        title: 'Thread-Safe Ticket Counter Simulation',
        description: 'Simulate 5 concurrent users booking 3 shared seats using synchronized methods and compare Object vs Class locks.',
        difficulty: 'Medium'
      },
      {
        id: 'ex-aj-2',
        title: 'Producer-Consumer with wait() and notifyAll()',
        description: 'Coordinate a bounded buffer between producer and consumer threads cleanly handling InterruptedException.',
        difficulty: 'Hard'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'Why are wait(), notify(), and notifyAll() defined on Object instead of Thread?',
        answer: 'Monitor locks belong to every Java object instance rather than to Thread objects, so any locked object can act as the coordination monitor.'
      }
    ]
  },
  {
    id: 'dsa-with-java',
    stageNumber: 4,
    phase: 'Phase 2: DSA & Databases',
    title: 'DSA with Java',
    shortExplanation:
      'Develop algorithmic problem-solving speed in Java across time/space complexity, recursion, linear structures, trees, hashing, and graphs.',
    iconKey: 'gitbranch',
    estimatedHours: 35,
    prerequisiteStageIds: ['core-java'],
    linkedCourseIds: [1],
    linkedLessonIds: [1003, 1009],
    linkedQuizIds: [],
    interviewTechs: ['Core Java'],
    topics: [
      {
        title: 'Complexity & Core Patterns',
        subtopics: ['Big-O Time & Space analysis', 'Two Pointers & Sliding Window', 'Recursion & Backtracking']
      },
      {
        title: 'Linear & Hash Structures',
        subtopics: ['Arrays & Prefix Sums', 'Singly/Doubly LinkedList', 'Stack & Queue / Monotonic Stack', 'HashMap & HashSet frequency patterns']
      },
      {
        title: 'Sorting, Searching & Trees',
        subtopics: ['Binary Search on answer', 'Merge Sort & Quick Sort', 'Binary Trees, BST & Traversals', 'PriorityQueue / Heaps']
      },
      {
        title: 'Graphs & Dynamic Programming',
        subtopics: ['BFS & DFS', 'Topological Sort & Shortest Paths', 'Memoization vs Tabulation DP']
      }
    ],
    resources: [
      { label: 'DevPrep Collections & Map Internals', type: 'internal', route: '/student/courses/1' },
      { label: 'NeetCode / Striver DSA Sheet Patterns', type: 'external', url: 'https://neetcode.io/practice' }
    ],
    exercises: [
      {
        id: 'ex-dsa-1',
        title: 'Two Sum, Valid Parentheses & LRU Cache',
        description: 'Implement O(1) get/put LRU Cache in Java using HashMap + Doubly Linked List (or LinkedHashMap).',
        difficulty: 'Medium'
      },
      {
        id: 'ex-dsa-2',
        title: 'Binary Tree Level Order & Cycle Detection',
        description: 'Write BFS level-order traversal with ArrayDeque and Floyd’s fast/slow pointer cycle detection.',
        difficulty: 'Medium'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'When should you prefer ArrayDeque over Stack or LinkedList for stack/queue problems in Java?',
        answer: 'ArrayDeque is non-synchronized (faster than legacy synchronized Stack), contiguous in memory (better cache locality than LinkedList), and throws no extra per-node allocation overhead.'
      }
    ]
  },
  {
    id: 'dbms-mysql',
    stageNumber: 5,
    phase: 'Phase 2: DSA & Databases',
    title: 'DBMS and MySQL',
    shortExplanation:
      'Model normalized relational tables and master Joins, Subqueries, Window Functions, B+Tree Indexes, and ACID transaction isolation.',
    iconKey: 'database',
    estimatedHours: 14,
    prerequisiteStageIds: ['programming-fundamentals'],
    linkedCourseIds: [10],
    linkedLessonIds: [10001, 10002],
    linkedQuizIds: [5],
    interviewTechs: ['MySQL and SQL'],
    topics: [
      {
        title: 'Relational Modeling & Constraints',
        subtopics: ['Primary, Foreign & Unique keys', '1NF, 2NF, 3NF & BCNF Normalization', 'CHECK & NOT NULL constraints']
      },
      {
        title: 'SQL Query Mastery',
        subtopics: ['INNER, LEFT, RIGHT & SELF JOIN', 'GROUP BY, HAVING & Aggregations', 'Subqueries, CTEs & Window Functions']
      },
      {
        title: 'Performance & Transactions',
        subtopics: ['Clustered vs Secondary B+Tree Indexes', 'Composite Index Leftmost Prefix rule', 'EXPLAIN plans & ACID properties']
      }
    ],
    resources: [
      { label: 'DevPrep MySQL & SQL Course', type: 'internal', route: '/student/courses/10' },
      { label: 'MySQL Joins & Indexing Quiz', type: 'internal', route: '/student/quizzes' }
    ],
    exercises: [
      {
        id: 'ex-db-1',
        title: 'Student Course Analytics SQL Queries',
        description: 'Write JOIN + GROUP BY + DENSE_RANK queries to rank top courses by completion count without duplicates.',
        difficulty: 'Medium'
      },
      {
        id: 'ex-db-2',
        title: 'EXPLAIN Composite Index Verification',
        description: 'Create a composite index on (technology, difficulty) and compare EXPLAIN scan types with and without leftmost column filtering.',
        difficulty: 'Medium'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'What is the Leftmost Prefix Rule for a composite MySQL index on (col_a, col_b, col_c)?',
        answer: 'MySQL can efficiently use the index for queries filtering on (col_a), (col_a, col_b), or (col_a, col_b, col_c), but cannot use the B+Tree index directly when skipping col_a.'
      }
    ]
  },
  {
    id: 'html-css',
    stageNumber: 6,
    phase: 'Phase 3: Modern Frontend',
    title: 'HTML and CSS',
    shortExplanation:
      'Structure accessible semantic HTML5 documents and build clean, responsive multi-device layouts with Flexbox, CSS Grid, and tokens.',
    iconKey: 'layout',
    estimatedHours: 16,
    prerequisiteStageIds: ['programming-fundamentals'],
    linkedCourseIds: [11, 12],
    linkedLessonIds: [11001, 12001],
    linkedQuizIds: [],
    interviewTechs: ['HTML', 'CSS'],
    topics: [
      {
        title: 'Semantic HTML5 & Forms',
        subtopics: ['header, nav, main, article, footer', 'Accessible labels & ARIA', 'Native form validation attributes']
      },
      {
        title: 'Modern CSS3 & Layout Systems',
        subtopics: ['Box model & specificity', '1D Flexbox alignment', '2D CSS Grid templates', 'CSS Custom Properties & media queries']
      }
    ],
    resources: [
      { label: 'DevPrep HTML Course', type: 'internal', route: '/student/courses/11' },
      { label: 'DevPrep CSS Course', type: 'internal', route: '/student/courses/12' }
    ],
    exercises: [
      {
        id: 'ex-hc-1',
        title: 'Responsive Dashboard Shell Layout',
        description: 'Build a collapsible sidebar + sticky navbar + responsive 3-column card grid using only semantic HTML and CSS Grid/Flexbox.',
        difficulty: 'Easy'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'Why prefer semantic landmarks (<main>, <nav>, <button>) over clickable <div> elements?',
        answer: 'Semantic HTML provides built-in keyboard focus, screen reader landmark navigation, and predictable SEO structure.'
      }
    ]
  },
  {
    id: 'javascript',
    stageNumber: 7,
    phase: 'Phase 3: Modern Frontend',
    title: 'JavaScript',
    shortExplanation:
      'Understand browser execution context, closures, DOM manipulation, Event Loop microtasks, Promises, async/await, and ES6+ modules.',
    iconKey: 'sparkles',
    estimatedHours: 18,
    prerequisiteStageIds: ['html-css'],
    linkedCourseIds: [13],
    linkedLessonIds: [13001, 13002],
    linkedQuizIds: [],
    interviewTechs: ['JavaScript'],
    topics: [
      {
        title: 'Core Runtime & Scoping',
        subtopics: ['Call Stack & Event Loop', 'Hoisting, let/const & lexical scope', 'Closures & this binding']
      },
      {
        title: 'DOM & Asynchronous JS',
        subtopics: ['DOM selection & event delegation', 'Promises & Promise.all', 'async/await & try/catch', 'Fetch / Axios error handling']
      },
      {
        title: 'ES6+ Modern Syntax',
        subtopics: ['map, filter, reduce', 'Destructuring & spread/rest', 'ES Modules (import/export)']
      }
    ],
    resources: [
      { label: 'DevPrep JavaScript Course', type: 'internal', route: '/student/courses/13' },
      { label: 'MDN JavaScript Guide', type: 'external', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' }
    ],
    exercises: [
      {
        id: 'ex-js-1',
        title: 'Debounced Search & Fetch Retry Helper',
        description: 'Implement a closure-based debounce(fn, delay) function and an async fetchWithRetry(url, attempts) utility.',
        difficulty: 'Medium'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'In what order do synchronous logs, Promise.then microtasks, and setTimeout macrotasks execute?',
        answer: 'Synchronous call stack code executes first, then the entire microtask queue (Promise callbacks) drains before the next macrotask (setTimeout) runs.'
      }
    ]
  },
  {
    id: 'reactjs',
    stageNumber: 8,
    phase: 'Phase 3: Modern Frontend',
    title: 'React.js',
    shortExplanation:
      'Build component-driven SPAs with React 18 Hooks, Context state, React Router v6 protected navigation, and Spring Boot Axios integration.',
    iconKey: 'atom',
    estimatedHours: 20,
    prerequisiteStageIds: ['javascript'],
    linkedCourseIds: [14],
    linkedLessonIds: [14001, 14002],
    linkedQuizIds: [6],
    interviewTechs: ['React'],
    topics: [
      {
        title: 'Components & Core Hooks',
        subtopics: ['JSX & reconciliation keys', 'useState, useEffect & cleanup', 'useMemo, useCallback & custom hooks']
      },
      {
        title: 'Routing & API State',
        subtopics: ['Context API architecture', 'React Router v6 nested <Outlet />', 'Protected routes & Axios JWT interceptors']
      }
    ],
    resources: [
      { label: 'DevPrep React Course', type: 'internal', route: '/student/courses/14' },
      { label: 'React Hooks & Routing Quiz', type: 'internal', route: '/student/quizzes' }
    ],
    exercises: [
      {
        id: 'ex-re-1',
        title: 'Protected Task Tracker with Custom Hook',
        description: 'Create a useLocalStorage custom hook paired with filterable list state and React Router detail views.',
        difficulty: 'Medium'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'Why are array indices risky as React `key` props in dynamic lists?',
        answer: 'Reordering, inserting, or deleting items shifts indices, causing React reconciliation to attach stale local component state to the wrong item.'
      }
    ]
  },
  {
    id: 'jdbc',
    stageNumber: 9,
    phase: 'Phase 4: Java Backend & Spring',
    title: 'JDBC',
    shortExplanation:
      'Connect Java directly to MySQL with DriverManager, parameterized PreparedStatement (SQL injection protection), transactions, and HikariCP.',
    iconKey: 'plug',
    estimatedHours: 8,
    prerequisiteStageIds: ['core-java', 'dbms-mysql'],
    linkedCourseIds: [3],
    linkedLessonIds: [3001, 3002],
    linkedQuizIds: [],
    interviewTechs: ['JDBC'],
    topics: [
      {
        title: 'Connections & Statements',
        subtopics: ['JDBC Drivers & DataSource', 'Statement vs PreparedStatement', 'ResultSet & try-with-resources']
      },
      {
        title: 'Transactions & Pooling',
        subtopics: ['Manual commit & rollback', 'Batch updates', 'HikariCP connection pooling']
      }
    ],
    resources: [
      { label: 'DevPrep JDBC Course', type: 'internal', route: '/student/courses/3' }
    ],
    exercises: [
      {
        id: 'ex-jdbc-1',
        title: 'Atomic Bank Transfer via PreparedStatement',
        description: 'Disable autoCommit, execute debit + credit PreparedStatements inside try-catch, commit on success, and rollback on failure.',
        difficulty: 'Medium'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'How does PreparedStatement prevent SQL injection compared to Statement?',
        answer: 'PreparedStatement precompiles the parameterized SQL template and binds inputs strictly as typed values rather than concatenating executable SQL text.'
      }
    ]
  },
  {
    id: 'hibernate-jpa',
    stageNumber: 10,
    phase: 'Phase 4: Java Backend & Spring',
    title: 'Hibernate and JPA',
    shortExplanation:
      'Eliminate boilerplate SQL with ORM entity states, JPA relationships, JPQL, Spring Data JPA pagination, and N+1 query resolution.',
    iconKey: 'layers',
    estimatedHours: 22,
    prerequisiteStageIds: ['jdbc'],
    linkedCourseIds: [4, 5],
    linkedLessonIds: [4001, 4002, 5001, 5002],
    linkedQuizIds: [],
    interviewTechs: ['Hibernate', 'JPA'],
    topics: [
      {
        title: 'Hibernate ORM Internals',
        subtopics: ['Transient, Persistent, Detached, Removed', 'Dirty checking & SessionFactory', 'L1 vs L2 Caching']
      },
      {
        title: 'JPA & Spring Data Repositories',
        subtopics: ['EntityManager & JPQL', '@OneToMany / @ManyToOne fetch strategies', 'Solving N+1 with JOIN FETCH / @EntityGraph', 'Pageable & @Transactional(readOnly = true)']
      }
    ],
    resources: [
      { label: 'DevPrep Hibernate Course', type: 'internal', route: '/student/courses/4' },
      { label: 'DevPrep JPA Course', type: 'internal', route: '/student/courses/5' }
    ],
    exercises: [
      {
        id: 'ex-hj-1',
        title: 'Course -> Module -> Lesson Entity Mapping',
        description: 'Model bidirectional JPA relationships with LAZY fetching and eliminate N+1 SQL queries using JOIN FETCH.',
        difficulty: 'Hard'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'How do you identify and resolve the N+1 query problem in Hibernate/JPA?',
        answer: 'Enable SQL logging to spot 1 parent query followed by N child queries; fix selectively with JPQL JOIN FETCH, @EntityGraph, or @BatchSize.'
      }
    ]
  },
  {
    id: 'spring-framework',
    stageNumber: 11,
    phase: 'Phase 4: Java Backend & Spring',
    title: 'Spring Framework',
    shortExplanation:
      'Master what powers Spring Boot under the hood: IoC Container, Constructor Dependency Injection, Bean Scopes, AOP proxies, and Spring MVC.',
    iconKey: 'workflow',
    estimatedHours: 14,
    prerequisiteStageIds: ['advanced-java', 'hibernate-jpa'],
    linkedCourseIds: [6],
    linkedLessonIds: [6001, 6002],
    linkedQuizIds: [],
    interviewTechs: ['Spring Framework'],
    topics: [
      {
        title: 'IoC Container & Beans',
        subtopics: ['ApplicationContext lifecycle', 'Constructor vs Field DI', 'Singleton vs Prototype bean scopes']
      },
      {
        title: 'Spring AOP & MVC Core',
        subtopics: ['@Aspect, Pointcut & @Around', 'Dynamic proxy self-invocation caveat', 'DispatcherServlet request lifecycle']
      }
    ],
    resources: [
      { label: 'DevPrep Spring Framework Course', type: 'internal', route: '/student/courses/6' }
    ],
    exercises: [
      {
        id: 'ex-sf-1',
        title: 'Execution Timing Aspect with @Around',
        description: 'Write a custom @TrackExecution annotation and Spring AOP aspect logging service method latency.',
        difficulty: 'Medium'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'Is a default singleton Spring bean automatically thread-safe?',
        answer: 'No. Only one bean instance exists per ApplicationContext, so singleton services must remain stateless without shared mutable fields.'
      }
    ]
  },
  {
    id: 'spring-boot',
    stageNumber: 12,
    phase: 'Phase 4: Java Backend & Spring',
    title: 'Spring Boot',
    shortExplanation:
      'Accelerate backend delivery with Maven/Gradle starters, Auto-Configuration, Profiles, Actuator health endpoints, and layered architecture.',
    iconKey: 'zap',
    estimatedHours: 16,
    prerequisiteStageIds: ['spring-framework'],
    linkedCourseIds: [7],
    linkedLessonIds: [7001],
    linkedQuizIds: [3],
    interviewTechs: ['Spring Boot'],
    topics: [
      {
        title: 'Auto-Configuration & Configuration',
        subtopics: ['@SpringBootApplication internals', '@ConditionalOnClass / @ConditionalOnMissingBean', 'application.yml & Profiles', 'Spring Boot Actuator']
      },
      {
        title: 'Layered Backend Architecture',
        subtopics: ['Controller -> Service -> Repository', 'Constructor DI & @Transactional', 'Externalized environment config']
      }
    ],
    resources: [
      { label: 'DevPrep Spring Boot Course', type: 'internal', route: '/student/courses/7' },
      { label: 'Spring Boot Deep Dive Quiz', type: 'internal', route: '/student/quizzes' }
    ],
    exercises: [
      {
        id: 'ex-sb-1',
        title: 'Layered Course Catalog Service with Profiles',
        description: 'Configure dev (H2/MySQL) and prod environment profiles with Actuator health check endpoint.',
        difficulty: 'Medium'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'How does @SpringBootApplication wire auto-configuration?',
        answer: 'It combines @SpringBootConfiguration, @ComponentScan, and @EnableAutoConfiguration, evaluating conditional configuration classes on the classpath.'
      }
    ]
  },
  {
    id: 'rest-apis',
    stageNumber: 13,
    phase: 'Phase 4: Java Backend & Spring',
    title: 'REST APIs',
    shortExplanation:
      'Design clean, versioned HTTP APIs using DTO contracts, Jakarta Bean Validation, consistent response envelopes, pagination, and @RestControllerAdvice.',
    iconKey: 'globe',
    estimatedHours: 12,
    prerequisiteStageIds: ['spring-boot'],
    linkedCourseIds: [7],
    linkedLessonIds: [7001, 7002],
    linkedQuizIds: [3],
    interviewTechs: ['Spring Boot'],
    topics: [
      {
        title: 'RESTful Resource Design',
        subtopics: ['HTTP verbs (GET, POST, PUT, PATCH, DELETE)', 'Idempotency & status codes', 'DTOs vs JPA entities']
      },
      {
        title: 'Validation & Global Error Handling',
        subtopics: ['@Valid & Bean Validation', '@RestControllerAdvice exception mapping', 'Pageable sorting & OpenAPI / Swagger']
      }
    ],
    resources: [
      { label: 'DevPrep Global Exception Handling Lesson', type: 'internal', route: '/student/courses/7/lessons/7002' }
    ],
    exercises: [
      {
        id: 'ex-ra-1',
        title: 'Paginated CRUD API with @RestControllerAdvice',
        description: 'Expose validated POST/GET/PUT/DELETE endpoints returning ResponseEntity<ApiResponse<T>> and clean 400/404 ApiError JSON.',
        difficulty: 'Medium'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'Why should REST controllers accept and return DTOs instead of JPA @Entity classes?',
        answer: 'DTOs decouple API contracts from database schema, prevent exposing sensitive fields like passwordHash, avoid LazyInitializationException, and stop mass-assignment attacks.'
      }
    ]
  },
  {
    id: 'spring-security',
    stageNumber: 14,
    phase: 'Phase 4: Java Backend & Spring',
    title: 'Spring Security',
    shortExplanation:
      'Harden APIs with Spring Security 6 SecurityFilterChain, BCrypt password hashing, stateless JWT filters, RBAC roles, and proper CORS rules.',
    iconKey: 'shield',
    estimatedHours: 14,
    prerequisiteStageIds: ['rest-apis'],
    linkedCourseIds: [8],
    linkedLessonIds: [8001, 8002],
    linkedQuizIds: [4],
    interviewTechs: ['Spring Security'],
    topics: [
      {
        title: 'Authentication & Password Security',
        subtopics: ['SecurityFilterChain lambda DSL', 'BCryptPasswordEncoder salting', 'UserDetailsService & AuthenticationManager']
      },
      {
        title: 'Stateless JWT & Authorization',
        subtopics: ['OncePerRequestFilter JWT validation', 'SecurityContextHolder lifecycle', 'RBAC hasRole() & @PreAuthorize', 'CORS configuration']
      }
    ],
    resources: [
      { label: 'DevPrep Spring Security Course', type: 'internal', route: '/student/courses/8' },
      { label: 'Spring Security & JWT Quiz', type: 'internal', route: '/student/quizzes' }
    ],
    exercises: [
      {
        id: 'ex-ss-1',
        title: 'Stateless JWT Register & Login Flow',
        description: 'Hash passwords with BCrypt, issue signed JWT claims on /api/auth/login, and protect /api/admin/** with ROLE_ADMIN.',
        difficulty: 'Hard'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'When is it safe to disable CSRF protection in Spring Security?',
        answer: 'Disable CSRF only for stateless APIs authenticating via explicit Authorization: Bearer JWT headers (never when relying on session cookies).'
      }
    ]
  },
  {
    id: 'microservices',
    stageNumber: 15,
    phase: 'Phase 4: Java Backend & Spring',
    title: 'Microservices',
    shortExplanation:
      'Architect distributed Spring Cloud systems with API Gateway, Config Server, Eureka Discovery, OpenFeign, Resilience4j circuit breakers, and Saga events.',
    iconKey: 'network',
    estimatedHours: 18,
    prerequisiteStageIds: ['spring-security'],
    linkedCourseIds: [9],
    linkedLessonIds: [9001, 9002],
    linkedQuizIds: [],
    interviewTechs: ['Microservices'],
    topics: [
      {
        title: 'Spring Cloud Core Infrastructure',
        subtopics: ['Database-per-Service isolation', 'Spring Cloud Gateway', 'Eureka Service Discovery', 'Spring Cloud Config Server']
      },
      {
        title: 'Resilience & Event-Driven Patterns',
        subtopics: ['OpenFeign declarative clients', 'Resilience4j Circuit Breaker & Fallbacks', 'Kafka async messaging & Saga pattern']
      }
    ],
    resources: [
      { label: 'DevPrep Microservices Course', type: 'internal', route: '/student/courses/9' }
    ],
    exercises: [
      {
        id: 'ex-ms-1',
        title: 'Order + Inventory Services via Gateway & Feign',
        description: 'Route requests through Spring Cloud Gateway, discover services via Eureka, and add a Resilience4j fallback on downstream timeouts.',
        difficulty: 'Hard'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'How does the Saga pattern maintain consistency across microservices without 2-Phase Commit?',
        answer: 'Each service executes a local ACID transaction and emits events; if a later step fails, compensating transactions undo earlier steps.'
      }
    ]
  },
  {
    id: 'git-github',
    stageNumber: 16,
    phase: 'Phase 5: Cloud, Projects & Interviews',
    title: 'Git and GitHub',
    shortExplanation:
      'Collaborate cleanly in engineering teams using feature branching, pull requests, conflict resolution, clean commit history, and GitHub workflows.',
    iconKey: 'gitmerge',
    estimatedHours: 6,
    prerequisiteStageIds: ['programming-fundamentals'],
    linkedCourseIds: [],
    linkedLessonIds: [],
    linkedQuizIds: [],
    interviewTechs: [],
    topics: [
      {
        title: 'Core Git Workflow',
        subtopics: ['init, clone, status, add, commit', '.gitignore for Java/Node (.env, target/, node_modules/)', 'diff, log, stash & reset/revert']
      },
      {
        title: 'Branching & Team Collaboration',
        subtopics: ['Feature branches & merge vs rebase', 'Resolving merge conflicts', 'Pull Requests & code review etiquette']
      }
    ],
    resources: [
      { label: 'Pro Git Book (Official)', type: 'external', url: 'https://git-scm.com/book/en/v2' }
    ],
    exercises: [
      {
        id: 'ex-git-1',
        title: 'Feature Branch + Merge Conflict Simulation',
        description: 'Create two branches editing the same Java service file, resolve the conflict cleanly, and open a descriptive Pull Request.',
        difficulty: 'Easy'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'When should you use `git revert` instead of `git reset --hard`?',
        answer: 'Use `git revert` on shared/pushed branches because it adds a safe compensating commit without rewriting public commit history.'
      }
    ]
  },
  {
    id: 'docker-aws',
    stageNumber: 17,
    phase: 'Phase 5: Cloud, Projects & Interviews',
    title: 'Docker and AWS Basics',
    shortExplanation:
      'Containerize Spring Boot + MySQL applications with Docker & Compose and deploy reliably using core AWS services and CI/CD pipelines.',
    iconKey: 'cloud',
    estimatedHours: 12,
    prerequisiteStageIds: ['spring-boot', 'git-github'],
    linkedCourseIds: [9],
    linkedLessonIds: [],
    linkedQuizIds: [],
    interviewTechs: ['Microservices'],
    topics: [
      {
        title: 'Docker & Multi-Container Apps',
        subtopics: ['Multi-stage Java Dockerfile', 'Images vs Containers vs Volumes', 'docker-compose.yml (Spring Boot + MySQL)']
      },
      {
        title: 'AWS Cloud & CI/CD Basics',
        subtopics: ['IAM least privilege & Security Groups', 'EC2 deployment & RDS MySQL', 'S3 static assets & GitHub Actions CI/CD']
      }
    ],
    resources: [
      { label: 'Spring Boot Docker Guide', type: 'external', url: 'https://spring.io/guides/topicals/spring-boot-docker' }
    ],
    exercises: [
      {
        id: 'ex-da-1',
        title: 'Dockerize Spring Boot + MySQL Stack',
        description: 'Write a multi-stage Dockerfile using Eclipse Temurin JDK/JRE and wire a docker-compose.yml connecting Spring Boot to MySQL via env vars.',
        difficulty: 'Medium'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'Why use multi-stage Docker builds for Spring Boot applications?',
        answer: 'Building the JAR in a JDK stage and copying only the packaged artifact into a slim JRE runtime image cuts image size dramatically and shrinks attack surface.'
      }
    ]
  },
  {
    id: 'fullstack-projects',
    stageNumber: 18,
    phase: 'Phase 5: Cloud, Projects & Interviews',
    title: 'Full Stack Projects',
    shortExplanation:
      'Synthesize Java, Spring Boot, MySQL, JWT Security, and React into production-style capstone systems showcased in your portfolio.',
    iconKey: 'folder',
    estimatedHours: 40,
    prerequisiteStageIds: ['reactjs', 'spring-security', 'docker-aws'],
    linkedCourseIds: [7, 8, 10, 14],
    linkedLessonIds: [],
    linkedQuizIds: [],
    interviewTechs: ['Spring Boot', 'React'],
    topics: [
      {
        title: 'Core CRUD + Auth Projects',
        subtopics: ['Student Management System (Spring Boot + MySQL)', 'Employee Management System (React + REST)', 'JWT Authentication & Role Portal']
      },
      {
        title: 'Production Capstone Systems',
        subtopics: ['E-Commerce Order & Payment Platform', 'Complete DevPrep / SaaS Full Stack App with Docker & CI/CD']
      }
    ],
    resources: [
      { label: 'DevPrep Curriculum Overview', type: 'internal', route: '/courses' }
    ],
    exercises: [
      {
        id: 'ex-fp-1',
        title: 'Deploy a Secured React + Spring Boot App',
        description: 'Connect a React frontend to a Spring Boot + MySQL REST backend with JWT login, pagination, validation, and Docker Compose.',
        difficulty: 'Hard'
      },
      {
        id: 'ex-fp-2',
        title: 'Document Architecture & Postman Collection',
        description: 'Write a production README with ER diagram, env var setup, JUnit tests, and exported Postman API tests on GitHub.',
        difficulty: 'Medium'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'What architectural decisions do interviewers ask about in full-stack capstone projects?',
        answer: 'Expect deep questions on database schema normalization, DTO validation, JWT stateless auth & CORS, N+1 query fixes, global error handling, and deployment trade-offs.'
      }
    ]
  },
  {
    id: 'interview-preparation',
    stageNumber: 19,
    phase: 'Phase 5: Cloud, Projects & Interviews',
    title: 'Interview Preparation',
    shortExplanation:
      'Convert knowledge into offers through timed quizzes, Core Java/SQL/Spring Boot Q&A drills, coding rounds, mock interviews, and resume polish.',
    iconKey: 'briefcase',
    estimatedHours: 20,
    prerequisiteStageIds: ['fullstack-projects'],
    linkedCourseIds: [],
    linkedLessonIds: [],
    linkedQuizIds: [1, 2, 3, 4, 5, 6],
    interviewTechs: ['Core Java', 'Advanced Java', 'Spring Boot', 'Spring Security', 'MySQL and SQL', 'React'],
    topics: [
      {
        title: 'Technical Q&A & Timed Drills',
        subtopics: ['Core Java & OOPs round', 'SQL query & indexing round', 'Spring Boot, Security & Microservices round']
      },
      {
        title: 'Coding, Mock & Career Readiness',
        subtopics: ['DSA live coding practice', 'System design & project walkthroughs', 'Resume, LinkedIn & GitHub portfolio review']
      }
    ],
    resources: [
      { label: 'DevPrep Interview Question Library', type: 'internal', route: '/student/interview-prep' },
      { label: 'DevPrep Timed MCQ Quizzes', type: 'internal', route: '/student/quizzes' },
      { label: 'Bookmarks & Revision Tracker', type: 'internal', route: '/student/bookmarks' }
    ],
    exercises: [
      {
        id: 'ex-ip-1',
        title: 'Pass 3 DevPrep Timed Topic Quizzes (>= 70%)',
        description: 'Benchmark readiness across Core Java, Spring Security, and MySQL under timed conditions.',
        difficulty: 'Medium'
      },
      {
        id: 'ex-ip-2',
        title: 'Revise 15 Bookmarked Interview Questions',
        description: 'Mark core OOP, Collections, Concurrency, and Spring Boot questions as REVISED in Interview Prep.',
        difficulty: 'Medium'
      }
    ],
    stageInterviewQuestions: [
      {
        question: 'How should you structure answers in Java Full Stack technical interviews?',
        answer: 'Lead with a concise 1-sentence definition, explain internal mechanics (e.g., HashMap buckets or FilterChain), share a real project trade-off, and highlight edge cases.'
      }
    ]
  }
];
