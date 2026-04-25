/* Cấu hình điều hướng cho toàn bộ doc Spring Boot 3.5.14 (VN).
 * Single source of truth — sửa file này để thêm/xóa/đổi tên trang.
 * Mỗi page có:
 *   - path: đường dẫn file HTML từ root project
 *   - title: tiêu đề hiển thị trong sidebar và page-nav
 *   - originPath: đường dẫn bản gốc EN (nối với originBaseUrl)
 */
globalThis.NAV_CONFIG = {
  version: '3.5.14',
  versionLabel: '3.5.14 · Tiếng Việt',
  originBaseUrl: 'https://docs.spring.io/spring-boot/3.5/',
  brand: { logo: 'S', text: 'Spring Boot' },

  groups: [
    {
      title: 'Tài liệu Spring Boot',
      pages: [
        { path: 'overview.html',            title: 'Tổng quan (Overview)',                          originPath: 'index.html' },
        { path: 'documentation.html',       title: 'Tài liệu (Documentation)',                       originPath: 'documentation.html' },
        { path: 'community.html',           title: 'Cộng đồng (Community)',                          originPath: 'community.html' },
        { path: 'system-requirements.html', title: 'Yêu cầu hệ thống (System Requirements)',         originPath: 'system-requirements.html' },
        { path: 'installing.html',          title: 'Cài đặt Spring Boot',                            originPath: 'installing.html' },
        { path: 'upgrading.html',           title: 'Nâng cấp Spring Boot',                           originPath: 'upgrading.html' },
      ],
    },
    {
      title: 'Tutorials',
      pages: [
        { path: 'tutorials/developing-your-first-spring-boot-application.html',
          title: 'Developing Your First Spring Boot Application',
          originPath: 'tutorial/first-application/index.html' },
      ],
    },
    {
      title: 'Reference',
      groups: [
    {
      title: 'Developing with Spring Boot',
      pages: [
        { path: 'reference/developing-with-spring-boot/build-systems.html',                          title: 'Build Systems',                              originPath: 'reference/using/build-systems.html' },
        { path: 'reference/developing-with-spring-boot/structuring-your-code.html',                  title: 'Structuring Your Code',                      originPath: 'reference/using/structuring-your-code.html' },
        { path: 'reference/developing-with-spring-boot/configuration-classes.html',                  title: 'Configuration Classes',                      originPath: 'reference/using/configuration-classes.html' },
        { path: 'reference/developing-with-spring-boot/auto-configuration.html',                     title: 'Auto-configuration',                         originPath: 'reference/using/auto-configuration.html' },
        { path: 'reference/developing-with-spring-boot/spring-beans-and-dependency-injection.html',  title: 'Spring Beans and Dependency Injection',      originPath: 'reference/using/spring-beans-and-dependency-injection.html' },
        { path: 'reference/developing-with-spring-boot/using-the-springbootapplication-annotation.html', title: 'Using the @SpringBootApplication Annotation', originPath: 'reference/using/using-the-springbootapplication-annotation.html' },
        { path: 'reference/developing-with-spring-boot/running-your-application.html',               title: 'Running Your Application',                   originPath: 'reference/using/running-your-application.html' },
        { path: 'reference/developing-with-spring-boot/developer-tools.html',                        title: 'Developer Tools',                            originPath: 'reference/using/devtools.html' },
        { path: 'reference/developing-with-spring-boot/packaging-your-application-for-production.html', title: 'Packaging Your Application for Production', originPath: 'reference/using/packaging-your-application-for-production.html' },
      ],
    },
    {
      title: 'Core Features',
      pages: [
        { path: 'reference/core-features/spring-application.html',              title: 'SpringApplication',                       originPath: 'reference/features/spring-application.html' },
        { path: 'reference/core-features/external-config.html',                 title: 'Externalized Configuration',              originPath: 'reference/features/external-config.html' },
        { path: 'reference/core-features/profiles.html',                        title: 'Profiles',                                originPath: 'reference/features/profiles.html' },
        { path: 'reference/core-features/logging.html',                         title: 'Logging',                                 originPath: 'reference/features/logging.html' },
        { path: 'reference/core-features/internationalization.html',            title: 'Internationalization',                    originPath: 'reference/features/internationalization.html' },
        { path: 'reference/core-features/aop.html',                             title: 'Aspect-Oriented Programming',             originPath: 'reference/features/aop.html' },
        { path: 'reference/core-features/json.html',                            title: 'JSON',                                    originPath: 'reference/features/json.html' },
        { path: 'reference/core-features/task-execution-and-scheduling.html',   title: 'Task Execution and Scheduling',           originPath: 'reference/features/task-execution-and-scheduling.html' },
        { path: 'reference/core-features/dev-services.html',                    title: 'Development-time Services',               originPath: 'reference/features/dev-services.html' },
        { path: 'reference/core-features/developing-auto-configuration.html',   title: 'Creating Your Own Auto-configuration',    originPath: 'reference/features/developing-auto-configuration.html' },
        { path: 'reference/core-features/kotlin.html',                          title: 'Kotlin Support',                          originPath: 'reference/features/kotlin.html' },
        { path: 'reference/core-features/ssl.html',                             title: 'SSL',                                     originPath: 'reference/features/ssl.html' },
      ],
    },
    {
      title: 'Web',
      pages: [
        { path: 'reference/web/servlet.html',           title: 'Servlet Web Applications',  originPath: 'reference/web/servlet.html' },
        { path: 'reference/web/reactive.html',          title: 'Reactive Web Applications', originPath: 'reference/web/reactive.html' },
        { path: 'reference/web/graceful-shutdown.html', title: 'Graceful Shutdown',         originPath: 'reference/web/graceful-shutdown.html' },
        { path: 'reference/web/spring-security.html',   title: 'Spring Security',           originPath: 'reference/web/spring-security.html' },
        { path: 'reference/web/spring-session.html',    title: 'Spring Session',            originPath: 'reference/web/spring-session.html' },
        { path: 'reference/web/spring-graphql.html',    title: 'Spring for GraphQL',        originPath: 'reference/web/spring-graphql.html' },
        { path: 'reference/web/spring-hateoas.html',    title: 'Spring HATEOAS',            originPath: 'reference/web/spring-hateoas.html' },
      ],
    },
    {
      title: 'Data',
      pages: [
        { path: 'reference/data/sql.html',   title: 'SQL Databases',                  originPath: 'reference/data/sql.html' },
        { path: 'reference/data/nosql.html', title: 'Working with NoSQL Technologies', originPath: 'reference/data/nosql.html' },
      ],
    },
    {
      title: 'IO',
      pages: [
        { path: 'reference/io/caching.html',     title: 'Caching',                          originPath: 'reference/io/caching.html' },
        { path: 'reference/io/hazelcast.html',   title: 'Hazelcast',                        originPath: 'reference/io/hazelcast.html' },
        { path: 'reference/io/quartz.html',      title: 'Quartz Scheduler',                 originPath: 'reference/io/quartz.html' },
        { path: 'reference/io/email.html',       title: 'Sending Email',                    originPath: 'reference/io/email.html' },
        { path: 'reference/io/validation.html',  title: 'Validation',                       originPath: 'reference/io/validation.html' },
        { path: 'reference/io/rest-client.html', title: 'Calling REST Services',            originPath: 'reference/io/rest-client.html' },
        { path: 'reference/io/webservices.html', title: 'Web Services',                     originPath: 'reference/io/webservices.html' },
        { path: 'reference/io/jta.html',         title: 'Distributed Transactions With JTA', originPath: 'reference/io/jta.html' },
      ],
    },
    {
      title: 'Messaging',
      pages: [
        { path: 'reference/messaging/jms.html',                 title: 'JMS',                  originPath: 'reference/messaging/jms.html' },
        { path: 'reference/messaging/amqp.html',                title: 'AMQP',                 originPath: 'reference/messaging/amqp.html' },
        { path: 'reference/messaging/kafka.html',               title: 'Apache Kafka Support', originPath: 'reference/messaging/kafka.html' },
        { path: 'reference/messaging/pulsar.html',              title: 'Apache Pulsar Support',originPath: 'reference/messaging/pulsar.html' },
        { path: 'reference/messaging/rsocket.html',             title: 'RSocket',              originPath: 'reference/messaging/rsocket.html' },
        { path: 'reference/messaging/spring-integration.html',  title: 'Spring Integration',   originPath: 'reference/messaging/spring-integration.html' },
        { path: 'reference/messaging/websockets.html',          title: 'WebSockets',           originPath: 'reference/messaging/websockets.html' },
      ],
    },
    {
      title: 'Testing',
      pages: [
        { path: 'reference/testing/test-scope-dependencies.html',     title: 'Test Scope Dependencies',     originPath: 'reference/testing/test-scope-dependencies.html' },
        { path: 'reference/testing/spring-applications.html',         title: 'Testing Spring Applications', originPath: 'reference/testing/spring-applications.html' },
        { path: 'reference/testing/spring-boot-applications.html',    title: 'Testing Spring Boot Applications', originPath: 'reference/testing/spring-boot-applications.html' },
        { path: 'reference/testing/testcontainers.html',              title: 'Testcontainers',              originPath: 'reference/testing/testcontainers.html' },
        { path: 'reference/testing/test-utilities.html',              title: 'Test Utilities',              originPath: 'reference/testing/test-utilities.html' },
      ],
    },
    {
      title: 'Packaging Spring Boot Applications',
      pages: [
        { path: 'reference/packaging/efficient.html',           title: 'Efficient Deployments',                originPath: 'reference/packaging/efficient.html' },
        { path: 'reference/packaging/class-data-sharing.html',  title: 'Class Data Sharing',                   originPath: 'reference/packaging/class-data-sharing.html' },
        { path: 'reference/packaging/aot.html',                 title: 'Ahead-of-Time Processing With the JVM', originPath: 'reference/packaging/aot.html' },
        {
          subheading: 'GraalVM Native Images',
          children: [
            { path: 'reference/packaging/native-image/introducing-graalvm-native-images.html', title: 'Introducing GraalVM Native Images', originPath: 'reference/packaging/native-image/introducing-graalvm-native-images.html' },
            { path: 'reference/packaging/native-image/advanced-topics.html',                   title: 'Advanced Native Images Topics',     originPath: 'reference/packaging/native-image/advanced-topics.html' },
          ],
        },
        { path: 'reference/packaging/checkpoint-restore.html',  title: 'Checkpoint and Restore With the JVM', originPath: 'reference/packaging/checkpoint-restore.html' },
        {
          subheading: 'Container Images',
          children: [
            { path: 'reference/packaging/container-images/efficient-images.html',         title: 'Efficient Container Images',  originPath: 'reference/packaging/container-images/efficient-images.html' },
            { path: 'reference/packaging/container-images/dockerfiles.html',              title: 'Dockerfiles',                 originPath: 'reference/packaging/container-images/dockerfiles.html' },
            { path: 'reference/packaging/container-images/cloud-native-buildpacks.html',  title: 'Cloud Native Buildpacks',     originPath: 'reference/packaging/container-images/cloud-native-buildpacks.html' },
          ],
        },
      ],
    },
    {
      title: 'Production-ready Features',
      pages: [
        { path: 'reference/production-ready-features/enabling.html',            title: 'Enabling Production-ready Features',     originPath: 'reference/actuator/enabling.html' },
        { path: 'reference/production-ready-features/endpoints.html',           title: 'Endpoints',                              originPath: 'reference/actuator/endpoints.html' },
        { path: 'reference/production-ready-features/monitoring.html',          title: 'Monitoring and Management Over HTTP',    originPath: 'reference/actuator/monitoring.html' },
        { path: 'reference/production-ready-features/jmx.html',                 title: 'Monitoring and Management over JMX',     originPath: 'reference/actuator/jmx.html' },
        { path: 'reference/production-ready-features/observability.html',       title: 'Observability',                          originPath: 'reference/actuator/observability.html' },
        { path: 'reference/production-ready-features/loggers.html',             title: 'Loggers',                                originPath: 'reference/actuator/loggers.html' },
        { path: 'reference/production-ready-features/metrics.html',             title: 'Metrics',                                originPath: 'reference/actuator/metrics.html' },
        { path: 'reference/production-ready-features/tracing.html',             title: 'Tracing',                                originPath: 'reference/actuator/tracing.html' },
        { path: 'reference/production-ready-features/auditing.html',            title: 'Auditing',                               originPath: 'reference/actuator/auditing.html' },
        { path: 'reference/production-ready-features/http-exchanges.html',      title: 'Recording HTTP Exchanges',               originPath: 'reference/actuator/http-exchanges.html' },
        { path: 'reference/production-ready-features/process-monitoring.html',  title: 'Process Monitoring',                     originPath: 'reference/actuator/process-monitoring.html' },
        { path: 'reference/production-ready-features/cloud-foundry.html',       title: 'Cloud Foundry Support',                  originPath: 'reference/actuator/cloud-foundry.html' },
      ],
    },
      ],
    },
    {
      title: 'How-to Guides',
      pages: [
        { path: 'how-to-guides/application.html',                 title: 'Spring Boot Application',           originPath: 'how-to/application.html' },
        { path: 'how-to-guides/properties-and-configuration.html', title: 'Properties and Configuration',     originPath: 'how-to/properties-and-configuration.html' },
        { path: 'how-to-guides/webserver.html',                   title: 'Embedded Web Servers',              originPath: 'how-to/webserver.html' },
        { path: 'how-to-guides/spring-mvc.html',                  title: 'Spring MVC',                        originPath: 'how-to/spring-mvc.html' },
        { path: 'how-to-guides/jersey.html',                      title: 'Jersey',                            originPath: 'how-to/jersey.html' },
        { path: 'how-to-guides/http-clients.html',                title: 'HTTP Clients',                      originPath: 'how-to/http-clients.html' },
        { path: 'how-to-guides/logging.html',                     title: 'Logging',                           originPath: 'how-to/logging.html' },
        { path: 'how-to-guides/data-access.html',                 title: 'Data Access',                       originPath: 'how-to/data-access.html' },
        { path: 'how-to-guides/data-initialization.html',         title: 'Database Initialization',           originPath: 'how-to/data-initialization.html' },
        { path: 'how-to-guides/nosql.html',                       title: 'NoSQL',                             originPath: 'how-to/nosql.html' },
        { path: 'how-to-guides/messaging.html',                   title: 'Messaging',                         originPath: 'how-to/messaging.html' },
        { path: 'how-to-guides/batch.html',                       title: 'Batch Applications',                originPath: 'how-to/batch.html' },
        { path: 'how-to-guides/actuator.html',                    title: 'Actuator',                          originPath: 'how-to/actuator.html' },
        { path: 'how-to-guides/security.html',                    title: 'Security',                          originPath: 'how-to/security.html' },
        { path: 'how-to-guides/hotswapping.html',                 title: 'Hot Swapping',                      originPath: 'how-to/hotswapping.html' },
        { path: 'how-to-guides/testing.html',                     title: 'Testing',                           originPath: 'how-to/testing.html' },
        { path: 'how-to-guides/build.html',                       title: 'Build',                             originPath: 'how-to/build.html' },
        { path: 'how-to-guides/aot.html',                         title: 'Ahead-of-Time Processing',          originPath: 'how-to/aot.html' },
        {
          subheading: 'GraalVM Native Applications',
          children: [
            { path: 'how-to-guides/native-image/developing-your-first-application.html', title: 'Developing Your First GraalVM Native Application', originPath: 'how-to/native-image/developing-your-first-application.html' },
            { path: 'how-to-guides/native-image/testing-native-applications.html',       title: 'Testing GraalVM Native Images',                    originPath: 'how-to/native-image/testing-native-applications.html' },
          ],
        },
        { path: 'how-to-guides/class-data-sharing.html',          title: 'Class Data Sharing',                originPath: 'how-to/class-data-sharing.html' },
        {
          subheading: 'Deploying Spring Boot Applications',
          children: [
            { path: 'how-to-guides/deployment/traditional-deployment.html', title: 'Traditional Deployment',                originPath: 'how-to/deployment/traditional-deployment.html' },
            { path: 'how-to-guides/deployment/cloud.html',                  title: 'Deploying to the Cloud',                originPath: 'how-to/deployment/cloud.html' },
            { path: 'how-to-guides/deployment/installing.html',             title: 'Installing Spring Boot Applications',   originPath: 'how-to/deployment/installing.html' },
          ],
        },
        { path: 'how-to-guides/docker-compose.html',              title: 'Docker Compose',                    originPath: 'how-to/docker-compose.html' },
      ],
    },
    {
      title: 'Build Tool Plugins',
      groups: [
        { path: 'build-tool-plugins/index.html', title: 'Build Tool Plugins (Tổng quan)', originPath: 'build-tool-plugin/index.html' },
        {
          title: 'Maven Plugin',
          pages: [
            { path: 'build-tool-plugins/maven-plugin/index.html',             title: 'Maven Plugin',                            originPath: 'maven-plugin/index.html' },
            { path: 'build-tool-plugins/maven-plugin/getting-started.html',   title: 'Getting Started',                         originPath: 'maven-plugin/getting-started.html' },
            { path: 'build-tool-plugins/maven-plugin/using.html',             title: 'Using the Plugin',                        originPath: 'maven-plugin/using.html' },
            { path: 'build-tool-plugins/maven-plugin/goals.html',             title: 'Goals',                                   originPath: 'maven-plugin/goals.html' },
            { path: 'build-tool-plugins/maven-plugin/packaging.html',         title: 'Packaging Executable Archives',           originPath: 'maven-plugin/packaging.html' },
            { path: 'build-tool-plugins/maven-plugin/build-image.html',       title: 'Packaging OCI Images',                    originPath: 'maven-plugin/build-image.html' },
            { path: 'build-tool-plugins/maven-plugin/run.html',               title: 'Running your Application with Maven',     originPath: 'maven-plugin/run.html' },
            { path: 'build-tool-plugins/maven-plugin/aot.html',               title: 'Ahead-of-Time Processing',                originPath: 'maven-plugin/aot.html' },
            { path: 'build-tool-plugins/maven-plugin/integration-tests.html', title: 'Running Integration Tests',               originPath: 'maven-plugin/integration-tests.html' },
            { path: 'build-tool-plugins/maven-plugin/build-info.html',        title: 'Integrating with Actuator',               originPath: 'maven-plugin/build-info.html' },
            { path: 'build-tool-plugins/maven-plugin/help.html',              title: 'Help Information',                        originPath: 'maven-plugin/help.html' },
          ],
        },
        {
          title: 'Gradle Plugin',
          pages: [
            { path: 'build-tool-plugins/gradle-plugin/index.html',                    title: 'Gradle Plugin',                            originPath: 'gradle-plugin/index.html' },
            { path: 'build-tool-plugins/gradle-plugin/getting-started.html',          title: 'Getting Started',                          originPath: 'gradle-plugin/getting-started.html' },
            { path: 'build-tool-plugins/gradle-plugin/managing-dependencies.html',    title: 'Managing Dependencies',                    originPath: 'gradle-plugin/managing-dependencies.html' },
            { path: 'build-tool-plugins/gradle-plugin/packaging.html',                title: 'Packaging Executable Archives',            originPath: 'gradle-plugin/packaging.html' },
            { path: 'build-tool-plugins/gradle-plugin/packaging-oci-image.html',      title: 'Packaging OCI Images',                     originPath: 'gradle-plugin/packaging-oci-image.html' },
            { path: 'build-tool-plugins/gradle-plugin/publishing.html',               title: 'Publishing your Application',              originPath: 'gradle-plugin/publishing.html' },
            { path: 'build-tool-plugins/gradle-plugin/running.html',                  title: 'Running your Application with Gradle',     originPath: 'gradle-plugin/running.html' },
            { path: 'build-tool-plugins/gradle-plugin/aot.html',                      title: 'Ahead-of-Time Processing',                 originPath: 'gradle-plugin/aot.html' },
            { path: 'build-tool-plugins/gradle-plugin/integrating-with-actuator.html',title: 'Integrating with Actuator',                originPath: 'gradle-plugin/integrating-with-actuator.html' },
            { path: 'build-tool-plugins/gradle-plugin/reacting.html',                 title: 'Reacting to Other Plugins',                originPath: 'gradle-plugin/reacting.html' },
          ],
        },
        { path: 'build-tool-plugins/antlib.html',              title: 'Spring Boot AntLib Module',      originPath: 'build-tool-plugin/antlib.html' },
        { path: 'build-tool-plugins/other-build-systems.html', title: 'Supporting Other Build Systems', originPath: 'build-tool-plugin/other-build-systems.html' },
      ],
    },
    {
      title: 'Spring Boot CLI',
      pages: [
        { path: 'cli/index.html',          title: 'Spring Boot CLI',     originPath: 'cli/index.html' },
        { path: 'cli/installation.html',   title: 'Installing the CLI',  originPath: 'cli/installation.html' },
        { path: 'cli/using-the-cli.html',  title: 'Using the CLI',       originPath: 'cli/using-the-cli.html' },
      ],
    },
    {
      title: 'REST APIs',
      pages: [
        { path: 'rest-api/index.html',            title: 'Actuator REST APIs',          originPath: 'api/rest/actuator/index.html' },
        { path: 'rest-api/auditevents.html',      title: 'Audit Events',                originPath: 'api/rest/actuator/auditevents.html' },
        { path: 'rest-api/beans.html',            title: 'Beans',                       originPath: 'api/rest/actuator/beans.html' },
        { path: 'rest-api/caches.html',           title: 'Caches',                      originPath: 'api/rest/actuator/caches.html' },
        { path: 'rest-api/conditions.html',       title: 'Conditions Evaluation Report', originPath: 'api/rest/actuator/conditions.html' },
        { path: 'rest-api/configprops.html',      title: 'Configuration Properties',    originPath: 'api/rest/actuator/configprops.html' },
        { path: 'rest-api/env.html',              title: 'Environment',                 originPath: 'api/rest/actuator/env.html' },
        { path: 'rest-api/flyway.html',           title: 'Flyway',                      originPath: 'api/rest/actuator/flyway.html' },
        { path: 'rest-api/health.html',           title: 'Health',                      originPath: 'api/rest/actuator/health.html' },
        { path: 'rest-api/heapdump.html',         title: 'Heap Dump',                   originPath: 'api/rest/actuator/heapdump.html' },
        { path: 'rest-api/httpexchanges.html',    title: 'HTTP Exchanges',              originPath: 'api/rest/actuator/httpexchanges.html' },
        { path: 'rest-api/info.html',             title: 'Info',                        originPath: 'api/rest/actuator/info.html' },
        { path: 'rest-api/integrationgraph.html', title: 'Spring Integration Graph',    originPath: 'api/rest/actuator/integrationgraph.html' },
        { path: 'rest-api/liquibase.html',        title: 'Liquibase',                   originPath: 'api/rest/actuator/liquibase.html' },
        { path: 'rest-api/logfile.html',          title: 'Log File',                    originPath: 'api/rest/actuator/logfile.html' },
        { path: 'rest-api/loggers.html',          title: 'Loggers',                     originPath: 'api/rest/actuator/loggers.html' },
        { path: 'rest-api/mappings.html',         title: 'Mappings',                    originPath: 'api/rest/actuator/mappings.html' },
        { path: 'rest-api/metrics.html',          title: 'Metrics',                     originPath: 'api/rest/actuator/metrics.html' },
        { path: 'rest-api/prometheus.html',       title: 'Prometheus',                  originPath: 'api/rest/actuator/prometheus.html' },
        { path: 'rest-api/quartz.html',           title: 'Quartz',                      originPath: 'api/rest/actuator/quartz.html' },
        { path: 'rest-api/sbom.html',             title: 'Software Bill of Materials',  originPath: 'api/rest/actuator/sbom.html' },
        { path: 'rest-api/scheduledtasks.html',   title: 'Scheduled Tasks',             originPath: 'api/rest/actuator/scheduledtasks.html' },
        { path: 'rest-api/sessions.html',         title: 'Sessions',                    originPath: 'api/rest/actuator/sessions.html' },
        { path: 'rest-api/shutdown.html',         title: 'Shutdown',                    originPath: 'api/rest/actuator/shutdown.html' },
        { path: 'rest-api/startup.html',          title: 'Application Startup',         originPath: 'api/rest/actuator/startup.html' },
        { path: 'rest-api/threaddump.html',       title: 'Thread Dump',                 originPath: 'api/rest/actuator/threaddump.html' },
      ],
    },
    {
      title: 'Specifications',
      groups: [
        {
          title: 'Configuration Metadata',
          pages: [
            { path: 'specifications/configuration-metadata/index.html',                title: 'Configuration Metadata',                                          originPath: 'specification/configuration-metadata/index.html' },
            { path: 'specifications/configuration-metadata/format.html',               title: 'Metadata Format',                                                 originPath: 'specification/configuration-metadata/format.html' },
            { path: 'specifications/configuration-metadata/manual-hints.html',         title: 'Providing Manual Hints',                                          originPath: 'specification/configuration-metadata/manual-hints.html' },
            { path: 'specifications/configuration-metadata/annotation-processor.html', title: 'Generating Your Own Metadata by Using the Annotation Processor', originPath: 'specification/configuration-metadata/annotation-processor.html' },
          ],
        },
        {
          title: 'The Executable Jar Format',
          pages: [
            { path: 'specifications/executable-jar/index.html',            title: 'The Executable Jar Format',          originPath: 'specification/executable-jar/index.html' },
            { path: 'specifications/executable-jar/nested-jars.html',      title: 'Nested JARs',                        originPath: 'specification/executable-jar/nested-jars.html' },
            { path: 'specifications/executable-jar/jarfile-class.html',    title: 'Spring Boot\'s "NestedJarFile" Class', originPath: 'specification/executable-jar/jarfile-class.html' },
            { path: 'specifications/executable-jar/launching.html',        title: 'Launching Executable Jars',          originPath: 'specification/executable-jar/launching.html' },
            { path: 'specifications/executable-jar/property-launcher.html',title: 'PropertiesLauncher Features',        originPath: 'specification/executable-jar/property-launcher.html' },
            { path: 'specifications/executable-jar/restrictions.html',     title: 'Executable Jar Restrictions',        originPath: 'specification/executable-jar/restrictions.html' },
            { path: 'specifications/executable-jar/alternatives.html',     title: 'Alternative Single Jar Solutions',   originPath: 'specification/executable-jar/alternatives.html' },
          ],
        },
      ],
    },
    {
      title: 'Appendix',
      groups: [
        { path: 'appendix/application-properties/index.html',            title: 'Common Application Properties',     originPath: 'appendix/application-properties/index.html' },
        { path: 'appendix/deprecated-application-properties/index.html', title: 'Deprecated Application Properties', originPath: 'appendix/deprecated-application-properties/index.html' },
        {
          title: 'Auto-configuration Classes',
          pages: [
            { path: 'appendix/auto-configuration-classes/index.html',                              title: 'Auto-configuration Classes',         originPath: 'appendix/auto-configuration-classes/index.html' },
            { path: 'appendix/auto-configuration-classes/spring-boot-actuator-autoconfigure.html', title: 'spring-boot-actuator-autoconfigure', originPath: 'appendix/auto-configuration-classes/spring-boot-actuator-autoconfigure.html' },
            { path: 'appendix/auto-configuration-classes/spring-boot-autoconfigure.html',          title: 'spring-boot-autoconfigure',          originPath: 'appendix/auto-configuration-classes/spring-boot-autoconfigure.html' },
            { path: 'appendix/auto-configuration-classes/spring-boot-devtools.html',               title: 'spring-boot-devtools',               originPath: 'appendix/auto-configuration-classes/spring-boot-devtools.html' },
            { path: 'appendix/auto-configuration-classes/spring-boot-testcontainers.html',         title: 'spring-boot-testcontainers',         originPath: 'appendix/auto-configuration-classes/spring-boot-testcontainers.html' },
          ],
        },
        {
          title: 'Test Auto-configuration Annotations',
          pages: [
            { path: 'appendix/test-auto-configuration/index.html',  title: 'Test Auto-configuration Annotations', originPath: 'appendix/test-auto-configuration/index.html' },
            { path: 'appendix/test-auto-configuration/slices.html', title: 'Test Slices',                         originPath: 'appendix/test-auto-configuration/slices.html' },
          ],
        },
        {
          title: 'Dependency Versions',
          pages: [
            { path: 'appendix/dependency-versions/index.html',       title: 'Dependency Versions',           originPath: 'appendix/dependency-versions/index.html' },
            { path: 'appendix/dependency-versions/coordinates.html', title: 'Managed Dependency Coordinates', originPath: 'appendix/dependency-versions/coordinates.html' },
            { path: 'appendix/dependency-versions/properties.html',  title: 'Version Properties',             originPath: 'appendix/dependency-versions/properties.html' },
          ],
        },
      ],
    },
  ],

  externalLinks: [
    { url: 'tutorial/index.html',           title: 'Tutorials' },
    { url: 'reference/index.html',          title: 'Reference' },
    { url: 'how-to/index.html',             title: 'How-to Guides' },
    { url: 'build-tool-plugin/index.html',  title: 'Build Tool Plugins' },
    { url: 'cli/index.html',                title: 'Spring Boot CLI' },
    { url: 'api/rest/actuator/index.html',  title: 'REST APIs (Actuator)' },
    { url: 'api/java/index.html',           title: 'Java APIs' },
    { url: 'api/kotlin/spring-boot/index.html', title: 'Kotlin APIs' },
    { url: 'specification/index.html',      title: 'Specifications' },
    { url: 'appendix/index.html',           title: 'Appendix' },
  ],

  footer: {
    notes: [
      'Bản dịch tiếng Việt mang tính tham khảo. Bản gốc: <a href="https://docs.spring.io/spring-boot/3.5/index.html" target="_blank" rel="noopener">docs.spring.io/spring-boot/3.5</a>. Tài liệu Spring Boot được phân phối theo Apache License 2.0.',
      'Copyright © 2005 - Broadcom. All Rights Reserved. Thuật ngữ "Broadcom" chỉ Broadcom Inc. và/hoặc các công ty con của họ.',
    ],
    links: [
      { url: 'https://www.vmware.com/help/legal.html', title: 'Terms of Use' },
      { url: 'https://www.vmware.com/help/privacy.html', title: 'Privacy' },
      { url: 'https://spring.io/trademarks', title: 'Trademark Guidelines' },
      { url: 'https://spring.io/thank-you', title: 'Thank you' },
    ],
  },
};
