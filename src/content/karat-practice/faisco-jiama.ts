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
        ],
      explanationEn: "Summarize the journey from choosing a template to editing and publishing. Then identify drag-and-drop editing and composable modules as your contributions.",
      needsConfirmationEn: [
        "Confirm how one module was implemented and which parts you maintained."
      ],
      zh: {
        question: "你在凡科的模板建站编辑器里做了哪些工作？",
        quickAnswer: "我参与了凡科的 PC 模板建站产品和响应式模板编辑器。我的前端工作涉及从挑选模板到编辑和发布的部分流程。我实现了拖拽编辑和可组合的页面模块，也做了管理工具和共享组件。",
        fullAnswer: "用户可以从模板开始，修改页面后发布网站。凡科既有 PC 模板建站产品，也有响应式编辑器，我都参与了前端开发。我的一项具体工作是页面拖拽编辑。我还实现了可组合的模块，用户可以用这些模块搭建页面。产品也有用于配置模板的管理工具和共享组件。在旧版编辑器逐步从 jQuery 迁移到 Vue 2 的过程中，我参与维护了其中的旧版功能。这段经历让我既做了编辑交互，也体会到修改线上产品时需要考虑的约束。",
        talkingPoints: [
          "从选模板到发布的流程",
          "拖拽编辑",
          "可组合模块"
        ],
        followUps: [
          "编辑器里的一个模块代表什么？",
          "你参与了发布流程中的哪些环节？"
        ]
      }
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
        },
      explanationEn: "Explain the staged migration, compatibility constraints, and cost of maintaining both implementations. Verify the exact cutover steps before describing them.",
      needsConfirmationEn: [
        "Confirm which pages were migrated, which browsers were supported, and how regression testing worked."
      ],
      zh: {
        question: "建站工具从 jQuery 迁移到 Vue 2 时，你采用了什么方式？",
        quickAnswer: "我协助把旧版 jQuery 功能分阶段迁移到 Vue 2。我们需要继续支持现有页面和旧版浏览器。这样能让前端逐步演进，代价是在过渡期仍需同时处理两种实现。",
        fullAnswer: "建站工具当时已有存量页面，也需要继续支持旧版浏览器。我协助把旧版 jQuery 功能逐步迁移到 Vue 2，把每次迁移限制在现有产品的一部分。这种做法的工程取舍是新旧实现会并存，同一类交互可能有不止一种处理方式。如果要评审一次迁移，我会挑选一个有代表性的页面，在支持的浏览器中检查模板编辑、保存和最终显示效果。详细讲解迁移案例前，我会先确认具体的迁移边界和浏览器支持范围。",
        talkingPoints: [
          "现有页面和浏览器",
          "渐进式迁移",
          "端到端验证一条编辑流程"
        ],
        followUps: [
          "Vue 和 jQuery 在哪里衔接？",
          "你们如何选择下一块要迁移的功能？"
        ],
        star: {
          situation: "建站工具中已有 jQuery 功能，并且需要支持旧版浏览器。",
          task: "在继续支持现有页面的同时演进前端。",
          action: "协助把旧版功能逐步迁移到 Vue 2。",
          result: "产品得以分阶段演进，同时继续支持现有页面。"
        }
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
        ],
      explanationEn: "Describe the editing capability first. Then propose a task with observable results, without implying that the publishing conversion rate already improved.",
      needsConfirmationEn: [
        "Check whether historical publishing funnel data, usability findings, or support feedback exists."
      ],
      zh: {
        question: "你会如何证明拖拽编辑帮助用户完成网站发布？",
        quickAnswer: "用户可以通过拖拽摆放页面模块，然后继续发布网站。要判断这种方式是否有帮助，我会看有多少用户完成了难度相当的编辑任务、花了多久，以及是否顺利发布。",
        fullAnswer: "拖拽功能让用户可以直接在编辑器里组合页面。产品也串起了选模板、编辑和发布三个环节。要衡量我负责部分的价值，我会从一项具体任务入手，例如在模板里排好几个模块，然后把结果发布出去。我会记录任务是否完成、用时多久，以及用户在哪一步停下来或需要帮助。对比时应尽量保持模板复杂度和用户群体相近。目前能确认的是产品具备这项编辑能力。要说它缩短了发布时间或提高了发布完成率，仍需要产品数据或可用性测试结果。",
        talkingPoints: [
          "已实现的编辑能力",
          "可比较的编辑任务",
          "发布完成率和用时"
        ],
        followUps: [
          "你会如何选取对照基线？",
          "你会如何发现拖拽交互中的可用性问题？"
        ]
      }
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
        ],
      explanationEn: "Describe the release tools, automation, and components from an internal user's perspective. Then explain your contributions.",
      needsConfirmationEn: [
        "Confirm which shared package you can explain in detail and what you maintained."
      ],
      zh: {
        question: "凡科前端平台为产品团队提供了什么？",
        quickAnswer: "我参与了凡科内部前端平台的开发。平台把私有 npm 仓库和内部 fnpm 工具连接起来，自动化了交付流程。我参与改进了构建和发包，也参与开发产品项目共用的 Vue 和 uni-app 能力。",
        fullAnswer: "这个前端平台服务于需要发布和使用内部前端包的团队。它把我们的私有 npm 仓库与 fnpm 工具连起来。交付流程包括构建、版本发布、版本归档和流水线通知。我参与了这套流程，也开发或维护过 Vue 和 uni-app 项目的共用能力，例如大文件上传、富文本编辑、拖拽和监控。我会把它分成两部分来讲。前端包承载可复用的代码，工具为各团队提供把代码用到产品里的通用流程。",
        talkingPoints: [
          "内部包交付",
          "Vue 和 uni-app 共用能力",
          "对工作流的个人贡献"
        ],
        followUps: [
          "fnpm 在发布流程里做什么？",
          "你能详细介绍哪个共享组件？"
        ]
      }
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
        },
      explanationEn: "Walk through build, publish, archival, and notification. Discuss partial failures as possible scenarios.",
      needsConfirmationEn: [
        "Confirm an actual failure scenario, how version conflicts were handled, and the retry logic."
      ],
      zh: {
        question: "你们如何设计内部包的发布流程？哪些环节可能出错？",
        quickAnswer: "包的发布流程包括自动构建、发布、版本归档和流水线通知，使用 fnpm 和私有 npm 仓库。设计时我会特别留意部分失败，例如包发布成功但通知没有发出去。重试需要考虑已完成的步骤。",
        fullAnswer: "这项工作解决的是内部包交付中重复操作的问题。平台把 fnpm 和私有仓库连起来，自动执行构建、发布、版本归档和流水线通知。这样，每次发布都有一套可以遵循的流程。相应的取舍是前面的步骤已经成功时，后续某一步仍可能失败。我会检查发布环节能否判断仓库里是否已有这个版本，以及通知是否准确反映了发布结果。如果只有通知失败，我希望能单独重试这一步。在描述生产环境的具体重试机制前，我会先核实这些情况。",
        talkingPoints: [
          "明确发布阶段",
          "失败后检查仓库状态",
          "单独重试通知"
        ],
        followUps: [
          "你怎么判断某个版本已经存在？",
          "流水线如何报告发布失败？"
        ],
        star: {
          situation: "产品团队重复交付共享前端依赖。",
          task: "建立通用的包交付流程。",
          action: "协助通过 fnpm 和私有仓库自动完成构建、发布、版本归档和通知。",
          result: "团队有了共用的内部包交付工具。"
        }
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
        ],
      explanationEn: "Choose separate measures for releases and component reuse. Keep claims about savings in cost or time grounded in evidence.",
      needsConfirmationEn: [
        "Confirm package consumers, release records, time spent, and incident data."
      ],
      zh: {
        question: "你会如何衡量凡科共享工具的价值？",
        quickAnswer: "平台为团队提供了自动发布流程和共用前端包。我会从发布步骤、人工操作时间和失败情况衡量交付。复用方面，我会看哪些产品用了这些包，以及接入和维护各需要多少投入。",
        fullAnswer: "我会把包交付和组件复用分开衡量，因为两者回答的是不同的问题。衡量交付时，我会挑选可比较的发布，观察人工步骤、实际操作时间，以及构建或发布失败的情况。衡量复用时，我会列出使用某个共享包的产品项目，看它们能否经常在无须本地变通的情况下升级。我也会把维护共享包的成本算进去。项目已经建立了自动化工作流，也提供了可复用的前端能力。至于节省了多少工时，或者公司内的实际采用范围，都需要发布历史或可靠的使用方数据来支持。",
        talkingPoints: [
          "交付流程",
          "核实共享包的使用方",
          "计入维护成本"
        ],
        followUps: [
          "你会从哪里找包采用情况的证据？",
          "哪些因素会增加使用共享包的成本？"
        ]
      }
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
        ],
      explanationEn: "Stay within the documented data entry, search, and maintenance work for banquet and hospitality operations. Verify the details before naming specific business modules.",
      needsConfirmationEn: [
        "Confirm which record types you can discuss publicly and which pages you worked on."
      ],
      zh: {
          question: "加马的酒宴后台管理系统是什么？你做了哪些工作？",
          quickAnswer: "这是一个供宴会和酒店业务人员使用的 Web 管理后台。我参与前端开发，做了运营信息的录入、查询和维护页面。我使用 Vue、Vben 和 Ant Design，在后台界面中复用页面和组件模式。",
          fullAnswer: "这个项目是面向宴会和酒店运营的 Web 管理后台。我的工作集中在员工日常管理信息时使用的前端。我用 Vue 开发后台页面，Vben 提供应用结构，Ant Design 提供表单、列表和操作组件。我做的交互包括录入、查询和维护数据。我复用后台框架和共享界面组件，让各页面保持一致。如果需要详细讲解，我会选项目中的一个实际表单或列表，说明它如何支持工作人员完成一项任务。",
        talkingPoints: [
          "面向员工的 Web 后台",
          "数据录入和查询",
          "可复用的界面模式"
        ],
        followUps: [
          "你做的是哪个表单？",
          "工作人员通常需要在列表里看到哪些信息？"
        ]
      }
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
        },
      explanationEn: "Explain consistency as a design problem. Show where the shared framework ends and the business rules begin.",
      needsConfirmationEn: [
        "Confirm one actual business-specific rule and the component or interaction that implemented it."
      ],
      zh: {
        question: "你如何划分共用后台模式与宴会业务专属界面？",
        quickAnswer: "我们用 Vben 搭建后台应用，用 Ant Design 实现表单、列表和操作。复用这些模式让常见交互保持一致。如果某个宴会流程有共用组件无法清楚表达的具体需求，我会为它实现专属行为。",
        fullAnswer: "后台页面通常会有一些熟悉的部分，比如列表、表单，以及维护记录用的操作。我在宴会系统里用 Vue 后台框架和 Ant Design 组件实现这些部分，让各页面拥有共用结构。取舍在于，运营流程可能需要某些通用组件支持不好的字段或交互。遇到这种情况，我会保留共用布局，把专属行为放在员工实际需要它的页面中。确认具体业务规则和已实现的行为后，我会用一个真实页面说明这项决定。",
        talkingPoints: [
          "共用后台模式",
          "业务专属字段",
          "用真实页面说明边界"
        ],
        followUps: [
          "什么时候会抽出一个自定义组件？",
          "你会怎样处理编辑时的错误？"
        ],
        star: {
          situation: "工作人员需要多个页面来管理日常信息。",
          task: "为 Web 管理后台提供一致的交互。",
          action: "在录入、查询和维护页面复用 Vben 和 Ant Design。",
          result: "界面以一致的交互结构支持这些操作。"
        }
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
        ],
      explanationEn: "Define value through finding and maintaining records. Explain how you would observe errors or rework.",
      needsConfirmationEn: [
        "Confirm the workflow baseline, operational feedback, and verifiable task data."
      ],
      zh: {
        question: "你会如何判断宴会后台页面是否帮助了运营人员？",
        quickAnswer: "这些页面提供了录入、查询和维护信息的 Web 界面。我会让实际运营人员做一项日常任务，观察他们能否找到正确的记录、完成修改，并在输错信息时恢复。",
        fullAnswer: "我能确认的是，这个前端为宴会和酒店工作人员提供了一致的 Web 界面，用于常见的信息管理工作。要衡量它的价值，我会请运营人员做一项有代表性的任务，例如找到一条记录并修改一个字段。我会观察完成情况、用时、出错情况，以及哪些地方需要别人帮忙。和旧流程对比时，我会选相同类型的任务。项目说明中可以看到录入和查询能力。至于处理效率或准确性是否提升，需要运营记录或可用性研究才能下结论。",
        talkingPoints: [
          "日常记录操作",
          "观察错误和完成情况",
          "与真实基线对比"
        ],
        followUps: [
          "什么任务适合用作对照基线？",
          "什么信号能说明工作人员相信记录已经更新？"
        ]
      }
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
        ],
      explanationEn: "Cover student records and exam operations while keeping the answer focused on frontend responsibilities.",
      needsConfirmationEn: [
        "Confirm the specific screens, fields, and exam workflow rules."
      ],
      zh: {
        question: "你负责了驾校管理后台的哪些部分？",
        quickAnswer: "我参与开发了学员记录和考试运营的 Web 管理后台前端。我用 Vue、Vben 和 Ant Design 开发页面，包括常用的录入和查询交互，也为驾校工作人员组织了表单、表格和导航。",
        fullAnswer: "这个系统面向管理学员信息和考试相关运营的驾校工作人员。我参与了 Web 前端开发。Vue 提供应用框架，Vben 用于组织后台应用，Ant Design 提供数据管理所需的控件。我负责的工作包括开发录入和查询页面，并围绕员工的操作流程组合表单、表格和导航。我可以详细讲工作人员如何在浏览器里处理学员信息和考试运营事务。如果要说明某个字段或一次修改的具体行为，我会先确认对应的考试页面。",
        talkingPoints: [
          "学员记录和考试运营",
          "前端录入和查询",
          "表单、表格和导航"
        ],
        followUps: [
          "你做了哪个学员记录页面？",
          "用户如何在查询和编辑之间切换？"
        ]
      }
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
        },
      explanationEn: "Distinguish shared UI structure from business-specific behavior. Keep hypothetical permissions or state machines out of the implementation claims.",
      needsConfirmationEn: [
        "Confirm the actual filters, page state, and business validation details."
      ],
      zh: {
        question: "后台框架如何帮助你组织学员记录和考试运营功能？",
        quickAnswer: "我们用 Vben 组织后台应用，用 Ant Design 提供数据管理控件。我把表单、表格和导航组合成员工使用的页面。复用控件时的取舍，在于什么时候应该为具体业务交互单独实现行为。",
        fullAnswer: "我的工作是按驾校员工的需要组织常用后台控件。Vben 提供应用结构，Ant Design 提供表单和表格等组件。我用它们实现支持日常录入和查询的页面。学员记录和考试运营的需求可能不同，使用同一个后台框架时，需要判断哪些模式可以继续复用。我会在有助于员工使用的地方保留熟悉的导航和表格结构。遇到流程专属规则时，我会先确认真实需求，再把行为放到相关页面中。",
        talkingPoints: [
          "框架提供应用结构",
          "复用数据管理界面",
          "按业务流程处理规则"
        ],
        followUps: [
          "从编辑页返回后，你会怎样保留查询状态？",
          "你会在哪里验证带有驾校特定规则的字段？"
        ],
        star: {
          situation: "工作人员需要在浏览器里处理学员信息和考试事务。",
          task: "开发数据控件和导航一致的前端页面。",
          action: "在 Vue 中组合框架提供的表单、表格和导航。",
          result: "工作人员可以通过系统处理学员记录和考试运营事务。"
        }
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
        ],
      explanationEn: "Separate what the interface delivered from evidence of workflow improvements. Explain the outcome in terms of task completion.",
      needsConfirmationEn: [
        "Confirm sample exam tasks, the historical baseline, and feedback from staff."
      ],
      zh: {
        question: "哪些证据能说明驾校后台前端让员工的工作更轻松？",
        quickAnswer: "前端让员工可以在页面上管理学员记录和考试运营事务。我会通过实际操作来评价流程，观察工作人员能否找到一位学员的记录、完成有代表性的更新，并确认修改的是目标信息。",
        fullAnswer: "这个项目前端给驾校员工提供了管理学员记录和考试运营的 Web 界面。要衡量实际价值，我会在两类场景中各选一项任务，再观察工作人员完成任务。学员记录方面，我会看他们能否轻松找到正确的记录并更新。考试方面，我会先确认员工实际要做的操作，再记录完成情况、用时和错误。如果有可靠的记录，我会与旧流程对比。这样就能用工作人员实际完成的任务来说明价值。",
        talkingPoints: [
          "找到正确的学员记录",
          "观察真实考试操作",
          "比较完成情况和错误"
        ],
        followUps: [
          "你会怎样发现工作人员后来修正过的错误？",
          "做一轮小规模可用性测试时，你会记录什么？"
        ]
      }
      }
    ]
  }
] satisfies KaratProject[];
