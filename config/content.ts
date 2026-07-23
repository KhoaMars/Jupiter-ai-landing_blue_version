export const siteContent = {
  brand: {
    name: "Jupiter Solution",
    legalName: "Công ty Cổ phần Giải pháp Công nghệ Sao Mộc",
    logo: "/jupiter-logo.png",
    logoAlt: "Biểu tượng hành tinh của Jupiter Solution",
  },
  navigation: [
    { label: "Dịch vụ", href: "#dich-vu" },
    { label: "Năng lực", href: "#nang-luc" },
    { label: "Đội ngũ", href: "#doi-ngu" },
    { label: "Quy trình", href: "#quy-trinh" },
    { label: "Đối tác", href: "#doi-tac" },
    { label: "Liên hệ", href: "#lien-he" },
  ],
  hero: {
    title: "JUPITER",
    subtitle: "solution",
  },
  introduction: {
    kicker: "Giải pháp công nghệ doanh nghiệp",
    heading: "Từ yêu cầu nghiệp vụ đến hệ thống có thể vận hành và mở rộng.",
    description:
      "Jupiter Solution thiết kế phần mềm, nền tảng dữ liệu, AI và hạ tầng như một kiến trúc thống nhất. Mỗi quyết định kỹ thuật đều gắn với bảo mật, khả năng quan sát và chi phí vòng đời.",
    facts: [
      {
        label: "Phạm vi",
        value: "Software · Data · AI · Cloud",
      },
      {
        label: "Cách triển khai",
        value: "Kiến trúc trước, đo lường xuyên suốt",
      },
      {
        label: "Mục tiêu",
        value: "Hệ thống ổn định, an toàn, dễ mở rộng",
      },
    ],
  },
  services: [
    {
      number: "01",
      eyebrow: "Application Engineering",
      title: "Phần mềm doanh nghiệp",
      description:
        "Xây dựng web platform, ERP, CRM, cổng vận hành và API theo miền nghiệp vụ. Kiến trúc được tách lớp để phát triển độc lập, kiểm thử rõ ràng và tích hợp an toàn với hệ thống hiện hữu.",
      technical: [
        "Domain modeling, API contract và Architecture Decision Record",
        "SSO, RBAC, audit log và quản lý vòng đời phiên làm việc",
        "Event-driven integration, cache và xử lý tác vụ bất đồng bộ",
        "OpenTelemetry, log tập trung và theo dõi lỗi theo giao dịch",
      ],
      stack: ["Next.js", "Node.js", "Java / .NET", "PostgreSQL", "Redis"],
    },
    {
      number: "02",
      eyebrow: "Data Platform",
      title: "Dữ liệu & chuyển đổi số",
      description:
        "Hợp nhất dữ liệu phân tán thành nền tảng có quyền sở hữu, chất lượng và truy vết rõ ràng; hỗ trợ báo cáo quản trị, phân tích gần thời gian thực và tự động hóa quy trình.",
      technical: [
        "ETL/ELT, CDC và orchestration theo dependency",
        "Lakehouse, data warehouse và mô hình dữ liệu phân tích",
        "Data catalog, lineage, quality gate và phân quyền theo cột",
        "Semantic layer và bộ chỉ số dùng chung giữa các phòng ban",
      ],
      stack: ["Lakehouse", "ETL / ELT", "CDC", "Data Catalog", "BI"],
    },
    {
      number: "03",
      eyebrow: "Applied AI",
      title: "AI ứng dụng",
      description:
        "Đưa LLM, RAG, thị giác máy tính và tác tử vào luồng công việc thực tế. Hệ thống có lớp đánh giá, kiểm soát truy cập và cơ chế con người phê duyệt trước các hành động quan trọng.",
      technical: [
        "Hybrid retrieval, reranking và trích dẫn nguồn dữ liệu",
        "Prompt/version registry, evaluation set và quality threshold",
        "Guardrail, PII redaction và kiểm soát quyền truy xuất",
        "Model gateway, theo dõi token, độ trễ và chi phí suy luận",
      ],
      stack: ["LLM", "RAG", "Computer Vision", "Agents", "MLOps"],
    },
    {
      number: "04",
      eyebrow: "Platform & Security",
      title: "Cloud, hạ tầng & bảo mật",
      description:
        "Hiện đại hóa hạ tầng, tích hợp hệ thống và chuẩn hóa vận hành bằng Infrastructure as Code. Bảo mật được đưa vào từ thiết kế thay vì kiểm tra ở cuối dự án.",
      technical: [
        "Container orchestration, autoscaling và quản lý cấu hình",
        "CI/CD có policy gate, secret scanning và artifact signing",
        "Zero Trust, phân đoạn mạng và quản trị đặc quyền",
        "SIEM/SOAR, SLI/SLO, cảnh báo và kịch bản khôi phục thảm họa",
      ],
      stack: ["Cloud", "Kubernetes", "IaC", "DevSecOps", "SOC"],
    },
  ],
  capabilities: [
    {
      number: "01",
      title: "Kiến trúc hệ thống",
      description:
        "Đánh giá hiện trạng, tải dự kiến và ràng buộc phi chức năng trước khi chọn modular monolith, microservices hay event-driven.",
      detail:
        "Đầu ra gồm sơ đồ bối cảnh, luồng dữ liệu, mô hình tích hợp, ADR và lộ trình chuyển đổi theo từng giai đoạn.",
      tags: ["DDD", "Event-driven", "Multi-tenant", "API governance"],
    },
    {
      number: "02",
      title: "Kỹ thuật dữ liệu",
      description:
        "Thiết kế pipeline có kiểm soát schema, khả năng chạy lại và quan sát chất lượng từ nguồn đến lớp phục vụ.",
      detail:
        "Dữ liệu được quản trị bằng ownership, lineage, retention và quyền truy cập phù hợp với từng miền nghiệp vụ.",
      tags: ["Data contracts", "Lineage", "Quality", "Real-time"],
    },
    {
      number: "03",
      title: "AI trong sản xuất",
      description:
        "Chuyển thử nghiệm AI thành dịch vụ có phiên bản, có bộ đo chất lượng và cơ chế fallback khi mô hình không đạt ngưỡng.",
      detail:
        "Theo dõi độ chính xác, hallucination, độ trễ, chi phí và phản hồi người dùng để cải tiến mô hình có kiểm soát.",
      tags: ["Evaluation", "Guardrails", "Observability", "Human-in-the-loop"],
    },
    {
      number: "04",
      title: "Chất lượng sản phẩm",
      description:
        "Kết nối nghiên cứu người dùng với thiết kế hệ thống, accessibility và chiến lược kiểm thử theo mức độ rủi ro.",
      detail:
        "Hợp đồng API, test tự động, performance budget và feature flag giúp phát hành thường xuyên mà vẫn kiểm soát thay đổi.",
      tags: ["Design system", "A11y", "Automation", "Performance"],
    },
  ],
  team: {
    intro:
      "Hơn 60 kỹ sư và chuyên gia được tổ chức thành nhóm liên ngành theo bài toán. Mỗi nhóm có quyền sở hữu rõ ràng từ thiết kế, triển khai đến vận hành sau phát hành.",
    roles: [
      {
        title: "Solution Architecture",
        detail: "Kiến trúc mục tiêu, ràng buộc phi chức năng, tích hợp và quản trị quyết định kỹ thuật.",
      },
      {
        title: "Product & Business Analysis",
        detail: "Mô hình hóa quy trình, xác định tiêu chí nghiệm thu và ưu tiên theo giá trị vận hành.",
      },
      {
        title: "Software Engineering",
        detail: "Backend, frontend, mobile, API và tự động hóa kiểm thử trong cùng chu kỳ phát hành.",
      },
      {
        title: "Data & AI Engineering",
        detail: "Pipeline dữ liệu, mô hình phân tích, RAG, MLOps và đánh giá chất lượng mô hình.",
      },
      {
        title: "Platform & Security",
        detail: "Cloud, DevOps, SRE, mạng, danh tính, bảo mật ứng dụng và quan sát hệ thống.",
      },
      {
        title: "Quality & Delivery",
        detail: "Quản trị rủi ro, kiểm thử, release readiness, tài liệu vận hành và chuyển giao.",
      },
    ],
    model: [
      "Một backlog và tiêu chí hoàn thành dùng chung",
      "Review kiến trúc và bảo mật theo mốc thay đổi",
      "Demo, đo lường và phản hồi theo chu kỳ ngắn",
      "Tài liệu vận hành được cập nhật cùng mã nguồn",
    ],
  },
  delivery: [
    {
      number: "01",
      title: "Khảo sát & kiến trúc",
      description:
        "Làm rõ quy trình, dữ liệu, tích hợp, tải, RTO/RPO và threat model; chốt phạm vi cùng tiêu chí kỹ thuật có thể kiểm chứng.",
      output: "Current-state map · NFR · Target architecture · Delivery plan",
    },
    {
      number: "02",
      title: "Nền tảng triển khai",
      description:
        "Thiết lập môi trường, repository, CI/CD, Infrastructure as Code, quan sát hệ thống và tiêu chuẩn phát triển trước khi mở rộng tính năng.",
      output: "Environments · CI/CD · IaC · Observability baseline",
    },
    {
      number: "03",
      title: "Xây dựng & tích hợp",
      description:
        "Phát triển theo lát cắt nghiệp vụ, kiểm thử tự động và feature flag; tích hợp sớm để giảm rủi ro dồn vào cuối dự án.",
      output: "Working increments · Automated tests · Integration evidence",
    },
    {
      number: "04",
      title: "Vận hành & cải tiến",
      description:
        "Theo dõi SLI/SLO, diễn tập sự cố, tối ưu hiệu năng và chi phí; chuyển giao runbook cùng cơ chế cải tiến dựa trên dữ liệu.",
      output: "Runbook · SLO dashboard · Incident playbook · Optimization backlog",
    },
  ],
  partners: [
    {
      name: "HPE Juniper Networking",
      scope: "Mạng doanh nghiệp và hạ tầng kết nối",
    },
    {
      name: "VMware",
      scope: "Ảo hóa và nền tảng vận hành hạ tầng",
    },
    {
      name: "Splunk",
      scope: "Quan sát hệ thống và phân tích an ninh",
    },
    {
      name: "ForeScout",
      scope: "Kiểm soát thiết bị và truy cập mạng",
    },
    {
      name: "BeyondTrust",
      scope: "Quản trị truy cập đặc quyền",
    },
  ],
  contact: {
    email: "info@jupiter-ai.pro",
    phoneDisplay: "(+84) 326 813 947",
    phoneHref: "+84326813947",
    address:
      "Tầng 12, Tòa nhà Sao Mộc, 88 Đại Cồ Việt, Hai Bà Trưng, Hà Nội, Việt Nam",
  },
} as const;
