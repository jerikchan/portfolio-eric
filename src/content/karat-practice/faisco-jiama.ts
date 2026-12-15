import type { KaratProject } from '@/lib/karat-practice';

export const faiscoJiama = [
  {
    slug: "faisco-website-builder",
    sources: [
      "src/resources/resume-projects.ts",
      "src/components/faisco-case-study.tsx"
    ],
    questions: [
      {
        id: "role",
        topics: [
          "overview",
          "responsibilities"
        ],
        question: "What did you build in Faisco's template website editor?",
        explanationZh: "从选模板、编辑到发布概括产品，再说明拖拽与组合模块是个人贡献。",
        quickAnswer: "I contributed to Faisco's PC-template builder and its responsive template editor. My frontend work covered parts of the flow from selecting a template to editing and publishing. I implemented drag-and-drop editing and composable page modules, alongside admin tools and shared components.",
        fullAnswer: "The product let users start with a template, change the page, and publish a site. Faisco had both a PC-template product and a responsive editor. I contributed to both on the frontend. A concrete part of my work was drag-and-drop page editing. I also implemented modules that users could compose into a page. The broader product had admin tools and shared components for configuring templates. I helped maintain the older parts of the editor while they moved gradually from jQuery to Vue 2. That combination gave me experience with both the editing interaction and the constraints of changing a live product.",
        talkingPoints: [
          "Template-to-publish journey",
          "Drag and drop",
          "Composable modules"
        ],
        followUps: [
          "What did a module represent in the editor?",
          "Which parts of the publishing flow did you work on?"
        ],
        vocabulary: [
          {
            term: "composable module",
            meaningZh: "可组合页面模块"
          },
          {
            term: "template configuration",
            meaningZh: "模板配置"
          }
        ],
        needsConfirmation: [
          "确认一个模块的具体实现和个人维护范围。"
        ]
      },
      {
        id: "migration",
        topics: [
          "challenges",
          "problem-solving",
          "decisions",
          "trade-offs"
        ],
        question: "How did you approach the move from jQuery to Vue 2 in the website builder?",
        explanationZh: "说清渐进迁移、兼容约束和并行维护的取舍，实际切换步骤另行核实。",
        quickAnswer: "I helped move legacy jQuery areas to Vue 2 in stages. We had existing pages and older browsers to support. The advantage was that the frontend could change gradually. The trade-off was that we still had to work with both approaches during the transition.",
        fullAnswer: "The constraint was that the site builder already had existing pages and older-browser support to maintain. I helped migrate legacy jQuery areas to Vue 2 progressively. That kept the migration scoped to parts of the existing product. An engineering trade-off with that approach is that legacy and newer implementations coexist, which gives you more than one way to handle an interaction. If I were reviewing one conversion, I would pick a representative page and check template editing, saving, and the visible result in the browsers we supported. I would verify the exact boundary and browser matrix before giving a detailed migration example.",
        talkingPoints: [
          "Existing pages and browsers",
          "Progressive migration",
          "Verify one editor flow end to end"
        ],
        followUps: [
          "Where did Vue and jQuery meet?",
          "How did you choose the next area to migrate?"
        ],
        vocabulary: [
          {
            term: "incremental migration",
            meaningZh: "渐进迁移"
          },
          {
            term: "browser compatibility",
            meaningZh: "浏览器兼容性"
          }
        ],
        needsConfirmation: [
          "确认具体迁移页面、支持的浏览器及实际回归方式。"
        ],
        star: {
          situation: "The website builder had existing jQuery areas and older-browser requirements.",
          task: "Evolve the frontend while maintaining existing pages.",
          action: "Help migrate legacy areas to Vue 2 progressively.",
          result: "The product could evolve in stages while supporting existing pages."
        }
      },
      {
        id: "value",
        topics: [
          "outcomes",
          "business-impact"
        ],
        question: "How would you show that drag-and-drop editing helped people publish a site?",
        explanationZh: "先讲已有能力，再用可观察任务设计衡量，避免暗示转化率已经改善。",
        quickAnswer: "Users could arrange page modules through drag and drop, then continue toward publishing their site. To see whether that helped, I would measure how many people completed a comparable editing task, how long it took, and whether they reached publishing successfully.",
        fullAnswer: "Drag and drop gave people a way to compose a page directly in the editor. The product also connected template choice, editing, and site publishing. To measure the value of my part, I would start with a specific task, such as arranging a few modules in a template and publishing the result. I would track successful completion, time spent, and where people stopped or needed help. A useful comparison would keep the template complexity and the user group similar. I can describe the editing capability itself. I would need product or usability data before claiming it made publishing faster or more likely.",
        talkingPoints: [
          "Working editor capability",
          "Comparable editing task",
          "Completion and time to publish"
        ],
        followUps: [
          "How would you choose a baseline?",
          "How would you identify a drag-and-drop usability problem?"
        ],
        vocabulary: [
          {
            term: "task completion",
            meaningZh: "任务完成"
          },
          {
            term: "publishing funnel",
            meaningZh: "站点发布转化流程"
          }
        ],
        needsConfirmation: [
          "确认发布漏斗、可用性测试或客服反馈是否有历史数据。"
        ]
      }
    ]
  },
  {
    slug: "faisco-frontend-platform",
    sources: [
      "src/resources/resume-projects.ts",
      "src/components/faisco-case-study.tsx"
    ],
    questions: [
      {
        id: "role",
        topics: [
          "overview",
          "responsibilities"
        ],
        question: "What did the Faisco frontend platform provide to product teams?",
        explanationZh: "从内部使用者的视角讲发包工具、自动化和组件，再列个人贡献。",
        quickAnswer: "I contributed to Faisco's internal frontend platform. It connected a private npm registry with our fnpm tooling and automated package delivery. I helped improve the build and publishing workflow and worked on shared Vue and uni-app capabilities used by product projects.",
        fullAnswer: "The frontend platform was for teams that needed to publish and consume internal frontend packages. It connected our private npm registry with fnpm tooling. The delivery flow covered building packages, publishing versions, maintaining version archives, and sending pipeline notifications. I contributed to that workflow and built or maintained shared capabilities for Vue and uni-app projects. Those included areas such as large-file upload, rich-text editing, drag and drop, and monitoring. I explain it as two parts. The packages held reusable frontend code, and the tooling gave teams a common process for getting that code into product projects.",
        talkingPoints: [
          "Internal package delivery",
          "Shared Vue and uni-app capabilities",
          "Workflow contribution"
        ],
        followUps: [
          "What did fnpm do in the release process?",
          "Which shared component could you explain in detail?"
        ],
        vocabulary: [
          {
            term: "private registry",
            meaningZh: "私有包仓库"
          },
          {
            term: "version archive",
            meaningZh: "版本归档"
          }
        ],
        needsConfirmation: [
          "确认一个可详细说明的共享包及个人维护范围。"
        ]
      },
      {
        id: "delivery",
        topics: [
          "challenges",
          "problem-solving",
          "decisions",
          "trade-offs"
        ],
        question: "How did you structure an internal package release, and what could go wrong?",
        explanationZh: "描述构建、发包、归档和通知，再用条件语气讨论部分失败。",
        quickAnswer: "Our package workflow covered automated builds, publishing, version archival, and pipeline notifications. It used fnpm with a private npm registry. One design issue I would watch is a partial failure, such as publishing succeeding while the notification fails. A retry needs to account for what already happened.",
        fullAnswer: "The work addressed repeated steps in delivering internal packages. The platform connected fnpm to a private registry and automated build, publish, version archival, and pipeline notifications. That gives each release a sequence people can follow. The trade-off is that automated delivery can fail at one stage after earlier work has succeeded. I would check that the publishing stage can tell whether the version is already in the registry and that the notification reflects the actual outcome. If only notification failed, I would want a way to retry that stage. Those are checks I would make before describing a specific production retry mechanism.",
        talkingPoints: [
          "Explicit release stages",
          "Registry state after a failure",
          "Separate notification retry"
        ],
        followUps: [
          "How would you check whether a version already existed?",
          "How did the pipeline report a failed publish?"
        ],
        vocabulary: [
          {
            term: "partial failure",
            meaningZh: "部分步骤失败"
          },
          {
            term: "package publishing",
            meaningZh: "软件包发布"
          }
        ],
        needsConfirmation: [
          "确认实际失败案例、版本冲突处理与重试逻辑。"
        ],
        star: {
          situation: "Product teams repeatedly delivered shared frontend dependencies.",
          task: "Create a common package delivery workflow.",
          action: "Help automate build, publish, version archival, and notifications with fnpm and the private registry.",
          result: "Teams had shared delivery tooling for internal packages."
        }
      },
      {
        id: "value",
        topics: [
          "outcomes",
          "business-impact"
        ],
        question: "How would you measure the value of Faisco's shared tooling?",
        explanationZh: "分别选择发布流程与共享组件的观察指标，避免编造节省金额或时长。",
        quickAnswer: "The platform gave teams an automated release workflow and common frontend packages. I would measure delivery by looking at release steps, hands-on time, and failures. For reuse, I would check which products used the packages and how much integration and maintenance each package required.",
        fullAnswer: "I would separate package delivery from component reuse because they answer two different questions. For delivery, I would pick comparable releases and look at the manual steps, hands-on time, and failed builds or publishes. For reuse, I would list the product projects that consumed a particular shared package and look at how often they could upgrade without local workarounds. I would also include the cost of maintaining that package. The project established an automated workflow and reusable frontend capabilities. Any claim about hours saved or adoption across the company would need release history or reliable consumer data.",
        talkingPoints: [
          "Delivery workflow",
          "Verified consumers of shared packages",
          "Include upkeep cost"
        ],
        followUps: [
          "Where would you find adoption evidence?",
          "What might make a shared package expensive for consumers?"
        ],
        vocabulary: [
          {
            term: "adoption",
            meaningZh: "实际采用情况"
          },
          {
            term: "manual intervention",
            meaningZh: "人工介入"
          }
        ],
        needsConfirmation: [
          "确认包使用列表、发布记录、耗时和事故数据。"
        ]
      }
    ]
  },
  {
    slug: "jiama-banquet-admin",
    sources: [
      "src/resources/resume-projects.ts",
      "src/components/jiama-case-study.tsx"
    ],
    questions: [
      {
        id: "role",
        topics: [
          "overview",
          "responsibilities"
        ],
        question: "What was Jiama's banquet administration system, and what did you build?",
        explanationZh: "只讲宴会及酒店业务后台已记载的录入、查询和维护，不扩写具体业务模块。",
        quickAnswer: "It was a web admin system for banquet and hospitality staff. I worked on the frontend and built pages for entering, finding, and maintaining operational information. I used Vue, Vben, and Ant Design, reusing the same page and component patterns across the admin interface.",
        fullAnswer: "The project was a web admin system for banquet and hospitality operations. My work focused on the frontend that staff used for day-to-day information management. I built admin pages with Vue. Vben gave us the application structure, and Ant Design supplied interface components for forms, lists, and actions. The interactions I worked on included data entry, search, and maintenance. I reused the admin framework and shared UI components to keep the screens consistent. If asked for a detailed walkthrough, I would choose an actual form or list from the project and explain how it supported one staff task.",
        talkingPoints: [
          "Staff-facing web admin",
          "Data entry and search",
          "Reusable UI patterns"
        ],
        followUps: [
          "Which form did you work on?",
          "What did staff need to see in a typical list?"
        ],
        vocabulary: [
          {
            term: "admin interface",
            meaningZh: "管理后台界面"
          },
          {
            term: "operational record",
            meaningZh: "业务运营记录"
          }
        ],
        needsConfirmation: [
          "确认能公开描述的记录类型和负责页面。"
        ]
      },
      {
        id: "reuse",
        topics: [
          "challenges",
          "problem-solving",
          "decisions",
          "trade-offs"
        ],
        question: "Where did you draw the line between shared admin patterns and banquet-specific UI?",
        explanationZh: "把页面一致性作为设计问题，明确通用框架与业务规则的边界。",
        quickAnswer: "We used Vben for the admin application and Ant Design for forms, lists, and actions. Reusing those patterns kept common interactions consistent. I would introduce custom behavior when a banquet workflow had a concrete requirement that the shared component could not express clearly.",
        fullAnswer: "An admin page often has familiar parts, such as a list, a form, and actions for maintaining records. In the banquet system, I reused the Vue admin framework and Ant Design components for those parts. That gave the pages a common structure. The trade-off is that an operations workflow might need fields or interactions that a general component does not handle well. My approach in that situation would be to keep the shared layout and implement the specific behavior within the page where staff need it. I would demonstrate that decision with a real screen after confirming the business rule and what we implemented.",
        talkingPoints: [
          "Shared admin patterns",
          "Business-specific fields",
          "Use a real page to explain boundaries"
        ],
        followUps: [
          "When would you extract a custom component?",
          "How would you handle an error during editing?"
        ],
        vocabulary: [
          {
            term: "shared UI pattern",
            meaningZh: "共用界面模式"
          },
          {
            term: "page-specific behavior",
            meaningZh: "页面专属行为"
          }
        ],
        needsConfirmation: [
          "确认一个真实的业务特殊规则，以及对应组件或交互实现。"
        ],
        star: {
          situation: "Staff needed several screens for everyday information management.",
          task: "Build consistent web admin interactions.",
          action: "Reuse Vben and Ant Design for data entry, search, and maintenance pages.",
          result: "The UI supported those operations with a shared interaction structure."
        }
      },
      {
        id: "value",
        topics: [
          "outcomes",
          "business-impact"
        ],
        question: "How would you check whether the banquet admin pages helped operations staff?",
        explanationZh: "从找记录和维护记录的任务定义价值，并说明如何观察差错或重做。",
        quickAnswer: "The pages gave staff a web interface for entering, finding, and maintaining information. I would evaluate a routine task with real operators, looking at whether they could find the right record, complete the change, and recover from an input error.",
        fullAnswer: "I can describe the frontend capability. It gave banquet and hospitality staff a consistent web interface for common information-management tasks. To measure the value, I would ask operators to complete a representative task, such as locating a record and updating a field. I would observe completion, time, mistakes, and the points where someone needed help. I would use the same type of task when comparing with an earlier workflow. Data-entry and search behavior are visible in the project description. An improvement in throughput or accuracy would need operational records or a usability study before I could claim it.",
        talkingPoints: [
          "Routine record task",
          "Observe errors and completion",
          "Compare with a real baseline"
        ],
        followUps: [
          "What task would make a fair baseline?",
          "Which signal would show that staff trust the updated record?"
        ],
        vocabulary: [
          {
            term: "operator workflow",
            meaningZh: "运营人员工作流程"
          },
          {
            term: "data-entry error",
            meaningZh: "数据录入错误"
          }
        ],
        needsConfirmation: [
          "确认流程基线、运营使用反馈和可核实的任务数据。"
        ]
      }
    ]
  },
  {
    slug: "jiama-driving-school-admin",
    sources: [
      "src/resources/resume-projects.ts",
      "src/components/jiama-case-study.tsx"
    ],
    questions: [
      {
        id: "role",
        topics: [
          "overview",
          "responsibilities"
        ],
        question: "What part of the driving-school administration system did you work on?",
        explanationZh: "讲清学员记录和考试运营两类后台场景，限定在前端职责。",
        quickAnswer: "I worked on the web administration frontend for student records and exam operations. I built pages with Vue, Vben, and Ant Design. That included common data-entry and search interactions and organizing forms, tables, and navigation for driving-school staff.",
        fullAnswer: "The system was for staff who manage student information and exam-related operations at a driving school. I contributed to the web frontend. Vue provided the application framework layer, with Vben organizing the admin application and Ant Design providing controls for data management. My work included building pages for data entry and search and assembling forms, tables, and navigation around the staff workflows. The part I can explain is how people interacted with student information and exam operations through the browser. I would confirm the exact exam screen before describing its fields or what a particular change did.",
        talkingPoints: [
          "Student records and exam operations",
          "Frontend data entry and search",
          "Forms, tables, and navigation"
        ],
        followUps: [
          "Which student-record page did you build?",
          "How did users move between search and editing?"
        ],
        vocabulary: [
          {
            term: "student record",
            meaningZh: "学员档案"
          },
          {
            term: "exam operations",
            meaningZh: "考试业务运营"
          }
        ],
        needsConfirmation: [
          "确认具体页面、字段及考试流程规则。"
        ]
      },
      {
        id: "workflow",
        topics: [
          "challenges",
          "problem-solving",
          "decisions",
          "trade-offs"
        ],
        question: "How did the admin framework help organize student records and exam operations?",
        explanationZh: "拆分通用界面结构与具体业务，不将推演写成已有权限或状态机。",
        quickAnswer: "We used Vben to organize the admin application and Ant Design for its data-management controls. I assembled forms, tables, and navigation into staff-facing pages. The trade-off with shared controls is deciding when a business-specific interaction needs its own implementation.",
        fullAnswer: "I worked on organizing common admin controls around the needs of driving-school staff. Vben supplied the application structure. Ant Design supplied interface pieces such as forms and tables. I used them to build pages that supported routine information entry and search. A design question with a shared admin framework is which patterns can stay common when student records and exam operations have different needs. I would keep a familiar navigation and table structure where it helps staff. For a workflow-specific rule, I would first check the actual requirement and place the behavior in the relevant screen.",
        talkingPoints: [
          "Framework supplies structure",
          "Shared data-management UI",
          "Keep workflow rules specific"
        ],
        followUps: [
          "How would you preserve search state on return from editing?",
          "Where would you validate a field with a school-specific rule?"
        ],
        vocabulary: [
          {
            term: "record lookup",
            meaningZh: "档案查询"
          },
          {
            term: "workflow-specific rule",
            meaningZh: "特定业务流程的规则"
          }
        ],
        needsConfirmation: [
          "确认真实筛选、页面状态和业务校验细节。"
        ],
        star: {
          situation: "Staff needed browser workflows for student information and exams.",
          task: "Build frontend screens with consistent data controls and navigation.",
          action: "Compose framework-provided forms, tables, and navigation in Vue.",
          result: "The system exposed student-record and exam-operations interactions to staff."
        }
      },
      {
        id: "value",
        topics: [
          "outcomes",
          "business-impact"
        ],
        question: "What would show that the driving-school frontend made staff work easier?",
        explanationZh: "把界面交付与工作效率的真实证据区分开，用任务完成信号表达。",
        quickAnswer: "The frontend gave staff pages to work with student records and exam operations. I would evaluate the workflow by observing whether staff could locate a student record, complete a representative update, and verify that they had changed the intended information.",
        fullAnswer: "The project gave driving-school staff a web interface for managing student records and exam operations. A concrete way to measure its value would be to choose one task for each area and observe staff completing it. For student records, I would check how easily someone can find the correct record and update it. For exams, I would agree on the actual staff task first and then record successful completion, time, and errors. I would compare those results with the previous process if we had trustworthy records. Those measures would let me explain the value in terms of staff work.",
        talkingPoints: [
          "Find the correct student record",
          "Observe an actual exam task",
          "Compare completion and errors"
        ],
        followUps: [
          "How would you spot mistakes staff corrected later?",
          "What would you record in a small usability test?"
        ],
        vocabulary: [
          {
            term: "task success rate",
            meaningZh: "任务成功率"
          },
          {
            term: "record correction",
            meaningZh: "档案更正"
          }
        ],
        needsConfirmation: [
          "确认考试操作样本、历史基线和使用反馈。"
        ]
      }
    ]
  }
] satisfies KaratProject[];
