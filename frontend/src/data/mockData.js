export const INITIAL_USERS = [
  {
    id: 1,
    fullName: 'Aarav Sharma',
    email: 'aarav.sharma@devprep.io',
    role: 'STUDENT',
    status: 'ACTIVE',
    targetRole: 'Java Full Stack Developer',
    experienceLevel: 'Final Year CS / Fresher',
    bio: 'Building production-grade Spring Boot microservices and React applications.',
    streakDays: 12,
    joinedAt: '2026-09-12',
    avatarInitials: 'AS'
  },
  {
    id: 2,
    fullName: 'Priya Nair',
    email: 'priya.nair@devprep.io',
    role: 'STUDENT',
    status: 'ACTIVE',
    targetRole: 'Backend Java Engineer',
    experienceLevel: '1-2 Years Experience',
    bio: 'Focusing on Spring Security, Hibernate performance tuning, and SQL optimization.',
    streakDays: 8,
    joinedAt: '2026-09-25',
    avatarInitials: 'PN'
  },
  {
    id: 3,
    fullName: 'Rohan Verma',
    email: 'rohan.verma@devprep.io',
    role: 'STUDENT',
    status: 'ACTIVE',
    targetRole: 'Full Stack Engineer',
    experienceLevel: 'Bootcamp Graduate',
    bio: 'Practicing Core Java, JDBC, and React hooks for upcoming technical rounds.',
    streakDays: 5,
    joinedAt: '2026-10-08',
    avatarInitials: 'RV'
  },
  {
    id: 4,
    fullName: 'Ananya Iyer',
    email: 'ananya.iyer@devprep.io',
    role: 'STUDENT',
    status: 'INACTIVE',
    targetRole: 'Java Developer',
    experienceLevel: 'Fresher',
    bio: 'Preparing for campus placements in enterprise Java.',
    streakDays: 0,
    joinedAt: '2026-10-19',
    avatarInitials: 'AI'
  },
  {
    id: 5,
    fullName: 'Vikramaditya Rao',
    email: 'admin@devprep.io',
    role: 'ADMIN',
    status: 'ACTIVE',
    targetRole: 'Lead Curriculum Architect',
    experienceLevel: 'Senior Architect',
    bio: 'Managing DevPrep curriculum, technical assessments, and interview banks.',
    streakDays: 30,
    joinedAt: '2026-08-01',
    avatarInitials: 'VR'
  }
];

export const INITIAL_COURSES = [
  {
    id: 1,
    title: 'Core Java',
    slug: 'core-java',
    category: 'Core Java',
    trackPhase: 'Phase 1: Java Foundations',
    difficulty: 'Beginner',
    roadmapOrder: 1,
    estimatedHours: 26,
    isPublished: true,
    shortDescription: 'Lang Fundamentals, OOPs (Constructors, Polymorphism, Enum, Inner Class), Core Java Library (Strings, Exceptions, Wrappers, File I/O, Collections) & Java 8.',
    description:
      'Complete Core Java syllabus: Module 1 (Lang Fundamentals), Module 2 (OOPs), Module 3 (Core Java Library: Object, Exception Handling, String/Buffer/Builder, Wrappers, Threads, File Handling & Collections), and Module 4 (Java 8 Lambdas & Default Methods).'
  },
  {
    id: 2,
    title: 'Advanced Java',
    slug: 'advanced-java',
    category: 'Advanced Java',
    trackPhase: 'Phase 1: Java Foundations',
    difficulty: 'Intermediate',
    roadmapOrder: 2,
    estimatedHours: 16,
    isPublished: true,
    shortDescription: 'Deep dive into Multithreading, Thread Lifecycle, Object/Class Locks, Inter-Thread Communication & Servlets.',
    description:
      'Understand JVM default threads, Thread vs Runnable, Race Conditions, synchronized Object/Class locks, wait/notify/sleep/join, ExecutorService, and Servlets.'
  },
  {
    id: 3,
    title: 'JDBC',
    slug: 'jdbc',
    category: 'JDBC',
    trackPhase: 'Phase 2: Persistence & Databases',
    difficulty: 'Beginner',
    roadmapOrder: 3,
    estimatedHours: 8,
    isPublished: true,
    shortDescription: 'Connect Java directly to relational databases using DriverManager, PreparedStatement, and Connection Pooling.',
    description:
      'Learn low-level database connectivity in Java, SQL injection prevention via PreparedStatement, batch updates, transactions, and HikariCP pooling.'
  },
  {
    id: 4,
    title: 'Hibernate',
    slug: 'hibernate',
    category: 'Hibernate',
    trackPhase: 'Phase 2: Persistence & Databases',
    difficulty: 'Intermediate',
    roadmapOrder: 4,
    estimatedHours: 12,
    isPublished: true,
    shortDescription: 'Master ORM mapping, SessionFactory, entity states, HQL, lazy/eager fetching, and L1/L2 caching.',
    description:
      'Eliminate boilerplate JDBC code with Hibernate ORM: entity associations, dirty checking, N+1 query resolution, and caching strategies.'
  },
  {
    id: 5,
    title: 'JPA',
    slug: 'jpa',
    category: 'JPA',
    trackPhase: 'Phase 2: Persistence & Databases',
    difficulty: 'Intermediate',
    roadmapOrder: 5,
    estimatedHours: 10,
    isPublished: true,
    shortDescription: 'Standardize persistence with EntityManager, JPQL, Criteria API, and Spring Data JPA repositories.',
    description:
      'Learn the Jakarta Persistence API specification, lifecycle callbacks, entity graphs, derived queries, and pagination with Spring Data JPA.'
  },
  {
    id: 6,
    title: 'Spring Framework',
    slug: 'spring-framework',
    category: 'Spring Framework',
    trackPhase: 'Phase 3: Spring Ecosystem',
    difficulty: 'Intermediate',
    roadmapOrder: 6,
    estimatedHours: 14,
    isPublished: true,
    shortDescription: 'Understand IoC Container, Dependency Injection, Bean Scopes, AOP, and Spring MVC architecture.',
    description:
      'Gain deep clarity on what happens under the hood of Spring: ApplicationContext, bean lifecycle, proxy-based AOP, and DispatcherServlet.'
  },
  {
    id: 7,
    title: 'Spring Boot',
    slug: 'spring-boot',
    category: 'Spring Boot',
    trackPhase: 'Phase 3: Spring Ecosystem',
    difficulty: 'Intermediate',
    roadmapOrder: 7,
    estimatedHours: 20,
    isPublished: true,
    shortDescription: 'Build production REST APIs with Auto-Configuration, Validation, Exception Handling, and Actuator.',
    description:
      'Rapidly develop enterprise backends using Spring Boot 3: starter dependencies, layered architecture, DTO mapping, profiles, and observability.'
  },
  {
    id: 8,
    title: 'Spring Security',
    slug: 'spring-security',
    category: 'Spring Security',
    trackPhase: 'Phase 3: Spring Ecosystem',
    difficulty: 'Advanced',
    roadmapOrder: 8,
    estimatedHours: 12,
    isPublished: true,
    shortDescription: 'Secure APIs using SecurityFilterChain, BCrypt, stateless JWT authentication, and RBAC.',
    description:
      'Protect REST endpoints with custom JWT filters, UserDetailsService, method-level @PreAuthorize checks, and CORS/CSRF hardening.'
  },
  {
    id: 9,
    title: 'Microservices',
    slug: 'microservices',
    category: 'Microservices',
    trackPhase: 'Phase 4: Distributed Systems',
    difficulty: 'Advanced',
    roadmapOrder: 9,
    estimatedHours: 16,
    isPublished: true,
    shortDescription: 'Architect distributed systems with API Gateway, Eureka Discovery, Feign, Resilience4j, and Kafka.',
    description:
      'Design scalable services using Spring Cloud: service registry, circuit breakers, distributed tracing, Saga patterns, and inter-service communication.'
  },
  {
    id: 10,
    title: 'MySQL and SQL',
    slug: 'mysql-and-sql',
    category: 'MySQL and SQL',
    trackPhase: 'Phase 2: Persistence & Databases',
    difficulty: 'Beginner',
    roadmapOrder: 10,
    estimatedHours: 12,
    isPublished: true,
    shortDescription: 'Write optimal Joins, Subqueries, Window Functions, B-Tree Indexes, and normalized schemas.',
    description:
      'Master relational data modeling, ACID properties, execution plans (EXPLAIN), composite indexing, and complex analytical queries in MySQL.'
  },
  {
    id: 11,
    title: 'HTML',
    slug: 'html',
    category: 'HTML',
    trackPhase: 'Phase 5: Modern Frontend',
    difficulty: 'Beginner',
    roadmapOrder: 11,
    estimatedHours: 6,
    isPublished: true,
    shortDescription: 'Structure accessible, semantic web documents with HTML5 forms, media, and ARIA landmarks.',
    description:
      'Build clean, SEO-friendly, accessible document structures using semantic HTML5 elements, native form validation, and modern attributes.'
  },
  {
    id: 12,
    title: 'CSS',
    slug: 'css',
    category: 'CSS',
    trackPhase: 'Phase 5: Modern Frontend',
    difficulty: 'Beginner',
    roadmapOrder: 12,
    estimatedHours: 10,
    isPublished: true,
    shortDescription: 'Craft responsive SaaS layouts using Flexbox, CSS Grid, Custom Properties, and animations.',
    description:
      'Design modern interfaces from scratch with Flexbox, 2D CSS Grid systems, design tokens, media queries, and hardware-accelerated transitions.'
  },
  {
    id: 13,
    title: 'JavaScript',
    slug: 'javascript',
    category: 'JavaScript',
    trackPhase: 'Phase 5: Modern Frontend',
    difficulty: 'Intermediate',
    roadmapOrder: 13,
    estimatedHours: 16,
    isPublished: true,
    shortDescription: 'Master Closures, Event Loop, Promises, Async/Await, ES6+ modules, and DOM APIs.',
    description:
      'Gain interview-ready mastery of JavaScript execution context, prototypes, asynchronous patterns, array transformers, and Fetch/Axios workflows.'
  },
  {
    id: 14,
    title: 'React',
    slug: 'react',
    category: 'React',
    trackPhase: 'Phase 5: Modern Frontend',
    difficulty: 'Intermediate',
    roadmapOrder: 14,
    estimatedHours: 18,
    isPublished: true,
    shortDescription: 'Build reactive SPAs with Hooks, Context API, React Router, performance tuning, and REST integration.',
    description:
      'Architect modular single-page applications in React 18 using functional components, custom hooks, protected routing, and clean state management.'
  }
];

export const INITIAL_MODULES = [
  // Core Java (1)
  { id: 105, courseId: 1, title: 'Module 1: Lang Fundamentals', description: 'Introduction, Keywords, Data Types, Variables, Operators, Control Statements, Methods, Identifiers, Scanner, Arrays & String utility methods.', orderIndex: 1 },
  { id: 101, courseId: 1, title: 'Module 2: OOPs', description: 'Static vs Non-Static, Class & Object, Memory Management, Initialization Blocks, Constructors, Inheritance, Casting, Polymorphism, Abstraction, Encapsulation, Has-A, Enum & Inner Class.', orderIndex: 2 },
  { id: 103, courseId: 1, title: 'Module 3: Core Java Library', description: 'Class Object, Exception Handling, Class String, StringBuffer, StringBuilder, Wrapper Classes, Threads (Multithreading), File Handling & Collection Frameworks.', orderIndex: 3 },
  { id: 104, courseId: 1, title: 'Module 4: Java 8 Features', description: '@FunctionalInterface, Lambda expressions, Consumer/Predicate/Comparator & interface default methods.', orderIndex: 4 },
  // Advanced Java (2)
  { id: 201, courseId: 2, title: 'Multithreading, Locks & Concurrency', description: 'Thread vs Runnable, lifecycle, sleep/join/yield, Object vs Class locks, wait/notify & ExecutorService.', orderIndex: 1 },
  { id: 202, courseId: 2, title: 'Servlets & Web Foundations', description: 'HttpServlet request lifecycle, filters, and session management.', orderIndex: 2 },
  // JDBC (3)
  { id: 301, courseId: 3, title: 'JDBC Architecture & Statements', description: 'Drivers, Connection management, PreparedStatement vs Statement.', orderIndex: 1 },
  { id: 302, courseId: 3, title: 'Transactions & Connection Pooling', description: 'Commit/rollback boundaries, batch processing, and HikariCP.', orderIndex: 2 },
  // Hibernate (4)
  { id: 401, courseId: 4, title: 'ORM Fundamentals & Entity States', description: 'Transient, Persistent, Detached states and SessionFactory lifecycle.', orderIndex: 1 },
  { id: 402, courseId: 4, title: 'Associations & Caching', description: 'OneToMany, ManyToMany, FetchType strategies, and First/Second Level Cache.', orderIndex: 2 },
  // JPA (5)
  { id: 501, courseId: 5, title: 'EntityManager & JPQL', description: 'Standardized JPA annotations, JPQL queries, and locking modes.', orderIndex: 1 },
  { id: 502, courseId: 5, title: 'Spring Data JPA Repositories', description: 'Derived query methods, Pageable sorting, and @EntityGraph.', orderIndex: 2 },
  // Spring Framework (6)
  { id: 601, courseId: 6, title: 'IoC Container & Dependency Injection', description: 'BeanFactory vs ApplicationContext, Constructor DI, and Bean Scopes.', orderIndex: 1 },
  { id: 602, courseId: 6, title: 'Aspect-Oriented Programming & MVC', description: '@Aspect, Pointcuts, Advice types, and DispatcherServlet flow.', orderIndex: 2 },
  // Spring Boot (7)
  { id: 701, courseId: 7, title: 'Auto-Configuration & REST APIs', description: '@SpringBootApplication internals, @RestController, DTOs, and Bean Validation.', orderIndex: 1 },
  { id: 702, courseId: 7, title: 'Production Architecture & Exceptions', description: '@RestControllerAdvice, structured API responses, Profiles, and Actuator.', orderIndex: 2 },
  // Spring Security (8)
  { id: 801, courseId: 8, title: 'SecurityFilterChain & Password Hashing', description: 'AuthenticationManager, BCryptPasswordEncoder, and UserDetailsService.', orderIndex: 1 },
  { id: 802, courseId: 8, title: 'Stateless JWT & RBAC', description: 'OncePerRequestFilter JWT validation, claims extraction, and @PreAuthorize.', orderIndex: 2 },
  // Microservices (9)
  { id: 901, courseId: 9, title: 'Service Discovery & API Gateway', description: 'Eureka Server, Spring Cloud Gateway routing, and OpenFeign clients.', orderIndex: 1 },
  { id: 902, courseId: 9, title: 'Resilience & Event-Driven Patterns', description: 'Circuit breakers with Resilience4j, distributed tracing, and Saga pattern.', orderIndex: 2 },
  // MySQL and SQL (10)
  { id: 1001, courseId: 10, title: 'Joins, Aggregations & Subqueries', description: 'INNER/LEFT joins, GROUP BY vs HAVING, and CTEs.', orderIndex: 1 },
  { id: 1002, courseId: 10, title: 'Indexing & Query Optimization', description: 'B-Tree indexes, composite keys, EXPLAIN plans, and normalization.', orderIndex: 2 },
  // HTML (11)
  { id: 1101, courseId: 11, title: 'Semantic HTML5 & Accessibility', description: 'Landmarks, forms, validation attributes, and ARIA essentials.', orderIndex: 1 },
  // CSS (12)
  { id: 1201, courseId: 12, title: 'Modern Layouts: Flexbox & Grid', description: 'Responsive 2D grids, alignment, custom properties, and fluid typography.', orderIndex: 1 },
  // JavaScript (13)
  { id: 1301, courseId: 13, title: 'Execution Context, Closures & Event Loop', description: 'Call stack, microtask queue, lexical scoping, and this binding.', orderIndex: 1 },
  { id: 1302, courseId: 13, title: 'Async JS & Modern ES6+', description: 'Promises, async/await error handling, destructuring, and modules.', orderIndex: 2 },
  // React (14)
  { id: 1401, courseId: 14, title: 'Components, Hooks & State Architecture', description: 'useState, useEffect, useMemo, custom hooks, and Context API.', orderIndex: 1 },
  { id: 1402, courseId: 14, title: 'Routing & Spring Boot API Integration', description: 'React Router v6 protected routes, Axios interceptors, and error boundaries.', orderIndex: 2 }
];

export const INITIAL_LESSONS = [
  // Core Java - Module 1 (105): Lang Fundamentals
  {
    id: 1013,
    moduleId: 105,
    title: 'Introduction, Keywords, Identifiers, Data Types & Variables',
    durationMinutes: 18,
    orderIndex: 1,
    content:
      'Java runs on the "Write Once, Run Anywhere" principle via JDK (compiler javac + tools), JRE, and JVM bytecode execution. Reserved Keywords (50+ such as class, static, final, void) have fixed meanings and cannot be used as Identifiers. Identifiers name classes, variables, and methods (letters, digits, _, $, cannot start with a digit). Primitive Data Types come in 8 sizes: byte (1B), short (2B), int (4B), long (8B), float (4B), double (8B), char (2B Unicode), and boolean. Variables divide into Local (method/stack, must be initialized before use), Instance (heap, default values per object), and Static (class-level, shared across instances).',
    codeExample: `public class FundamentalsDemo {
    static String platform = "DevPrep"; // Static variable
    int version = 17;                   // Instance variable

    public static void main(String[] args) {
        int score = 95;                 // Local variable (must initialize)
        double accuracy = 92.5;
        char grade = 'A';
        boolean passed = true;

        FundamentalsDemo app = new FundamentalsDemo();
        System.out.println(platform + " Java " + app.version + " | Score: " + score + " (" + grade + ", passed=" + passed + ", acc=" + accuracy + ")");
    }
}`,
    outputExample: `DevPrep Java 17 | Score: 95 (A, passed=true, acc=92.5)`,
    keyTakeaways: [
      'Keywords are lowercase reserved words (int, class, return); null, true, and false are reserved literals.',
      'Local variables receive NO default value and cause a compile error if read before initialization.',
      'Primitive types store direct values; non-primitive reference types store Heap object addresses.'
    ]
  },
  {
    id: 1014,
    moduleId: 105,
    title: 'Operators, Control Statements & Methods',
    durationMinutes: 20,
    orderIndex: 2,
    content:
      'Java Operators include Arithmetic (+, -, *, /, %), Unary (++, --, !), Relational (<, >, ==), Logical (&&, || short-circuiting), Assignment (+=), and Ternary (cond ? a : b). Control Statements branch with if / else-if / switch and loop with for, while, do-while, break, and continue. Methods encapsulate reusable behavior using [modifiers] returnType methodName(parameters) and communicate back via return (passing primitive or reference values strictly by value).',
    codeExample: `public class ControlAndMethodDemo {
    static String evaluateGrade(int marks) {
        if (marks >= 90) return "Distinction";
        else if (marks >= 70) return "First Class";
        else return "Needs Practice";
    }

    public static void main(String[] args) {
        int[] scores = {65, 78, 94};
        for (int s : scores) {
            String status = (s >= 70) ? "PASS" : "RETRY";
            System.out.println(s + " -> " + evaluateGrade(s) + " [" + status + "]");
        }
    }
}`,
    outputExample: `65 -> Needs Practice [RETRY]
78 -> First Class [PASS]
94 -> Distinction [PASS]`,
    keyTakeaways: [
      '&& and || short-circuit evaluation once the outcome is known.',
      'do-while executes at least once even if the condition starts false.',
      'break exits the innermost loop/switch; continue skips to the next iteration.'
    ]
  },
  {
    id: 1015,
    moduleId: 105,
    title: 'Scanner Input, Arrays & String Utility Methods',
    durationMinutes: 22,
    orderIndex: 3,
    content:
      'java.util.Scanner reads typed console input using nextInt(), nextDouble(), next() (single word), and nextLine() (full line—watch out for leftover newline characters after nextInt()). Arrays are fixed-size indexed containers storing homogeneous elements in contiguous Heap memory (arr.length is a property, not a method). Strings offer rich utility methods such as length(), charAt(), substring(), toUpperCase(), trim(), split(), replace(), contains(), equalsIgnoreCase(), and indexOf().',
    codeExample: `import java.util.*;

public class ArrayAndStringUtilsDemo {
    public static void main(String[] args) {
        String raw = "  Core Java, OOPs, Library  ";
        String cleaned = raw.trim();
        String[] topics = cleaned.split(",\\\\s*");

        System.out.println("Topic count: " + topics.length);
        System.out.println("First char: " + cleaned.charAt(0));
        System.out.println("Topics Array: " + Arrays.toString(topics));

        int[][] matrix = { {1, 2}, {3, 4} };
        System.out.println("Matrix[1][0]: " + matrix[1][0]);
    }
}`,
    outputExample: `Topic count: 3
First char: C
Topics Array: [Core Java, OOPs, Library]
Matrix[1][0]: 3`,
    keyTakeaways: [
      'Scanner.nextLine() right after nextInt() reads an empty string unless you consume the newline.',
      'Array size is fixed upon creation and checked at runtime (ArrayIndexOutOfBoundsException).',
      'String utility methods never mutate the original String—they return a new String.'
    ]
  },

  // Core Java - Module 2 (101): OOPs
  {
    id: 1001,
    moduleId: 101,
    title: 'Static vs Non-Static, Class & Object, Memory & Initialization Blocks',
    durationMinutes: 22,
    orderIndex: 1,
    content:
      'A Class is a blueprint; an Object (new) is a runtime instance allocated on the Heap. Memory Management splits into Method Area / Metaspace (class metadata, static variables, Static Initialization Blocks), Stack (method frames, local variables, object references), and Heap (object instances + Instance Initialization Blocks). Execution order trick: all Static Blocks & static variable initializers execute once during class loading before main(); whenever new creates an object, Instance Initialization Blocks run first, immediately followed by the Constructor body.',
    codeExample: `class Parent {
    static { System.out.println("1. Parent static block (SIB)"); }
    { System.out.println("3. Parent instance block (IIB)"); }
    Parent() { System.out.println("4. Parent constructor"); }
}

public class MemoryAndBlocksDemo extends Parent {
    static int batch = 2026;
    static { System.out.println("2. Child static block: batch=" + batch); }
    { System.out.println("5. Child instance block (IIB)"); }
    MemoryAndBlocksDemo() { System.out.println("6. Child constructor"); }

    public static void main(String[] args) {
        new MemoryAndBlocksDemo();
    }
}`,
    outputExample: `1. Parent static block (SIB)
2. Child static block: batch=2026
3. Parent instance block (IIB)
4. Parent constructor
5. Child instance block (IIB)
6. Child constructor`,
    keyTakeaways: [
      'Static Initialization Blocks (SIB) execute once on class load in top-to-bottom order.',
      'Instance Initialization Blocks (IIB) execute every time an object is created, right after super() and before constructor statements.',
      'Static methods cannot access non-static members directly without an object reference.'
    ]
  },
  {
    id: 1016,
    moduleId: 101,
    title: 'Constructors, Constructor Chaining (this/super) & Has-A Relation',
    durationMinutes: 20,
    orderIndex: 2,
    content:
      'Constructors initialize newly created objects, share the exact class name, have NO return type, and cannot be static, abstract, final, or overridden. Constructor Chaining delegates initialization from one constructor to another using this(...) (same class) or super(...) (parent class), and either call must be the first line inside the constructor. Making all constructors private prevents external instantiation (Singleton pattern). Has-A Relationship (Composition / Aggregation) connects classes by holding a reference field inside another class (e.g., Student HAS-A Course) and is often favored over rigid inheritance.',
    codeExample: `class Address {
    String city;
    Address(String city) { this.city = city; }
}

class UserAccount {
    String name;
    Address address; // HAS-A relationship

    UserAccount() {
        this("Aarav", new Address("Bengaluru")); // Constructor chaining
    }
    UserAccount(String name, Address address) {
        this.name = name;
        this.address = address;
    }
    public static void main(String[] args) {
        UserAccount u = new UserAccount();
        System.out.println(u.name + " lives in " + u.address.city);
    }
}`,
    outputExample: `Aarav lives in Bengaluru`,
    keyTakeaways: [
      'Java supplies a default no-arg constructor ONLY if you define zero constructors explicitly.',
      'this() and super() cannot both appear in the same constructor.',
      'Has-A (composition) models ownership ("Student has an Address") without tight inheritance coupling.'
    ]
  },
  {
    id: 1002,
    moduleId: 101,
    title: 'Inheritance, Method Overloading, Overriding & Polymorphism',
    durationMinutes: 24,
    orderIndex: 3,
    content:
      'Inheritance establishes an IS-A relationship (Single, Multilevel, Hierarchical; Java avoids multiple class inheritance to prevent diamond ambiguity). Method Overloading (Compile-Time Polymorphism) declares multiple methods with the same name and distinct parameter lists—even main() can be overloaded. Method Overriding (Runtime Polymorphism) redefines an inherited method in a subclass with the same signature and compatible visibility/covariant return type. Remember: private, final, and static methods cannot be overridden.',
    codeExample: `class Calculator {
    int add(int a, int b) { return a + b; }          // Overloading
    double add(double a, double b) { return a + b; } // Overloading
}

class Notification {
    void send() { System.out.println("Generic alert"); }
}
class EmailNotification extends Notification {
    @Override void send() { System.out.println("Email sent via SMTP"); } // Overriding
}

public class PolymorphismDemo {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        Notification n = new EmailNotification(); // Runtime polymorphism
        System.out.println("Sum: " + calc.add(10, 20));
        n.send();
    }
}`,
    outputExample: `Sum: 30
Email sent via SMTP`,
    keyTakeaways: [
      'Overloading resolves at compile time by method signature; overriding resolves at runtime by Heap object type.',
      'Subclasses cannot narrow access visibility when overriding (e.g., public cannot become protected).',
      'Redeclaring a parent static method in a child class is Method Hiding, not overriding.'
    ]
  },
  {
    id: 1005,
    moduleId: 101,
    title: 'Type Casting, Abstraction & Encapsulation',
    durationMinutes: 22,
    orderIndex: 4,
    content:
      'Primitive Type Casting widens implicitly (int -> double) and narrows explicitly ((int) 9.8). Class-Type Casting converts references: Upcasting (Child -> Parent) is implicit and unlocks polymorphism; Downcasting (Parent -> Child) is explicit and throws ClassCastException if the Heap object is not of that child type—always verify with instanceof. Abstraction hides implementation details using abstract classes (can hold constructors & state) and interfaces (contracts + Java 8 default/static methods). Encapsulation binds private fields with validated public getters/setters using Java access specifiers (private, default, protected, public).',
    codeExample: `interface PaymentGateway {
    void pay(double amount);
}

class UpiGateway implements PaymentGateway {
    private double limit = 50000; // Encapsulation
    public double getLimit() { return limit; }
    @Override public void pay(double amount) {
        if (amount <= limit) System.out.println("Paid " + amount + " via UPI");
    }
}

public class CastingAndAbstractionDemo {
    public static void main(String[] args) {
        PaymentGateway gw = new UpiGateway(); // Upcasting
        gw.pay(1200);
        if (gw instanceof UpiGateway upi) {     // Safe Downcasting
            System.out.println("Daily limit: " + upi.getLimit());
        }
    }
}`,
    outputExample: `Paid 1200.0 via UPI
Daily limit: 50000.0`,
    keyTakeaways: [
      'Upcasting exposes only Parent/Interface members at compile time while running overridden Child code.',
      'Abstract classes CAN have constructors (called via super()), even though they cannot be instantiated directly.',
      'Access modifiers from strictest to widest: private -> package-default -> protected -> public.'
    ]
  },
  {
    id: 1017,
    moduleId: 101,
    title: 'ENUM & Inner Classes in Java',
    durationMinutes: 16,
    orderIndex: 5,
    content:
      'An enum (introduced in Java 5) defines a fixed set of type-safe constants; behind the scenes every enum extends java.lang.Enum, supports constructors (always private), fields, and custom methods. Inner Classes nest classes inside another class for logical grouping and encapsulation: Member Inner Class (tied to an outer object), Static Nested Class (no outer instance needed), Local Inner Class (inside a method), and Anonymous Inner Class (inline implementation of an interface or abstract class).',
    codeExample: `enum Difficulty {
    EASY(10), MEDIUM(20), HARD(30);
    private final int points;
    Difficulty(int points) { this.points = points; }
    public int getPoints() { return points; }
}

public class EnumAndInnerDemo {
    static class NestedHelper {
        void greet() { System.out.println("Inside static nested class"); }
    }
    public static void main(String[] args) {
        Difficulty d = Difficulty.HARD;
        System.out.println(d + " -> " + d.getPoints() + " pts");
        new NestedHelper().greet();
    }
}`,
    outputExample: `HARD -> 30 pts
Inside static nested class`,
    keyTakeaways: [
      'Enum constructors are implicitly private and cannot be invoked with new.',
      'Static nested classes do not require an enclosing outer class instance; non-static inner classes do.',
      'Anonymous inner classes are largely replaced by Lambdas for functional interfaces in Java 8+.'
    ]
  },

  // Core Java - Module 3 (103): Core Java Library
  {
    id: 1006,
    moduleId: 103,
    title: 'Class Object, Class String, StringBuffer & StringBuilder',
    durationMinutes: 22,
    orderIndex: 1,
    content:
      'java.lang.Object is the root of every Java class, defining toString(), equals(), hashCode(), getClass(), clone(), wait(), notify(), and notifyAll(). String is immutable and backed by the String Constant Pool (SCP): literals ("DevPrep") share pooled references, whereas new String("DevPrep") always allocates a separate Heap object. When modifying text repeatedly, String creates garbage copies; instead use StringBuffer (synchronized, thread-safe, slower) or StringBuilder (unsynchronized, faster, preferred for single-threaded builders).',
    codeExample: `public class ObjectAndStringLibraryDemo {
    public static void main(String[] args) {
        String s1 = "DevPrep";
        String s2 = "DevPrep";
        String s3 = new String("DevPrep");

        System.out.println("SCP ref (s1 == s2): " + (s1 == s2));
        System.out.println("Heap ref (s1 == s3): " + (s1 == s3));
        System.out.println("Content equals: " + s1.equals(s3));

        StringBuilder sb = new StringBuilder("Core");
        sb.append(" Java Library");
        StringBuffer sbf = new StringBuffer("Thread-Safe");
        System.out.println(sb + " | " + sbf);
    }
}`,
    outputExample: `SCP ref (s1 == s2): true
Heap ref (s1 == s3): false
Content equals: true
Core Java Library | Thread-Safe`,
    keyTakeaways: [
      '== checks reference equality; equals() (when overridden) checks logical value equality.',
      'String immutability enables SCP sharing, security, and safe HashMap key hashCode caching.',
      'StringBuffer is synchronized (JDK 1.0); StringBuilder is non-synchronized (JDK 1.5).'
    ]
  },
  {
    id: 1018,
    moduleId: 103,
    title: 'Wrapper Classes: Autoboxing, Unboxing & Integer Cache',
    durationMinutes: 15,
    orderIndex: 2,
    content:
      'Collections and Generics work only with objects, not primitives—so Java provides 8 Wrapper classes in java.lang (Byte, Short, Integer, Long, Float, Double, Character, Boolean). Autoboxing automatically converts primitive -> wrapper (Integer x = 10), and Unboxing converts wrapper -> primitive (int y = x; throws NullPointerException if x is null). Useful utilities include Integer.parseInt("42") (returns int) and Integer.valueOf("42") (returns cached Integer for -128..127).',
    codeExample: `public class WrapperDemo {
    public static void main(String[] args) {
        Integer a = 127;
        Integer b = 127;
        Integer c = 200;
        Integer d = 200;

        System.out.println("Cached (-128..127): " + (a == b));
        System.out.println("Outside cache (200 == 200): " + (c == d));
        System.out.println("equals(): " + c.equals(d));
        System.out.println("Parsed: " + (Integer.parseInt("50") + 10));
    }
}`,
    outputExample: `Cached (-128..127): true
Outside cache (200 == 200): false
equals(): true
Parsed: 60`,
    keyTakeaways: [
      'Always compare Wrapper objects with .equals(), never ==, because Integer caching only covers -128 to 127.',
      'Unboxing a null Wrapper reference throws NullPointerException.',
      'parseInt() returns primitive int; valueOf() returns a Wrapper object.'
    ]
  },
  {
    id: 1007,
    moduleId: 103,
    title: 'Exception Handling: try-catch-finally, throw, throws & Custom Exceptions',
    durationMinutes: 22,
    orderIndex: 3,
    content:
      'Throwable branches into Error (fatal JVM issues like OutOfMemoryError) and Exception. Checked exceptions (IOException, SQLException, ClassNotFoundException) are checked at compile time; Unchecked RuntimeExceptions (NullPointerException, ArithmeticException, ClassCastException) appear at runtime. Use try-catch-finally (try-finally is valid; multiple catch blocks go from child to parent). finally always executes—except on System.exit(0) or fatal JVM Errors. Use throw to raise an exception instance (code after throw is unreachable), throws to declare checked exceptions on a method signature, and extend Exception/RuntimeException for Custom Exceptions.',
    codeExample: `class InvalidScoreException extends RuntimeException {
    InvalidScoreException(String msg) { super(msg); }
}

public class ExceptionLibraryDemo {
    static int validate(int score) {
        try {
            if (score < 0) throw new InvalidScoreException("Negative score: " + score);
            return score;
        } catch (InvalidScoreException e) {
            System.out.println("Caught: " + e.getMessage());
            return 0;
        } finally {
            System.out.println("finally cleanup executed");
        }
    }
    public static void main(String[] args) {
        System.out.println("Final Score: " + validate(-10));
    }
}`,
    outputExample: `Caught: Negative score: -10
finally cleanup executed
Final Score: 0`,
    keyTakeaways: [
      'ClassNotFoundException is a checked Exception (dynamic Class.forName failure); NoClassDefFoundError is an Error.',
      'Statements immediately after throw in the same block cause an unreachable statement error.',
      'Always order subclass catch blocks before superclass Exception catch blocks.'
    ]
  },
  {
    id: 1019,
    moduleId: 103,
    title: 'Threads (Multithreading Basics) & File Handling (java.io)',
    durationMinutes: 20,
    orderIndex: 4,
    content:
      'Multithreading allows concurrent execution via Thread or Runnable (deep-dived in Advanced Java: start() vs run(), Thread Life Cycle, Object/Class Locks, wait/notify). For File Handling in java.io, File represents file/directory metadata, FileWriter/FileReader perform character I/O, and BufferedWriter/BufferedReader buffer lines efficiently. Always close streams cleanly using Java 7 try-with-resources (AutoCloseable) to avoid file handle leaks.',
    codeExample: `import java.io.*;

public class FileAndThreadIntroDemo {
    public static void main(String[] args) throws IOException {
        Thread worker = new Thread(() -> System.out.println("Async log thread active"));
        worker.start();

        StringWriter buffer = new StringWriter();
        try (BufferedWriter bw = new BufferedWriter(buffer)) {
            bw.write("Module 3: Core Java Library");
        }
        System.out.println("Written content: " + buffer.toString());
    }
}`,
    outputExample: `Async log thread active
Written content: Module 3: Core Java Library`,
    keyTakeaways: [
      'Prefer try-with-resources over manual finally close() calls for streams, readers, and writers.',
      'Character streams (Reader/Writer) handle text; Byte streams (InputStream/OutputStream) handle binary files.',
      'Call Thread.start()—never run()—to spawn a new concurrent execution stack.'
    ]
  },
  {
    id: 1003,
    moduleId: 103,
    title: 'Collection Frameworks: HashMap, LinkedHashMap, Hashtable & TreeMap',
    durationMinutes: 25,
    orderIndex: 5,
    content:
      'Distinguish collection (concept), Collection (root interface for List/Set/Queue), and Collections (utility class). ArrayList (default capacity 10), LinkedList, and Vector implement List; HashSet, LinkedHashSet, and TreeSet implement Set. Map stores Key-Value pairs: HashMap (JDK 1.2) has default capacity 16, grows CC * 2, load factor 0.75, allows 1 null key + multiple null values, unordered; LinkedHashMap preserves insertion order; Hashtable (JDK 1.0) has default capacity 11, grows CC * 2 + 1, is synchronized, and forbids nulls (NullPointerException); TreeMap sorts keys in natural ascending order (NavigableMap, no null keys). Always override both hashCode() and equals() for custom objects in HashSet/HashMap.',
    codeExample: `import java.util.*;

class Employee {
    int id; String name;
    Employee(int id, String name) { this.id = id; this.name = name; }
    @Override public int hashCode() { return Objects.hash(id, name); }
    @Override public boolean equals(Object o) {
        return (o instanceof Employee e) && id == e.id && Objects.equals(name, e.name);
    }
    @Override public String toString() { return id + ":" + name; }
}

public class CollectionAndMapDemo {
    public static void main(String[] args) {
        Set<Employee> set = new HashSet<>();
        set.add(new Employee(1, "Kiran"));
        set.add(new Employee(1, "Kiran")); // Deduplicated

        Map<Integer, String> tree = new TreeMap<>();
        tree.put(18, "Virat");
        tree.put(7, "Dhoni");
        System.out.println("Set: " + set + " | TreeMap: " + tree);
    }
}`,
    outputExample: `Set: [1:Kiran] | TreeMap: {7=Dhoni, 18=Virat}`,
    keyTakeaways: [
      'HashMap: capacity 16, growth x2, 1 null key; Hashtable: capacity 11, growth (CC*2)+1, zero nulls, synchronized.',
      'LinkedHashMap maintains insertion order; TreeMap sorts keys in ascending/custom Comparator order.',
      'If two objects are equal via equals(), they MUST return identical hashCode() values.'
    ]
  },
  {
    id: 1009,
    moduleId: 103,
    title: 'Collection Cursors: Iterator vs ListIterator & Fail-Fast Behavior',
    durationMinutes: 18,
    orderIndex: 6,
    content:
      'Cursors traverse Collection elements sequentially. Iterator (collection.iterator()) works across List, Set, and Queue, moves forward only (hasNext(), next()), and safely removes items via iterator.remove(). ListIterator (list.listIterator() or list.listIterator(list.size())) works ONLY for List, supports bidirectional traversal (hasPrevious(), previous()), and lets you call add()/set(). Iterating a Map requires entrySet(), keySet(), or values(). Standard collections are Fail-Fast (ConcurrentModificationException on external structural mutation), while CopyOnWriteArrayList and ConcurrentHashMap are Fail-Safe.',
    codeExample: `import java.util.*;

public class CursorDemo {
    public static void main(String[] args) {
        ArrayList<String> topics = new ArrayList<>(List.of("OOPs", "Strings", "Collections"));

        ListIterator<String> rev = topics.listIterator(topics.size());
        System.out.print("Reverse: ");
        while (rev.hasPrevious()) {
            System.out.print(rev.previous() + " ");
        }

        Iterator<String> it = topics.iterator();
        while (it.hasNext()) {
            if (it.next().equals("Strings")) it.remove();
        }
        System.out.println("\\nAfter safe remove: " + topics);
    }
}`,
    outputExample: `Reverse: Collections Strings OOPs 
After safe remove: [OOPs, Collections]`,
    keyTakeaways: [
      'Iterator works across List/Set/Queue (forward only); ListIterator works only on List (forward + backward).',
      'Pass list.size() to list.listIterator(index) to traverse a List backwards from the end.',
      'Use Comparable (natural ordering via compareTo) or Comparator (external custom compare logic) for sorting.'
    ]
  },

  // Core Java - Module 104: Java 8 Lambdas, Functional Interfaces & Default Methods
  {
    id: 1010,
    moduleId: 104,
    title: 'Functional Interfaces & Lambda Expressions',
    durationMinutes: 22,
    orderIndex: 1,
    content:
      'A Functional Interface contains strictly ONE abstract method and any number of static or default methods (validated at compile time with @FunctionalInterface). Lambda expressions provide concise implementations for that single abstract method using syntax (params) -> { body };. Rules: 1) Omit {} and return for single-expression bodies; 2) Omit () when there is a single parameter without an explicit type; 3) A lambda never executes automatically—it only runs when its abstract method is invoked on the interface reference. Functional interfaces also support Generics (e.g., Operation<T1, T2>) and all four combinations of void/return with zero/multiple arguments.',
    codeExample: `@FunctionalInterface
interface Operation<T> {
    T apply(T a, T b);
    default void info() { System.out.println("Binary Operation"); }
}

@FunctionalInterface
interface CheckNumber {
    boolean test(int n);
}

public class LambdaDemo {
    public static void main(String[] args) {
        Operation<Integer> add = (a, b) -> a + b;
        Operation<Integer> mul = (a, b) -> a * b;
        CheckNumber isEven = n -> n % 2 == 0;

        System.out.println("Add: " + add.apply(12, 8));
        System.out.println("Mul: " + mul.apply(6, 7));
        System.out.println("Is 14 even? " + isEven.test(14));
    }
}`,
    outputExample: `Add: 20
Mul: 42
Is 14 even? true`,
    keyTakeaways: [
      '@FunctionalInterface allows exactly 1 abstract method plus any number of default and static methods.',
      'Single parameter without type omits parentheses: x -> x * x.',
      'Single expression returning a value omits braces and the return keyword: (a, b) -> a + b.'
    ]
  },
  {
    id: 1011,
    moduleId: 104,
    title: 'Predefined Functional Interfaces: Consumer, Predicate & Comparator',
    durationMinutes: 20,
    orderIndex: 2,
    content:
      'Java 8 introduces java.util.function so you rarely need custom single-method interfaces. Key predefined interfaces include Consumer<T> (void accept(T t)), BiConsumer<T, U> (void accept(T t, U u)), Predicate<T> (boolean test(T t)), Function<T, R> (R apply(T t)), and java.util.Comparator<T> (int compare(T o1, T o2)). Remember parameter passing: if a method accepts a regular Collection/Interface, pass an implementation object (like new TreeSet<>()), whereas if a method parameter is a Functional Interface, pass a Lambda expression directly.',
    codeExample: `import java.util.*;
import java.util.function.*;

public class PredefinedFiDemo {
    public static void main(String[] args) {
        Consumer<String> printer = name -> System.out.println("Hi, " + name);
        BiConsumer<Integer, String> pairPrinter = (id, role) -> System.out.println(id + " -> " + role);
        Predicate<Integer> isAdult = age -> age >= 18;

        printer.accept("DevPrep");
        pairPrinter.accept(1, "Java Backend");
        System.out.println("Eligible: " + isAdult.test(21));

        List<Integer> nums = new ArrayList<>(List.of(40, 10, 30, 20));
        nums.sort((a, b) -> b - a); // Comparator lambda for descending order
        System.out.println("Descending: " + nums);
    }
}`,
    outputExample: `Hi, DevPrep
1 -> Java Backend
Eligible: true
Descending: [40, 30, 20, 10]`,
    keyTakeaways: [
      'Consumer<T>.accept(T) returns void; BiConsumer<T,U>.accept(T, U) handles two arguments (used in Map.forEach).',
      'Predicate<T>.test(T) returns boolean for filtering and validation.',
      'Comparator<T> is a @FunctionalInterface whose lambda (a, b) -> b - a reverses sort order concisely.'
    ]
  },
  {
    id: 1012,
    moduleId: 104,
    title: 'Java 8 Default Methods & Multiple-Interface Ambiguity',
    durationMinutes: 18,
    orderIndex: 3,
    content:
      'Before JDK 1.8, adding a new method to a widely implemented interface (like Collection) broke every existing implementation class. Java 8 added concrete default non-static methods inside interfaces using the default keyword—enabling predefined helpers like Iterable.forEach(Consumer), List.sort(Comparator), and Map.forEach(BiConsumer). If a class implements two interfaces that declare identical default method signatures (diamond problem), Java forces a compile-time override where you can explicitly resolve or delegate using InterfaceName.super.methodName().',
    codeExample: `interface Inf1 {
    default void display() { System.out.println("From Inf1"); }
}
interface Inf2 {
    default void display() { System.out.println("From Inf2"); }
}

public class Child implements Inf1, Inf2 {
    @Override
    public void display() {
        Inf1.super.display(); // Disambiguates diamond conflict
        Inf2.super.display();
    }
    public static void main(String[] args) {
        new Child().display();
    }
}`,
    outputExample: `From Inf1
From Inf2`,
    keyTakeaways: [
      'default methods allow backward-compatible evolution of interfaces like Collection and Map.',
      'When two interfaces define the same default method signature, the implementing class MUST override it.',
      'Invoke a specific parent interface default method using InterfaceName.super.method().'
    ]
  },

  // Advanced Java - Module 201: Multithreading, Locks & Concurrency
  {
    id: 2001,
    moduleId: 201,
    title: 'Thread Creation (Thread vs Runnable), Lifecycle & start() vs run()',
    durationMinutes: 22,
    orderIndex: 1,
    content:
      'A thread is a lightweight execution unit sharing heap memory within a process. At startup, the JVM runs three default threads: Main Thread, Thread Scheduler (daemon), and Garbage Collector (daemon). Create threads either by extending java.lang.Thread or implementing java.lang.Runnable (preferred because Java supports single class inheritance and Runnable separates the task from the thread worker). Always invoke t.start() to register the thread with the Thread Scheduler and allocate a fresh call stack before invoking run(); calling t.run() directly executes synchronously on the caller’s thread. Calling start() twice on the same Thread throws IllegalThreadStateException.',
    codeExample: `class TaskRunner implements Runnable {
    @Override
    public void run() {
        System.out.println("Executing on: " + Thread.currentThread().getName());
    }
}

public class ThreadCreationDemo {
    public static void main(String[] args) {
        Thread worker = new Thread(new TaskRunner(), "Worker-1");
        worker.start(); // Creates new call stack and schedules run()
        System.out.println("Main running on: " + Thread.currentThread().getName());
    }
}`,
    outputExample: `Main running on: main
Executing on: Worker-1`,
    keyTakeaways: [
      'Runnable is preferred over extending Thread because your class remains free to extend another class.',
      'Thread states: NEW -> RUNNABLE -> RUNNING -> WAITING / TIMED_WAITING / BLOCKED -> TERMINATED (DEAD).',
      'Overloading run() is legal, but Thread.start() only calls the zero-argument public void run().'
    ]
  },
  {
    id: 2003,
    moduleId: 201,
    title: 'Thread Priorities, sleep(), join(), yield() & Daemon Threads',
    durationMinutes: 18,
    orderIndex: 2,
    content:
      'Every thread exposes getId() (read-only), getName()/setName(), and getPriority()/setPriority(1..10) with constants MIN_PRIORITY (1), NORM_PRIORITY (5), and MAX_PRIORITY (10)—invalid values throw IllegalArgumentException. Thread.sleep(ms) pauses the current thread (throwing checked InterruptedException) WITHOUT releasing any held monitor lock. yield() hints the scheduler to pause for equal-priority threads, while t.join() pauses the current thread until t finishes. Daemon threads (setDaemon(true) before start()) run background services like GC and terminate automatically once all user threads finish; main cannot be marked daemon.',
    codeExample: `public class ThreadControlDemo {
    public static void main(String[] args) throws InterruptedException {
        Thread loader = new Thread(() -> {
            try {
                Thread.sleep(100);
                System.out.println("Step 1: Data loaded (Priority " + Thread.currentThread().getPriority() + ")");
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
        loader.setPriority(Thread.MAX_PRIORITY);
        loader.start();
        loader.join(); // Main waits until loader finishes
        System.out.println("Step 2: Processing after join()");
    }
}`,
    outputExample: `Step 1: Data loaded (Priority 10)
Step 2: Processing after join()`,
    keyTakeaways: [
      'sleep(), yield(), and join() do NOT release monitor locks.',
      'setDaemon(true) must be called before start(), otherwise IllegalThreadStateException occurs.',
      'Thread priorities (1-10) are scheduler hints and exact execution order remains platform-dependent.'
    ]
  },
  {
    id: 2004,
    moduleId: 201,
    title: 'Synchronization, Object Lock vs Class Lock & Race Condition',
    durationMinutes: 24,
    orderIndex: 3,
    content:
      'A Race Condition happens when multiple threads concurrently mutate shared data (such as ticket booking counters), leading to inconsistent results. Java prevents race conditions using synchronized methods or synchronized blocks. Instance synchronized methods and synchronized(this/resource) acquire an Object-Level Lock on that specific instance—protecting non-static shared data. Static synchronized methods and synchronized(Resource.class) acquire a Class-Level Lock—protecting static shared data across all instances. Note: primitives cannot be used inside synchronized(...).',
    codeExample: `class TicketCounter {
    private int seats = 2;
    public synchronized void book(String user) { // Object-level lock
        if (seats > 0) {
            System.out.println(user + " booked seat #" + seats);
            seats--;
        } else {
            System.out.println(user + " - Sold out");
        }
    }
}

public class SyncDemo {
    public static void main(String[] args) throws InterruptedException {
        TicketCounter counter = new TicketCounter();
        Thread t1 = new Thread(() -> counter.book("Aarav"));
        Thread t2 = new Thread(() -> counter.book("Priya"));
        Thread t3 = new Thread(() -> counter.book("Rohan"));
        t1.start(); t2.start(); t3.start();
        t1.join(); t2.join(); t3.join();
    }
}`,
    outputExample: `Aarav booked seat #2
Priya booked seat #1
Rohan - Sold out`,
    keyTakeaways: [
      'Object-level lock guards instance state across threads sharing the same object reference.',
      'Class-level lock (static synchronized / ClassName.class) guards static state across all objects.',
      'Keep synchronized blocks as small as possible to minimize contention and avoid deadlocks.'
    ]
  },
  {
    id: 2005,
    moduleId: 201,
    title: 'Inter-Thread Communication (wait/notify) & ExecutorService',
    durationMinutes: 24,
    orderIndex: 4,
    content:
      'wait(), notify(), and notifyAll() belong to java.lang.Object (not Thread) because locks reside on objects. Calling wait() inside a synchronized context releases the object lock immediately until another thread calls notify()/notifyAll() on the same monitor—calling them outside synchronized throws IllegalMonitorStateException. In modern backend apps, prefer ExecutorService thread pools and CompletableFuture over creating unbounded raw Thread objects manually.',
    codeExample: `import java.util.concurrent.*;

public class ExecutorAsyncDemo {
    public static void main(String[] args) {
        ExecutorService pool = Executors.newFixedThreadPool(2);
        CompletableFuture<String> future = CompletableFuture
            .supplyAsync(() -> "Fetched user #101", pool)
            .thenApply(res -> res + " -> Enriched Profile");

        System.out.println(future.join());
        pool.shutdown();
    }
}`,
    outputExample: `Fetched user #101 -> Enriched Profile`,
    keyTakeaways: [
      'wait()/notify()/notifyAll() are defined on Object and MUST be called inside synchronized blocks.',
      'Unlike sleep(), wait() immediately releases the monitor lock so other threads can enter.',
      'Always call pool.shutdown() on ExecutorService to avoid dangling non-daemon threads.'
    ]
  },
  {
    id: 2002,
    moduleId: 202,
    title: 'Servlet Lifecycle & Filter Chain Fundamentals',
    durationMinutes: 16,
    orderIndex: 1,
    content:
      'A Jakarta Servlet follows three lifecycle phases managed by the Servlet Container (e.g., Tomcat): init() once on load, service() per HTTP request dispatching to doGet/doPost, and destroy() on shutdown. Filters intercept requests before and after the servlet—forming the exact foundation Spring Security uses.',
    codeExample: `@WebServlet("/health")
public class HealthServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        resp.setContentType("application/json");
        resp.getWriter().write("{\\"status\\":\\"UP\\"}");
    }
}`,
    outputExample: `{"status":"UP"}`,
    keyTakeaways: [
      'Servlets are singletons by default; avoid mutable instance fields to stay thread-safe.',
      'Servlet Filters execute in an ordered chain around the target servlet.'
    ]
  },
  {
    id: 3001,
    moduleId: 301,
    title: 'PreparedStatement & SQL Injection Prevention',
    durationMinutes: 18,
    orderIndex: 1,
    content:
      'Unlike Statement, which concatenates raw SQL strings and exposes applications to SQL injection, PreparedStatement precompiles the SQL template and binds parameters safely by type. Always wrap JDBC Connections, Statements, and ResultSets in try-with-resources.',
    codeExample: `String sql = "SELECT id, full_name FROM users WHERE email = ?";
try (Connection conn = dataSource.getConnection();
     PreparedStatement ps = conn.prepareStatement(sql)) {
    ps.setString(1, email);
    try (ResultSet rs = ps.executeQuery()) {
        if (rs.next()) return rs.getString("full_name");
    }
}`,
    keyTakeaways: [
      'PreparedStatement neutralizes SQL injection and improves query plan reuse.',
      'Always use try-with-resources to return pooled connections immediately.'
    ]
  },
  {
    id: 3002,
    moduleId: 302,
    title: 'JDBC Transaction Management & HikariCP',
    durationMinutes: 17,
    orderIndex: 1,
    content:
      'By default, JDBC runs in autoCommit = true mode. For multi-statement business operations (such as debit + credit), set conn.setAutoCommit(false), execute statements, call conn.commit(), and roll back inside a catch block. HikariCP is Spring Boot’s default ultra-fast connection pool.',
    codeExample: `conn.setAutoCommit(false);
try {
    debitAccount(conn, fromId, amount);
    creditAccount(conn, toId, amount);
    conn.commit();
} catch (SQLException ex) {
    conn.rollback();
    throw ex;
}`,
    keyTakeaways: [
      'Disable auto-commit for atomic multi-query workflows.',
      'Connection pooling reuses physical TCP sockets to avoid handshake overhead.'
    ]
  },
  {
    id: 4001,
    moduleId: 401,
    title: 'Hibernate Entity Lifecycle States',
    durationMinutes: 20,
    orderIndex: 1,
    content:
      'An entity in Hibernate transitions across four states: Transient (new object, no DB row or Session link), Persistent (managed inside an active Session with automatic dirty checking), Detached (Session closed), and Removed (scheduled for deletion on flush).',
    codeExample: `Session session = sessionFactory.openSession();
Transaction tx = session.beginTransaction();
Course course = new Course("Spring Boot"); // Transient
session.persist(course);                   // Persistent
course.setEstimatedHours(22);              // Dirty checked on commit!
tx.commit();
session.close();                           // Detached`,
    keyTakeaways: [
      'Persistent entities automatically synchronize field changes on transaction commit.',
      'Dirty checking compares the current entity state with its loaded snapshot.'
    ]
  },
  {
    id: 4002,
    moduleId: 402,
    title: 'Solving the N+1 Query Problem & Caching',
    durationMinutes: 22,
    orderIndex: 1,
    content:
      'The N+1 problem happens when fetching N parent entities triggers 1 query for parents and N extra lazy queries for child collections. Solve it using JOIN FETCH in HQL/JPQL, @EntityGraph, or @BatchSize. Hibernate provides a mandatory L1 cache per Session and an optional L2 cache across sessions.',
    codeExample: `@Query("SELECT c FROM Course c LEFT JOIN FETCH c.modules WHERE c.isPublished = true")
List<Course> findAllWithModules();`,
    keyTakeaways: [
      'Default @OneToMany fetch type is LAZY; @ManyToOne is EAGER.',
      'Use JOIN FETCH or @EntityGraph selectively per use case instead of global EAGER fetching.'
    ]
  },
  {
    id: 5001,
    moduleId: 501,
    title: 'EntityManager, JPQL & Persistence Context',
    durationMinutes: 19,
    orderIndex: 1,
    content:
      'JPA defines a vendor-neutral ORM contract implemented by Hibernate. EntityManager serves as the gateway to the Persistence Context (first-level cache), ensuring repeatable reads for the same entity ID within a transaction.',
    codeExample: `TypedQuery<Lesson> query = entityManager.createQuery(
    "SELECT l FROM Lesson l WHERE l.module.id = :modId ORDER BY l.orderIndex",
    Lesson.class
);
query.setParameter("modId", moduleId);
List<Lesson> lessons = query.getResultList();`,
    keyTakeaways: [
      'JPQL queries operate on Java entity names and fields, not raw table/column names.',
      'Persistence Context guarantees single-instance identity per transaction.'
    ]
  },
  {
    id: 5002,
    moduleId: 502,
    title: 'Spring Data JPA Pagination & Derived Queries',
    durationMinutes: 18,
    orderIndex: 1,
    content:
      'Spring Data JPA generates repository implementations at runtime from interface method names. Always accept Pageable for list endpoints returning potentially large datasets so SQL LIMIT/OFFSET and total counts are handled cleanly.',
    codeExample: `public interface InterviewQuestionRepository extends JpaRepository<InterviewQuestion, Long> {
    Page<InterviewQuestion> findByTechnologyAndDifficulty(
        String technology, Difficulty difficulty, Pageable pageable
    );
}`,
    keyTakeaways: [
      'Page<T> runs both data and count queries; Slice<T> avoids the extra count query.',
      'Use @Transactional(readOnly = true) on query service methods to skip dirty-checking overhead.'
    ]
  },
  {
    id: 6001,
    moduleId: 601,
    title: 'IoC Container & Constructor Injection Best Practices',
    durationMinutes: 20,
    orderIndex: 1,
    content:
      'Inversion of Control shifts object instantiation and wiring from application code to the Spring ApplicationContext. Constructor injection is strongly preferred over field injection (@Autowired on fields) because it enforces required dependencies, enables immutability with final fields, and simplifies plain JUnit/Mockito testing.',
    codeExample: `@Service
public class CourseService {
    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }
}`,
    keyTakeaways: [
      'Default Spring bean scope is singleton (one instance per ApplicationContext).',
      'Constructor injection makes dependencies explicit and testable without reflection.'
    ]
  },
  {
    id: 6002,
    moduleId: 602,
    title: 'Spring AOP & DispatcherServlet Request Flow',
    durationMinutes: 21,
    orderIndex: 1,
    content:
      'Spring AOP wraps target beans in dynamic proxies to cleanly separate cross-cutting concerns like logging, metrics, and @Transactional boundaries. In Spring MVC, DispatcherServlet acts as the front controller coordinating HandlerMapping, HandlerAdapter, Controllers, and HttpMessageConverters.',
    codeExample: `@Aspect
@Component
public class TimingAspect {
    @Around("@annotation(TrackExecution)")
    public Object measure(ProceedingJoinPoint pjp) throws Throwable {
        long start = System.currentTimeMillis();
        Object result = pjp.proceed();
        System.out.println(pjp.getSignature() + " took " + (System.currentTimeMillis() - start) + "ms");
        return result;
    }
}`,
    keyTakeaways: [
      'Self-invocation inside the same bean bypasses Spring AOP proxies (affecting @Transactional).',
      'DispatcherServlet delegates JSON serialization to Jackson HttpMessageConverter.'
    ]
  },
  {
    id: 7001,
    moduleId: 701,
    title: 'Spring Boot Auto-Configuration & Layered REST APIs',
    durationMinutes: 24,
    orderIndex: 1,
    content:
      '@SpringBootApplication combines @SpringBootConfiguration, @EnableAutoConfiguration, and @ComponentScan. Follow strict layered architecture: Controllers handle HTTP routing & DTO validation (@Valid), Services own business logic & transactions, and Repositories handle data access.',
    codeExample: `@RestController
@RequestMapping("/api/courses")
public class CourseController {
    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<CourseDto>>> listAll() {
        return ResponseEntity.ok(ApiResponse.success(courseService.getPublishedCourses()));
    }
}`,
    keyTakeaways: [
      'Never expose JPA entities directly in REST responses; always map to DTOs.',
      'Auto-configuration activates beans conditionally using @ConditionalOnClass and @ConditionalOnMissingBean.'
    ]
  },
  {
    id: 7002,
    moduleId: 702,
    title: 'Global Exception Handling with @RestControllerAdvice',
    durationMinutes: 19,
    orderIndex: 1,
    content:
      'Centralize error translation using @RestControllerAdvice so controllers remain clean. Catch domain exceptions (ResourceNotFoundException) and MethodArgumentNotValidException to return uniform JSON error payloads with accurate HTTP status codes.',
    codeExample: `@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiError> handleNotFound(ResourceNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
            .body(new ApiError(404, ex.getMessage(), Instant.now()));
    }
}`,
    keyTakeaways: [
      'Consistent error envelopes make frontend Axios interceptors predictable.',
      'Return 400 Bad Request for Bean Validation failures with field-level details.'
    ]
  },
  {
    id: 8001,
    moduleId: 801,
    title: 'Spring Security 6 FilterChain & BCrypt Hashing',
    durationMinutes: 22,
    orderIndex: 1,
    content:
      'Spring Security 6 configures HTTP security via a SecurityFilterChain @Bean using lambda DSL. Passwords must never be stored in plaintext—use BCryptPasswordEncoder which automatically generates a per-user cryptographic salt and adaptive work factor.',
    codeExample: `@Bean
public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
    return http
        .csrf(AbstractHttpConfigurer::disable)
        .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/api/auth/**", "/api/public/**").permitAll()
            .requestMatchers("/api/admin/**").hasRole("ADMIN")
            .anyRequest().authenticated()
        )
        .build();
}`,
    keyTakeaways: [
      'Disable CSRF only when using stateless Bearer tokens (never for cookie-based auth).',
      'Spring Security prefixes roles with ROLE_ automatically when using hasRole("ADMIN").'
    ]
  },
  {
    id: 8002,
    moduleId: 802,
    title: 'Stateless JWT Authentication Filter',
    durationMinutes: 25,
    orderIndex: 1,
    content:
      'A custom JwtAuthenticationFilter extending OncePerRequestFilter inspects the Authorization: Bearer <token> header, validates signature & expiration, loads user authorities, and sets SecurityContextHolder for that single request.',
    codeExample: `if (header != null && header.startsWith("Bearer ")) {
    String token = header.substring(7);
    if (jwtService.isValid(token)) {
        UsernamePasswordAuthenticationToken auth =
            new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
        SecurityContextHolder.getContext().setAuthentication(auth);
    }
}`,
    keyTakeaways: [
      'JWT payloads are Base64URL-encoded, NOT encrypted—never store sensitive secrets inside claims.',
      'Keep JWT signing keys in environment variables, never hardcoded in source files.'
    ]
  },
  {
    id: 9001,
    moduleId: 901,
    title: 'API Gateway, Eureka Discovery & OpenFeign',
    durationMinutes: 23,
    orderIndex: 1,
    content:
      'In microservices architectures, dynamic cloud instances register with Eureka Service Registry so clients never hardcode host:port URLs. Spring Cloud Gateway acts as a single entry point for routing, rate limiting, and JWT verification, while OpenFeign provides declarative REST clients.',
    codeExample: `@FeignClient(name = "QUIZ-SERVICE")
public interface QuizClient {
    @GetMapping("/internal/quizzes/stats/{userId}")
    QuizStatsDto getUserStats(@PathVariable Long userId);
}`,
    keyTakeaways: [
      'API Gateway centralizes cross-cutting edge concerns like auth, CORS, and rate limiting.',
      'Each microservice should own its private database schema (Database-per-Service).'
    ]
  },
  {
    id: 9002,
    moduleId: 902,
    title: 'Circuit Breakers with Resilience4j',
    durationMinutes: 20,
    orderIndex: 1,
    content:
      'When a downstream service slows down or fails, cascading thread exhaustion can bring down the entire platform. Resilience4j Circuit Breaker transitions from CLOSED → OPEN when failure thresholds trip, returning fast fallbacks, and periodically probes via HALF-OPEN.',
    codeExample: `@CircuitBreaker(name = "recommendationService", fallbackMethod = "defaultCourses")
public List<CourseDto> getRecommendations(Long userId) {
    return recommendationClient.fetchFor(userId);
}`,
    keyTakeaways: [
      'Combine timeouts, retries (only on idempotent operations), and circuit breakers.',
      'Fallback methods must match the target method signature plus a Throwable parameter.'
    ]
  },
  {
    id: 10001,
    moduleId: 1001,
    title: 'Mastering SQL Joins, GROUP BY & Window Functions',
    durationMinutes: 22,
    orderIndex: 1,
    content:
      'Relational fluency is tested in nearly every Java backend interview. Understand the difference between INNER JOIN and LEFT JOIN, filter row-level data in WHERE before grouping, filter aggregated groups with HAVING, and use ROW_NUMBER() / DENSE_RANK() for top-N per group queries.',
    codeExample: `SELECT c.title, COUNT(e.id) AS total_enrollments,
       RANK() OVER (ORDER BY COUNT(e.id) DESC) AS popularity_rank
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.id
GROUP BY c.id, c.title;`,
    keyTakeaways: [
      'SQL execution order: FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT.',
      'Window functions preserve individual rows while computing group-level rankings or running totals.'
    ]
  },
  {
    id: 10002,
    moduleId: 1002,
    title: 'MySQL B-Tree Indexing & EXPLAIN Analysis',
    durationMinutes: 20,
    orderIndex: 1,
    content:
      'InnoDB stores primary keys in a clustered B+Tree index and secondary indexes pointing back to the primary key. Composite indexes follow the Leftmost Prefix Rule: an index on (technology, difficulty) accelerates queries filtering on technology alone or both, but not difficulty alone.',
    codeExample: `CREATE INDEX idx_iq_tech_diff ON interview_questions (technology, difficulty);
EXPLAIN SELECT id, question_text FROM interview_questions
WHERE technology = 'Spring Boot' AND difficulty = 'HARD';`,
    keyTakeaways: [
      'Avoid wrapping indexed columns in functions inside WHERE clauses (breaks index usage).',
      'Indexes speed up SELECTs but add write overhead to INSERT/UPDATE/DELETE.'
    ]
  },
  {
    id: 11001,
    moduleId: 1101,
    title: 'Semantic HTML5 Landmarks & Accessible Forms',
    durationMinutes: 15,
    orderIndex: 1,
    content:
      'Semantic elements (<header>, <nav>, <main>, <article>, <section>, <footer>) communicate document structure to screen readers and search engines. Always pair <label for="..."> with inputs, use proper input types (email, password), and include aria-label for icon-only buttons.',
    codeExample: `<main aria-labelledby="login-heading">
  <h1 id="login-heading">Sign in to DevPrep</h1>
  <form>
    <label for="email">Email address</label>
    <input id="email" type="email" required autocomplete="email" />
  </form>
</main>`,
    keyTakeaways: [
      'Use <button> for actions and <a> for navigation—never clickable <div>s.',
      'Semantic landmarks improve keyboard navigation and accessibility compliance.'
    ]
  },
  {
    id: 12001,
    moduleId: 1201,
    title: 'CSS Grid, Flexbox & Design Tokens',
    durationMinutes: 18,
    orderIndex: 1,
    content:
      'Use Flexbox for 1-dimensional alignment (navbars, button groups, card rows) and CSS Grid for 2-dimensional page and dashboard layouts (auto-fit / minmax responsive card grids). Centralize theme colors, spacing, and radii in :root CSS custom properties.',
    codeExample: `.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}`,
    keyTakeaways: [
      'minmax(0, 1fr) prevents grid tracks from overflowing due to long code blocks or tables.',
      'CSS Custom Properties enable runtime theming without rebuilding stylesheets.'
    ]
  },
  {
    id: 13001,
    moduleId: 1301,
    title: 'JavaScript Event Loop, Microtasks & Closures',
    durationMinutes: 22,
    orderIndex: 1,
    content:
      'JavaScript runs on a single main thread. Synchronous frames execute on the Call Stack, Promise callbacks (.then/await) enter the Microtask Queue, and timers (setTimeout) enter the Macrotask Queue. After each macrotask, the Event Loop drains ALL pending microtasks before rendering or picking the next macrotask.',
    codeExample: `console.log("1: sync");
setTimeout(() => console.log("4: macrotask"), 0);
Promise.resolve().then(() => console.log("3: microtask"));
console.log("2: sync");`,
    keyTakeaways: [
      'A closure lets an inner function retain access to its lexical scope even after the outer function returns.',
      'Microtasks always run before the next setTimeout macrotask.'
    ]
  },
  {
    id: 13002,
    moduleId: 1302,
    title: 'Async/Await & Axios Interceptor Patterns',
    durationMinutes: 19,
    orderIndex: 1,
    content:
      'async/await is syntactic sugar over Promises that keeps asynchronous code readable. In React + Spring Boot apps, configure a centralized Axios instance with request interceptors (attaching Bearer JWT) and response interceptors (handling 401 token expiry uniformly).',
    codeExample: `apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('devprep_token');
  if (token) config.headers.Authorization = \`Bearer \${token}\`;
  return config;
});`,
    keyTakeaways: [
      'Use Promise.all() to run independent API calls concurrently instead of sequential awaits.',
      'Always wrap awaited calls in try/catch blocks and surface clean UI error states.'
    ]
  },
  {
    id: 14001,
    moduleId: 1401,
    title: 'React Hooks, Derived State & Re-render Optimization',
    durationMinutes: 23,
    orderIndex: 1,
    content:
      'React components re-render when state or props change. Keep state minimal: compute derived values (like filtered lists or progress percentages) during render or with useMemo instead of duplicating them in useEffect. Always provide stable unique keys when rendering lists.',
    codeExample: `const filteredCourses = useMemo(() => {
  return courses.filter(c => c.title.toLowerCase().includes(query.toLowerCase()));
}, [courses, query]);`,
    keyTakeaways: [
      'Never mutate state arrays or objects directly; always return new references.',
      'Cleanup subscriptions and timers inside the function returned by useEffect.'
    ]
  },
  {
    id: 14002,
    moduleId: 1402,
    title: 'Protected Routing & Role-Based Layouts in React Router',
    durationMinutes: 18,
    orderIndex: 1,
    content:
      'Separate public routes from authenticated Student and Admin layouts using wrapper ProtectedRoute components that verify authentication and user role before rendering <Outlet /> or target pages, redirecting unauthorized users cleanly.',
    codeExample: `function ProtectedRoute({ allowedRoles, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  return children;
}`,
    keyTakeaways: [
      'Client-side route guards improve UX, while backend Spring Security enforces true authorization.',
      'Use Outlet-based layout routes to share Navbar and Sidebar without remounting.'
    ]
  }
];

export const INITIAL_QUIZZES = [
  {
    id: 1,
    courseId: 1,
    title: 'Core Java OOP & Collections Mastery',
    topic: 'Core Java',
    difficulty: 'Easy',
    timeLimitMinutes: 8,
    passingScore: 70,
    isActive: true,
    description: 'Validate your understanding of JVM memory areas, polymorphism, HashMap internals, and Streams.'
  },
  {
    id: 2,
    courseId: 2,
    title: 'Java Concurrency & Multithreading Assessment',
    topic: 'Advanced Java',
    difficulty: 'Medium',
    timeLimitMinutes: 10,
    passingScore: 70,
    isActive: true,
    description: 'Test thread states, ExecutorService pools, synchronization, and CompletableFuture composition.'
  },
  {
    id: 3,
    courseId: 7,
    title: 'Spring Boot & REST Architecture Deep Dive',
    topic: 'Spring Boot',
    difficulty: 'Hard',
    timeLimitMinutes: 12,
    passingScore: 75,
    isActive: true,
    description: 'Challenge yourself on auto-configuration, layered DTOs, @RestControllerAdvice, and JPA transactions.'
  },
  {
    id: 4,
    courseId: 8,
    title: 'Spring Security & Stateless JWT Challenge',
    topic: 'Spring Security',
    difficulty: 'Medium',
    timeLimitMinutes: 10,
    passingScore: 70,
    isActive: true,
    description: 'Assess your grasp of SecurityFilterChain, BCrypt, JWT validation filters, and RBAC.'
  },
  {
    id: 5,
    courseId: 10,
    title: 'MySQL Joins, Normalization & Indexing',
    topic: 'MySQL and SQL',
    difficulty: 'Medium',
    timeLimitMinutes: 10,
    passingScore: 70,
    isActive: true,
    description: 'Practice SQL execution order, B-Tree composite indexes, and N+1 prevention.'
  },
  {
    id: 6,
    courseId: 14,
    title: 'React Hooks, State & Routing Essentials',
    topic: 'React',
    difficulty: 'Easy',
    timeLimitMinutes: 8,
    passingScore: 70,
    isActive: true,
    description: 'Check your knowledge of React 18 hooks, rendering lifecycle, Context API, and React Router.'
  }
];

export const INITIAL_QUESTIONS = [
  // Quiz 1: Core Java (Easy)
  {
    id: 1,
    quizId: 1,
    questionText: 'Where does the JVM store object instances created with the `new` keyword?',
    codeSnippet: 'User u = new User("Aarav");',
    explanation:
      'All class instances and arrays are allocated on the shared Heap, whereas the local reference variable `u` lives on the executing thread’s Stack.',
    options: [
      { id: 1, optionText: 'Thread Stack', isCorrect: false },
      { id: 2, optionText: 'Heap Memory', isCorrect: true },
      { id: 3, optionText: 'Program Counter Register', isCorrect: false },
      { id: 4, optionText: 'Native Method Stack', isCorrect: false }
    ]
  },
  {
    id: 2,
    quizId: 1,
    questionText: 'In Java 8+, what happens when a single HashMap bucket accumulates 8 or more colliding nodes (assuming table capacity >= 64)?',
    codeSnippet: null,
    explanation:
      'HashMap treeifies the bucket from a LinkedList into a balanced Red-Black Tree, improving worst-case lookup from O(n) to O(log n).',
    options: [
      { id: 5, optionText: 'It throws a ConcurrentModificationException', isCorrect: false },
      { id: 6, optionText: 'It converts the bucket into a Red-Black Tree', isCorrect: true },
      { id: 7, optionText: 'It overwrites the oldest key in that bucket', isCorrect: false },
      { id: 8, optionText: 'It stops accepting new entries', isCorrect: false }
    ]
  },
  {
    id: 3,
    quizId: 1,
    questionText: 'Which contract MUST hold true for two objects `a` and `b` when used as keys in a HashMap?',
    codeSnippet: null,
    explanation:
      'If a.equals(b) is true, a.hashCode() == b.hashCode() must also be true. Equal hash codes do not require equals() to be true (collisions are legal).',
    options: [
      { id: 9, optionText: 'If a.hashCode() == b.hashCode(), then a.equals(b) must be true', isCorrect: false },
      { id: 10, optionText: 'If a.equals(b) is true, then a.hashCode() == b.hashCode() must be true', isCorrect: true },
      { id: 11, optionText: 'Both objects must implement Comparable', isCorrect: false },
      { id: 12, optionText: 'hashCode() must return a strictly unique positive integer', isCorrect: false }
    ]
  },
  {
    id: 4,
    quizId: 1,
    questionText: 'Why do intermediate operations on a Java Stream (like `filter` and `map`) not execute immediately when called?',
    codeSnippet: 'Stream<String> s = list.stream().filter(x -> x.length() > 3);',
    explanation:
      'Stream intermediate operations are lazy—they build a pipeline description and only execute once a terminal operation (such as toList(), collect(), or count()) is invoked.',
    options: [
      { id: 13, optionText: 'They require a separate background Thread to start', isCorrect: false },
      { id: 14, optionText: 'Intermediate operations are lazy until a terminal operation runs', isCorrect: true },
      { id: 15, optionText: 'Streams only execute inside @Transactional methods', isCorrect: false },
      { id: 16, optionText: 'Filter always returns an empty stream unless sorted', isCorrect: false }
    ]
  },
  // Quiz 2: Advanced Java (Medium)
  {
    id: 5,
    quizId: 2,
    questionText: 'Which method on `CompletableFuture` should you use to chain another asynchronous operation that itself returns a `CompletableFuture`?',
    codeSnippet: null,
    explanation:
      'thenCompose() flattens nested CompletableFuture<CompletableFuture<T>> into CompletableFuture<T>, similar to flatMap in Streams.',
    options: [
      { id: 17, optionText: 'thenApply()', isCorrect: false },
      { id: 18, optionText: 'thenCompose()', isCorrect: true },
      { id: 19, optionText: 'thenAccept()', isCorrect: false },
      { id: 20, optionText: 'join()', isCorrect: false }
    ]
  },
  {
    id: 6,
    quizId: 2,
    questionText: 'What is the main advantage of using `ExecutorService` over manually instantiating `new Thread(...).start()` per request?',
    codeSnippet: null,
    explanation:
      'ExecutorService reuses a bounded pool of worker threads, avoiding OS thread creation overhead and preventing out-of-memory crashes under load spikes.',
    options: [
      { id: 21, optionText: 'It disables garbage collection during execution', isCorrect: false },
      { id: 22, optionText: 'It reuses pooled threads and bounds concurrency', isCorrect: true },
      { id: 23, optionText: 'It makes all methods automatically synchronized', isCorrect: false },
      { id: 24, optionText: 'It forces single-threaded sequential execution', isCorrect: false }
    ]
  },
  {
    id: 7,
    quizId: 2,
    questionText: 'Why should a Jakarta `HttpServlet` avoid storing per-request user data in instance fields?',
    codeSnippet: null,
    explanation:
      'The Servlet container typically creates a single Servlet instance shared across concurrent request threads, making mutable instance fields unsafe.',
    options: [
      { id: 25, optionText: 'Instance fields are not allowed in Java classes extending HttpServlet', isCorrect: false },
      { id: 26, optionText: 'One Servlet instance serves multiple concurrent threads', isCorrect: true },
      { id: 27, optionText: 'Instance fields are cleared before doGet() finishes', isCorrect: false },
      { id: 28, optionText: 'The JVM moves Servlet fields to Metaspace on every request', isCorrect: false }
    ]
  },
  // Quiz 3: Spring Boot (Hard)
  {
    id: 8,
    quizId: 3,
    questionText: 'When a Spring service calls another `@Transactional` method inside the SAME class (`this.helper()`), why might the inner transaction configuration be ignored?',
    codeSnippet: null,
    explanation:
      'Spring AOP uses dynamic proxies. Internal `this.method()` calls bypass the proxy entirely, so `@Transactional` advice on the target method is not intercepted.',
    options: [
      { id: 29, optionText: 'Spring only supports @Transactional on Controllers', isCorrect: false },
      { id: 30, optionText: 'Self-invocation bypasses the Spring AOP proxy', isCorrect: true },
      { id: 31, optionText: 'Hibernate disables dirty checking inside helper methods', isCorrect: false },
      { id: 32, optionText: 'MySQL does not allow nested method calls', isCorrect: false }
    ]
  },
  {
    id: 9,
    quizId: 3,
    questionText: 'Which Spring Boot annotation centralizes REST exception handling across all `@RestController` classes?',
    codeSnippet: null,
    explanation:
      '@RestControllerAdvice combines @ControllerAdvice and @ResponseBody to intercept exceptions globally and return uniform JSON error responses.',
    options: [
      { id: 33, optionText: '@GlobalErrorFilter', isCorrect: false },
      { id: 34, optionText: '@RestControllerAdvice', isCorrect: true },
      { id: 35, optionText: '@EnableExceptionMapping', isCorrect: false },
      { id: 36, optionText: '@SpringBootException', isCorrect: false }
    ]
  },
  {
    id: 10,
    quizId: 3,
    questionText: 'How do you eliminate the Hibernate N+1 query problem when loading a Course together with its Modules?',
    codeSnippet: null,
    explanation:
      'Using JOIN FETCH in JPQL or configuring an @EntityGraph loads the parent and child associations in a single SQL join query.',
    options: [
      { id: 37, optionText: 'Add @Transient on the modules list', isCorrect: false },
      { id: 38, optionText: 'Use JOIN FETCH in JPQL or @EntityGraph', isCorrect: true },
      { id: 39, optionText: 'Switch the primary key to UUID', isCorrect: false },
      { id: 40, optionText: 'Disable HikariCP connection pooling', isCorrect: false }
    ]
  },
  // Quiz 4: Spring Security (Medium)
  {
    id: 11,
    quizId: 4,
    questionText: 'Which session policy should be configured in Spring Security for stateless JWT REST APIs?',
    codeSnippet: null,
    explanation:
      'SessionCreationPolicy.STATELESS ensures Spring Security never creates or uses an HttpSession, relying solely on the JWT sent per request.',
    options: [
      { id: 41, optionText: 'SessionCreationPolicy.ALWAYS', isCorrect: false },
      { id: 42, optionText: 'SessionCreationPolicy.STATELESS', isCorrect: true },
      { id: 43, optionText: 'SessionCreationPolicy.IF_REQUIRED', isCorrect: false },
      { id: 44, optionText: 'SessionCreationPolicy.COOKIE_ONLY', isCorrect: false }
    ]
  },
  {
    id: 12,
    quizId: 4,
    questionText: 'Why is `BCryptPasswordEncoder` recommended for password storage?',
    codeSnippet: null,
    explanation:
      'BCrypt automatically embeds a random cryptographic salt per password and uses an adjustable cost factor to resist brute-force and rainbow-table attacks.',
    options: [
      { id: 45, optionText: 'It allows decrypting the original password for forgot-password emails', isCorrect: false },
      { id: 46, optionText: 'It applies per-password salting and an adaptive work factor', isCorrect: true },
      { id: 47, optionText: 'It encrypts JWT headers using RSA-256', isCorrect: false },
      { id: 48, optionText: 'It stores passwords in plain Base64 for speed', isCorrect: false }
    ]
  },
  {
    id: 13,
    quizId: 4,
    questionText: 'What base class is typically extended in Spring Security to ensure a JWT validation filter executes once per HTTP request?',
    codeSnippet: null,
    explanation:
      'OncePerRequestFilter guarantees a single execution per request dispatch, avoiding duplicate token parsing during forwards or error dispatches.',
    options: [
      { id: 49, optionText: 'OncePerRequestFilter', isCorrect: true },
      { id: 50, optionText: 'HttpMessageConverter', isCorrect: false },
      { id: 51, optionText: 'CrudRepository', isCorrect: false },
      { id: 52, optionText: 'ApplicationRunner', isCorrect: false }
    ]
  },
  // Quiz 5: MySQL and SQL (Medium)
  {
    id: 14,
    quizId: 5,
    questionText: 'In standard SQL query execution order, which clause is evaluated BEFORE `GROUP BY`?',
    codeSnippet: null,
    explanation:
      'The logical SQL order is FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT.',
    options: [
      { id: 53, optionText: 'HAVING', isCorrect: false },
      { id: 54, optionText: 'WHERE', isCorrect: true },
      { id: 55, optionText: 'ORDER BY', isCorrect: false },
      { id: 56, optionText: 'LIMIT', isCorrect: false }
    ]
  },
  {
    id: 15,
    quizId: 5,
    questionText: 'Given a composite MySQL index on `(technology, difficulty)`, which query CANNOT efficiently use this index?',
    codeSnippet: null,
    explanation:
      'By the Leftmost Prefix Rule, a B-Tree composite index on (technology, difficulty) can serve queries filtering on `technology` or `(technology, difficulty)`, but not `difficulty` alone.',
    options: [
      { id: 57, optionText: "WHERE technology = 'Core Java'", isCorrect: false },
      { id: 58, optionText: "WHERE technology = 'Core Java' AND difficulty = 'EASY'", isCorrect: false },
      { id: 59, optionText: "WHERE difficulty = 'HARD'", isCorrect: true },
      { id: 60, optionText: "WHERE technology = 'React' ORDER BY difficulty", isCorrect: false }
    ]
  },
  {
    id: 16,
    quizId: 5,
    questionText: 'What does `LEFT JOIN` return when a row in the left table has no matching row in the right table?',
    codeSnippet: null,
    explanation:
      'LEFT JOIN preserves all rows from the left table and fills columns from the right table with NULL when no match exists.',
    options: [
      { id: 61, optionText: 'It drops the row from the left table', isCorrect: false },
      { id: 62, optionText: 'It keeps the left row with NULL values for right-table columns', isCorrect: true },
      { id: 63, optionText: 'It throws a foreign key violation error', isCorrect: false },
      { id: 64, optionText: 'It duplicates the previous matched row', isCorrect: false }
    ]
  },
  // Quiz 6: React (Easy)
  {
    id: 17,
    quizId: 6,
    questionText: 'Why should React list items have a stable, unique `key` prop rather than using the array index when items can be reordered or deleted?',
    codeSnippet: '{courses.map(c => <CourseCard key={c.id} course={c} />)}',
    explanation:
      'React reconciliation uses keys to match DOM/fiber nodes across renders. Array indices shift on insertions or deletions, causing incorrect component state reuse.',
    options: [
      { id: 65, optionText: 'Keys are required by CSS Grid', isCorrect: false },
      { id: 66, optionText: 'Stable keys let React accurately track item identity across re-renders', isCorrect: true },
      { id: 67, optionText: 'Array indices cause syntax errors in JSX', isCorrect: false },
      { id: 68, optionText: 'Keys automatically cache API responses in localStorage', isCorrect: false }
    ]
  },
  {
    id: 18,
    quizId: 6,
    questionText: 'When should you use `useMemo` in a React component?',
    codeSnippet: null,
    explanation:
      'useMemo memoizes the result of an expensive computation between renders until one of its dependencies changes.',
    options: [
      { id: 69, optionText: 'To persist user authentication tokens in MySQL', isCorrect: false },
      { id: 70, optionText: 'To memoize expensive derived calculations between renders', isCorrect: true },
      { id: 71, optionText: 'To replace React Router navigation', isCorrect: false },
      { id: 72, optionText: 'To bypass CORS restrictions in the browser', isCorrect: false }
    ]
  },
  {
    id: 19,
    quizId: 6,
    questionText: 'Which React Router v6 component renders child route elements inside a shared Dashboard layout?',
    codeSnippet: null,
    explanation:
      '<Outlet /> acts as a placeholder inside a parent layout route where matched child routes render.',
    options: [
      { id: 73, optionText: '<Switch />', isCorrect: false },
      { id: 74, optionText: '<Outlet />', isCorrect: true },
      { id: 75, optionText: '<Portal />', isCorrect: false },
      { id: 76, optionText: '<Redirect />', isCorrect: false }
    ]
  }
];

export const INITIAL_INTERVIEW_QUESTIONS = [
  {
    id: 1,
    technology: 'Core Java',
    topic: 'OOP & Strings',
    difficulty: 'Easy',
    question: 'Why is `String` immutable in Java, and how does the String Constant Pool work?',
    answer:
      'Strings are immutable for security (classloading, DB URLs, network connections), thread-safety without synchronization, hashcode caching (making String ideal as a HashMap key), and memory savings via the String Constant Pool. String literals are interned in the pool inside the Heap so identical literals share the same object reference.',
    codeExample: `String a = "DevPrep";
String b = "DevPrep";
String c = new String("DevPrep");
System.out.println(a == b);      // true (same pool reference)
System.out.println(a == c);      // false (c is a new Heap object)
System.out.println(a.equals(c)); // true (value equality)`
  },
  {
    id: 2,
    technology: 'Core Java',
    topic: 'Collections',
    difficulty: 'Medium',
    question: 'Compare `ArrayList` vs `LinkedList` vs `CopyOnWriteArrayList`. When would you pick each?',
    answer:
      'ArrayList uses a dynamic resizing array: O(1) random access via index, cache-friendly, and best for 95% of list use cases. LinkedList uses doubly-linked nodes: higher memory per element and poor CPU cache locality, useful mainly for Deque/Queue operations. CopyOnWriteArrayList creates a fresh array copy on every mutation, making it thread-safe for read-heavy, rare-write scenarios (such as listener registries).',
    codeExample: null
  },
  {
    id: 3,
    technology: 'Advanced Java',
    topic: 'Concurrency',
    difficulty: 'Hard',
    question: 'Explain the difference between `synchronized`, `ReentrantLock`, and `volatile` in Java.',
    answer:
      '`volatile` guarantees visibility across threads (reads/writes bypass CPU cache to main memory) and prevents instruction reordering, but does NOT provide atomicity for compound actions like `count++`. `synchronized` provides mutual exclusion + visibility automatically via intrinsic monitor locks. `ReentrantLock` adds explicit lock control: tryLock() with timeout, interruptible locking, fairness policies, and multiple Condition queues.',
    codeExample: null
  },
  {
    id: 4,
    technology: 'JDBC',
    topic: 'Database Connectivity',
    difficulty: 'Easy',
    question: 'What is the difference between `Statement`, `PreparedStatement`, and `CallableStatement`?',
    answer:
      '`Statement` executes static SQL strings and is vulnerable to SQL injection if concatenated. `PreparedStatement` precompiles parameterized SQL (`?`), preventing SQL injection and reusing query execution plans. `CallableStatement` extends PreparedStatement to invoke stored procedures in the database.',
    codeExample: null
  },
  {
    id: 5,
    technology: 'Hibernate',
    topic: 'ORM & Performance',
    difficulty: 'Medium',
    question: 'What is the difference between `get()` and `load()` (or `find()` vs `getReference()`) in Hibernate/JPA?',
    answer:
      '`find()` / `get()` hits the database (or cache) immediately and returns `null` if no record exists. `getReference()` / `load()` returns an uninitialized lazy proxy without hitting the database until a non-ID property is accessed, throwing `EntityNotFoundException` if missing—ideal when setting foreign key references.',
    codeExample: null
  },
  {
    id: 6,
    technology: 'JPA',
    topic: 'Transactions & Repositories',
    difficulty: 'Medium',
    question: 'What does `@Transactional(readOnly = true)` actually optimize in Spring + Hibernate?',
    answer:
      'Marking a service query method `readOnly = true` sets Hibernate’s FlushMode to MANUAL and skips creating dirty-checking snapshots for loaded entities, reducing memory and CPU overhead. Some JDBC drivers/DataSource routers also route read-only transactions to read-replica databases.',
    codeExample: null
  },
  {
    id: 7,
    technology: 'Spring Framework',
    topic: 'Core & IoC',
    difficulty: 'Easy',
    question: 'What are the Spring Bean scopes, and is a singleton Spring bean thread-safe?',
    answer:
      'Common scopes are `singleton` (default, one per ApplicationContext), `prototype` (new instance per request/injection), and web scopes (`request`, `session`, `application`). A singleton Spring bean is NOT automatically thread-safe—it is only thread-safe if it stays stateless (injecting immutable dependencies and using method-local variables).',
    codeExample: null
  },
  {
    id: 8,
    technology: 'Spring Boot',
    topic: 'Auto-Configuration',
    difficulty: 'Medium',
    question: 'How does `@SpringBootApplication` work internally?',
    answer:
      'It is a meta-annotation combining `@SpringBootConfiguration` (Java config class), `@ComponentScan` (discovers beans in the current package and sub-packages), and `@EnableAutoConfiguration` (reads `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports` and registers beans guarded by `@ConditionalOnClass`, `@ConditionalOnProperty`, and `@ConditionalOnMissingBean`).',
    codeExample: null
  },
  {
    id: 9,
    technology: 'Spring Boot',
    topic: 'REST & Validation',
    difficulty: 'Easy',
    question: 'Why should we use DTOs instead of returning JPA `@Entity` classes directly from Controllers?',
    answer:
      'Returning JPA entities couples your external API contract to your database schema, risks accidentally exposing sensitive fields (like `passwordHash`), can trigger LazyInitializationException during JSON serialization, and opens mass-assignment vulnerabilities on request bodies.',
    codeExample: null
  },
  {
    id: 10,
    technology: 'Spring Security',
    topic: 'JWT & Auth',
    difficulty: 'Hard',
    question: 'Walk through the complete lifecycle of an authenticated JWT request in Spring Security 6.',
    answer:
      '1) Client sends `Authorization: Bearer <token>`. 2) Custom `JwtAuthenticationFilter` (extending `OncePerRequestFilter`) extracts the token, verifies HMAC/RSA signature and expiration. 3) User identity and roles are loaded and placed into `SecurityContextHolder` as a `UsernamePasswordAuthenticationToken`. 4) `AuthorizationFilter` checks route rules (`hasRole`) and `@PreAuthorize`. 5) Controller executes and the SecurityContext clears after response.',
    codeExample: null
  },
  {
    id: 11,
    technology: 'Microservices',
    topic: 'Resilience & Architecture',
    difficulty: 'Hard',
    question: 'How do you handle distributed transactions across microservices without Two-Phase Commit (2PC)?',
    answer:
      'Use the **Saga Pattern** (either Choreography via domain events like Kafka or Orchestration via a Saga coordinator). Each service performs a local ACID transaction and publishes an event; if a downstream step fails, previously completed services execute **compensating transactions** (e.g., refund payment or release inventory). Combine with the Outbox pattern for reliable event publishing.',
    codeExample: null
  },
  {
    id: 12,
    technology: 'MySQL and SQL',
    topic: 'SQL Queries',
    difficulty: 'Medium',
    question: 'Write a SQL query to find the second highest distinct score from `quiz_attempts`, handling ties cleanly.',
    answer:
      'Using `DENSE_RANK()` handles ties properly without skipping ranks, or using `MAX(score)` strictly less than the global max works portably across SQL engines.',
    codeExample: `SELECT MAX(score) AS second_highest_score
FROM quiz_attempts
WHERE score < (SELECT MAX(score) FROM quiz_attempts);`
  },
  {
    id: 13,
    technology: 'HTML',
    topic: 'Semantics & Forms',
    difficulty: 'Easy',
    question: 'What is the difference between semantic HTML tags and generic `<div>` tags, and why does it matter?',
    answer:
      'Semantic tags (`<main>`, `<nav>`, `<article>`, `<section>`, `<header>`) convey structural meaning to assistive technologies (screen readers), search engine crawlers, and developers, improving accessibility (WCAG), keyboard landmark navigation, and maintainability.',
    codeExample: null
  },
  {
    id: 14,
    technology: 'CSS',
    topic: 'Layout Systems',
    difficulty: 'Easy',
    question: 'When should you choose CSS Flexbox over CSS Grid?',
    answer:
      'Flexbox excels at 1-dimensional layouts along a single axis (row or column—e.g., navbars, button toolbars, centered badges), where content size drives distribution. CSS Grid is ideal for 2-dimensional layouts controlling rows and columns simultaneously (dashboards, card matrices, page shells).',
    codeExample: null
  },
  {
    id: 15,
    technology: 'JavaScript',
    topic: 'Closures & Scope',
    difficulty: 'Medium',
    question: 'What is a Closure in JavaScript, and give a practical use case in frontend development?',
    answer:
      'A closure is formed when an inner function retains lexical access to variables from its enclosing outer function even after the outer function has finished executing. Practical uses include debouncing/throttling event handlers, encapsulating private state, and creating configurable API helper factories.',
    codeExample: `function createDebounce(fn, delay = 300) {
  let timerId; // Captured by closure
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
}`
  },
  {
    id: 16,
    technology: 'React',
    topic: 'Hooks & Rendering',
    difficulty: 'Medium',
    question: 'Explain the purpose of the dependency array in `useEffect` and common pitfalls to avoid.',
    answer:
      '`useEffect` synchronizes a component with external systems (API fetches, subscriptions, timers). An empty array `[]` runs once on mount; omitting it runs on every render; specifying `[id]` re-runs whenever `id` changes. Common pitfalls include missing dependencies (stale closures), creating infinite loops by updating a dependency unconditionally inside the effect, and forgetting cleanup functions for timers/abort controllers.',
    codeExample: null
  },
  {
    id: 17,
    technology: 'Core Java',
    topic: 'OOP & Constructors',
    difficulty: 'Easy',
    question: 'Can a constructor be `static`, `final`, `abstract`, or overridden in Java? How do `this()` and `super()` work?',
    answer:
      'No—a constructor cannot be `static`, `final`, `abstract`, or `synchronized`, has no return type, and is not inherited, so it cannot be overridden (though it can be overloaded). `this()` invokes another constructor in the same class (constructor chaining), while `super()` invokes the immediate parent class constructor. Both must be the very first statement in a constructor, so you cannot use `this()` and `super()` together in the same constructor.',
    codeExample: `class Student extends Person {
    Student() { this("Aarav"); }
    Student(String name) { super(name); }
}`
  },
  {
    id: 18,
    technology: 'Core Java',
    topic: 'OOP & Polymorphism',
    difficulty: 'Medium',
    question: 'What is the difference between Method Overloading and Method Overriding? Can `main()`, `static`, or `private` methods be overridden?',
    answer:
      'Method Overloading (compile-time polymorphism) shares the same method name within a class with different parameter lists (even `main()` can be overloaded). Method Overriding (runtime polymorphism) redefines an inherited parent method in a subclass with the same signature and compatible return/visibility. `private`, `final`, and `static` methods CANNOT be overridden (redeclaring a `static` method in a subclass is method hiding, resolved by reference type at compile time).',
    codeExample: null
  },
  {
    id: 19,
    technology: 'Core Java',
    topic: 'OOP & Casting',
    difficulty: 'Medium',
    question: 'Explain Upcasting vs Downcasting in Java. When does `ClassCastException` occur?',
    answer:
      'Upcasting assigns a subclass object to a superclass reference implicitly (`Animal a = new Dog();`), hiding subclass-only members while preserving overridden runtime methods. Downcasting casts a superclass reference back to a subclass explicitly (`Dog d = (Dog) a;`). If the actual Heap object is NOT an instance of the target subclass, the JVM throws `ClassCastException`—always guard with `instanceof`.',
    codeExample: null
  },
  {
    id: 20,
    technology: 'Core Java',
    topic: 'Java 8 Features',
    difficulty: 'Medium',
    question: 'What is a `@FunctionalInterface`, and what are the rules for Java 8 Lambda Expressions?',
    answer:
      'A Functional Interface has strictly ONE abstract method and any number of `default` or `static` methods (e.g., `Runnable`, `Comparator`, `Predicate<T>`, `Consumer<T>`, `BiConsumer<T,U>`). Lambda syntax `(params) -> { body }` provides its implementation: omit `{}` and `return` for a single-expression return, omit `()` for a single untyped parameter, and remember a lambda executes only when its abstract method is invoked.',
    codeExample: `@FunctionalInterface
interface Square { int calc(int x); }
Square sq = x -> x * x;`
  },
  {
    id: 21,
    technology: 'Core Java',
    topic: 'Java 8 Features',
    difficulty: 'Hard',
    question: 'Why were `default` methods introduced in Java 8 interfaces, and how do you resolve diamond ambiguity?',
    answer:
      '`default` methods allow adding concrete non-static methods (like `Iterable.forEach`, `List.sort`, and `Map.forEach`) to existing interfaces without breaking legacy implementation classes. If a class implements two interfaces (`Inf1`, `Inf2`) having the same `default` method signature, compilation fails unless the child overrides that method and explicitly calls `Inf1.super.display()` or provides custom logic.',
    codeExample: `class Child implements Inf1, Inf2 {
    @Override public void display() {
        Inf1.super.display();
    }
}`
  },
  {
    id: 22,
    technology: 'Core Java',
    topic: 'Exception Handling',
    difficulty: 'Medium',
    question: 'Compare `final`, `finally`, and `finalize()`. When will a `finally` block NOT execute?',
    answer:
      '`final` is a modifier (prevents variable reassignment, method overriding, and class inheritance). `finally` is an exception-handling block that executes cleanup code regardless of exceptions or `return` statements inside `try`/`catch`. `finalize()` is a deprecated `Object` method formerly called by GC. A `finally` block will NOT execute if `System.exit(0)` terminates the JVM, if the JVM encounters a fatal `Error`/crash, or if an infinite loop/daemon exit prevents reaching it.',
    codeExample: null
  },
  {
    id: 23,
    technology: 'Core Java',
    topic: 'Exception Handling',
    difficulty: 'Medium',
    question: 'What is the difference between `ClassNotFoundException` and `NoClassDefFoundError`?',
    answer:
      '`ClassNotFoundException` is a checked `Exception` thrown when the JVM dynamically tries to load a class by name at runtime (via `Class.forName()` or `ClassLoader.loadClass()`) and cannot find it on the classpath. `NoClassDefFoundError` is an `Error` thrown when the class WAS present during compilation, but its `.class` definition is missing or failed static initialization at runtime.',
    codeExample: null
  },
  {
    id: 24,
    technology: 'Core Java',
    topic: 'Collections',
    difficulty: 'Medium',
    question: 'Compare `HashMap` vs `Hashtable` vs `LinkedHashMap` vs `TreeMap` (capacity, nulls, ordering, thread-safety).',
    answer:
      '`HashMap`: default capacity 16, grows `CC*2`, load factor 0.75, 1 null key + multiple null values, unordered, unsynchronized. `Hashtable` (JDK 1.0): default capacity 11, grows `CC*2+1`, load factor 0.75, NO null keys or values (`NullPointerException`), synchronized/thread-safe. `LinkedHashMap`: extends `HashMap` and preserves insertion order. `TreeMap`: implements `NavigableMap`, sorts keys in natural ascending order (or custom `Comparator`), no null keys.',
    codeExample: null
  },
  {
    id: 25,
    technology: 'Core Java',
    topic: 'Collections',
    difficulty: 'Medium',
    question: 'What is the difference between `Iterator` and `ListIterator`? Compare Fail-Fast vs Fail-Safe iterators.',
    answer:
      '`Iterator` traverses `List`, `Set`, and `Queue` in forward direction only (`hasNext()`, `next()`, `remove()`). `ListIterator` works strictly for `List` implementations, supports bidirectional traversal (`hasPrevious()`, `previous()`), `add()`, and `set()`, and can start at the end via `list.listIterator(list.size())`. Fail-fast iterators (`ArrayList`, `HashMap`) throw `ConcurrentModificationException` on concurrent structural edits; fail-safe iterators (`CopyOnWriteArrayList`, `ConcurrentHashMap`) work on clones or concurrent views without throwing.',
    codeExample: null
  },
  {
    id: 26,
    technology: 'Core Java',
    topic: 'Collections',
    difficulty: 'Easy',
    question: 'Explain the `hashCode()` and `equals()` contract when storing custom objects in `HashSet` or `HashMap`.',
    answer:
      'If `a.equals(b)` is `true`, then `a.hashCode() == b.hashCode()` MUST also be `true`. If you override `equals()` on a custom class like `Employee` without overriding `hashCode()`, `HashSet`/`HashMap` assigns objects to different buckets by memory address, breaking deduplication and key lookup. Use `Objects.hash(...)` in `hashCode()`.',
    codeExample: null
  },
  {
    id: 27,
    technology: 'Advanced Java',
    topic: 'Concurrency',
    difficulty: 'Easy',
    question: 'Why is implementing `Runnable` preferred over extending `Thread`, and what is the difference between `start()` and `run()`?',
    answer:
      'Java does not support multiple class inheritance, so implementing `Runnable` keeps your class free to extend another superclass and decouples task logic from thread management. Calling `t.start()` registers the thread with the JVM Thread Scheduler, allocates a new call stack, and invokes `run()` asynchronously; calling `t.run()` directly runs synchronously on the caller’s thread. Calling `start()` twice throws `IllegalThreadStateException`.',
    codeExample: null
  },
  {
    id: 28,
    technology: 'Advanced Java',
    topic: 'Concurrency',
    difficulty: 'Hard',
    question: 'Compare `wait()`, `sleep()`, `yield()`, and `join()` with respect to class ownership and lock release.',
    answer:
      '`wait()` is defined in `java.lang.Object`, MUST be called inside a `synchronized` block (else `IllegalMonitorStateException`), and RELEASES the monitor lock immediately until `notify()`/`notifyAll()`. `sleep(ms)`, `yield()`, and `join()` belong to `Thread` and NEVER release any held monitor locks (`sleep` pauses for fixed time; `yield` hints scheduler to switch to equal-priority threads; `join` waits for another thread to terminate).',
    codeExample: null
  },
  {
    id: 29,
    technology: 'Advanced Java',
    topic: 'Concurrency',
    difficulty: 'Medium',
    question: 'What is a Race Condition, and what is the difference between an Object-Level Lock and a Class-Level Lock?',
    answer:
      'A Race Condition occurs when two or more threads concurrently read/write shared mutable data without coordination, producing unpredictable state. An Object-Level Lock (`synchronized` instance method or `synchronized(obj)`) protects instance members across threads sharing that object instance. A Class-Level Lock (`static synchronized` method or `synchronized(MyClass.class)`) locks the `Class` object to synchronize static members across all instances.',
    codeExample: null
  },
  {
    id: 30,
    technology: 'Advanced Java',
    topic: 'Concurrency',
    difficulty: 'Easy',
    question: 'What are the 3 default JVM threads, and how do Daemon threads behave?',
    answer:
      'At startup, the JVM initializes three default threads: the `main` thread (user thread), the `Thread Scheduler` (daemon), and the `Garbage Collector` (daemon). A daemon thread provides background support for user threads and exits automatically once all non-daemon user threads terminate. You must call `t.setDaemon(true)` BEFORE `t.start()`, and you cannot turn the running `main` thread into a daemon thread.',
    codeExample: null
  }
];

export const INITIAL_CHATBOT_RULES = [
  {
    id: 1,
    intentName: 'GREETING',
    keywords: ['hi', 'hello', 'hey', 'help', 'start', 'guide'],
    response:
      'Welcome to DevPrep! I am your rule-based Java Full Stack study assistant. Ask me about **Core Java**, **Spring Boot**, **Hibernate/JPA**, **Spring Security & JWT**, **Microservices**, **SQL**, **React**, or ask where to find **Quizzes** and **Interview Prep**.',
    suggestedRoute: '/student/learning',
    suggestedLabel: 'Explore Learning Roadmap'
  },
  {
    id: 2,
    intentName: 'CORE_JAVA',
    keywords: ['java', 'oop', 'hashmap', 'jvm', 'heap', 'stack', 'stream', 'collection', 'multithreading', 'thread'],
    response:
      'Start with **Core Java** (JVM Memory Model, HashMap internals, Streams API) followed by **Advanced Java** (ExecutorService & CompletableFuture). You can also take the Core Java OOP & Collections Quiz to benchmark your readiness.',
    suggestedRoute: '/student/courses/1',
    suggestedLabel: 'Open Core Java Course'
  },
  {
    id: 3,
    intentName: 'SPRING_BOOT',
    keywords: ['spring', 'spring boot', 'ioc', 'dependency injection', 'bean', 'rest', 'controller', 'dto', 'aop'],
    response:
      'For Spring mastery: learn **Spring Framework** (IoC, Bean Scopes, AOP) first, then move to **Spring Boot** (Auto-Configuration, Layered Architecture, `@RestControllerAdvice`). Remember: keep business logic inside `@Service` classes, not Controllers!',
    suggestedRoute: '/student/courses/7',
    suggestedLabel: 'Go to Spring Boot Course'
  },
  {
    id: 4,
    intentName: 'SECURITY_JWT',
    keywords: ['security', 'jwt', 'auth', 'bcrypt', 'cors', 'rbac', 'token', 'password'],
    response:
      '**Spring Security 6** secures APIs using `SecurityFilterChain`, `BCryptPasswordEncoder`, and stateless JWT validation via `OncePerRequestFilter`. Check out our Spring Security module and practice the JWT assessment.',
    suggestedRoute: '/student/courses/8',
    suggestedLabel: 'Open Spring Security'
  },
  {
    id: 5,
    intentName: 'DATABASE_ORM',
    keywords: ['sql', 'mysql', 'jdbc', 'hibernate', 'jpa', 'n+1', 'index', 'join', 'database', 'orm'],
    response:
      'Our Persistence track covers **JDBC** → **Hibernate** → **JPA** → **MySQL & SQL**. Key interview favorites include `PreparedStatement`, Hibernate entity states, solving N+1 queries with `JOIN FETCH`, and MySQL Leftmost Prefix indexing.',
    suggestedRoute: '/student/courses/4',
    suggestedLabel: 'Open Hibernate Course'
  },
  {
    id: 6,
    intentName: 'MICROSERVICES',
    keywords: ['microservice', 'microservices', 'eureka', 'gateway', 'feign', 'kafka', 'resilience', 'circuit', 'saga'],
    response:
      'Our **Microservices** track walks through Spring Cloud Gateway, Eureka Discovery, OpenFeign clients, Resilience4j Circuit Breakers, and the Saga pattern for distributed transactions.',
    suggestedRoute: '/student/courses/9',
    suggestedLabel: 'Open Microservices Course'
  },
  {
    id: 7,
    intentName: 'FRONTEND_REACT',
    keywords: ['react', 'javascript', 'js', 'html', 'css', 'hook', 'hooks', 'router', 'axios', 'flexbox', 'grid'],
    response:
      'Frontend modules cover **HTML**, **CSS**, **JavaScript** (Closures, Event Loop, Async/Await), and **React** (Hooks, Context, Protected Routing, Axios). Try the React Hooks quiz after reviewing the lessons!',
    suggestedRoute: '/student/courses/14',
    suggestedLabel: 'Open React Course'
  },
  {
    id: 8,
    intentName: 'QUIZ_HELP',
    keywords: ['quiz', 'quizzes', 'mcq', 'test', 'exam', 'practice', 'score', 'timer'],
    response:
      'Head to **Practice & Quizzes** to filter timed assessments by technology and difficulty (Easy, Medium, Hard). Answers stay hidden during your attempt and detailed explanations unlock right after submission.',
    suggestedRoute: '/student/quizzes',
    suggestedLabel: 'Go to Practice & Quizzes'
  },
  {
    id: 9,
    intentName: 'INTERVIEW_HELP',
    keywords: ['interview', 'question', 'questions', 'bookmark', 'revision', 'prepare', 'prep'],
    response:
      'Visit **Interview Preparation** to search curated technical Q&A across all 14 Java Full Stack categories, filter by difficulty, bookmark important questions, and track your **Revised** vs **Pending** status.',
    suggestedRoute: '/student/interview-prep',
    suggestedLabel: 'Open Interview Prep'
  },
  {
    id: 10,
    intentName: 'PROGRESS_ANALYTICS',
    keywords: ['progress', 'analytics', 'roadmap', 'recommend', 'recommendation', 'next', 'streak'],
    response:
      'Follow the 5-phase Java Full Stack Roadmap in **My Learning**, or open **Progress Analytics** to inspect your quiz accuracy by difficulty and identify topics that need extra practice.',
    suggestedRoute: '/student/analytics',
    suggestedLabel: 'View Progress Analytics'
  }
];

export const INITIAL_ENROLLMENTS = [
  { userId: 1, courseId: 1, enrolledAt: '2026-10-01' },
  { userId: 1, courseId: 7, enrolledAt: '2026-10-10' },
  { userId: 1, courseId: 8, enrolledAt: '2026-10-20' },
  { userId: 1, courseId: 10, enrolledAt: '2026-11-02' },
  { userId: 1, courseId: 14, enrolledAt: '2026-11-14' }
];

export const INITIAL_LESSON_PROGRESS = [
  { userId: 1, lessonId: 1001, completedAt: '2026-10-02' },
  { userId: 1, lessonId: 1002, completedAt: '2026-10-04' },
  { userId: 1, lessonId: 1003, completedAt: '2026-10-06' },
  { userId: 1, lessonId: 7001, completedAt: '2026-10-12' },
  { userId: 1, lessonId: 8001, completedAt: '2026-10-22' },
  { userId: 1, lessonId: 10001, completedAt: '2026-11-05' },
  { userId: 1, lessonId: 14001, completedAt: '2026-11-16' }
];

export const INITIAL_QUIZ_ATTEMPTS = [
  {
    id: 501,
    userId: 1,
    quizId: 1,
    quizTitle: 'Core Java OOP & Collections Mastery',
    topic: 'Core Java',
    difficulty: 'Easy',
    score: 100,
    correctCount: 4,
    totalQuestions: 4,
    passed: true,
    timeSpentSeconds: 215,
    submittedAt: '2026-11-18T10:15:00',
    responses: [
      { questionId: 1, selectedOptionId: 2, correctOptionId: 2, isCorrect: true },
      { questionId: 2, selectedOptionId: 6, correctOptionId: 6, isCorrect: true },
      { questionId: 3, selectedOptionId: 10, correctOptionId: 10, isCorrect: true },
      { questionId: 4, selectedOptionId: 14, correctOptionId: 14, isCorrect: true }
    ]
  },
  {
    id: 502,
    userId: 1,
    quizId: 4,
    quizTitle: 'Spring Security & Stateless JWT Challenge',
    topic: 'Spring Security',
    difficulty: 'Medium',
    score: 67,
    correctCount: 2,
    totalQuestions: 3,
    passed: false,
    timeSpentSeconds: 340,
    submittedAt: '2026-11-24T16:40:00',
    responses: [
      { questionId: 11, selectedOptionId: 42, correctOptionId: 42, isCorrect: true },
      { questionId: 12, selectedOptionId: 46, correctOptionId: 46, isCorrect: true },
      { questionId: 13, selectedOptionId: 50, correctOptionId: 49, isCorrect: false }
    ]
  },
  {
    id: 503,
    userId: 1,
    quizId: 5,
    quizTitle: 'MySQL Joins, Normalization & Indexing',
    topic: 'MySQL and SQL',
    difficulty: 'Medium',
    score: 100,
    correctCount: 3,
    totalQuestions: 3,
    passed: true,
    timeSpentSeconds: 270,
    submittedAt: '2026-12-01T14:20:00',
    responses: [
      { questionId: 14, selectedOptionId: 54, correctOptionId: 54, isCorrect: true },
      { questionId: 15, selectedOptionId: 59, correctOptionId: 59, isCorrect: true },
      { questionId: 16, selectedOptionId: 62, correctOptionId: 62, isCorrect: true }
    ]
  }
];

export const INITIAL_BOOKMARKS = [
  { id: 1, userId: 1, itemType: 'INTERVIEW_QUESTION', itemId: 1, revisionStatus: 'REVISED', createdAt: '2026-11-10' },
  { id: 2, userId: 1, itemType: 'INTERVIEW_QUESTION', itemId: 8, revisionStatus: 'PENDING', createdAt: '2026-11-19' },
  { id: 3, userId: 1, itemType: 'INTERVIEW_QUESTION', itemId: 10, revisionStatus: 'PENDING', createdAt: '2026-11-25' },
  { id: 4, userId: 1, itemType: 'LESSON', itemId: 1003, revisionStatus: 'REVISED', createdAt: '2026-11-28' }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Quiz Passed: MySQL Indexing',
    message: 'You scored 100% on MySQL Joins, Normalization & Indexing.',
    time: '2 hours ago',
    read: false
  },
  {
    id: 'n2',
    title: '12-Day Learning Streak!',
    message: 'Keep going—complete 1 Spring Boot lesson today to extend your streak.',
    time: 'Yesterday',
    read: false
  },
  {
    id: 'n3',
    title: 'New Microservices Questions Added',
    message: '3 new Hard-level Saga & Resilience4j interview questions are ready.',
    time: '3 days ago',
    read: true
  }
];

export const WEEKLY_ACTIVITY_DATA = [
  { day: 'Mon', minutes: 45, quizScore: 78 },
  { day: 'Tue', minutes: 60, quizScore: 82 },
  { day: 'Wed', minutes: 35, quizScore: 74 },
  { day: 'Thu', minutes: 80, quizScore: 88 },
  { day: 'Fri', minutes: 55, quizScore: 85 },
  { day: 'Sat', minutes: 95, quizScore: 92 },
  { day: 'Sun', minutes: 70, quizScore: 94 }
];
