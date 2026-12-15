import type { KaratProject } from '@/lib/karat-practice';

export const visualEditor = {
  slug: "faisco-visual-editor-engine",
  sources: [
    "src/resources/resume-projects.ts",
    "src/components/faisco-case-study.tsx"
  ],
  questions: [
    {
      id: "overview",
      zh: {
        question: "凡科可视化设计器引擎是什么，谁会用到它？",
        quickAnswer: "这是一套可复用的页面编辑器引擎，供凡科多个产品使用。统一的描述语言定义页面结构和设置。编辑器生成修改组件属性的控件，渲染器读取页面描述并输出页面。",
        fullAnswer: "我在凡科参与了一套跨产品使用的可视化编辑器引擎。接入引擎的产品可以描述页面、让用户配置组件并渲染结果。我们使用通用 DSL 表达页面结构和组件设置，通过 JSON Schema 生成用户编辑的属性表单。ComponentEntry 负责注册模块、向宿主产品提供元数据，并支持按需加载。渲染器读取页面描述并输出页面。引擎支持 Vue 和 uni-app。业务团队需要在自己的产品里加入页面搭建和渲染能力时，可以从这些共用模块开始。",
        talkingPoints: [
          "可复用的编辑与渲染",
          "接入引擎的宿主产品",
          "Vue 和 uni-app"
        ],
        followUps: [
          "有哪些产品接入了它？",
          "能添加到页面上的最小单元是什么？"
        ]
      },
      explanationEn: "Describe the engine in one sentence, then distinguish the teams integrating the engine from the people using the editor.",
      needsConfirmationEn: [
        "Confirm which integrations and users can be named publicly."
      ],
      topics: [
        "overview"
      ],
      question: "What was the Faisco visual editor engine, and who used it?",
      explanationZh: "用一句话描述引擎，再区分接入引擎的产品团队与使用编辑器的人。",
      quickAnswer: "It was a reusable engine for building visual page editors across Faisco products. A shared language described the page structure and settings. The editor generated controls for changing component properties, and the renderer used the page description to produce the page.",
      fullAnswer: "At Faisco, I contributed to an engine for building visual editors across products. It gave a host product a way to describe a page, let users configure its components, and render the result. The shared DSL represented the page structure and component settings. JSON Schema drove the property forms users edited. ComponentEntry registered modules, exposed metadata to the host, and supported on-demand loading. The renderer consumed the page description and produced the page. The engine supported Vue and uni-app implementations. The common pieces gave teams a starting point when they needed page composition and rendering inside their own product.",
      talkingPoints: [
        "Reusable editing and rendering",
        "Host products",
        "Vue and uni-app"
      ],
      followUps: [
        "Which products used it?",
        "What was the smallest unit you could add to a page?"
      ],
      vocabulary: [
        {
          term: "host product",
          meaningZh: "集成引擎的业务产品"
        },
        {
          term: "page composition",
          meaningZh: "组合模块搭建页面"
        }
      ],
      needsConfirmation: [
        "确认可公开点名的接入产品和实际使用者。"
      ]
    },
    {
      id: "role",
      zh: {
        question: "你个人参与了编辑器引擎的哪些部分？",
        quickAnswer: "我参与了可复用编辑器引擎的开发，包括用 DSL 描述页面、用 JSON Schema 生成属性表单，以及通过 ComponentEntry 注册模块。这些部分把页面的描述和用户能修改的配置关联起来。",
        fullAnswer: "我参与了让编辑器能够跨产品复用的工作。我用通用 DSL 描述页面组件和设置，供渲染器读取。我也用 JSON Schema 生成用户配置组件时使用的表单。ComponentEntry 是模块的注册机制，支持按需加载，并向宿主页面提供模块元数据。这些是我参与的部分。完整的渲染器以及 Vue 和 uni-app 的实现属于整个项目。如果要讲到代码细节，我会选一个模块，介绍我在注册和配置环节负责的工作。",
        talkingPoints: [
          "描述页面配置",
          "生成属性表单",
          "注册模块"
        ],
        followUps: [
          "能详细说说你参与过的一个组件吗？",
          "团队如何划分各部分的职责？"
        ]
      },
      explanationEn: "Start with the scope of your contribution. Distinguish your work from what the whole team delivered.",
      needsConfirmationEn: [
        "Confirm a module you can discuss in detail, including your code and review responsibilities."
      ],
      topics: [
        "responsibilities"
      ],
      question: "Which parts of the editor engine did you personally contribute to?",
      explanationZh: "先说参与范围，再区分个人工作与团队完整交付。",
      quickAnswer: "I contributed to the reusable editor engine. My work involved using the DSL to describe pages, JSON Schema for property forms, and ComponentEntry to register modules. Those pieces connected the way a page was described with the options people could edit.",
      fullAnswer: "I contributed to work that made the editor reusable across products. I used the shared DSL to describe page components and their settings so the renderer could consume them. I also worked with JSON Schema to generate the forms people used to configure those components. ComponentEntry was the registration mechanism for modules that could be loaded on demand. It also exposed module metadata to the host page. I describe my role in terms of those contributions. The complete renderer and the Vue and uni-app implementations describe the project as a whole. For a code-level example, I would pick one module and explain my part in its registration and configuration.",
      talkingPoints: [
        "Describe page configuration",
        "Generate property forms",
        "Register modules"
      ],
      followUps: [
        "Can you walk me through one component you worked on?",
        "How was ownership split across the team?"
      ],
      vocabulary: [
        {
          term: "property form",
          meaningZh: "属性配置表单"
        },
        {
          term: "module registration",
          meaningZh: "模块注册"
        }
      ],
      needsConfirmation: [
        "确认一个能详细展开的模块及个人代码和评审边界。"
      ]
    },
    {
      id: "challenge",
      zh: {
        question: "开发一套跨产品使用的可视化编辑器，技术难点是什么？",
        quickAnswer: "难点是为不同产品提供统一的编辑器模型。我们需要描述页面、暴露用户可编辑的字段，并渲染结果。引擎为这些工作提供了各自独立、输入明确的接口。",
        fullAnswer: "主要难点是让编辑器能在多个产品中复用。编辑器需要知道页面上有哪些组件、哪些设置可以修改，以及如何输出最终页面。我们用通用 DSL 描述页面，用 JSON Schema 生成属性表单，再由渲染器输出结果。ComponentEntry 向宿主应用提供模块元数据并支持按需加载。引擎也支持 Vue 和 uni-app。如果我审查这类设计，会核对同一个属性在编辑器和渲染器里的含义是否一致，尤其在涉及两种运行环境时。",
        talkingPoints: [
          "跨产品共用模型",
          "各层输入清晰",
          "属性在不同运行环境中的含义"
        ],
        followUps: [
          "你会在发布页面前验证什么？",
          "如果一个运行环境不支持某个属性，你会怎么处理？"
        ],
        star: {
          situation: "多个产品需要可视化页面编辑。",
          task: "让页面描述、编辑和渲染可以复用。",
          action: "使用 DSL、由 Schema 驱动的表单、模块元数据和渲染器。",
          result: "引擎支持 Vue 和 uni-app 实现。"
        }
      },
      explanationEn: "Start with the need to reuse the editor across products and explain how the three responsibilities fit together.",
      needsConfirmationEn: [
        "Confirm a real inconsistency, how it was discovered, and how it was verified."
      ],
      topics: [
        "challenges"
      ],
      question: "What made a visual editor for multiple products technically challenging?",
      explanationZh: "从跨产品可复用的约束讲起，解释三类职责如何协作。",
      quickAnswer: "The challenge was giving different products a shared editor model. We needed a way to describe a page, expose the fields people could edit, and render the result. The engine gave those jobs separate interfaces with clear inputs.",
      fullAnswer: "The main challenge was making the editor reusable across products. A visual editor has to know what components are on a page, which settings a user can change, and how to render the output. We used a shared DSL for the page description, JSON Schema for the property forms, and a renderer for the result. ComponentEntry exposed module metadata to the host and supported on-demand loading. The engine also supported Vue and uni-app implementations. One concern I would check in a design like this is whether a property has the same meaning in the editor and the renderer, especially when two runtimes are involved.",
      talkingPoints: [
        "Cross-product model",
        "Clear inputs at each layer",
        "Property meaning across runtimes"
      ],
      followUps: [
        "What would you validate before publishing a page?",
        "How would you handle a property that one runtime does not support?"
      ],
      vocabulary: [
        {
          term: "contract",
          meaningZh: "输入输出的约定"
        },
        {
          term: "runtime",
          meaningZh: "运行时环境"
        }
      ],
      needsConfirmation: [
        "确认实际遇到的不一致案例、发现过程和验证方式。"
      ],
      star: {
        situation: "Multiple products needed visual page editing.",
        task: "Make page description, editing, and rendering reusable.",
        action: "Use a DSL, schema-driven forms, module metadata, and a renderer.",
        result: "The engine supported Vue and uni-app implementations."
      }
    },
    {
      id: "solution",
      zh: {
        question: "引擎怎样把页面配置变成用户看到的页面？",
        quickAnswer: "DSL 描述组件和设置。JSON Schema 定义编辑器可以生成哪些属性控件。ComponentEntry 负责注册模块和提供元数据。需要显示页面时，渲染器读取页面描述并输出结果。",
        fullAnswer: "我会从通用 DSL 讲起。它描述页面上的组件和对应的设置。编辑侧使用 JSON Schema 生成属性控件。假设有一个文本字段，用户在属性表单里输入文字，我会到组件配置中查看保存的值。ComponentEntry 注册模块并向宿主应用提供元数据。输出侧由渲染器读取页面描述并生成页面。如果要讲代码层面的流程，我会打开一个实际保存的页面，追踪同一个属性如何经过编辑并出现在渲染结果里。",
        talkingPoints: [
          "DSL 描述页面",
          "Schema 生成控件",
          "追踪属性直至渲染结果"
        ],
        followUps: [
          "用户修改的值保存在哪里？",
          "属性在编辑器里可见但没有渲染出来，你会怎样排查？"
        ],
        star: {
          situation: "编辑器需要把可修改的配置变成页面输出。",
          task: "明确如何描述和读取配置。",
          action: "用 DSL 表达页面实例、用 JSON Schema 支持编辑表单、由渲染器输出。",
          result: "引擎提供了共用的页面搭建和渲染能力。"
        }
      },
      explanationEn: "Trace the data through configuration, property editing, and rendering. Identify the illustrative example as hypothetical.",
      needsConfirmationEn: [
        "Confirm a real component and field, along with the actual update flow you can describe."
      ],
      topics: [
        "problem-solving"
      ],
      question: "How did the engine connect page configuration to what people saw?",
      explanationZh: "按配置、属性编辑和渲染的顺序讲数据流，假设例子要明确。",
      quickAnswer: "The DSL described components and settings. JSON Schema defined which property controls the editor could generate. ComponentEntry handled module registration and metadata. When it was time to display the page, the renderer took the page description and produced the output.",
      fullAnswer: "I would start with the shared DSL. It represented the components on the page and their settings. On the editing side, we used JSON Schema to generate the property controls. Take a hypothetical text field. The property form is where the user enters the text, and the component configuration is where I would look for that value. ComponentEntry registered modules and gave the host their metadata. On the output side, the renderer read the page description and produced the page. For a code-level walkthrough, I would open a real saved page and trace the same property through editing and rendering.",
      talkingPoints: [
        "DSL describes the page",
        "Schema generates controls",
        "Trace one property to rendered output"
      ],
      followUps: [
        "Where was the edited value stored?",
        "How would you debug a property that appeared in the editor but did not render?"
      ],
      vocabulary: [
        {
          term: "data flow",
          meaningZh: "数据流"
        },
        {
          term: "trace a property",
          meaningZh: "追踪某个属性"
        }
      ],
      needsConfirmation: [
        "确认可讲的真实组件、字段与实际更新链路。"
      ],
      star: {
        situation: "The editors needed to turn editable configuration into page output.",
        task: "Define how configuration would be described and consumed.",
        action: "Use the DSL for page instances, JSON Schema for editing forms, and a renderer for output.",
        result: "The engine provided shared page composition and rendering."
      }
    },
    {
      id: "decision",
      zh: {
        question: "为什么引擎同时使用 DSL 和 JSON Schema？",
        quickAnswer: "DSL 描述的是某一个具体页面。JSON Schema 描述的是某种组件有哪些字段可编辑。渲染器可以读页面描述，编辑器可以按 Schema 生成属性表单。两层各自得到所需的输入。",
        fullAnswer: "我会先说明每一层需要知道什么。渲染器需要知道页面有哪些组件，以及每个组件的设置，这些信息写在 DSL 里。编辑器需要知道属性面板该显示哪些控件，JSON Schema 提供生成表单所需的描述。ComponentEntry 则提供组件注册和元数据。这样，保存的页面可以描述一个具体实例，字段定义可以描述某类组件允许用户修改的内容。这就是我能从实际设计中解释的技术理由。",
        talkingPoints: [
          "页面实例",
          "字段定义",
          "编辑器和渲染器各自的输入"
        ],
        followUps: [
          "直接写死属性面板可行吗？",
          "组件定义中的哪些部分可以复用？"
        ]
      },
      explanationEn: "Explain what a saved page instance describes and what the field definition tells the editor.",
      needsConfirmationEn: [
        "Confirm which alternatives were considered and who made the final decision."
      ],
      topics: [
        "decisions"
      ],
      question: "Why did the engine use both a DSL and JSON Schema?",
      explanationZh: "解释页面实例的数据和属性编辑器的字段定义各自回答什么问题。",
      quickAnswer: "The DSL described a particular page. JSON Schema described the fields available for editing on a component. The renderer could read a page description, and the editor could generate a property form from a schema. Each layer had the input it needed.",
      fullAnswer: "I would explain the decision by looking at what each part needed to know. The renderer needed the components on the page and the settings for each one. That lived in the DSL. The editor needed to know what controls to show in a property panel. JSON Schema gave it a description it could use to generate that form. ComponentEntry sat alongside both and provided registration and metadata. The separation meant a saved page could describe one instance, while the field definition described what users could edit on a type of component. That is the technical rationale I can explain from the design.",
      talkingPoints: [
        "Page instance",
        "Field definition",
        "Inputs to editor and renderer"
      ],
      followUps: [
        "Could a hard-coded property panel have worked?",
        "Which parts of a component definition were reusable?"
      ],
      vocabulary: [
        {
          term: "domain-specific language",
          meaningZh: "领域专用语言"
        },
        {
          term: "schema-driven form",
          meaningZh: "由结构声明驱动的表单"
        }
      ],
      needsConfirmation: [
        "确认选型时比较过的方案和最终决策归属。"
      ]
    },
    {
      id: "tradeoff",
      zh: {
        question: "使用由 Schema 驱动的属性表单有什么收益和代价？",
        quickAnswer: "这种表单让编辑器能用统一方式描述可编辑字段。代价是表单生成器需要支持这些字段所需的控件。遇到特殊交互时，我会先看它能否做成可复用的字段类型。",
        fullAnswer: "编辑器根据 JSON Schema 生成属性表单。好处是可以用统一形式描述字段，组件越来越多时，编辑器的输入仍然一致。取舍在于生成器要能支持用户确实需要编辑的字段。有些专用字段可能需要通用控件表达不了的行为。如果今天继续扩展，我会先检查这种交互是否出现在多个组件里、能否做成共享字段类型。我也会确认该值在页面中如何表示，因为渲染器仍然要读它。",
        talkingPoints: [
          "统一的字段定义",
          "专用交互",
          "在页面数据中表示字段值"
        ],
        followUps: [
          "什么时候值得新增共享字段类型？",
          "怎样在 Vue 和 uni-app 中测试同一个字段？"
        ]
      },
      explanationEn: "Explain the trade-off between general-purpose forms and custom interactions. Frame extension ideas as what you would do today.",
      needsConfirmationEn: [
        "Confirm which custom fields actually existed and how they were extended."
      ],
      topics: [
        "trade-offs"
      ],
      question: "What do you gain and give up with schema-driven property forms?",
      explanationZh: "讲通用表单与自定义交互的取舍，将扩展建议说成当前推演。",
      quickAnswer: "Schema-driven forms give the editor a common way to describe editable fields. The cost is that the form generator needs to support the controls those fields require. For a specialized interaction, I would first check whether it could work as a reusable field type.",
      fullAnswer: "The editor used JSON Schema to generate property forms. The benefit is a common description for fields, so the editor has a consistent input when the set of components grows. The trade-off is that the generator needs to handle the kinds of fields users actually want to edit. A specialized field might need behavior that the common controls cannot express. If I were extending this design today, I would check whether the pattern appeared across components and could become a shared field type. I would also check how the value gets represented in the page, because the renderer still needs to read it.",
      talkingPoints: [
        "Common field definitions",
        "Specialized interactions",
        "Represent the value in page data"
      ],
      followUps: [
        "When would you add a shared field type?",
        "How would you test a field across Vue and uni-app?"
      ],
      vocabulary: [
        {
          term: "trade-off",
          meaningZh: "取舍"
        },
        {
          term: "form generator",
          meaningZh: "表单生成器"
        }
      ],
      needsConfirmation: [
        "确认项目中实际出现的自定义字段及扩展方式。"
      ]
    },
    {
      id: "outcomes",
      zh: {
        question: "你能确认什么成果，又会如何衡量复用程度？",
        quickAnswer: "我能确认的是实现了一套可复用的编辑器引擎，支持 Vue 和 uni-app。要量化复用，我会统计实际接入的产品，再比较在这些产品里接入同类编辑能力所需的投入。",
        fullAnswer: "项目交付了一套支持 Vue 和 uni-app 的共用页面搭建与渲染引擎。如果要量化复用，我会先找出实际接入的宿主产品，以及它们用了哪些共享组件。然后我会比较两个可比产品加入类似编辑能力所需的工作量。比较时还要把维护共用引擎的工作算进去，因为这部分投入仍然存在。我会查找支持这些数字的发布记录或项目记录。目前我可以确认的是引擎提供的能力，以及设计支持的实现。",
        talkingPoints: [
          "编辑器具备的能力",
          "统计有据可查的接入",
          "比较相当的工作量"
        ],
        followUps: [
          "哪些记录可以支持这种比较？",
          "你会怎样把维护投入算进去？"
        ]
      },
      explanationEn: "Start with the engineering outcome you can confirm, then explain what evidence would quantify reuse.",
      needsConfirmationEn: [
        "Confirm the actual integration count, number of shared components, delivery effort, and scope of the measurements."
      ],
      topics: [
        "outcomes"
      ],
      question: "What result can you point to, and how would you measure reuse?",
      explanationZh: "先给可以确认的工程产出，再说明量化复用所需证据。",
      quickAnswer: "The result I can point to is a reusable editor engine with support for Vue and uni-app implementations. To measure reuse, I would count the products that integrated it and compare the effort of adding a similar editing capability across those products.",
      fullAnswer: "The project delivered a shared page-building and rendering engine with Vue and uni-app support. To quantify reuse, I would first find out which host products actually integrated it and which components they shared. Then I would look at the work involved in adding a similar editor capability to two comparable products. The comparison should include the effort of maintaining the shared engine, because that work still needs to happen. I would look for release or project records that support those figures. The result I can describe today is the engine capability and the implementations it was designed to support.",
      talkingPoints: [
        "Editor capability",
        "Count verified integrations",
        "Compare equivalent work"
      ],
      followUps: [
        "What records would support the comparison?",
        "How would you account for maintenance?"
      ],
      vocabulary: [
        {
          term: "baseline",
          meaningZh: "比较基准"
        },
        {
          term: "integration effort",
          meaningZh: "接入工程投入"
        }
      ],
      needsConfirmation: [
        "确认真实接入产品数、共享组件数、交付工时及统计范围。"
      ]
    },
    {
      id: "impact",
      zh: {
        question: "这套引擎给凡科的产品团队带来了什么实际价值？",
        quickAnswer: "它为各团队提供了一个可复用的可视化页面搭建起点。引擎提供共用的页面描述、属性编辑和渲染能力。需要在自己产品里集成编辑器时，团队可以在这些能力上继续开发。",
        fullAnswer: "实际价值是产品团队搭建可视化编辑器时有了共用基础。他们可以使用统一的页面描述，为组件生成属性控件，再渲染配置好的页面。模块注册也让宿主应用可以暴露组件信息并按需加载模块。用户得到的是可视化搭建页面的能力。对团队来说，要核实的是不同产品能共享多少编辑器开发工作。如果要说交付变快，我会结合实际接入项目和相关版本的交付投入来说明。",
        talkingPoints: [
          "共享编辑能力",
          "可视化页面搭建",
          "单独验证交付投入变化"
        ],
        followUps: [
          "新产品会怎样接入第一个模块？",
          "怎样验证团队的交付速度是否提高？"
        ]
      },
      explanationEn: "Explain separately what product teams and users gained. Claims about savings need evidence.",
      needsConfirmationEn: [
        "Confirm feedback from product teams and any documented impact on delivery."
      ],
      topics: [
        "business-impact"
      ],
      question: "What was the practical value of the engine for Faisco product teams?",
      explanationZh: "分别说明产品团队和最终使用者获得的能力，节省成本需要证据。",
      quickAnswer: "It gave product teams a reusable starting point for visual page building. The engine supplied a common page description, property editing, and rendering. A team could build on those pieces when it needed an editor inside its own product.",
      fullAnswer: "The practical value was that a product team had a starting point for a visual editor. It could use a shared page description, render property controls for the components, and render the resulting page. Module registration also gave the host a way to expose component information and load modules when needed. For users, the capability was visual page composition. For the team, the benefit we would want to verify is how much editor work could be shared across products. I would connect any claim about faster delivery to real integrations and the effort involved in those releases.",
      talkingPoints: [
        "Shared editing capability",
        "Visual page composition",
        "Verify delivery savings separately"
      ],
      followUps: [
        "How would a new product integrate its first module?",
        "How would you establish whether teams shipped faster?"
      ],
      vocabulary: [
        {
          term: "shared capability",
          meaningZh: "可跨团队共用的能力"
        },
        {
          term: "delivery effort",
          meaningZh: "交付投入"
        }
      ],
      needsConfirmation: [
        "确认产品团队反馈和有证据的交付影响。"
      ]
    }
  ]
} satisfies KaratProject;
