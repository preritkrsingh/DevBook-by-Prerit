const SECTION_ID = '18_CoderArmy_SpringBoot';

const LESSONS = [
  {
    title: 'Spring Boot & Spring Framework',
    summary:
      'Start with the client-server model: a client sends an HTTP request, a server processes it, and an HTTP response returns. Spring Framework supplies the core application infrastructure; Spring Boot makes common application setup faster through conventions and automatic configuration.',
    keyIdeas: ['HTTP request/response flow', 'Client-server architecture', 'Spring Framework vs Spring Boot'],
    question: 'What does Spring Boot add on top of the Spring Framework?',
    answer:
      'Spring Boot provides opinionated defaults and automation—such as auto-configuration, starter dependencies, and embedded-server support—so a Spring application needs less manual setup.',
    relatedGuideId: '11_Spring_Foundations/01_Spring_Introduction_and_Why_Spring',
  },
  {
    title: 'Build Your First Spring Boot REST API',
    summary:
      'A Spring Boot application can expose HTTP endpoints through controller classes. A REST endpoint accepts a request, invokes application logic, and returns a representation—commonly JSON—with an appropriate HTTP status.',
    keyIdeas: ['Application entry point', 'REST controller', 'HTTP methods and JSON responses'],
    question: 'What role does a REST controller play in a Spring Boot application?',
    answer:
      'It maps HTTP requests to Java handler methods and writes their return values to the response body, commonly as JSON.',
    relatedGuideId: '13_Spring_MVC_and_REST/02_REST_Controllers_and_DTOs',
  },
  {
    title: 'Apache Maven: POM, Dependencies & Lifecycle',
    summary:
      'Maven describes a Java project in its POM, resolves libraries from declared dependencies, and runs standard build phases. Spring Boot parent and starter artifacts help align versions and collect commonly used dependencies.',
    keyIdeas: ['pom.xml coordinates and dependencies', 'Maven lifecycle phases', 'Spring Boot starters'],
    question: 'What is the purpose of a Maven starter dependency?',
    answer:
      'A starter groups a practical set of related dependencies so a feature can be added without listing every transitive library individually.',
    relatedGuideId: '12_Spring_Boot_Core/01_Spring_Boot_Starters_and_Parent',
  },
  {
    title: 'Dependency Injection & Inversion of Control',
    summary:
      'Inversion of Control means the application delegates object creation and wiring to a container. Dependency Injection is the mechanism that supplies an object’s collaborators, reducing direct construction and coupling between classes.',
    keyIdeas: ['IoC as a design principle', 'Constructor injection', 'Loose coupling and testability'],
    question: 'How are IoC and Dependency Injection related?',
    answer:
      'IoC is the broader principle of handing control to a framework or container; Dependency Injection is one way the container provides an object with its required collaborators.',
    relatedGuideId: '11_Spring_Foundations/02_Spring_IoC_and_Dependency_Injection',
  },
  {
    title: 'Spring IoC Container, Beans & Annotations',
    summary:
      'The Spring container creates and manages beans. Component scanning can discover stereotype-annotated classes, while @Bean methods register objects produced by configuration code. Constructor injection makes required dependencies explicit.',
    keyIdeas: ['Bean registration', '@Component scanning', '@Bean and constructor injection'],
    question: 'When would you use a @Bean method instead of component scanning?',
    answer:
      'Use @Bean when registration needs explicit construction logic, especially for a type you do not own or cannot annotate.',
    relatedGuideId: '11_Spring_Foundations/02_Spring_IoC_and_Dependency_Injection',
  },
  {
    title: 'Circular Dependencies, Bean Scope & Lazy Loading',
    summary:
      'A circular dependency occurs when a bean graph loops back to a bean that is still being created. Scope controls how bean instances are shared; lazy initialization delays creation until needed. Prefer redesigning a dependency cycle over relying on workarounds.',
    keyIdeas: ['Dependency graph cycles', 'Singleton and prototype scopes', 'Lazy initialization trade-offs'],
    question: 'Why is a circular dependency usually a design warning?',
    answer:
      'It indicates that responsibilities are tightly coupled in a cycle, making object creation, testing, and future changes harder to reason about.',
    relatedGuideId: '11_Spring_Foundations/03_Spring_Bean_Lifecycle_and_Scopes',
  },
  {
    title: 'Bean Lifecycle, Callbacks & Scopes',
    summary:
      'Spring manages a bean from instantiation through dependency population and initialization to eventual destruction. Lifecycle callbacks such as @PostConstruct and @PreDestroy let a bean perform setup and cleanup around its managed lifetime.',
    keyIdeas: ['Initialization and destruction callbacks', '@PostConstruct and @PreDestroy', 'Scope-dependent lifetimes'],
    question: 'When does @PreDestroy run for a Spring-managed singleton?',
    answer:
      'It is called during orderly context shutdown, before Spring releases the singleton bean.',
    relatedGuideId: '11_Spring_Foundations/03_Spring_Bean_Lifecycle_and_Scopes',
  },
  {
    title: 'Spring XML Configuration',
    summary:
      'XML configuration is an alternative way to describe bean definitions and dependency relationships. Knowing it helps when maintaining older applications, even though annotation-based and Java-based configuration are more common in modern Spring projects.',
    keyIdeas: ['Bean definitions in XML', 'Constructor and setter wiring', 'Legacy configuration awareness'],
    question: 'Why is it useful to understand XML bean configuration today?',
    answer:
      'Existing applications may still use it, and understanding the configuration model makes it easier to recognize how Spring creates and wires beans.',
    relatedGuideId: '11_Spring_Foundations/04_Configuration_and_Annotations',
  },
  {
    title: '@SpringBootApplication & Auto-Configuration',
    summary:
      '@SpringBootApplication combines application configuration, component scanning, and auto-configuration. Auto-configuration considers the classpath and existing beans, then contributes sensible infrastructure that the application can customize.',
    keyIdeas: ['Composed application annotation', 'Conditional auto-configuration', 'Classpath and user bean overrides'],
    question: 'What commonly influences Spring Boot auto-configuration?',
    answer:
      'The libraries available on the classpath, configuration properties, and beans already registered in the application context.',
    relatedGuideId: '12_Spring_Boot_Core/02_AutoConfiguration_Internals',
  },
  {
    title: 'Application Properties, @Value & Runners',
    summary:
      'External configuration keeps environment-specific values out of application code. Spring Boot reads properties or YAML configuration, and runner interfaces provide a hook for work that should execute after the application context is ready.',
    keyIdeas: ['application.properties and YAML', '@Value-based injection', 'CommandLineRunner and ApplicationRunner'],
    question: 'When does a Spring Boot runner execute?',
    answer:
      'After the application context has been initialized and before the application finishes starting up.',
    relatedGuideId: '12_Spring_Boot_Core/03_Embedded_Servers_and_Profiles',
  },
  {
    title: 'CRUD API Project: Architecture & Endpoints',
    summary:
      'A CRUD service commonly separates the web/controller boundary, business service, and persistence repository. Define resource-oriented endpoints and keep request handling distinct from business rules and storage operations.',
    keyIdeas: ['Controller-service-repository separation', 'Create/read/update/delete operations', 'Resource-oriented endpoints'],
    question: 'Why keep business rules out of the controller?',
    answer:
      'A focused service layer can be reused and tested independently, while controllers stay responsible for translating HTTP requests and responses.',
    relatedGuideId: '13_Spring_MVC_and_REST/02_REST_Controllers_and_DTOs',
  },
  {
    title: 'CRUD with MySQL & Spring Data JPA',
    summary:
      'A relational CRUD application maps domain objects to database rows and delegates common persistence operations to repository abstractions. Keep database connection settings external and verify that entity identifiers and schema mappings match the database.',
    keyIdeas: ['MySQL datasource configuration', 'JPA entities and repositories', 'CRUD persistence flow'],
    question: 'What does a Spring Data JPA repository provide for basic CRUD?',
    answer:
      'It supplies standard persistence operations such as save, find, and delete, reducing the need to implement routine data-access code.',
    relatedGuideId: '14_Spring_Data_and_Hibernate/03_Spring_Data_JPA',
  },
  {
    title: 'Soft Delete & Custom JPA Queries',
    summary:
      'Soft deletion marks a record as inactive rather than physically removing it. Queries must consistently exclude inactive rows, and custom repository methods can express application-specific lookup or update behavior.',
    keyIdeas: ['Logical deletion state', 'Consistent filtering of inactive records', 'Custom repository methods'],
    question: 'What is the main trade-off of soft deleting a row?',
    answer:
      'It preserves history and allows recovery, but every read path must account for the deleted state and storage is not reclaimed automatically.',
    relatedGuideId: '14_Spring_Data_and_Hibernate/03_Spring_Data_JPA',
  },
  {
    title: 'Servlets, Tomcat & WAR Files',
    summary:
      'Servlet containers receive HTTP traffic and dispatch it to servlet-based applications. Spring Boot commonly embeds a server for standalone execution, while traditional deployment can package an application as a WAR for an external container.',
    keyIdeas: ['Servlet request/response lifecycle', 'Tomcat as a servlet container', 'Executable JAR vs WAR deployment'],
    question: 'What does a servlet container do?',
    answer:
      'It hosts servlet components, manages their lifecycle, and routes HTTP requests to the appropriate application handlers.',
    relatedGuideId: '13_Spring_MVC_and_REST/01_Servlets_JSP_and_Spring_MVC_Architecture',
  },
  {
    title: 'Spring MVC: DispatcherServlet & Request Flow',
    summary:
      'Spring MVC centers on DispatcherServlet, which coordinates request handling. Handler mappings find a suitable controller, the handler runs, and the result is translated into a response or view.',
    keyIdeas: ['Front-controller pattern', 'HandlerMapping and controller selection', 'View or response rendering'],
    question: 'What is the DispatcherServlet’s role in Spring MVC?',
    answer:
      'It acts as the front controller that coordinates request mapping, handler execution, and response rendering.',
    relatedGuideId: '13_Spring_MVC_and_REST/01_Servlets_JSP_and_Spring_MVC_Architecture',
  },
  {
    title: 'DTOs & Request Validation',
    summary:
      'Data Transfer Objects define the shape of data crossing an API boundary without exposing persistence entities directly. Bean Validation constraints express input rules, and Spring can validate request bodies before business logic handles them.',
    keyIdeas: ['Request/response DTOs', 'Bean Validation constraints', '@Valid on request data'],
    question: 'Why use a request DTO instead of binding a JPA entity directly?',
    answer:
      'A DTO limits and stabilizes the public API shape, avoids exposing persistence details, and makes validation and writable fields explicit.',
    relatedGuideId: '13_Spring_MVC_and_REST/02_REST_Controllers_and_DTOs',
  },
  {
    title: 'Professional API Exception Handling',
    summary:
      'A consistent error contract makes API failures easier for clients to understand. Centralized exception handlers can translate known exceptions into suitable HTTP statuses and structured response bodies without leaking internal implementation details.',
    keyIdeas: ['@ControllerAdvice and @ExceptionHandler', 'HTTP status selection', 'Stable, safe error responses'],
    question: 'Why centralize exception-to-response mapping?',
    answer:
      'It keeps controllers consistent and separates API error formatting from individual business and request-handling methods.',
    relatedGuideId: '13_Spring_MVC_and_REST/03_Validation_and_Global_Exception_Handling',
  },
  {
    title: 'Profiles & YAML Configuration',
    summary:
      'Profiles let an application activate environment-specific configuration, such as development or production settings. Keep secrets outside committed configuration and use profile-specific files only for values that genuinely vary by environment.',
    keyIdeas: ['Active Spring profiles', 'YAML property structure', 'Externalized and secret configuration'],
    question: 'What problem do Spring profiles solve?',
    answer:
      'They allow the same application to load different configuration for different environments without changing application code.',
    relatedGuideId: '12_Spring_Boot_Core/03_Embedded_Servers_and_Profiles',
  },
  {
    title: 'Servlet Filters: Request Flow & Authentication',
    summary:
      'A servlet filter can inspect or wrap requests and responses before they reach Spring MVC and as they return. Filters are useful for cross-cutting HTTP concerns such as request logging, headers, and parts of an authentication pipeline.',
    keyIdeas: ['Filter chain ordering', 'Pre-controller request processing', 'Cross-cutting HTTP concerns'],
    question: 'Where does a servlet filter typically run relative to a Spring MVC controller?',
    answer:
      'In the servlet container’s filter chain, before the request reaches the DispatcherServlet and controller.',
    relatedGuideId: '15_Spring_Security/01_Spring_Security_Architecture',
  },
  {
    title: 'Filters: Wrapping Requests & Responses',
    summary:
      'Filters can wrap HTTP request or response objects to adjust headers or capture content, but body modification requires care because streams are generally consumed once. Apply such wrappers narrowly and preserve expected content type, encoding, and error behavior.',
    keyIdeas: ['Request/response wrappers', 'Header transformation', 'One-shot stream considerations'],
    question: 'Why can reading an HTTP request body in a filter cause trouble?',
    answer:
      'The body stream is normally consumed once, so downstream handlers may see no content unless the filter safely buffers and re-exposes it.',
    relatedGuideId: '15_Spring_Security/01_Spring_Security_Architecture',
  },
  {
    title: 'Spring MVC Interceptors',
    summary:
      'A HandlerInterceptor participates in Spring MVC around controller execution. preHandle runs before the handler, postHandle after the handler returns, and afterCompletion after request processing completes.',
    keyIdeas: ['preHandle', 'postHandle', 'afterCompletion'],
    question: 'Which interceptor callback runs after the complete request has finished?',
    answer: 'afterCompletion runs after request processing and view rendering have completed.',
    relatedGuideId: '13_Spring_MVC_and_REST/01_Servlets_JSP_and_Spring_MVC_Architecture',
  },
  {
    title: 'Spring AOP & Cross-Cutting Concerns',
    summary:
      'Aspect-Oriented Programming separates concerns that apply across many methods, such as transactions or logging. Spring commonly applies advice through proxies around managed beans, keeping the concern outside the core method body.',
    keyIdeas: ['Aspect and advice', 'Cross-cutting concerns', 'Proxy-based interception'],
    question: 'What kind of concern is a good fit for AOP?',
    answer:
      'A behavior needed across multiple components—such as transaction boundaries, auditing, or consistent logging—is a typical cross-cutting concern.',
    relatedGuideId: '11_Spring_Foundations/05_Spring_AOP',
  },
  {
    title: 'AOP Advice Types: Before, After & Around',
    summary:
      'Advice specifies when aspect behavior runs relative to a matched method. Before advice runs first, after advice runs on completion, and around advice controls whether and how the target method proceeds.',
    keyIdeas: ['@Before', '@After', '@Around and proceed()'],
    question: 'Which advice type can decide whether to invoke the target method?',
    answer:
      '@Around advice receives control of the invocation and can call proceed() to invoke the target method.',
    relatedGuideId: '11_Spring_Foundations/05_Spring_AOP',
  },
  {
    title: 'AOP Pointcuts & Proxy Types',
    summary:
      'A pointcut selects which method executions an aspect applies to. Spring AOP uses proxies to intercept calls on managed objects; whether a JDK interface proxy or class-based proxy is used affects which calls are interceptable.',
    keyIdeas: ['Pointcut expressions', 'JDK dynamic proxies', 'Class-based proxies and proxy boundaries'],
    question: 'What does a pointcut describe?',
    answer: 'It identifies the method executions or join points where an aspect’s advice should apply.',
    relatedGuideId: '11_Spring_Foundations/05_Spring_AOP',
  },
  {
    title: 'Custom Annotations in Spring AOP',
    summary:
      'A custom annotation can mark methods or classes for an aspect to recognize. The annotation target and retention policy determine where it can be placed and whether it remains available to runtime reflection.',
    keyIdeas: ['Annotation target and retention', '@annotation pointcuts', 'Proxy interception constraints'],
    question: 'Why does a runtime AOP pointcut generally need runtime annotation retention?',
    answer:
      'The annotation must remain visible to the runtime so Spring’s pointcut and advice infrastructure can inspect it.',
    relatedGuideId: '11_Spring_Foundations/05_Spring_AOP',
  },
  {
    title: 'JDBC CRUD with MySQL',
    summary:
      'JDBC exposes SQL execution through connections, statements, and result sets. A reliable data-access layer must manage resources, bind parameters safely, and translate database results into application objects.',
    keyIdeas: ['Connection and statement lifecycle', 'PreparedStatement parameters', 'Resource cleanup'],
    question: 'Why use PreparedStatement parameters instead of concatenating SQL strings?',
    answer:
      'Parameters are bound separately from SQL text, which avoids common injection risks and handles values and types more reliably.',
    relatedGuideId: '14_Spring_Data_and_Hibernate/05_Spring_Data_JDBC_and_MongoDB',
  },
  {
    title: 'Spring JDBC, JdbcTemplate & HikariCP',
    summary:
      'JdbcTemplate reduces repetitive JDBC resource-management code while leaving SQL explicit. A DataSource supplies connections, and HikariCP commonly provides pooled connections for applications that access a relational database.',
    keyIdeas: ['JdbcTemplate', 'DataSource abstraction', 'Connection pooling with HikariCP'],
    question: 'What problem does a connection pool solve?',
    answer:
      'It reuses established database connections rather than repeatedly opening and closing them, reducing connection setup overhead.',
    relatedGuideId: '14_Spring_Data_and_Hibernate/05_Spring_Data_JDBC_and_MongoDB',
  },
  {
    title: 'Hibernate Fundamentals & Entity Mapping',
    summary:
      'Hibernate is an ORM implementation that maps Java entity state to relational rows. Entity mappings describe identifiers and columns, while the persistence context tracks managed entities and coordinates changes with the database.',
    keyIdeas: ['Entity and identifier mapping', 'Persistence context', 'CRUD through an ORM'],
    question: 'What does an ORM map?',
    answer: 'It maps objects and their relationships to relational tables and rows.',
    relatedGuideId: '14_Spring_Data_and_Hibernate/01_Hibernate_and_Entity_Lifecycle',
  },
  {
    title: 'Hibernate Internals: Persistence Context & L1 Cache',
    summary:
      'The persistence context tracks entities within a unit of work and provides identity consistency for managed objects. Its first-level cache is scoped to that context; transactions determine when changes are committed or rolled back.',
    keyIdeas: ['Managed entity state', 'First-level cache scope', 'Flush vs commit'],
    question: 'What is the scope of Hibernate’s first-level cache?',
    answer: 'It belongs to a persistence context, commonly associated with an EntityManager or Hibernate Session.',
    relatedGuideId: '14_Spring_Data_and_Hibernate/01_Hibernate_and_Entity_Lifecycle',
  },
  {
    title: 'JPA Relationships',
    summary:
      'JPA relationship mappings describe how entities relate through foreign keys and join tables. Choose the owning side deliberately and consider fetch behavior and serialization boundaries when exposing related data through APIs.',
    keyIdeas: ['One-to-one and one-to-many mappings', 'Owning and inverse sides', 'Join columns and tables'],
    question: 'Why does a bidirectional JPA relationship have an owning side?',
    answer:
      'The owning side controls the database relationship mapping and is the side Hibernate uses to persist relationship changes.',
    relatedGuideId: '14_Spring_Data_and_Hibernate/02_JPA_Relationships_and_N_Plus_1',
  },
  {
    title: 'JPA Cascading, Lazy Loading & N+1 Queries',
    summary:
      'Cascade options propagate selected entity operations across relationships, while lazy loading defers fetching associations. Accessing a lazy association repeatedly can trigger an N+1 query pattern; fetch plans or EntityGraph can make required data loading explicit.',
    keyIdeas: ['Cascade operation semantics', 'Lazy association access', 'N+1 detection and fetch planning'],
    question: 'What is the N+1 query problem?',
    answer:
      'An initial query loads a set of entities, then separate queries load an association for each entity, producing one plus N database round trips.',
    relatedGuideId: '14_Spring_Data_and_Hibernate/02_JPA_Relationships_and_N_Plus_1',
  },
  {
    title: 'Spring Data JPA: Repositories, JPQL & Pagination',
    summary:
      'Spring Data JPA derives common queries from repository method names and also supports explicit JPQL. Pageable and Page abstractions let APIs retrieve large result sets in bounded chunks rather than loading everything at once.',
    keyIdeas: ['JpaRepository', 'Derived queries and JPQL', 'Pageable and sorting'],
    question: 'Why paginate a database-backed collection endpoint?',
    answer:
      'Pagination bounds query and response size, reducing memory use and avoiding unnecessarily large transfers.',
    relatedGuideId: '14_Spring_Data_and_Hibernate/03_Spring_Data_JPA',
  },
  {
    title: 'Spring Transactions: Commit & Rollback',
    summary:
      'A transaction groups operations into a unit with atomicity, consistency, isolation, and durability goals. @Transactional defines a boundary managed by Spring; transaction outcomes depend on completion and rollback rules.',
    keyIdeas: ['ACID properties', '@Transactional boundaries', 'Commit and rollback behavior'],
    question: 'What does atomicity mean for a transaction?',
    answer:
      'The transaction’s operations are treated as a unit: they all commit together or are rolled back together.',
    relatedGuideId: '14_Spring_Data_and_Hibernate/04_Transactions_and_Concurrency',
  },
  {
    title: '@Transactional Propagation & Isolation',
    summary:
      'Propagation determines how a method’s transaction interacts with an existing transaction. Isolation controls visibility between concurrent transactions; choose both based on the business operation and database behavior rather than assuming one setting fits all.',
    keyIdeas: ['REQUIRED and REQUIRES_NEW', 'Transaction participation', 'Isolation anomalies and trade-offs'],
    question: 'What does REQUIRES_NEW do when a transaction already exists?',
    answer:
      'It suspends the current transaction and starts a separate transaction for the annotated method.',
    relatedGuideId: '14_Spring_Data_and_Hibernate/04_Transactions_and_Concurrency',
  },
  {
    title: 'Spring Security: Authentication & Authorization',
    summary:
      'Authentication establishes who a caller is; authorization decides what that caller may do. Spring Security processes requests through a filter chain and stores the established security information in the SecurityContext.',
    keyIdeas: ['Authentication vs authorization', 'Security filter chain', 'SecurityContext'],
    question: 'How do authentication and authorization differ?',
    answer:
      'Authentication verifies identity; authorization evaluates whether that identity has permission to perform an action.',
    relatedGuideId: '15_Spring_Security/01_Spring_Security_Architecture',
  },
  {
    title: 'Database Authentication & Password Security',
    summary:
      'A database-backed identity store must never keep recoverable plain-text passwords. Store a purpose-built password hash, encode submitted passwords with the same scheme, and let Spring Security compare the resulting values.',
    keyIdeas: ['UserDetailsService integration', 'PasswordEncoder', 'Adaptive password hashing'],
    question: 'Why should passwords be hashed with an adaptive password encoder?',
    answer:
      'Adaptive hashing is intentionally expensive, which makes large-scale guessing more costly if password hashes are exposed.',
    relatedGuideId: '15_Spring_Security/02_Authentication_and_Authorization',
  },
  {
    title: 'Spring Security Authentication Internals',
    summary:
      'A typical authentication flow turns a request into an authentication token, delegates verification to an AuthenticationManager, and stores the successful result in the SecurityContext. Failure handling and context persistence depend on the application’s security configuration.',
    keyIdeas: ['Authentication token', 'AuthenticationManager and providers', 'SecurityContext lifecycle'],
    question: 'What does an AuthenticationProvider do?',
    answer:
      'It verifies a supported authentication request and returns an authenticated result or signals that authentication failed.',
    relatedGuideId: '15_Spring_Security/02_Authentication_and_Authorization',
  },
  {
    title: 'JWT Authentication & Stateless Security',
    summary:
      'A signed JWT can carry claims that a server verifies on later requests without storing a traditional server-side session. Validate signature, issuer, audience, and expiry, and avoid putting secrets or unnecessary personal data in readable token claims.',
    keyIdeas: ['JWT header, payload, and signature', 'Token validation', 'Stateless request authentication'],
    question: 'Does signing a JWT encrypt its payload?',
    answer:
      'No. A signature protects integrity and verifies the signer; ordinary JWT claims are encoded, not encrypted.',
    relatedGuideId: '15_Spring_Security/03_JWT_Authentication',
  },
  {
    title: 'OAuth 2.0, OIDC & PKCE',
    summary:
      'OAuth 2.0 delegates authorization, while OpenID Connect adds an identity layer on top. Authorization Code with PKCE protects public clients by binding the authorization request to a verifier checked during token exchange.',
    keyIdeas: ['OAuth authorization vs OIDC authentication', 'Authorization Code flow', 'PKCE verifier and challenge'],
    question: 'What threat does PKCE help reduce for public clients?',
    answer:
      'It helps prevent an intercepted authorization code from being redeemed by an attacker who does not possess the original code verifier.',
    relatedGuideId: '15_Spring_Security/04_OAuth2_and_OIDC',
  },
  {
    title: 'Testing Spring Boot: JUnit, Mockito & MockMvc',
    summary:
      'Test at the level that matches the behavior: unit tests isolate business logic, Mockito replaces collaborators, and MockMvc exercises Spring MVC request handling without starting a real HTTP server. Keep tests focused on observable outcomes.',
    keyIdeas: ['JUnit 5 tests', 'Mockito mocks and verification', 'MockMvc controller tests'],
    question: 'What can MockMvc test without launching a real web server?',
    answer:
      'It can exercise Spring MVC request mapping, validation, controller behavior, and response rendering through the application’s MVC infrastructure.',
    relatedGuideId: '17_Spring_Testing_and_Production/01_Unit_and_MockMvc_Testing',
  },
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function makeGuide(lesson, index) {
  const number = String(index + 1).padStart(2, '0');
  const fileName = `${number}_${slugify(lesson.title).replace(/-/g, '_')}.md`;
  const keyIdeas = lesson.keyIdeas.map((idea) => `- ${idea}`).join('\n');
  const relatedGuide = lesson.relatedGuideId
    ? `\n\n## Related DevBook notes\n[Open the deeper guide](${lesson.relatedGuideId}.md)`
    : '';
  const content = `# ${lesson.title}\n\n> Concise paraphrased study notes from CoderArmy Spring Boot Full Course #${index + 1}; not a verbatim transcript.\n\n## Core idea\n${lesson.summary}\n\n## Key ideas\n${keyIdeas}\n\n## Check your understanding\n1. ${lesson.question}\n\n<details>\n<summary>Answer</summary>\n\n${lesson.answer}\n\n</details>${relatedGuide}\n`;
  const headings = [...content.matchAll(/^#{2,3} (.+)$/gm)].map((match) => ({
    level: match[0].startsWith('###') ? 3 : 2,
    text: match[1],
    id: slugify(match[1]),
  }));
  const plainText = content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*`_\-|[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return {
    id: `${SECTION_ID}/${fileName.replace(/\.md$/, '')}`,
    fileName,
    sectionId: SECTION_ID,
    sectionTitle: 'CoderArmy SpringBoot',
    sectionBadge: 'CoderArmy',
    title: lesson.title,
    wordCount: content.split(/\s+/).filter(Boolean).length,
    readMinutes: 2,
    headings,
    quizItems: [
      {
        number: 1,
        question: lesson.question,
        answer: lesson.answer,
      },
    ],
    plainText,
    content,
  };
}

const guides = LESSONS.map(makeGuide);

export default {
  sections: [
    {
      id: SECTION_ID,
      title: 'CoderArmy SpringBoot',
      badge: 'CoderArmy',
      guides: guides.map((guide) => ({
        id: guide.id,
        title: guide.title,
        readMinutes: guide.readMinutes,
        quizCount: guide.quizItems.length,
      })),
    },
  ],
  guides,
};
